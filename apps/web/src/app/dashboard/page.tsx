'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api-client';
import { useAuthStore } from '@/lib/auth-store';

interface DashboardSummary {
  minCohortThreshold: number;
  totalStudents: number | null;
  totalAppointments: number | null;
  totalSafetyEvents: number | null;
}

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    apiFetch<DashboardSummary>('/dashboard/summary')
      .then(setSummary)
      .catch((err) => setError(err instanceof Error ? err.message : 'Forbidden'));
  }, [user]);

  if (!user) {
    return (
      <main className="mx-auto max-w-2xl p-6 text-center">
        <p className="text-slate-700">Vui lòng đăng nhập.</p>
        <Link href="/login" className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm text-white">
          Đăng nhập
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-[1600px] px-6 py-8 lg:px-12">
      <header className="flex items-center justify-between border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Ban Giám Hiệu</h1>
        <Link href="/knowledge" className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700">
          Quay lại
        </Link>
      </header>

      {error && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      {summary && (
        <>
          <p className="mt-4 text-xs text-[#64748B]">
            * Theo chính sách bảo mật, các chỉ số có số lượng từ 1 đến {summary.minCohortThreshold - 1} sẽ được ẩn để tránh tái nhận diện học sinh.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <p className="text-xs font-medium text-[#64748B]">Tổng học sinh</p>
              <p className="mt-1 text-2xl font-bold text-[#1E293B]">
                {summary.totalStudents ?? 'Dưới 5 (đã ẩn)'}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <p className="text-xs font-medium text-[#64748B]">Tổng lịch hẹn</p>
              <p className="mt-1 text-2xl font-bold text-[#1E293B]">
                {summary.totalAppointments ?? 'Dưới 5 (đã ẩn)'}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <p className="text-xs font-medium text-[#64748B]">Sự kiện an toàn</p>
              <p className="mt-1 text-2xl font-bold text-[#1E293B]">
                {summary.totalSafetyEvents ?? 'Dưới 5 (đã ẩn)'}
              </p>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
