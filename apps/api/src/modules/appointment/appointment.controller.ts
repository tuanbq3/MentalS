import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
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
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('appointments')
export class AppointmentController {
  constructor(private readonly appointmentService: AppointmentService) {}

  @Get('availability')
  listAvailability(@CurrentUser() user: AuthUser) {
    return this.appointmentService.listOpenAvailability(user);
  }

  @Roles(Role.COUNSELOR)
  @Post('availability')
  createAvailability(
    @CurrentUser() user: AuthUser,
    @Body() dto: CreateAvailabilityDto,
  ) {
    return this.appointmentService.createAvailability(user, dto);
  }

  @Roles(Role.STUDENT)
  @Post()
  bookAppointment(
    @CurrentUser() user: AuthUser,
    @Body() dto: BookAppointmentDto,
  ) {
    return this.appointmentService.bookAppointment(user, dto);
  }

  @Roles(Role.ADMIN, Role.COUNSELOR)
  @Get('admin')
  listAllForAdmin(@CurrentUser() user: AuthUser) {
    return this.appointmentService.listAllForAdmin(user);
  }

  @Roles(Role.ADMIN, Role.COUNSELOR)
  @Post('manual-block')
  manualBlockSlot(
    @CurrentUser() user: AuthUser,
    @Body() body: { startAt: string; endAt: string; notes?: string },
  ) {
    return this.appointmentService.manualBlockSlot(user, body);
  }

  @Roles(Role.ADMIN, Role.COUNSELOR)
  @Get('reminders/today')
  getTodayReminders(@CurrentUser() user: AuthUser) {
    return this.appointmentService.getTodayReminders(user);
  }

  @Roles(Role.STUDENT, Role.COUNSELOR)
  @Get('mine')
  listMine(@CurrentUser() user: AuthUser) {
    return this.appointmentService.listMine(user);
  }

  @Roles(Role.STUDENT, Role.COUNSELOR, Role.ADMIN)
  @Patch(':id/status')
  updateStatus(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: UpdateAppointmentStatusDto,
  ) {
    return this.appointmentService.updateStatus(user, id, dto);
  }
}
