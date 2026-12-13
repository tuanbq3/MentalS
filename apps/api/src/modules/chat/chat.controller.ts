import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import {
  AuthUser,
  CurrentUser,
} from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { ChatService } from './chat.service';
import { ChatRequestDto, CreateChatExampleDto } from './dto/chat.dto';

@ApiTags('chat')
@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('anonymous')
  sendAnonymousMessage(@Body() dto: ChatRequestDto) {
    return this.chatService.sendAnonymousMessage(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post('message')
  sendMessage(@CurrentUser() user: AuthUser, @Body() dto: ChatRequestDto) {
    return this.chatService.sendMessage(user, dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.COUNSELOR)
  @Get('examples')
  listExamples(@CurrentUser() user: AuthUser) {
    return this.chatService.listExamples(user);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.COUNSELOR)
  @Post('examples')
  createExample(@CurrentUser() user: AuthUser, @Body() dto: CreateChatExampleDto) {
    return this.chatService.createExample(user, dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.COUNSELOR)
  @Delete('examples/:id')
  deleteExample(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.chatService.deleteExample(user, id);
  }
}
