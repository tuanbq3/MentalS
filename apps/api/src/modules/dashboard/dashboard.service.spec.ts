import { Role } from '@prisma/client';
import { DashboardService } from './dashboard.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('DashboardService', () => {
  it('suppresses counts below cohort threshold (5)', async () => {
    const prisma = {
      user: { count: jest.fn().mockResolvedValue(12) },
      appointment: { count: jest.fn().mockResolvedValue(3) },
      safetyEvent: { count: jest.fn().mockResolvedValue(0) },
    };
    const service = new DashboardService(prisma as unknown as PrismaService);

    const summary = await service.getSummary({
      userId: 'p1',
      schoolId: 'schoolA',
      role: Role.PRINCIPAL,
      username: 'principal1',
    });

    expect(summary.totalStudents).toBe(12);
    expect(summary.totalAppointments).toBeNull();
    expect(summary.totalSafetyEvents).toBe(0);
  });
});
