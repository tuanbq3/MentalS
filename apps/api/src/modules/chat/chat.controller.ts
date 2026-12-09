import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import {
  AuthUser,
  CurrentUser,
} from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ChatService } from './chat.service';
import { ChatRequestDto } from './dto/chat.dto';

@ApiTags('chat')
@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) { }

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
}
