import { NotFoundException } from '@nestjs/common';
import { Role, SafetyState } from '@prisma/client';
import { AssessmentService } from './assessment.service';
import { PrismaService } from '../../prisma/prisma.service';
import { SafetyService } from '../safety/safety.service';
import { AuditService } from '../audit/audit.service';

describe('AssessmentService', () => {
  let service: AssessmentService;
  let prisma: {
    assessmentSession: { findFirst: jest.Mock; update: jest.Mock };
    assessmentAnswer: { createMany: jest.Mock };
    assessmentResult: { create: jest.Mock };
    $transaction: jest.Mock;
  };
  let safetyService: { recordSafetyEvent: jest.Mock };

  beforeEach(() => {
    prisma = {
      assessmentSession: { findFirst: jest.fn(), update: jest.fn() },
      assessmentAnswer: { createMany: jest.fn() },
      assessmentResult: { create: jest.fn() },
      $transaction: jest.fn((cb) => cb(prisma)),
    };
    safetyService = { recordSafetyEvent: jest.fn() };
    service = new AssessmentService(
      prisma as unknown as PrismaService,
      safetyService as unknown as SafetyService,
      { log: jest.fn() } as unknown as AuditService,
    );
  });

  it('returns 404 when submitting another student session', async () => {
    prisma.assessmentSession.findFirst.mockResolvedValue(null);

    await expect(
      service.submitSession(
        { userId: 's2', schoolId: 'schoolA', role: Role.STUDENT, username: 's2' },
        'session-of-s1',
        { answers: [{ questionId: 'q1', optionId: 'o1' }] },
      ),
    ).rejects.toThrow(NotFoundException);
  });

  it('computes deterministic score and triggers SafetyEvent on high-risk item', async () => {
    prisma.assessmentSession.findFirst.mockResolvedValue({
      id: 'sess1',
      submittedAt: null,
      version: {
        questions: [
          {
            id: 'q1',
            isHighRisk: false,
            options: [
              { id: 'o1', score: 2 },
              { id: 'o2', score: 0 },
            ],
          },
          {
            id: 'q2',
            isHighRisk: true,
            options: [
              { id: 'o3', score: 1 },
              { id: 'o4', score: 0 },
            ],
          },
        ],
      },
    });
    prisma.assessmentResult.create.mockResolvedValue({
      totalScore: 3,
      highRiskFlag: true,
      recommendation: 'Support needed',
    });

    const res = await service.submitSession(
      { userId: 's1', schoolId: 'schoolA', role: Role.STUDENT, username: 's1' },
      'sess1',
      {
        answers: [
          { questionId: 'q1', optionId: 'o1' },
          { questionId: 'q2', optionId: 'o3' },
        ],
      },
    );

    expect(res.totalScore).toBe(3);
    expect(res.highRiskFlag).toBe(true);
    expect(safetyService.recordSafetyEvent).toHaveBeenCalledWith(
      'schoolA',
      's1',
      SafetyState.URGENT,
      'ASSESSMENT',
    );
  });
});
