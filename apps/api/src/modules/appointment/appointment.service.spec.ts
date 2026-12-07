import { ConflictException } from '@nestjs/common';
import { Role } from '@prisma/client';
import { AppointmentService } from './appointment.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('AppointmentService', () => {
  let service: AppointmentService;
  let prisma: {
    counselorAvailability: { findFirst: jest.Mock; updateMany: jest.Mock };
    appointment: { create: jest.Mock };
    appointmentEvent: { create: jest.Mock };
    notification: { create: jest.Mock };
    $transaction: jest.Mock;
  };

  beforeEach(() => {
    prisma = {
      counselorAvailability: { findFirst: jest.fn(), updateMany: jest.fn() },
      appointment: { create: jest.fn() },
      appointmentEvent: { create: jest.fn() },
      notification: { create: jest.fn() },
      $transaction: jest.fn((cb) => cb(prisma)),
    };
    service = new AppointmentService(prisma as unknown as PrismaService);
  });

  it('prevents double-booking when slot is already booked', async () => {
    prisma.counselorAvailability.findFirst.mockResolvedValue({
      id: 'slot1',
      schoolId: 'schoolA',
      counselorId: 'c1',
      isBooked: true,
    });

    await expect(
      service.bookAppointment(
        { userId: 's1', schoolId: 'schoolA', role: Role.STUDENT, username: 's1' },
        { availabilityId: 'slot1' },
      ),
    ).rejects.toThrow(ConflictException);
  });
});
