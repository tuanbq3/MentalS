import { BadRequestException, NotFoundException } from '@nestjs/common';
import { KnowledgeStatus, Role } from '@prisma/client';
import { KnowledgeService } from './knowledge.service';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

describe('KnowledgeService', () => {
  let service: KnowledgeService;
  let prisma: {
    knowledgeArticle: {
      findMany: jest.Mock;
      findFirst: jest.Mock;
      findUnique: jest.Mock;
      create: jest.Mock;
      update: jest.Mock;
    };
  };
  let auditService: { log: jest.Mock };

  beforeEach(() => {
    prisma = {
      knowledgeArticle: {
        findMany: jest.fn(),
        findFirst: jest.fn(),
        findUnique: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
      },
    };
    auditService = { log: jest.fn() };
    service = new KnowledgeService(
      prisma as unknown as PrismaService,
      auditService as unknown as AuditService,
    );
  });

  it('scopes student article lookup to PUBLISHED and current school', async () => {
    prisma.knowledgeArticle.findFirst.mockResolvedValue(null);

    await expect(
      service.getArticleById(
        { userId: 's1', schoolId: 'schoolA', role: Role.STUDENT, username: 's1' },
        'draft-article-id',
      ),
    ).rejects.toThrow(NotFoundException);

    expect(prisma.knowledgeArticle.findFirst).toHaveBeenCalledWith({
      where: {
        id: 'draft-article-id',
        schoolId: 'schoolA',
        status: KnowledgeStatus.PUBLISHED,
      },
    });
  });

  it('rejects publishing directly from DRAFT without REVIEW/APPROVED', async () => {
    prisma.knowledgeArticle.findFirst.mockResolvedValue({
      id: 'a1',
      schoolId: 'schoolA',
      status: KnowledgeStatus.DRAFT,
    });

    await expect(
      service.publish(
        { userId: 'admin1', schoolId: 'schoolA', role: Role.ADMIN, username: 'admin1' },
        'a1',
      ),
    ).rejects.toThrow(BadRequestException);
  });

  it('transitions APPROVED -> PUBLISHED and logs audit', async () => {
    prisma.knowledgeArticle.findFirst.mockResolvedValue({
      id: 'a1',
      schoolId: 'schoolA',
      status: KnowledgeStatus.APPROVED,
    });
    prisma.knowledgeArticle.update.mockResolvedValue({
      id: 'a1',
      status: KnowledgeStatus.PUBLISHED,
    });

    const updated = await service.publish(
      { userId: 'admin1', schoolId: 'schoolA', role: Role.ADMIN, username: 'admin1' },
      'a1',
    );

    expect(updated.status).toBe(KnowledgeStatus.PUBLISHED);
    expect(auditService.log).toHaveBeenCalledWith(
      expect.objectContaining({
        action: 'KNOWLEDGE_PUBLISHED',
        targetId: 'a1',
      }),
    );
  });
});
