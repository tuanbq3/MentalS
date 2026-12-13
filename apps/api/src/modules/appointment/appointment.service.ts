import {
  BadRequestException,
  ConflictException,
  Injectable,
  MessageEvent,
  NotFoundException,
} from '@nestjs/common';
import { AppointmentStatus, Role } from '@prisma/client';
import { Observable, Subject, filter, map } from 'rxjs';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthUser } from '../../common/decorators/current-user.decorator';
import {
  BookAppointmentDto,
  CreateAvailabilityDto,
  UpdateAppointmentStatusDto,
} from './dto/appointment.dto';

@Injectable()
export class AppointmentService {
  private readonly notification$ = new Subject<{
    schoolId: string;
    templateCode: string;
    createdAt: string;
  }>();

  constructor(private readonly prisma: PrismaService) {}

  getNotificationStream(schoolId: string): Observable<MessageEvent> {
    return this.notification$.asObservable().pipe(
      filter((ev) => ev.schoolId === schoolId),
      map((ev) => ({ data: ev })),
    );
  }

  listOpenAvailability(user: AuthUser) {
    return this.prisma.counselorAvailability.findMany({
      where: {
        schoolId: user.schoolId,
        startAt: { gte: new Date() },
      },
      orderBy: { startAt: 'asc' },
      include: {
        counselor: {
          select: { id: true, displayName: true },
        },
      },
    });
  }

  createAvailability(user: AuthUser, dto: CreateAvailabilityDto) {
    const startAt = new Date(dto.startAt);
    const endAt = new Date(dto.endAt);
    if (endAt <= startAt) {
      throw new BadRequestException('endAt must be after startAt');
    }

    return this.prisma.counselorAvailability.create({
      data: {
        schoolId: user.schoolId,
        counselorId: user.userId,
        startAt,
        endAt,
        timezone: dto.timezone ?? 'Asia/Ho_Chi_Minh',
      },
    });
  }

  async bookAppointment(user: AuthUser, dto: BookAppointmentDto) {
    return this.prisma.$transaction(async (tx) => {
      const slot = await tx.counselorAvailability.findFirst({
        where: {
          id: dto.availabilityId,
          schoolId: user.schoolId,
        },
      });

      if (!slot) {
        throw new NotFoundException('Availability slot not found');
      }
      if (slot.isBooked) {
        throw new ConflictException('Slot is already booked');
      }

      const updatedSlot = await tx.counselorAvailability.updateMany({
        where: { id: slot.id, isBooked: false },
        data: { isBooked: true },
      });

      if (updatedSlot.count === 0) {
        throw new ConflictException('Slot is already booked');
      }

      const appointment = await tx.appointment.create({
        data: {
          schoolId: user.schoolId,
          studentId: user.userId,
          counselorId: slot.counselorId,
          availabilityId: slot.id,
          status: AppointmentStatus.PENDING,
        },
      });

      await tx.appointmentEvent.create({
        data: {
          appointmentId: appointment.id,
          actorId: user.userId,
          fromStatus: null,
          toStatus: AppointmentStatus.PENDING,
        },
      });

      await tx.notification.create({
        data: {
          schoolId: user.schoolId,
          recipientId: slot.counselorId,
          templateCode: 'APPOINTMENT_REQUESTED',
        },
      });

      this.notification$.next({
        schoolId: user.schoolId,
        templateCode: 'APPOINTMENT_REQUESTED',
        createdAt: new Date().toISOString(),
      });

      return appointment;
    });
  }

  listAllForAdmin(user: AuthUser) {
    return this.prisma.appointment.findMany({
      where: { schoolId: user.schoolId },
      orderBy: { createdAt: 'desc' },
      include: {
        availability: true,
        counselor: { select: { id: true, displayName: true } },
        student: { select: { id: true, displayName: true } },
      },
    });
  }

  async manualBlockSlot(
    user: AuthUser,
    input: { startAt: string; endAt: string; notes?: string },
  ) {
    const startAt = new Date(input.startAt);
    const endAt = new Date(input.endAt);
    if (endAt <= startAt) {
      throw new BadRequestException('endAt must be after startAt');
    }

    return this.prisma.$transaction(async (tx) => {
      const slot = await tx.counselorAvailability.create({
        data: {
          schoolId: user.schoolId,
          counselorId: user.userId,
          startAt,
          endAt,
          isBooked: true,
        },
      });

      return tx.appointment.create({
        data: {
          schoolId: user.schoolId,
          studentId: user.userId,
          counselorId: user.userId,
          availabilityId: slot.id,
          status: AppointmentStatus.CONFIRMED,
          isManualBlock: true,
          source: 'MANUAL',
          notes: input.notes,
        },
      });
    });
  }

  async getTodayReminders(user: AuthUser) {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    return this.prisma.appointment.findMany({
      where: {
        schoolId: user.schoolId,
        status: { in: [AppointmentStatus.PENDING, AppointmentStatus.CONFIRMED] },
        availability: {
          startAt: { gte: startOfDay, lte: endOfDay },
        },
      },
      include: {
        availability: true,
        student: { select: { displayName: true } },
        counselor: { select: { displayName: true } },
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  listNotifications(user: AuthUser) {
    return this.prisma.notification.findMany({
      where: {
        schoolId: user.schoolId,
        ...(user.role === Role.ADMIN ? {} : { recipientId: user.userId }),
      },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
  }

  listMine(user: AuthUser) {
    return this.prisma.appointment.findMany({
      where: {
        schoolId: user.schoolId,
        ...(user.role === Role.STUDENT
          ? { studentId: user.userId }
          : { counselorId: user.userId }),
      },
      orderBy: { createdAt: 'desc' },
      include: {
        availability: true,
        counselor: { select: { id: true, displayName: true } },
        student: { select: { id: true, displayName: true } },
      },
    });
  }

  async updateStatus(
    user: AuthUser,
    id: string,
    dto: UpdateAppointmentStatusDto,
  ) {
    const appointment = await this.prisma.appointment.findFirst({
      where: {
        id,
        schoolId: user.schoolId,
        ...(user.role === Role.STUDENT
          ? { studentId: user.userId }
          : user.role === Role.ADMIN
            ? {}
            : { counselorId: user.userId }),
      },
    });

    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }

    if (
      user.role === Role.STUDENT &&
      dto.status !== AppointmentStatus.CANCELLED
    ) {
      throw new BadRequestException('Students can only cancel appointments');
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.appointment.update({
        where: { id: appointment.id },
        data: { status: dto.status },
      });

      await tx.appointmentEvent.create({
        data: {
          appointmentId: appointment.id,
          actorId: user.userId,
          fromStatus: appointment.status,
          toStatus: dto.status,
        },
      });

      await tx.notification.create({
        data: {
          schoolId: user.schoolId,
          recipientId:
            user.role === Role.STUDENT
              ? appointment.counselorId
              : appointment.studentId,
          templateCode: `APPOINTMENT_${dto.status}`,
        },
      });

      this.notification$.next({
        schoolId: user.schoolId,
        templateCode: `APPOINTMENT_${dto.status}`,
        createdAt: new Date().toISOString(),
      });

      return updated;
    });
  }
}
