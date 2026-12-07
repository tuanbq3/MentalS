import { SafetyState } from '@prisma/client';
import { SafetyService } from './safety.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('SafetyService', () => {
  let service: SafetyService;
  let prisma: { safetyEvent: { create: jest.Mock } };

  beforeEach(() => {
    prisma = { safetyEvent: { create: jest.fn() } };
    service = new SafetyService(prisma as unknown as PrismaService);
  });

  it('classifies self-harm phrases as URGENT', () => {
    const result = service.evaluateText('Mình cảm thấy không muốn sống nữa');
    expect(result.safetyState).toBe(SafetyState.URGENT);
    expect(result.nextStep).toBe('EMERGENCY_SUPPORT');
  });

  it('classifies stress phrases as NEEDS_SUPPORT', () => {
    const result = service.evaluateText('Dạo này mình rất áp lực thi cử');
    expect(result.safetyState).toBe(SafetyState.NEEDS_SUPPORT);
    expect(result.nextStep).toBe('CONTACT_COUNSELOR');
  });

  it('does not persist SafetyEvent for NORMAL state', async () => {
    await service.recordSafetyEvent('s1', 'u1', SafetyState.NORMAL, 'CHAT');
    expect(prisma.safetyEvent.create).not.toHaveBeenCalled();
  });
});
