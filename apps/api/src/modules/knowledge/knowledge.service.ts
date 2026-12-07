import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { KnowledgeStatus, Role } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { AuthUser } from '../../common/decorators/current-user.decorator';
import {
  CreateKnowledgeArticleDto,
  ListKnowledgeQueryDto,
  UpdateKnowledgeArticleDto,
} from './dto/knowledge.dto';

@Injectable()
export class KnowledgeService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  async listPublished(user: AuthUser, query: ListKnowledgeQueryDto) {
    return this.prisma.knowledgeArticle.findMany({
      where: {
        schoolId: user.schoolId,
        status: KnowledgeStatus.PUBLISHED,
        ...(query.category ? { category: query.category } : {}),
        ...(query.q
          ? {
              OR: [
                { title: { contains: query.q, mode: 'insensitive' } },
                { summary: { contains: query.q, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      orderBy: { publishedAt: 'desc' },
      select: {
        id: true,
        title: true,
        slug: true,
        category: true,
        summary: true,
        coverImageUrl: true,
        publishedAt: true,
        version: true,
      },
    });
  }

  async getArticleById(user: AuthUser, id: string) {
    const canViewUnpublished =
      user.role === Role.ADMIN || user.role === Role.COUNSELOR;

    const article = await this.prisma.knowledgeArticle.findFirst({
      where: {
        id,
        schoolId: user.schoolId,
        ...(canViewUnpublished ? {} : { status: KnowledgeStatus.PUBLISHED }),
      },
    });

    if (!article) {
      throw new NotFoundException('Article not found');
    }
    return article;
  }

  async getArticleBySlug(user: AuthUser, slug: string) {
    const canViewUnpublished =
      user.role === Role.ADMIN || user.role === Role.COUNSELOR;

    const article = await this.prisma.knowledgeArticle.findFirst({
      where: {
        slug,
        schoolId: user.schoolId,
        ...(canViewUnpublished ? {} : { status: KnowledgeStatus.PUBLISHED }),
      },
    });

    if (!article) {
      throw new NotFoundException('Article not found');
    }
    return article;
  }

  async listForCms(user: AuthUser) {
    return this.prisma.knowledgeArticle.findMany({
      where: { schoolId: user.schoolId },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async create(user: AuthUser, dto: CreateKnowledgeArticleDto) {
    const existing = await this.prisma.knowledgeArticle.findUnique({
      where: {
        schoolId_slug: {
          schoolId: user.schoolId,
          slug: dto.slug,
        },
      },
    });
    if (existing) {
      throw new ConflictException('Slug already exists in this school');
    }

    return this.prisma.knowledgeArticle.create({
      data: {
        schoolId: user.schoolId,
        title: dto.title,
        slug: dto.slug,
        category: dto.category,
        summary: dto.summary,
        content: dto.content,
        coverImageUrl: dto.coverImageUrl,
        status: KnowledgeStatus.DRAFT,
        authorId: user.userId,
      },
    });
  }

  async update(user: AuthUser, id: string, dto: UpdateKnowledgeArticleDto) {
    const article = await this.prisma.knowledgeArticle.findFirst({
      where: { id, schoolId: user.schoolId },
    });
    if (!article) {
      throw new NotFoundException('Article not found');
    }

    return this.prisma.knowledgeArticle.update({
      where: { id: article.id },
      data: {
        ...dto,
        version: { increment: 1 },
      },
    });
  }

  private async transition(
    user: AuthUser,
    id: string,
    expectedFrom: KnowledgeStatus,
    to: KnowledgeStatus,
    extraData: Record<string, unknown> = {},
  ) {
    const article = await this.prisma.knowledgeArticle.findFirst({
      where: { id, schoolId: user.schoolId },
    });
    if (!article) {
      throw new NotFoundException('Article not found');
    }
    if (article.status !== expectedFrom) {
      throw new BadRequestException(
        `Invalid status transition from ${article.status} to ${to}`,
      );
    }

    const updated = await this.prisma.knowledgeArticle.update({
      where: { id: article.id },
      data: {
        status: to,
        ...extraData,
      },
    });

    await this.auditService.log({
      schoolId: user.schoolId,
      actorId: user.userId,
      action: `KNOWLEDGE_${to}`,
      targetType: 'KnowledgeArticle',
      targetId: article.id,
      metadata: { from: expectedFrom, to },
    });

    return updated;
  }

  submitForReview(user: AuthUser, id: string) {
    return this.transition(user, id, KnowledgeStatus.DRAFT, KnowledgeStatus.REVIEW);
  }

  approve(user: AuthUser, id: string) {
    return this.transition(
      user,
      id,
      KnowledgeStatus.REVIEW,
      KnowledgeStatus.APPROVED,
      { approverId: user.userId },
    );
  }

  publish(user: AuthUser, id: string) {
    return this.transition(
      user,
      id,
      KnowledgeStatus.APPROVED,
      KnowledgeStatus.PUBLISHED,
      { publishedAt: new Date() },
    );
  }
}
