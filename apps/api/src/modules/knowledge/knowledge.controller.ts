import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';
import { randomUUID } from 'crypto';
import {
  AuthUser,
  CurrentUser,
} from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import {
  CreateKnowledgeArticleDto,
  ListKnowledgeQueryDto,
  UpdateKnowledgeArticleDto,
} from './dto/knowledge.dto';
import { KnowledgeService } from './knowledge.service';

@ApiTags('knowledge')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('knowledge')
export class KnowledgeController {
  constructor(private readonly knowledgeService: KnowledgeService) {}

  @Get('articles')
  listPublished(
    @CurrentUser() user: AuthUser,
    @Query() query: ListKnowledgeQueryDto,
  ) {
    return this.knowledgeService.listPublished(user, query);
  }

  @Roles(Role.ADMIN, Role.COUNSELOR)
  @Get('cms/articles')
  listForCms(@CurrentUser() user: AuthUser) {
    return this.knowledgeService.listForCms(user);
  }

  @Get('articles/slug/:slug')
  getArticleBySlug(@CurrentUser() user: AuthUser, @Param('slug') slug: string) {
    return this.knowledgeService.getArticleBySlug(user, slug);
  }

  @Get('articles/:id')
  getArticle(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.knowledgeService.getArticleById(user, id);
  }

  @Roles(Role.ADMIN, Role.COUNSELOR)
  @Post('cms/articles')
  create(
    @CurrentUser() user: AuthUser,
    @Body() dto: CreateKnowledgeArticleDto,
  ) {
    return this.knowledgeService.create(user, dto);
  }

  @Roles(Role.ADMIN, Role.COUNSELOR)
  @Patch('cms/articles/:id')
  update(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: UpdateKnowledgeArticleDto,
  ) {
    return this.knowledgeService.update(user, id, dto);
  }

  @Roles(Role.ADMIN, Role.COUNSELOR)
  @Post('cms/articles/:id/submit')
  submitForReview(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.knowledgeService.submitForReview(user, id);
  }

  @Roles(Role.ADMIN, Role.COUNSELOR)
  @Post('cms/articles/:id/approve')
  approve(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.knowledgeService.approve(user, id);
  }

  @Roles(Role.ADMIN)
  @Post('cms/articles/:id/publish')
  publish(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.knowledgeService.publish(user, id);
  }

  @Roles(Role.ADMIN, Role.COUNSELOR)
  @Post('cms/upload-image')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  uploadImage(
    @UploadedFile()
    file?: { mimetype: string; originalname: string; buffer: Buffer },
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.mimetype)) {
      throw new BadRequestException('Only JPEG, PNG, and WEBP images are allowed');
    }

    const uploadsDir = path.join(process.cwd(), 'uploads');
    fs.mkdirSync(uploadsDir, { recursive: true });
    const ext = path.extname(file.originalname) || '.png';
    const filename = `${randomUUID()}${ext}`;
    fs.writeFileSync(path.join(uploadsDir, filename), file.buffer);

    return { url: `/uploads/${filename}` };
  }
}
