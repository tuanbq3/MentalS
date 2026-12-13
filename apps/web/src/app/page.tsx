import Link from 'next/link';
import { BookOpen, Calendar, ClipboardCheck, MessageCircleHeart, ShieldCheck } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { Card } from '@/components/ui';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1600px] px-6 py-12 lg:px-12">
        <section className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A4C3B2]/25 px-3.5 py-1 text-xs font-medium text-[#52796F]">
            <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
            An toàn • Riêng tư • Không phán xét
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#1E293B] sm:text-4xl">
            Không gian lắng nghe &amp; hỗ trợ tâm lý học đường
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#64748B]">
            Dù bạn đang gặp áp lực thi cử, khó khăn trong mối quan hệ hay chỉ muốn tìm một nơi bình yên để chia sẻ, MentalS luôn đồng hành cùng bạn.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/chat"
              className="rounded-xl bg-[#52796F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#43655C]"
            >
              Trò chuyện ngay
            </Link>
            <Link
              href="/assessment"
              className="rounded-xl border border-[#E2E8F0] bg-white px-6 py-3 text-sm font-semibold text-[#1E293B] shadow-sm transition hover:bg-slate-50"
            >
              Làm thang đo tâm lý
            </Link>
          </div>
        </section>

        <section className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Link href="/chat">
            <Card className="h-full p-6 transition hover:border-[#A4C3B2]">
              <MessageCircleHeart className="h-7 w-7 text-[#52796F]" strokeWidth={1.75} />
              <h2 className="mt-4 font-semibold text-[#1E293B]">Boxchat Chuyên gia</h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Tâm sự ẩn danh, không lưu nội dung trò chuyện.
              </p>
            </Card>
          </Link>
          <Link href="/assessment">
            <Card className="h-full p-6 transition hover:border-[#A4C3B2]">
              <ClipboardCheck className="h-7 w-7 text-[#52796F]" strokeWidth={1.75} />
              <h2 className="mt-4 font-semibold text-[#1E293B]">Thang đo Tâm lý</h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Hiểu rõ cảm xúc bản thân qua bài test nhẹ nhàng.
              </p>
            </Card>
          </Link>
          <Link href="/knowledge">
            <Card className="h-full p-6 transition hover:border-[#A4C3B2]">
              <BookOpen className="h-7 w-7 text-[#52796F]" strokeWidth={1.75} />
              <h2 className="mt-4 font-semibold text-[#1E293B]">Góc Kiến thức</h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Bài viết chữa lành và kỹ năng vượt qua căng thẳng.
              </p>
            </Card>
          </Link>
          <Link href="/appointments">
            <Card className="h-full p-6 transition hover:border-[#A4C3B2]">
              <Calendar className="h-7 w-7 text-[#52796F]" strokeWidth={1.75} />
              <h2 className="mt-4 font-semibold text-[#1E293B]">Đặt lịch Tham vấn</h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Hẹn gặp chuyên viên tâm lý trường miễn phí, bảo mật.
              </p>
            </Card>
          </Link>
        </section>
      </main>
    </div>
  );
}
