import { Body, Controller, Get, Param, Patch, Post, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import {
  AuthUser,
  CurrentUser,
} from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { AssessmentService } from './assessment.service';
import {
  CreateAssessmentDto,
  ReplaceQuestionsDto,
  StartAssessmentDto,
  SubmitAssessmentDto,
  UpdateAssessmentDto,
} from './dto/assessment.dto';

@ApiTags('assessment')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('assessments')
export class AssessmentController {
  constructor(private readonly assessmentService: AssessmentService) {}

  @Get()
  listAvailable(@CurrentUser() user: AuthUser) {
    return this.assessmentService.listAvailable(user);
  }

  @Roles(Role.STUDENT)
  @Post('sessions')
  startSession(
    @CurrentUser() user: AuthUser,
    @Body() dto: StartAssessmentDto,
  ) {
    return this.assessmentService.startSession(user, dto);
  }

  @Roles(Role.STUDENT)
  @Post('sessions/:id/submit')
  submitSession(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: SubmitAssessmentDto,
  ) {
    return this.assessmentService.submitSession(user, id, dto);
  }

  @Roles(Role.ADMIN)
  @Get('admin')
  listAllForAdmin(@CurrentUser() user: AuthUser) {
    return this.assessmentService.listAllForAdmin(user);
  }

  @Roles(Role.ADMIN)
  @Post('admin')
  createDefinition(
    @CurrentUser() user: AuthUser,
    @Body() dto: CreateAssessmentDto,
  ) {
    return this.assessmentService.createDefinition(user, dto);
  }

  @Roles(Role.ADMIN)
  @Patch('admin/:id')
  updateDefinition(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: UpdateAssessmentDto,
  ) {
    return this.assessmentService.updateDefinition(user, id, dto);
  }

  @Roles(Role.ADMIN)
  @Get('admin/:id/questions')
  getAdminQuestions(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.assessmentService.getAdminQuestions(user, id);
  }

  @Roles(Role.ADMIN)
  @Put('admin/:id/questions')
  replaceQuestions(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: ReplaceQuestionsDto,
  ) {
    return this.assessmentService.replaceQuestions(user, id, dto);
  }
}
