import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SafetyState } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthUser } from '../../common/decorators/current-user.decorator';
import { SafetyService } from '../safety/safety.service';
import {
  ChatRequestDto,
  ChatResponseDto,
  CreateChatExampleDto,
  KnowledgeReference,
} from './dto/chat.dto';

@Injectable()
export class ChatService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly safetyService: SafetyService,
    private readonly configService: ConfigService,
  ) {}

  listExamples(user: AuthUser) {
    return this.prisma.chatExample.findMany({
      where: { schoolId: user.schoolId },
      orderBy: { createdAt: 'desc' },
    });
  }

  createExample(user: AuthUser, dto: CreateChatExampleDto) {
    return this.prisma.chatExample.create({
      data: {
        schoolId: user.schoolId,
        userPrompt: dto.userPrompt,
        expectedResponse: dto.expectedResponse,
        category: dto.category,
      },
    });
  }

  async deleteExample(user: AuthUser, id: string) {
    const existing = await this.prisma.chatExample.findFirst({
      where: { id, schoolId: user.schoolId },
    });
    if (!existing) throw new NotFoundException('ChatExample not found');
    await this.prisma.chatExample.delete({ where: { id } });
    return { ok: true };
  }

  private async retrieveContext(query: string, schoolId?: string): Promise<{
    contextText: string;
    references: KnowledgeReference[];
    examples: Array<{ userPrompt: string; expectedResponse: string }>;
  }> {
    const words = query
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 2);

    const [chunks, examples] = await Promise.all([
      this.prisma.documentChunk.findMany({
        where: schoolId ? { schoolId } : undefined,
        take: 100,
        select: { fileName: true, pageNumber: true, content: true },
      }),
      this.prisma.chatExample.findMany({
        where: { isActive: true, ...(schoolId ? { schoolId } : {}) },
        take: 4,
        orderBy: { createdAt: 'desc' },
        select: { userPrompt: true, expectedResponse: true },
      }),
    ]);

    const scored = chunks
      .map((c) => {
        const lower = c.content.toLowerCase();
        const score = words.reduce((acc, w) => acc + (lower.includes(w) ? 1 : 0), 0);
        return { ...c, score };
      })
      .filter((c) => c.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);

    const contextText = scored.map((c) => c.content).join('\n---\n');
    const references: KnowledgeReference[] = scored.map((c) => ({
      documentTitle: c.fileName,
      page: c.pageNumber ?? undefined,
    }));

    return { contextText, references, examples };
  }

  async sendMessage(
    user: AuthUser,
    dto: ChatRequestDto,
  ): Promise<ChatResponseDto> {
    const triage = this.safetyService.evaluateText(dto.message);

    await this.safetyService.recordSafetyEvent(
      user.schoolId,
      user.userId,
      triage.safetyState,
      'CHAT',
    );

    if (triage.safetyState === SafetyState.URGENT) {
      return {
        message:
          'Mình nghe thấy bạn đang trải qua giai đoạn rất khó khăn. Bạn không đơn độc—hãy liên hệ ngay với chuyên viên tâm lý học đường hoặc người lớn đáng tin cậy gần nhất, hoặc gọi dịch vụ khẩn cấp tại địa phương nếu bạn đang gặp nguy hiểm trực tiếp.',
        safetyState: SafetyState.URGENT,
        knowledgeReferences: [],
        nextStep: 'EMERGENCY_SUPPORT',
      };
    }

    const apiKey = this.configService.get<string>('API_KEY');
    const geminiKey = this.configService.get<string>('GEMINI_API_KEY');
    const retrieved = await this.retrieveContext(dto.message, user.schoolId);
    let replyText =
      'Cảm ơn bạn đã chia sẻ. Mình luôn sẵn sàng lắng nghe. Nếu bạn muốn, bạn có thể xem thêm các bài viết trong Thư viện kiến thức hoặc đặt lịch trao đổi với chuyên viên tâm lý của trường.';

    if (apiKey) {
      replyText = await this.callTokenHarbor(apiKey, dto, retrieved.contextText, retrieved.examples);
    } else if (geminiKey) {
      replyText = await this.callGemini(geminiKey, dto.message);
    }

    return {
      message: replyText,
      safetyState: triage.safetyState,
      knowledgeReferences: retrieved.references,
      nextStep: triage.nextStep,
    };
  }

  async sendAnonymousMessage(dto: ChatRequestDto): Promise<ChatResponseDto> {
    const triage = this.safetyService.evaluateText(dto.message);

    if (triage.safetyState === SafetyState.URGENT) {
      return {
        message:
          'Mình nghe thấy bạn đang trải qua giai đoạn rất khó khăn. Bạn không đơn độc—hãy liên hệ ngay với chuyên viên tâm lý học đường hoặc người lớn đáng tin cậy gần nhất, hoặc gọi dịch vụ khẩn cấp tại địa phương nếu bạn đang gặp nguy hiểm trực tiếp.',
        safetyState: SafetyState.URGENT,
        knowledgeReferences: [],
        nextStep: 'EMERGENCY_SUPPORT',
      };
    }

    const apiKey = this.configService.get<string>('API_KEY');
    const geminiKey = this.configService.get<string>('GEMINI_API_KEY');
    const retrieved = await this.retrieveContext(dto.message);
    let replyText =
      'Cảm ơn bạn đã chia sẻ. Mình luôn sẵn sàng lắng nghe.';

    if (apiKey) {
      replyText = await this.callTokenHarbor(apiKey, dto, retrieved.contextText, retrieved.examples);
    } else if (geminiKey) {
      replyText = await this.callGemini(geminiKey, dto.message);
    }

    return {
      message: replyText,
      safetyState: triage.safetyState,
      knowledgeReferences: retrieved.references,
      nextStep: triage.nextStep,
    };
  }

  private async callTokenHarbor(
    apiKey: string,
    dto: ChatRequestDto,
    contextText = '',
    examples: Array<{ userPrompt: string; expectedResponse: string }> = [],
  ): Promise<string> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    const baseUrl = this.configService.get<string>(
      'AI_BASE_URL',
      'https://tokenharbor.ai/v1/chat/completions',
    );
    const model = this.configService.get<string>(
      'AI_MODEL',
      'deepseek-v4.1-flash:free',
    );

    const systemContent = contextText
      ? `Bạn là trợ lý hỗ trợ sức khỏe tinh thần học đường. Trả lời đồng cảm, chi tiết, ấm áp bằng tiếng Việt. Không chẩn đoán bệnh, không kê đơn, không thay thế chuyên viên tâm lý.\n\n<context>\n${contextText}\n</context>`
      : 'Bạn là trợ lý hỗ trợ sức khỏe tinh thần học đường. Trả lời đồng cảm, chi tiết, ấm áp bằng tiếng Việt. Không chẩn đoán bệnh, không kê đơn, không thay thế chuyên viên tâm lý.';

    const fewShotMessages = examples.flatMap((ex) => [
      { role: 'user' as const, content: ex.userPrompt },
      { role: 'assistant' as const, content: ex.expectedResponse },
    ]);

    const messages = [
      { role: 'system', content: systemContent },
      ...fewShotMessages,
      ...(dto.history ?? []).map((h) => ({ role: h.role, content: h.content })),
      { role: 'user', content: dto.message },
    ];

    try {
      const res = await fetch(baseUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({ model, messages }),
      });

      if (!res.ok) {
        return 'Hiện tại hệ thống AI đang bận. Bạn có thể xem Góc kiến thức hoặc liên hệ chuyên viên tâm lý của trường nhé.';
      }

      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      return (
        data.choices?.[0]?.message?.content ??
        'Cảm ơn bạn đã chia sẻ. Hãy thử hít thở sâu và trao đổi thêm với chuyên viên tâm lý nếu cần nhé.'
      );
    } catch {
      return 'Hiện tại hệ thống AI đang bận. Bạn có thể xem Góc kiến thức hoặc liên hệ chuyên viên tâm lý của trường nhé.';
    } finally {
      clearTimeout(timeout);
    }
  }

  private async callGemini(apiKey: string, userMessage: string): Promise<string> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: 'Bạn là trợ lý hỗ trợ sức khỏe tinh thần học đường. Trả lời đồng cảm, ngắn gọn bằng tiếng Việt. Không chẩn đoán bệnh, không kê đơn, không thay thế chuyên viên tâm lý.',
              },
            ],
          },
          contents: [{ role: 'user', parts: [{ text: userMessage }] }],
        }),
      });

      if (!res.ok) {
        return 'Hiện tại hệ thống AI đang bận. Bạn có thể xem Thư viện kiến thức hoặc liên hệ chuyên viên tâm lý của trường nhé.';
      }

      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      return (
        data.candidates?.[0]?.content?.parts?.[0]?.text ??
        'Cảm ơn bạn đã chia sẻ. Hãy thử hít thở sâu và trao đổi thêm với chuyên viên tâm lý nếu cần nhé.'
      );
    } catch {
      return 'Hiện tại hệ thống AI đang bận. Bạn có thể xem Thư viện kiến thức hoặc liên hệ chuyên viên tâm lý của trường nhé.';
    } finally {
      clearTimeout(timeout);
    }
  }
}
