import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AppointmentController } from './appointment.controller';
import { AppointmentService } from './appointment.service';

@Module({
  imports: [JwtModule.register({})],
  controllers: [AppointmentController],
  providers: [AppointmentService],
})
export class AppointmentModule {}
