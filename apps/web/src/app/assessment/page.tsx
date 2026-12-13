'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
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
import { apiFetch } from '@/lib/api-client';
import { useAuthStore } from '@/lib/auth-store';

interface ApiAssessment {
  id: string;
  code: string;
  title: string;
  description: string;
  author?: string | null;
  questionCount?: number | null;
  purpose?: string | null;
  versions: Array<{
    id: string;
    versionNumber: number;
    instructions: string;
  }>;
}

interface SessionQuestion {
  id: string;
  prompt: string;
  options: Array<{ id: string; label: string; orderIndex: number }>;
}

interface StartSessionResponse {
  sessionId: string;
  instructions: string;
  questions: SessionQuestion[];
}

interface SubmitResult {
  sessionId: string;
  totalScore: number;
  highRiskFlag: boolean;
  recommendation: string;
  subscales?: Array<{ name: string; score: number; level: string }>;
  disclaimer: string;
}

export default function AssessmentPage() {
  const user = useAuthStore((s) => s.user);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);
  const [assessments, setAssessments] = useState<ApiAssessment[]>([]);
  const [activeTitle, setActiveTitle] = useState('');
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [questions, setQuestions] = useState<SessionQuestion[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    apiFetch<ApiAssessment[]>('/assessments')
      .then((data) => {
        setAssessments(data);
        setError(null);
      })
      .catch((err) =>
        setError(err instanceof Error ? err.message : 'Không thể tải thang đo'),
      );
  }, [user]);

  async function startTest(item: ApiAssessment) {
    const version = item.versions[0];
    if (!version) {
      setError('Thang đo này chưa có phiên bản được xuất bản.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await apiFetch<StartSessionResponse>('/assessments/sessions', {
        method: 'POST',
        body: JSON.stringify({ versionId: version.id }),
      });
      setActiveTitle(item.title);
      setSessionId(res.sessionId);
      setQuestions(res.questions);
      setStepIndex(0);
      setAnswers({});
      setResult(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể bắt đầu bài làm');
    } finally {
      setLoading(false);
    }
  }

  async function submitTest() {
    if (!sessionId) return;
    setLoading(true);
    setError(null);
    try {
      const payload = {
        answers: Object.entries(answers).map(([questionId, optionId]) => ({
          questionId,
          optionId,
        })),
      };
      const res = await apiFetch<SubmitResult>(
        `/assessments/sessions/${sessionId}/submit`,
        {
          method: 'POST',
          body: JSON.stringify(payload),
        },
      );
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể nộp bài');
    } finally {
      setLoading(false);
    }
  }

  function resetAll() {
    setSessionId(null);
    setQuestions([]);
    setStepIndex(0);
    setAnswers({});
    setResult(null);
    setError(null);
  }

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
            Vui lòng đăng nhập để thực hiện thang đo tâm lý của trường.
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

  // Results Screen
  if (result) {
    const maxScore = Math.max(questions.length * 3, 10);
    const chartData = [
      { name: 'Điểm của bạn', value: result.totalScore },
      { name: 'Ngưỡng tham khảo', value: Math.round(maxScore * 0.6) },
    ];

    return (
      <div className="min-h-screen bg-[#FAF9F6]">
        <SiteHeader />
        <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <Card className="p-8">
            <Badge>{activeTitle}</Badge>
            <h1 className="mt-3 text-2xl font-bold text-[#1E293B]">
              Cảm ơn bạn đã lắng nghe cảm xúc của chính mình
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
              {result.recommendation}
            </p>

            {result.subscales && result.subscales.length > 0 && (
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {result.subscales.map((sub) => (
                  <div
                    key={sub.name}
                    className="rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] p-3.5"
                  >
                    <p className="text-xs font-medium text-[#64748B]">{sub.name}</p>
                    <p className="mt-1 text-lg font-bold text-[#1E293B]">{sub.score} điểm</p>
                    <Badge className="mt-1.5">{sub.level}</Badge>
                  </div>
                ))}
              </div>
            )}

            {result.highRiskFlag && (
              <p className="mt-3 rounded-xl bg-[#F6BD60]/30 px-4 py-3 text-xs font-semibold text-[#1E293B]">
                Ưu tiên an toàn: Hệ thống ghi nhận bạn có dấu hiệu cần hỗ trợ sớm. Hãy liên hệ chuyên viên tâm lý trường hoặc người lớn đáng tin cậy nhé.
              </p>
            )}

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

            <p className="mt-3 text-xs text-[#64748B]">* {result.disclaimer}</p>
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
  if (sessionId && questions.length > 0) {
    const question = questions[stepIndex];
    const progress = Math.round(((stepIndex + 1) / questions.length) * 100);
    const selectedOptionId = answers[question.id];
    const isLast = stepIndex === questions.length - 1;

    return (
      <div className="min-h-screen bg-[#FAF9F6]">
        <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-4 py-8">
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#64748B]">
              <span>
                Câu {stepIndex + 1} / {questions.length}
              </span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>

          {error && (
            <p className="mb-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700">{error}</p>
          )}

          <Card className="p-8">
            <h1 className="text-xl font-semibold leading-relaxed text-[#1E293B]">
              {question.prompt}
            </h1>

            <div className="mt-6 space-y-3">
              {question.options.map((opt, optIdx) => {
                const selected = selectedOptionId === opt.id;
                const letter = String.fromCharCode(65 + optIdx);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [question.id]: opt.id }))
                    }
                    className={`flex w-full items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition ${
                      selected
                        ? 'border-[#52796F] bg-[#A4C3B2]/20 text-[#1E293B]'
                        : 'border-[#E2E8F0] bg-white text-[#1E293B] hover:border-[#A4C3B2]'
                    }`}
                  >
                    <span>
                      <strong className="mr-2 text-[#52796F]">{letter}.</strong>
                      {opt.label}
                    </span>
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
                disabled={!selectedOptionId || loading}
                onClick={() => (isLast ? submitTest() : setStepIndex(stepIndex + 1))}
              >
                {isLast ? (loading ? 'Đang chấm điểm...' : 'Xem kết quả') : 'Tiếp theo'}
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
      <main className="mx-auto w-full max-w-[1600px] px-6 py-10 lg:px-12">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#1E293B]">Thang đo Tâm lý</h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Chọn một bài đánh giá ngắn để hiểu hơn về trạng thái cảm xúc của bản thân. Mọi câu trả lời đều được bảo mật.
          </p>
        </div>

        {error && (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700">{error}</p>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {assessments.map((item) => (
            <Card key={item.id} className="flex flex-col justify-between p-6">
              <div>
                <Badge>{item.code}</Badge>
                <h2 className="mt-4 text-lg font-semibold text-[#1E293B]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {item.description}
                </p>
                <div className="mt-3 space-y-1 rounded-xl bg-[#FAF9F6] p-3 text-xs text-[#64748B]">
                  <p><strong>Tác giả:</strong> {item.author ?? 'Chuẩn hóa học đường'}</p>
                  <p><strong>Số câu hỏi:</strong> {item.questionCount ?? 'Theo phiên bản'}</p>
                  {item.purpose && <p><strong>Mục đích:</strong> {item.purpose}</p>}
                </div>
              </div>
              <div className="mt-6">
                <Button
                  onClick={() => startTest(item)}
                  disabled={loading}
                  className="w-full"
                >
                  Bắt đầu làm bài
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {assessments.length === 0 && !error && (
          <p className="mt-6 text-sm text-[#64748B]">
            Chưa có thang đo nào đang được bật trong hệ thống.
          </p>
        )}
      </main>
    </div>
  );
}
