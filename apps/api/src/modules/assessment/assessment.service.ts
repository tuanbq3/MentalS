import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { SafetyState } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { AuthUser } from '../../common/decorators/current-user.decorator';
import { SafetyService } from '../safety/safety.service';
import {
  CreateAssessmentDto,
  StartAssessmentDto,
  SubmitAssessmentDto,
  UpdateAssessmentDto,
} from './dto/assessment.dto';

@Injectable()
export class AssessmentService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly safetyService: SafetyService,
    private readonly auditService: AuditService,
  ) {}

  async listAvailable(user: AuthUser) {
    return this.prisma.assessmentDefinition.findMany({
      where: {
        schoolId: user.schoolId,
        isActive: true,
      },
      include: {
        versions: {
          where: { isPublished: true },
          orderBy: { versionNumber: 'desc' },
          take: 1,
          select: {
            id: true,
            versionNumber: true,
            language: true,
            instructions: true,
          },
        },
      },
    });
  }

  async startSession(user: AuthUser, dto: StartAssessmentDto) {
    const version = await this.prisma.assessmentVersion.findFirst({
      where: {
        id: dto.versionId,
        isPublished: true,
        definition: {
          schoolId: user.schoolId,
          isActive: true,
        },
      },
      include: {
        questions: {
          orderBy: { orderIndex: 'asc' },
          include: {
            options: {
              orderBy: { orderIndex: 'asc' },
              select: { id: true, label: true, orderIndex: true },
            },
          },
        },
      },
    });

    if (!version) {
      throw new NotFoundException('Assessment version not found');
    }

    const session = await this.prisma.assessmentSession.create({
      data: {
        schoolId: user.schoolId,
        studentId: user.userId,
        versionId: version.id,
      },
    });

    return {
      sessionId: session.id,
      instructions: version.instructions,
      questions: version.questions,
    };
  }

  async submitSession(
    user: AuthUser,
    sessionId: string,
    dto: SubmitAssessmentDto,
  ) {
    const session = await this.prisma.assessmentSession.findFirst({
      where: {
        id: sessionId,
        schoolId: user.schoolId,
        studentId: user.userId,
      },
      include: {
        version: {
          include: {
            questions: {
              include: { options: true },
            },
          },
        },
      },
    });

    if (!session) {
      throw new NotFoundException('Assessment session not found');
    }
    if (session.submittedAt) {
      throw new BadRequestException('Assessment session already submitted');
    }

    const questionMap = new Map(
      session.version.questions.map((q) => [q.id, q]),
    );

    let totalScore = 0;
    let highRiskFlag = false;

    const answerCreates: Array<{
      sessionId: string;
      questionId: string;
      optionId: string;
    }> = [];

    for (const item of dto.answers) {
      const question = questionMap.get(item.questionId);
      if (!question) {
        throw new BadRequestException(`Invalid questionId: ${item.questionId}`);
      }
      const option = question.options.find((o) => o.id === item.optionId);
      if (!option) {
        throw new BadRequestException(`Invalid optionId: ${item.optionId}`);
      }

      totalScore += option.score;
      if (question.isHighRisk && option.score > 0) {
        highRiskFlag = true;
      }

      answerCreates.push({
        sessionId: session.id,
        questionId: question.id,
        optionId: option.id,
      });
    }

    const recommendation = highRiskFlag
      ? 'Kết quả cho thấy bạn có dấu hiệu cần được hỗ trợ sớm. Hãy liên hệ chuyên viên tâm lý học đường hoặc người lớn đáng tin cậy.'
      : totalScore >= 10
        ? 'Mức độ căng thẳng hiện tại khá cao. Bạn nên trao đổi thêm với chuyên viên tâm lý học đường.'
        : 'Cảm ơn bạn đã hoàn thành thang đo. Bạn có thể tham khảo thêm bài viết trong Thư viện kiến thức.';

    const result = await this.prisma.$transaction(async (tx) => {
      await tx.assessmentAnswer.createMany({ data: answerCreates });
      await tx.assessmentSession.update({
        where: { id: session.id },
        data: { submittedAt: new Date() },
      });
      return tx.assessmentResult.create({
        data: {
          sessionId: session.id,
          totalScore,
          highRiskFlag,
          recommendation,
        },
      });
    });

    if (highRiskFlag) {
      await this.safetyService.recordSafetyEvent(
        user.schoolId,
        user.userId,
        SafetyState.URGENT,
        'ASSESSMENT',
      );
    }

    return {
      sessionId: session.id,
      totalScore: result.totalScore,
      highRiskFlag: result.highRiskFlag,
      recommendation: result.recommendation,
      disclaimer:
        'Kết quả này chỉ mang tính tham khảo sàng lọc ban đầu, không phải chẩn đoán y khoa.',
    };
  }

  async listAllForAdmin(user: AuthUser) {
    return this.prisma.assessmentDefinition.findMany({
      where: { schoolId: user.schoolId },
      orderBy: { createdAt: 'desc' },
      include: {
        versions: {
          orderBy: { versionNumber: 'desc' },
          take: 1,
          select: {
            id: true,
            versionNumber: true,
            isPublished: true,
            _count: { select: { questions: true, sessions: true } },
          },
        },
      },
    });
  }

  async createDefinition(user: AuthUser, dto: CreateAssessmentDto) {
    const existing = await this.prisma.assessmentDefinition.findUnique({
      where: { schoolId_code: { schoolId: user.schoolId, code: dto.code } },
    });
    if (existing) {
      throw new ConflictException('Assessment code already exists in this school');
    }

    const created = await this.prisma.assessmentDefinition.create({
      data: {
        schoolId: user.schoolId,
        code: dto.code,
        title: dto.title,
        description: dto.description,
        isActive: true,
        versions: {
          create: {
            versionNumber: 1,
            language: 'vi',
            instructions: dto.instructions ?? 'Chọn đáp án phù hợp nhất với bạn.',
            isPublished: true,
          },
        },
      },
    });

    await this.auditService.log({
      schoolId: user.schoolId,
      actorId: user.userId,
      action: 'ASSESSMENT_CREATED',
      targetType: 'AssessmentDefinition',
      targetId: created.id,
      metadata: { code: created.code },
    });

    return created;
  }

  async updateDefinition(user: AuthUser, id: string, dto: UpdateAssessmentDto) {
    const existing = await this.prisma.assessmentDefinition.findFirst({
      where: { id, schoolId: user.schoolId },
    });
    if (!existing) {
      throw new NotFoundException('Assessment not found');
    }

    const updated = await this.prisma.assessmentDefinition.update({
      where: { id: existing.id },
      data: dto,
    });

    await this.auditService.log({
      schoolId: user.schoolId,
      actorId: user.userId,
      action: 'ASSESSMENT_UPDATED',
      targetType: 'AssessmentDefinition',
      targetId: updated.id,
      metadata: { isActive: updated.isActive },
    });

    return updated;
  }
}
