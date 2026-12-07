'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  MessageCircleHeart,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SiteHeader } from '@/components/SiteHeader';
import { Badge, Button, Card, Progress } from '@/components/ui';
import { MOCK_ASSESSMENTS, MockAssessment } from '@/data/mockData';

export default function AssessmentPage() {
  const [activeTest, setActiveTest] = useState<MockAssessment | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  function startTest(test: MockAssessment) {
    setActiveTest(test);
    setStepIndex(0);
    setAnswers({});
    setSubmitted(false);
  }

  function resetAll() {
    setActiveTest(null);
    setStepIndex(0);
    setAnswers({});
    setSubmitted(false);
  }

  // Results Screen
  if (activeTest && submitted) {
    const totalScore = Object.values(answers).reduce((sum, v) => sum + v, 0);
    const maxScore = activeTest.questions.length * 3;
    const chartData = [
      { name: 'Điểm của bạn', value: totalScore },
      { name: 'Ngưỡng tham khảo', value: Math.round(maxScore * 0.6) },
    ];

    const isElevated = totalScore >= Math.round(maxScore * 0.5);

    return (
      <div className="min-h-screen bg-[#FAF9F6]">
        <SiteHeader />
        <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <Card className="p-8">
            <Badge>{activeTest.title}</Badge>
            <h1 className="mt-3 text-2xl font-bold text-[#1E293B]">
              Cảm ơn bạn đã lắng nghe cảm xúc của chính mình
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
              {isElevated
                ? 'Kết quả cho thấy gần đây bạn đang mang khá nhiều áp lực. Điều này hoàn toàn bình thường—hãy cho phép bản thân được nghỉ ngơi và kết nối với người hỗ trợ.'
                : 'Nhịp cảm xúc của bạn hiện tại tương đối cân bằng. Hãy tiếp tục duy trì các thói quen chăm sóc bản thân nhé.'}
            </p>

            <div className="mt-6 h-52 w-full rounded-xl bg-[#FAF9F6] p-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 20 }}>
                  <XAxis type="number" domain={[0, maxScore]} hide />
                  <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 12, fill: '#64748B' }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#6B9080" radius={[0, 8, 8, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <p className="mt-3 text-xs text-[#64748B]">
              * Lưu ý: Kết quả chỉ mang tính tham khảo sàng lọc ban đầu, không phải chẩn đoán y khoa.
            </p>
          </Card>

          <h2 className="mt-8 text-lg font-semibold text-[#1E293B]">
            Đề xuất hành động dành cho bạn
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <Link href="/knowledge">
              <Card className="h-full p-5 transition hover:border-[#A4C3B2]">
                <BookOpen className="h-6 w-6 text-[#52796F]" strokeWidth={1.75} />
                <h3 className="mt-3 text-sm font-semibold text-[#1E293B]">Đọc Góc kiến thức</h3>
                <p className="mt-1 text-xs text-[#64748B]">
                  Kỹ thuật thở và cách giảm tải áp lực học tập.
                </p>
              </Card>
            </Link>
            <Link href="/chat">
              <Card className="h-full p-5 transition hover:border-[#A4C3B2]">
                <MessageCircleHeart className="h-6 w-6 text-[#52796F]" strokeWidth={1.75} />
                <h3 className="mt-3 text-sm font-semibold text-[#1E293B]">Mở Boxchat</h3>
                <p className="mt-1 text-xs text-[#64748B]">
                  Chia sẻ ẩn danh cùng Người bạn đồng hành.
                </p>
              </Card>
            </Link>
            <Link href="/appointments">
              <Card className="h-full border-[#F6BD60]/60 p-5 transition hover:border-[#F6BD60]">
                <Calendar className="h-6 w-6 text-[#52796F]" strokeWidth={1.75} />
                <h3 className="mt-3 text-sm font-semibold text-[#1E293B]">Đặt lịch tham vấn</h3>
                <p className="mt-1 text-xs text-[#64748B]">
                  Trò chuyện riêng 1-1 với chuyên viên tâm lý trường.
                </p>
              </Card>
            </Link>
          </div>

          <div className="mt-6">
            <Button variant="outline" onClick={resetAll}>
              Quay lại danh sách thang đo
            </Button>
          </div>
        </main>
      </div>
    );
  }

  // Focus Mode
  if (activeTest) {
    const question = activeTest.questions[stepIndex];
    const progress = Math.round(((stepIndex + 1) / activeTest.questions.length) * 100);
    const selectedScore = answers[question.id];
    const isLast = stepIndex === activeTest.questions.length - 1;

    return (
      <div className="min-h-screen bg-[#FAF9F6]">
        <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-4 py-8">
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#64748B]">
              <span>
                Câu {stepIndex + 1} / {activeTest.questions.length}
              </span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>

          <Card className="p-8">
            <h1 className="text-xl font-semibold leading-relaxed text-[#1E293B]">
              {question.prompt}
            </h1>

            <div className="mt-6 space-y-3">
              {question.options.map((opt) => {
                const selected = selectedScore === opt.score;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [question.id]: opt.score }))
                    }
                    className={`flex w-full items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition ${
                      selected
                        ? 'border-[#52796F] bg-[#A4C3B2]/20 text-[#1E293B]'
                        : 'border-[#E2E8F0] bg-white text-[#1E293B] hover:border-[#A4C3B2]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span
                      className={`h-4 w-4 rounded-full border ${
                        selected
                          ? 'border-[#52796F] bg-[#52796F]'
                          : 'border-[#CBD5E1]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <Button
                variant="outline"
                onClick={() => (stepIndex === 0 ? resetAll() : setStepIndex(stepIndex - 1))}
              >
                <ArrowLeft className="h-4 w-4" />
                Quay lại
              </Button>
              <Button
                disabled={selectedScore === undefined}
                onClick={() => (isLast ? setSubmitted(true) : setStepIndex(stepIndex + 1))}
              >
                {isLast ? 'Xem kết quả' : 'Tiếp theo'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        </main>
      </div>
    );
  }

  // List View
  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#1E293B]">Thang đo Tâm lý</h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Chọn một bài đánh giá ngắn để hiểu hơn về trạng thái cảm xúc của bản thân. Mọi câu trả lời đều được bảo mật.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {MOCK_ASSESSMENTS.map((test) => (
            <Card key={test.id} className="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <Badge>{test.questionCount} câu hỏi</Badge>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {test.duration}
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-semibold text-[#1E293B]">
                  {test.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {test.description}
                </p>
              </div>
              <div className="mt-6">
                <Button onClick={() => startTest(test)} className="w-full">
                  Bắt đầu làm bài
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
