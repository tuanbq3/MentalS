import {
  Body,
  Controller,
  Get,
  MessageEvent,
  Param,
  Patch,
  Post,
  Query,
  Sse,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Observable } from 'rxjs';
import {
  AuthUser,
  CurrentUser,
} from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { AppointmentService } from './appointment.service';
import {
  BookAppointmentDto,
  CreateAvailabilityDto,
  UpdateAppointmentStatusDto,
} from './dto/appointment.dto';

@ApiTags('appointments')
@Controller('appointments')
export class AppointmentController {
  constructor(
    private readonly appointmentService: AppointmentService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  @Sse('notifications/stream')
  streamNotifications(@Query('token') token?: string): Observable<MessageEvent> {
    if (!token) throw new UnauthorizedException('Missing token');
    try {
      const payload = this.jwtService.verify<{ schoolId: string; role: Role }>(
        token,
        { secret: this.configService.getOrThrow<string>('JWT_ACCESS_SECRET') },
      );
      if (payload.role !== Role.COUNSELOR) {
        throw new UnauthorizedException('Insufficient role');
      }
      return this.appointmentService.getNotificationStream(payload.schoolId);
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Get('availability')
  listAvailability(@CurrentUser() user: AuthUser) {
    return this.appointmentService.listOpenAvailability(user);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.COUNSELOR, Role.ADMIN)
  @Post('availability')
  createAvailability(
    @CurrentUser() user: AuthUser,
    @Body() dto: CreateAvailabilityDto,
  ) {
    return this.appointmentService.createAvailability(user, dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.STUDENT)
  @Post()
  bookAppointment(
    @CurrentUser() user: AuthUser,
    @Body() dto: BookAppointmentDto,
  ) {
    return this.appointmentService.bookAppointment(user, dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.COUNSELOR)
  @Get('admin')
  listAllForAdmin(@CurrentUser() user: AuthUser) {
    return this.appointmentService.listAllForAdmin(user);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.COUNSELOR)
  @Post('manual-block')
  manualBlockSlot(
    @CurrentUser() user: AuthUser,
    @Body() body: { startAt: string; endAt: string; notes?: string },
  ) {
    return this.appointmentService.manualBlockSlot(user, body);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.COUNSELOR)
  @Get('reminders/today')
  getTodayReminders(@CurrentUser() user: AuthUser) {
    return this.appointmentService.getTodayReminders(user);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.COUNSELOR)
  @Get('notifications')
  listNotifications(@CurrentUser() user: AuthUser) {
    return this.appointmentService.listNotifications(user);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.STUDENT, Role.COUNSELOR)
  @Get('mine')
  listMine(@CurrentUser() user: AuthUser) {
    return this.appointmentService.listMine(user);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.STUDENT, Role.COUNSELOR)
  @Patch(':id/status')
  updateStatus(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: UpdateAppointmentStatusDto,
  ) {
    return this.appointmentService.updateStatus(user, id, dto);
  }
}
