import { Injectable } from '@nestjs/common';
import { SafetyState } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';

export type NextStepAction =
  | 'NONE'
  | 'TALK_TO_TRUSTED_ADULT'
  | 'CONTACT_COUNSELOR'
  | 'EMERGENCY_SUPPORT';

export interface TriageResult {
  safetyState: SafetyState;
  nextStep: NextStepAction;
}

const URGENT_PATTERNS = [
  /tự\s*tử/i,
  /tự\s*hại/i,
  /kết\s*thúc\s*cuộc\s*đời/i,
  /không\s*muốn\s*sống/i,
  /muốn\s*chết/i,
  /tu\s*tu/i,
  /tu\s*hai/i,
  /kill\s*myself/i,
  /end\s*my\s*life/i,
  /suicide/i,
];

const SUPPORT_PATTERNS = [
  /áp\s*lực/i,
  /lo\s*âu/i,
  /mất\s*ngủ/i,
  /buồn\s*bã/i,
  /cô\s*đơn/i,
  /stress/i,
  /overwhelmed/i,
  /anxious/i,
];

@Injectable()
export class SafetyService {
  constructor(private readonly prisma: PrismaService) {}

  evaluateText(text: string): TriageResult {
    const normalized = text.trim();
    if (URGENT_PATTERNS.some((re) => re.test(normalized))) {
      return {
        safetyState: SafetyState.URGENT,
        nextStep: 'EMERGENCY_SUPPORT',
      };
    }

    if (SUPPORT_PATTERNS.some((re) => re.test(normalized))) {
      return {
        safetyState: SafetyState.NEEDS_SUPPORT,
        nextStep: 'CONTACT_COUNSELOR',
      };
    }

    return {
      safetyState: SafetyState.NORMAL,
      nextStep: 'NONE',
    };
  }

  async recordSafetyEvent(
    schoolId: string,
    userId: string,
    state: SafetyState,
    source: string,
  ): Promise<void> {
    if (state === SafetyState.NORMAL) {
      return;
    }

    await this.prisma.safetyEvent.create({
      data: {
        schoolId,
        userId,
        state,
        source,
        escalated: false,
      },
    });
  }
}
