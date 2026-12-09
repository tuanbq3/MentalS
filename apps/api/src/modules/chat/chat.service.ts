import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SafetyState } from '@prisma/client';
import { AuthUser } from '../../common/decorators/current-user.decorator';
import { SafetyService } from '../safety/safety.service';
import { ChatRequestDto, ChatResponseDto } from './dto/chat.dto';

@Injectable()
export class ChatService {
  constructor(
    private readonly safetyService: SafetyService,
    private readonly configService: ConfigService,
  ) {}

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
    let replyText =
      'Cảm ơn bạn đã chia sẻ. Mình luôn sẵn sàng lắng nghe. Nếu bạn muốn, bạn có thể xem thêm các bài viết trong Thư viện kiến thức hoặc đặt lịch trao đổi với chuyên viên tâm lý của trường.';

    if (apiKey) {
      replyText = await this.callTokenHarbor(apiKey, dto);
    } else if (geminiKey) {
      replyText = await this.callGemini(geminiKey, dto.message);
    }

    return {
      message: replyText,
      safetyState: triage.safetyState,
      knowledgeReferences: [],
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
    let replyText =
      'Cảm ơn bạn đã chia sẻ. Mình luôn sẵn sàng lắng nghe.';

    if (apiKey) {
      replyText = await this.callTokenHarbor(apiKey, dto);
    } else if (geminiKey) {
      replyText = await this.callGemini(geminiKey, dto.message);
    }

    return {
      message: replyText,
      safetyState: triage.safetyState,
      knowledgeReferences: [],
      nextStep: triage.nextStep,
    };
  }

  private async callTokenHarbor(
    apiKey: string,
    dto: ChatRequestDto,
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

    const messages = [
      {
        role: 'system',
        content:
          'Bạn là trợ lý hỗ trợ sức khỏe tinh thần học đường. Trả lời đồng cảm, ngắn gọn, ấm áp bằng tiếng Việt. Không chẩn đoán bệnh, không kê đơn, không thay thế chuyên viên tâm lý.',
      },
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
