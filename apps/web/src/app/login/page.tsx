'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SiteHeader } from '@/components/SiteHeader';
import { Button, Card } from '@/components/ui';
import { apiFetch } from '@/lib/api-client';
import { SessionUser, useAuthStore } from '@/lib/auth-store';

interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: SessionUser;
}

export default function LoginPage() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [schoolCode, setSchoolCode] = useState('DEMO-HS-01');
  const [username, setUsername] = useState('student1');
  const [displayName, setDisplayName] = useState('');
  const [gradeClass, setGradeClass] = useState('');
  const [password, setPassword] = useState('DemoPass123!');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const body =
        mode === 'login'
          ? { schoolCode, username, password }
          : {
              schoolCode,
              username,
              displayName,
              password,
              gradeClass: gradeClass || undefined,
            };

      const data = await apiFetch<AuthResponse>(endpoint, {
        method: 'POST',
        body: JSON.stringify(body),
      });
      setSession(data.accessToken, data.refreshToken, data.user);
      router.push(
        data.user.role === 'ADMIN' || data.user.role === 'SUPER_ADMIN'
          ? '/admin'
          : '/knowledge',
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Thao tác thất bại');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <SiteHeader />
      <main className="mx-auto flex max-w-md flex-col justify-center px-4 py-12">
        <Card className="p-6 sm:p-8">
          <div className="flex rounded-xl bg-[#FAF9F6] p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`flex-1 cursor-pointer rounded-lg py-2 text-sm font-medium transition ${
                mode === 'login'
                  ? 'bg-white text-[#1E293B] shadow-sm'
                  : 'text-[#64748B]'
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setUsername('');
                setPassword('');
                setError(null);
              }}
              className={`flex-1 cursor-pointer rounded-lg py-2 text-sm font-medium transition ${
                mode === 'register'
                  ? 'bg-white text-[#1E293B] shadow-sm'
                  : 'text-[#64748B]'
              }`}
            >
              Đăng ký học sinh
            </button>
          </div>

          <p className="mt-4 text-xs text-[#64748B]">
            {mode === 'login'
              ? 'Demo: DEMO-HS-01 / student1 (hoặc admin1) / DemoPass123!'
              : 'Đăng ký tài khoản học sinh mới (hoặc bạn có thể dùng Boxchat ẩn danh không cần đăng nhập).'}
          </p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-[#64748B]">Mã trường</label>
              <input
                value={schoolCode}
                onChange={(e) => setSchoolCode(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm"
                required
              />
            </div>

            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-medium text-[#64748B]">Họ tên / Biệt danh</label>
                  <input
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Ví dụ: Minh Anh"
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#64748B]">Lớp (tùy chọn)</label>
                  <input
                    value={gradeClass}
                    onChange={(e) => setGradeClass(e.target.value)}
                    placeholder="Ví dụ: 10A1"
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-medium text-[#64748B]">Tên đăng nhập</label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#64748B]">Mật khẩu (tối thiểu 8 ký tự)</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm"
                required
              />
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>
            )}

            <Button type="submit" disabled={loading} className="w-full py-2.5">
              {loading
                ? 'Đang xử lý...'
                : mode === 'login'
                  ? 'Đăng nhập'
                  : 'Đăng ký tài khoản'}
            </Button>
          </form>
        </Card>
      </main>
    </div>
  );
}
