'use client';

import { useState } from 'react';
import { CalendarDays, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { Button, Card } from '@/components/ui';
import { MOCK_TIME_SLOTS } from '@/data/mockData';

const UPCOMING_DAYS = [
  { label: 'Thứ 2', date: '08/12' },
  { label: 'Thứ 3', date: '09/12' },
  { label: 'Thứ 4', date: '10/12' },
  { label: 'Thứ 5', date: '11/12' },
  { label: 'Thứ 6', date: '12/12' },
];

export default function AppointmentsPage() {
  const [selectedDay, setSelectedDay] = useState(UPCOMING_DAYS[0].date);
  const [selectedSlot, setSelectedSlot] = useState(MOCK_TIME_SLOTS[0]);
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [contactMethod, setContactMethod] = useState('Gặp trực tiếp tại phòng tâm lý');
  const [note, setNote] = useState('');
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  function handleConfirm(e: React.FormEvent) {
    e.preventDefault();
    const code = `MS-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingCode(code);
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <SiteHeader />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        {bookingCode ? (
          <Card className="p-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#52796F]" strokeWidth={1.75} />
            <h1 className="mt-4 text-2xl font-bold text-[#1E293B]">
              Đã xác nhận lịch hẹn của bạn
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              Mã lịch hẹn: <span className="font-semibold text-[#1E293B]">{bookingCode}</span> • Ngày{' '}
              <span className="font-semibold text-[#1E293B]">{selectedDay}</span> lúc{' '}
              <span className="font-semibold text-[#1E293B]">{selectedSlot}</span>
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
            {/* Left Column: Info + Date & Time */}
            <div className="border-b border-[#E2E8F0] bg-[#FAF9F6]/60 p-6 md:border-b-0 md:border-r md:p-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52796F]">
                <ShieldCheck className="h-4 w-4" />
                Miễn phí • Bảo mật 100%
              </span>
              <h1 className="mt-2 text-xl font-bold text-[#1E293B]">
                Đặt lịch Tham vấn 1-1
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                Bạn có thể chọn gặp trực tiếp tại phòng tâm lý trường hoặc trao đổi trực tuyến.
              </p>

              <div className="mt-6">
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                  <CalendarDays className="h-4 w-4 text-[#52796F]" />
                  Chọn ngày
                </label>
                <div className="mt-2.5 grid grid-cols-5 gap-2">
                  {UPCOMING_DAYS.map((d) => {
                    const active = selectedDay === d.date;
                    return (
                      <button
                        key={d.date}
                        type="button"
                        onClick={() => setSelectedDay(d.date)}
                        className={`rounded-xl border py-2 text-center text-xs transition ${
                          active
                            ? 'border-[#52796F] bg-[#52796F] font-semibold text-white'
                            : 'border-[#E2E8F0] bg-white text-[#1E293B] hover:border-[#A4C3B2]'
                        }`}
                      >
                        <div>{d.label}</div>
                        <div className="mt-0.5">{d.date}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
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
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {MOCK_TIME_SLOTS.map((slot) => {
                    const isBusy = selectedDay === '08/12' && slot === '10:30';
                    const active = selectedSlot === slot && !isBusy;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={isBusy}
                        onClick={() => setSelectedSlot(slot)}
                        className={`rounded-xl border py-2 text-sm font-medium transition ${
                          isBusy
                            ? 'cursor-not-allowed border-slate-200 bg-slate-200/70 text-slate-400 line-through opacity-60'
                            : active
                              ? 'border-[#52796F] bg-[#A4C3B2]/25 text-[#52796F]'
                              : 'border-[#E2E8F0] bg-white text-[#1E293B] hover:border-[#A4C3B2]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Minimal Form */}
            <form onSubmit={handleConfirm} className="space-y-4 p-6 md:p-8">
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

              <Button type="submit" className="w-full py-3">
                Xác nhận đặt lịch hẹn
              </Button>
            </form>
          </Card>
        )}
      </main>
    </div>
  );
}
