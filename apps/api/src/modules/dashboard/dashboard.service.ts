import { Injectable } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthUser } from '../../common/decorators/current-user.decorator';

const MIN_COHORT_THRESHOLD = 5;

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  private suppressSmallCount(count: number): number | null {
    return count > 0 && count < MIN_COHORT_THRESHOLD ? null : count;
  }

  async getSummary(user: AuthUser) {
    const [totalStudents, totalAppointments, totalSafetyEvents] =
      await Promise.all([
        this.prisma.user.count({
          where: { schoolId: user.schoolId, role: Role.STUDENT },
        }),
        this.prisma.appointment.count({
          where: { schoolId: user.schoolId },
        }),
        this.prisma.safetyEvent.count({
          where: { schoolId: user.schoolId },
        }),
      ]);

    return {
      schoolId: user.schoolId,
      minCohortThreshold: MIN_COHORT_THRESHOLD,
      totalStudents: this.suppressSmallCount(totalStudents),
      totalAppointments: this.suppressSmallCount(totalAppointments),
      totalSafetyEvents: this.suppressSmallCount(totalSafetyEvents),
    };
  }
}
