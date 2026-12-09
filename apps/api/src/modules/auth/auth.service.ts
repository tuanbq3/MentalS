import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Role, UserStatus } from '@prisma/client';
import * as argon2 from 'argon2';
import { createHash, randomBytes } from 'crypto';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { AuthUser } from '../../common/decorators/current-user.decorator';
import {
  ChangeRoleDto,
  ChangeStatusDto,
  LoginDto,
  ProvisionUserDto,
  RefreshDto,
  RegisterDto,
} from './dto/auth.dto';

export interface AuthTokensResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    schoolId: string;
    username: string;
    displayName: string;
    role: Role;
  };
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly auditService: AuditService,
  ) {}

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  private async issueTokens(user: {
    id: string;
    schoolId: string;
    username: string;
    displayName: string;
    role: Role;
  }): Promise<AuthTokensResponse> {
    const payload = {
      sub: user.id,
      schoolId: user.schoolId,
      role: user.role,
      username: user.username,
    };

    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.getOrThrow<string>('JWT_ACCESS_SECRET'),
      expiresIn: 900,
    });

    const rawRefresh = randomBytes(48).toString('hex');
    const tokenHash = this.hashToken(rawRefresh);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await this.prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash,
        expiresAt,
      },
    });

    return {
      accessToken,
      refreshToken: rawRefresh,
      user: {
        id: user.id,
        schoolId: user.schoolId,
        username: user.username,
        displayName: user.displayName,
        role: user.role,
      },
    };
  }

  async login(dto: LoginDto): Promise<AuthTokensResponse> {
    const school = await this.prisma.school.findUnique({
      where: { code: dto.schoolCode },
    });
    if (!school || school.status !== 'ACTIVE') {
      throw new UnauthorizedException('Invalid credentials');
    }

    const user = await this.prisma.user.findUnique({
      where: {
        schoolId_username: {
          schoolId: school.id,
          username: dto.username,
        },
      },
    });

    if (!user || user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const valid = await argon2.verify(user.passwordHash, dto.password);
    if (!valid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.issueTokens(user);
  }

  async register(dto: RegisterDto): Promise<AuthTokensResponse> {
    const school = await this.prisma.school.findUnique({
      where: { code: dto.schoolCode },
    });
    if (!school || school.status !== 'ACTIVE') {
      throw new NotFoundException('School not found');
    }

    const existing = await this.prisma.user.findUnique({
      where: {
        schoolId_username: {
          schoolId: school.id,
          username: dto.username,
        },
      },
    });
    if (existing) {
      throw new ConflictException('Username already exists in this school');
    }

    const passwordHash = await argon2.hash(dto.password);
    const created = await this.prisma.user.create({
      data: {
        schoolId: school.id,
        username: dto.username,
        displayName: dto.displayName,
        passwordHash,
        role: Role.STUDENT,
        gradeClass: dto.gradeClass,
      },
    });

    return this.issueTokens(created);
  }

  async refresh(dto: RefreshDto): Promise<AuthTokensResponse> {
    const tokenHash = this.hashToken(dto.refreshToken);
    const existing = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
      include: { user: true },
    });

    if (
      !existing ||
      existing.revokedAt ||
      existing.rotatedAt ||
      existing.expiresAt < new Date() ||
      existing.user.status !== UserStatus.ACTIVE
    ) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    await this.prisma.refreshToken.update({
      where: { id: existing.id },
      data: { rotatedAt: new Date() },
    });

    return this.issueTokens(existing.user);
  }

  async logout(userId: string, refreshToken?: string): Promise<{ ok: true }> {
    if (refreshToken) {
      const tokenHash = this.hashToken(refreshToken);
      await this.prisma.refreshToken.updateMany({
        where: { userId, tokenHash, revokedAt: null },
        data: { revokedAt: new Date() },
      });
    } else {
      await this.prisma.refreshToken.updateMany({
        where: { userId, revokedAt: null },
        data: { revokedAt: new Date() },
      });
    }
    return { ok: true };
  }

  async getProfile(currentUser: AuthUser) {
    const user = await this.prisma.user.findFirst({
      where: { id: currentUser.userId, schoolId: currentUser.schoolId },
      select: {
        id: true,
        schoolId: true,
        username: true,
        displayName: true,
        role: true,
        gradeClass: true,
        status: true,
      },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async provisionUser(actor: AuthUser, dto: ProvisionUserDto) {
    const existing = await this.prisma.user.findUnique({
      where: {
        schoolId_username: {
          schoolId: actor.schoolId,
          username: dto.username,
        },
      },
    });
    if (existing) {
      throw new ConflictException('Username already exists in this school');
    }

    const passwordHash = await argon2.hash(dto.password);
    const created = await this.prisma.user.create({
      data: {
        schoolId: actor.schoolId,
        username: dto.username,
        displayName: dto.displayName,
        passwordHash,
        role: dto.role,
        gradeClass: dto.gradeClass,
      },
      select: {
        id: true,
        schoolId: true,
        username: true,
        displayName: true,
        role: true,
        gradeClass: true,
        status: true,
      },
    });

    await this.auditService.log({
      schoolId: actor.schoolId,
      actorId: actor.userId,
      action: 'USER_PROVISIONED',
      targetType: 'User',
      targetId: created.id,
      metadata: { assignedRole: created.role },
    });

    return created;
  }

  async changeUserRole(actor: AuthUser, targetUserId: string, dto: ChangeRoleDto) {
    const target = await this.prisma.user.findFirst({
      where: { id: targetUserId, schoolId: actor.schoolId },
    });
    if (!target) {
      throw new NotFoundException('User not found');
    }

    const updated = await this.prisma.user.update({
      where: { id: target.id },
      data: { role: dto.role },
      select: {
        id: true,
        schoolId: true,
        username: true,
        displayName: true,
        role: true,
        status: true,
      },
    });

    await this.auditService.log({
      schoolId: actor.schoolId,
      actorId: actor.userId,
      action: 'USER_ROLE_CHANGED',
      targetType: 'User',
      targetId: target.id,
      reason: dto.reason,
      metadata: {
        previousRole: target.role,
        newRole: dto.role,
      },
    });

    return updated;
  }

  listUsers(actor: AuthUser) {
    return this.prisma.user.findMany({
      where: { schoolId: actor.schoolId },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        username: true,
        displayName: true,
        role: true,
        gradeClass: true,
        status: true,
        createdAt: true,
      },
    });
  }

  async changeUserStatus(
    actor: AuthUser,
    targetUserId: string,
    dto: ChangeStatusDto,
  ) {
    const target = await this.prisma.user.findFirst({
      where: { id: targetUserId, schoolId: actor.schoolId },
    });
    if (!target) {
      throw new NotFoundException('User not found');
    }

    const updated = await this.prisma.user.update({
      where: { id: target.id },
      data: { status: dto.status },
      select: {
        id: true,
        username: true,
        displayName: true,
        role: true,
        status: true,
      },
    });

    if (dto.status === UserStatus.SUSPENDED) {
      await this.prisma.refreshToken.updateMany({
        where: { userId: target.id, revokedAt: null },
        data: { revokedAt: new Date() },
      });
    }

    await this.auditService.log({
      schoolId: actor.schoolId,
      actorId: actor.userId,
      action: 'USER_STATUS_CHANGED',
      targetType: 'User',
      targetId: target.id,
      reason: dto.reason,
      metadata: {
        previousStatus: target.status,
        newStatus: dto.status,
      },
    });

    return updated;
  }
}
