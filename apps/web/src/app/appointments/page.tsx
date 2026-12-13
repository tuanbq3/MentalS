'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CalendarDays, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { Button, Card } from '@/components/ui';
import { apiFetch } from '@/lib/api-client';
import { useAuthStore } from '@/lib/auth-store';

interface ApiSlot {
  id: string;
  startAt: string;
  endAt: string;
  isBooked: boolean;
  counselor: { id: string; displayName: string };
}

export default function AppointmentsPage() {
  const user = useAuthStore((s) => s.user);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);
  const [slots, setSlots] = useState<ApiSlot[]>([]);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [contactMethod, setContactMethod] = useState('Gặp trực tiếp tại phòng tâm lý');
  const [note, setNote] = useState('');
  const [bookingCode, setBookingCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadSlots() {
    if (!user) return;
    try {
      const data = await apiFetch<ApiSlot[]>('/appointments/availability');
      setSlots(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể tải khung giờ');
    }
  }

  useEffect(() => {
    loadSlots();
  }, [user]);

  if (!hasHydrated) {
    return (
      <div className="min-h-screen bg-[#FAF9F6]">
        <SiteHeader />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FAF9F6]">
        <SiteHeader />
        <main className="mx-auto max-w-2xl p-8 text-center">
          <p className="text-sm text-[#64748B]">
            Vui lòng đăng nhập để đặt lịch tham vấn với chuyên viên trường.
          </p>
          <Link
            href="/login"
            className="mt-4 inline-block rounded-xl bg-[#52796F] px-5 py-2.5 text-sm font-medium text-white"
          >
            Đăng nhập
          </Link>
        </main>
      </div>
    );
  }

  async function handleConfirm(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedSlotId) {
      setError('Vui lòng chọn một khung giờ trống.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await apiFetch<{ id: string }>('/appointments', {
        method: 'POST',
        body: JSON.stringify({ availabilityId: selectedSlotId }),
      });
      setBookingCode(res.id.slice(-6).toUpperCase());
      setSelectedSlotId(null);
      await loadSlots();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Khung giờ này đã có người đặt, vui lòng chọn giờ khác.',
      );
      await loadSlots();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1600px] px-6 py-10 lg:px-12">
        {bookingCode ? (
          <Card className="p-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#52796F]" strokeWidth={1.75} />
            <h1 className="mt-4 text-2xl font-bold text-[#1E293B]">
              Đã xác nhận lịch hẹn của bạn
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              Mã lịch hẹn: <span className="font-semibold text-[#1E293B]">{bookingCode}</span>
            </p>
            <p className="mx-auto mt-4 max-w-md rounded-xl bg-[#A4C3B2]/20 p-4 text-sm text-[#52796F]">
              Cảm ơn bạn đã dũng cảm tìm kiếm sự hỗ trợ. Chuyên viên tâm lý sẽ luôn lắng nghe và đồng hành cùng bạn.
            </p>
            <div className="mt-6">
              <Button variant="outline" onClick={() => setBookingCode(null)}>
                Đặt thêm lịch khác
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="grid overflow-hidden md:grid-cols-2">
            {/* Left Column: Info + Real Slots */}
            <div className="border-b border-[#E2E8F0] bg-[#FAF9F6]/60 p-6 md:border-b-0 md:border-r md:p-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52796F]">
                <ShieldCheck className="h-4 w-4" />
                Miễn phí • Bảo mật 100%
              </span>
              <h1 className="mt-2 text-xl font-bold text-[#1E293B]">
                Đặt lịch Tham vấn 1-1
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                Chọn khung giờ còn trống bên dưới. Các khung giờ tối màu là đã có học sinh đặt trước.
              </p>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                    <CalendarDays className="h-4 w-4 text-[#52796F]" />
                    Khung giờ
                  </label>
                  <div className="flex items-center gap-3 text-[11px] text-[#64748B]">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-full border border-[#52796F] bg-white" />
                      Trống
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      Đã có lịch
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  {slots.map((slot) => {
                    const active = selectedSlotId === slot.id && !slot.isBooked;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        disabled={slot.isBooked}
                        onClick={() => setSelectedSlotId(slot.id)}
                        className={`rounded-xl border p-2.5 text-left text-xs transition ${
                          slot.isBooked
                            ? 'cursor-not-allowed border-slate-200 bg-slate-200/70 text-slate-400 line-through opacity-60'
                            : active
                              ? 'border-[#52796F] bg-[#A4C3B2]/25 font-semibold text-[#52796F]'
                              : 'border-[#E2E8F0] bg-white text-[#1E293B] hover:border-[#A4C3B2]'
                        }`}
                      >
                        <div>
                          {new Date(slot.startAt).toLocaleDateString('vi-VN')} •{' '}
                          {new Date(slot.startAt).toLocaleTimeString('vi-VN', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                        <div className="mt-0.5 text-[11px] opacity-75">
                          {slot.counselor.displayName}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {slots.length === 0 && (
                  <p className="mt-3 text-xs text-[#64748B]">
                    Hiện chưa có khung giờ trống nào được mở.
                  </p>
                )}
              </div>
            </div>

            {/* Right Column: Minimal Form */}
            <form onSubmit={handleConfirm} className="space-y-4 p-6 md:p-8">
              {error && (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>
              )}

              <div>
                <label className="block text-sm font-medium text-[#1E293B]">
                  Họ tên hoặc Biệt danh
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ví dụ: Minh Anh (hoặc Mây)"
                  required
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#6B9080]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1E293B]">
                  Lớp / Khối (tùy chọn)
                </label>
                <input
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  placeholder="Ví dụ: 10A1"
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#6B9080]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1E293B]">
                  Phương thức liên hệ ưu tiên
                </label>
                <select
                  value={contactMethod}
                  onChange={(e) => setContactMethod(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#6B9080]"
                >
                  <option>Gặp trực tiếp tại phòng tâm lý</option>
                  <option>Zalo / Nhắn tin</option>
                  <option>Số điện thoại</option>
                  <option>Email</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1E293B]">
                  Điều bạn muốn trao đổi (không bắt buộc)
                </label>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Chỉ cần vài từ ngắn gọn nếu bạn muốn..."
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#6B9080]"
                />
              </div>

              <Button type="submit" disabled={loading || !selectedSlotId} className="w-full py-3">
                {loading ? 'Đang đặt lịch...' : 'Xác nhận đặt lịch hẹn'}
              </Button>
            </form>
          </Card>
        )}
      </main>
    </div>
  );
}
