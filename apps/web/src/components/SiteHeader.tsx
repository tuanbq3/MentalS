'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Bell, HeartHandshake, LogOut, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api-client';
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
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<
    Array<{ id: string; templateCode: string; createdAt: string }>
  >([]);
  const [readIds, setReadIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      return JSON.parse(localStorage.getItem('mentals-read-notifs') ?? '[]');
    } catch {
      return [];
    }
  });

  const unreadCount = notifications.filter((n) => !readIds.includes(n.id)).length;

  function markAsRead(id: string) {
    if (readIds.includes(id)) return;
    const next = [...readIds, id];
    setReadIds(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('mentals-read-notifs', JSON.stringify(next));
    }
  }

  useEffect(() => {
    if (!user || (user.role !== 'COUNSELOR' && user.role !== 'SUPER_ADMIN')) {
      setNotifications([]);
      return;
    }

    const load = () => {
      apiFetch<Array<{ id: string; templateCode: string; createdAt: string }>>(
        '/appointments/notifications',
      )
        .then(setNotifications)
        .catch(() => {});
    };
    load();

    const token = useAuthStore.getState().accessToken;
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
    const es = new EventSource(
      `${apiBase}/appointments/notifications/stream?token=${encodeURIComponent(token)}`,
    );
    es.onmessage = () => load();
    return () => es.close();
  }, [user]);

  function formatNotifLabel(code: string) {
    if (code === 'APPOINTMENT_REQUESTED') return 'Có yêu cầu đặt lịch hẹn mới';
    if (code === 'APPOINTMENT_CONFIRMED') return 'Lịch hẹn đã được xác nhận';
    if (code === 'APPOINTMENT_CANCELLED') return 'Lịch hẹn đã bị hủy';
    if (code === 'APPOINTMENT_COMPLETED') return 'Lịch hẹn đã hoàn thành';
    return code;
  }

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
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-6 py-3 lg:px-12">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-[#52796F]">
          <HeartHandshake className="h-6 w-6" strokeWidth={1.75} />
          <span className="whitespace-nowrap text-lg font-bold tracking-tight text-[#1E293B]">
            MentalS
          </span>
        </Link>

        <nav className="hidden items-center gap-4 lg:gap-6 md:flex">
          {navItems.map((item) => {
            const active = pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-sm font-medium transition ${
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
          {user && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative cursor-pointer rounded-xl border border-[#E2E8F0] bg-white p-2 text-[#64748B] transition hover:text-[#1E293B]"
                aria-label="Thông báo"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F6BD60] px-1 text-[10px] font-bold text-[#1E293B]">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-lg">
                  <p className="text-xs font-semibold text-[#1E293B]">Thông báo</p>
                  <div className="mt-2 max-h-60 space-y-1.5 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="py-3 text-center text-xs text-[#64748B]">
                        Không có thông báo mới
                      </p>
                    ) : (
                      notifications.slice(0, 6).map((n) => {
                        const isRead = readIds.includes(n.id);
                        return (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => {
                              markAsRead(n.id);
                              setNotifOpen(false);
                              if (typeof window !== 'undefined') {
                                window.dispatchEvent(
                                  new CustomEvent('mentals:admin-tab', { detail: 'appointments' }),
                                );
                              }
                              router.push('/admin?tab=appointments');
                            }}
                            className={`w-full cursor-pointer rounded-xl p-2.5 text-left text-xs transition ${
                              isRead
                                ? 'bg-slate-100 text-[#64748B] opacity-70 hover:bg-slate-200/70'
                                : 'bg-[#FAF9F6] text-[#1E293B] hover:bg-[#A4C3B2]/20'
                            }`}
                          >
                            <p className={isRead ? 'font-normal' : 'font-semibold'}>
                              {formatNotifLabel(n.templateCode)}
                            </p>
                            <p className="mt-0.5 text-[10px] text-[#64748B]">
                              {new Date(n.createdAt).toLocaleString('vi-VN')}
                            </p>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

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
