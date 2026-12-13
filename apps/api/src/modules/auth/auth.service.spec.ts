import { NotFoundException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Role, UserStatus } from '@prisma/client';
import { AuthService } from './auth.service';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

describe('AuthService', () => {
  let service: AuthService;
  let prisma: {
    school: { findUnique: jest.Mock };
    user: { findUnique: jest.Mock; findFirst: jest.Mock; update: jest.Mock; create: jest.Mock };
    refreshToken: { create: jest.Mock; findUnique: jest.Mock; update: jest.Mock; updateMany: jest.Mock };
  };
  let auditService: { log: jest.Mock };

  beforeEach(() => {
    prisma = {
      school: { findUnique: jest.fn() },
      user: {
        findUnique: jest.fn(),
        findFirst: jest.fn(),
        update: jest.fn(),
        create: jest.fn(),
      },
      refreshToken: {
        create: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        updateMany: jest.fn(),
      },
    };
    auditService = { log: jest.fn() };
    const jwtService = { signAsync: jest.fn().mockResolvedValue('access-jwt') } as unknown as JwtService;
    const configService = {
      getOrThrow: jest.fn().mockReturnValue('test-secret-key-min-16-chars'),
      get: jest.fn().mockReturnValue('15m'),
    } as unknown as ConfigService;

    service = new AuthService(
      prisma as unknown as PrismaService,
      jwtService,
      configService,
      auditService as unknown as AuditService,
    );
  });

  it('rejects refresh when token is already rotated', async () => {
    prisma.refreshToken.findUnique.mockResolvedValue({
      id: 'rt1',
      revokedAt: null,
      rotatedAt: new Date(),
      expiresAt: new Date(Date.now() + 10000),
      user: { id: 'u1', status: UserStatus.ACTIVE },
    });

    await expect(service.refresh({ refreshToken: 'raw-token' })).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('returns 404 when changing role of user in another school', async () => {
    prisma.user.findFirst.mockResolvedValue(null);

    await expect(
      service.changeUserRole(
        { userId: 'admin1', schoolId: 'schoolA', role: Role.ADMIN, username: 'admin1' },
        'user-in-schoolB',
        { role: Role.COUNSELOR },
      ),
    ).rejects.toThrow(NotFoundException);
  });

  it('logs AuditEvent when changing user role in same school', async () => {
    prisma.user.findFirst.mockResolvedValue({
      id: 'u2',
      schoolId: 'schoolA',
      role: Role.STUDENT,
    });
    prisma.user.update.mockResolvedValue({
      id: 'u2',
      schoolId: 'schoolA',
      username: 's2',
      displayName: 'Student 2',
      role: Role.TEACHER,
      status: UserStatus.ACTIVE,
    });

    const result = await service.changeUserRole(
      { userId: 'admin1', schoolId: 'schoolA', role: Role.ADMIN, username: 'admin1' },
      'u2',
      { role: Role.TEACHER, reason: 'Promoted to staff' },
    );

    expect(result.role).toBe(Role.TEACHER);
    expect(auditService.log).toHaveBeenCalledWith(
      expect.objectContaining({
        schoolId: 'schoolA',
        actorId: 'admin1',
        action: 'USER_ROLE_CHANGED',
        targetId: 'u2',
      }),
    );
  });

  it('registers a new STUDENT account and never allows self-selecting role', async () => {
    prisma.school.findUnique.mockResolvedValue({ id: 'schoolA', status: 'ACTIVE' });
    prisma.user.findUnique.mockResolvedValue(null);
    prisma.user.create.mockResolvedValue({
      id: 'u-new',
      schoolId: 'schoolA',
      username: 'newstudent',
      displayName: 'New Student',
      role: Role.STUDENT,
    });

    const res = await service.register({
      schoolCode: 'DEMO-HS-01',
      username: 'newstudent',
      displayName: 'New Student',
      password: 'Password123!',
    });

    expect(res.user.role).toBe(Role.STUDENT);
    expect(res.accessToken).toBe('access-jwt');
    expect(prisma.user.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ role: Role.STUDENT }),
      }),
    );
  });
});
