'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { HeartHandshake, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '@/lib/auth-store';

const NAV_ITEMS = [
  { href: '/chat', label: 'Trò chuyện' },
  { href: '/assessment', label: 'Thang đo tâm lý' },
  { href: '/knowledge', label: 'Góc kiến thức' },
  { href: '/appointments', label: 'Đặt lịch tham vấn' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const clearSession = useAuthStore((s) => s.clearSession);
  const [open, setOpen] = useState(false);

  function handleLogout() {
    clearSession();
    setOpen(false);
    router.push('/login');
  }

  const navItems = [
    ...NAV_ITEMS,
    ...(user?.role === 'ADMIN' || user?.role === 'COUNSELOR' || user?.role === 'SUPER_ADMIN'
      ? [{ href: '/admin', label: 'Quản trị' }]
      : []),
    ...(user?.role === 'PRINCIPAL' || user?.role === 'SUPER_ADMIN'
      ? [{ href: '/dashboard', label: 'Dashboard' }]
      : []),
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-[#FAF9F6]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-[#52796F]">
          <HeartHandshake className="h-6 w-6" strokeWidth={1.75} />
          <span className="text-lg font-bold tracking-tight text-[#1E293B]">
            MentalS
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const active = pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition ${
                  active
                    ? 'text-[#52796F] underline decoration-[#A4C3B2] decoration-2 underline-offset-8'
                    : 'text-[#64748B] hover:text-[#1E293B]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#64748B] transition hover:text-[#1E293B]"
              title={`Đăng xuất (${user.username})`}
            >
              <LogOut className="h-3.5 w-3.5" />
              Đăng xuất ({user.role})
            </button>
          ) : (
            <Link
              href="/login"
              className="rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-medium text-[#1E293B] transition hover:bg-slate-50"
            >
              Đăng nhập
            </Link>
          )}
          <Link
            href="/chat"
            className="rounded-xl bg-[#F6BD60] px-4 py-2 text-sm font-semibold text-[#1E293B] shadow-sm transition hover:bg-[#eab050]"
          >
            Cần hỗ trợ ngay?
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-xl p-2 text-[#64748B] hover:bg-slate-100 md:hidden"
          aria-label="Mở menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E2E8F0] bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#1E293B] hover:bg-[#FAF9F6]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/chat"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-xl bg-[#F6BD60] px-3 py-2 text-center text-sm font-semibold text-[#1E293B]"
            >
              Cần hỗ trợ ngay?
            </Link>
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-center text-sm font-medium text-[#64748B]"
              >
                Đăng xuất ({user.role})
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-center text-sm font-medium text-[#1E293B]"
              >
                Đăng nhập
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
