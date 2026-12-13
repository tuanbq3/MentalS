'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Edit3,
  ImagePlus,
  Plus,
  Send,
  UserPlus,
  Users,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { Badge, Button, Card } from '@/components/ui';
import { apiFetch } from '@/lib/api-client';
import { useAuthStore } from '@/lib/auth-store';

type AdminTab = 'knowledge' | 'assessment' | 'appointments' | 'accounts';

interface CmsArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  content: string;
  coverImageUrl?: string | null;
  status: 'DRAFT' | 'REVIEW' | 'APPROVED' | 'PUBLISHED';
}

interface AdminAssessment {
  id: string;
  code: string;
  title: string;
  description: string;
  isActive: boolean;
}

interface AdminAppointment {
  id: string;
  status: 'PENDING' | 'CONFIRMED' | 'RESCHEDULED' | 'COMPLETED' | 'CANCELLED';
  student: { displayName: string };
  counselor: { displayName: string };
  availability: { startAt: string };
}

interface AdminAccount {
  id: string;
  username: string;
  displayName: string;
  role: 'STUDENT' | 'TEACHER' | 'COUNSELOR' | 'PRINCIPAL' | 'ADMIN';
  gradeClass?: string | null;
  status: 'ACTIVE' | 'SUSPENDED';
}

export default function AdminPage() {
  const user = useAuthStore((s) => s.user);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);
  const [tab, setTab] = useState<AdminTab>('knowledge');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Knowledge state
  const [articles, setArticles] = useState<CmsArticle[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('Áp lực học tập');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Assessment state
  const [assessments, setAssessments] = useState<AdminAssessment[]>([]);
  const [editingAssmId, setEditingAssmId] = useState<string | null>(null);
  const [assmTitle, setAssmTitle] = useState('');
  const [assmDesc, setAssmDesc] = useState('');
  const [qEditorAssmId, setQEditorAssmId] = useState<string | null>(null);
  const [qVersionInfo, setQVersionInfo] = useState<{ versionNumber: number; submissionCount: number } | null>(null);
  const [qList, setQList] = useState<Array<{ prompt: string; isHighRisk: boolean; options: Array<{ label: string; score: number }> }>>([]);

  // Appointments state
  const [appointments, setAppointments] = useState<AdminAppointment[]>([]);
  const [todayReminders, setTodayReminders] = useState<AdminAppointment[]>([]);
  const [notifications, setNotifications] = useState<
    Array<{ id: string; templateCode: string; createdAt: string }>
  >([]);
  const [slotDate, setSlotDate] = useState('');
  const [slotStartTime, setSlotStartTime] = useState('08:00');
  const [slotEndTime, setSlotEndTime] = useState('08:45');

  // Accounts state
  const [accounts, setAccounts] = useState<AdminAccount[]>([]);
  const [accountQuery, setAccountQuery] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newDisplayName, setNewDisplayName] = useState('');
  const [newPassword, setNewPassword] = useState('DemoPass123!');
  const [newRole, setNewRole] = useState<
    'STUDENT' | 'TEACHER' | 'COUNSELOR' | 'PRINCIPAL' | 'ADMIN'
  >('STUDENT');

  async function loadArticles() {
    try {
      const data = await apiFetch<CmsArticle[]>('/knowledge/cms/articles');
      setArticles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể tải bài viết');
    }
  }

  async function loadAssessments() {
    try {
      const data = await apiFetch<AdminAssessment[]>('/assessments/admin');
      setAssessments(data);
    } catch {
      // ADMIN only
    }
  }

  async function loadAppointments() {
    try {
      const [data, reminders, notifs] = await Promise.all([
        apiFetch<AdminAppointment[]>('/appointments/admin'),
        apiFetch<AdminAppointment[]>('/appointments/reminders/today'),
        apiFetch<Array<{ id: string; templateCode: string; createdAt: string }>>(
          '/appointments/notifications',
        ),
      ]);
      setAppointments(data);
      setTodayReminders(reminders);
      setNotifications(notifs);
    } catch {
      // ADMIN / COUNSELOR
    }
  }

  async function loadAccounts() {
    try {
      const data = await apiFetch<AdminAccount[]>('/auth/users');
      setAccounts(data);
    } catch {
      // ADMIN only
    }
  }

  const router = useRouter();
  const searchParams = useSearchParams();
  const qTab = searchParams.get('tab');

  useEffect(() => {
    if (
      qTab === 'knowledge' ||
      qTab === 'assessment' ||
      qTab === 'appointments' ||
      qTab === 'accounts'
    ) {
      setTab(qTab);
    }
  }, [qTab]);

  useEffect(() => {
    const handler = (ev: Event) => {
      const nextTab = (ev as CustomEvent<AdminTab>).detail;
      if (nextTab) setTab(nextTab);
    };
    window.addEventListener('mentals:admin-tab', handler);
    return () => window.removeEventListener('mentals:admin-tab', handler);
  }, []);

  useEffect(() => {
    if (!user || (user.role !== 'ADMIN' && user.role !== 'COUNSELOR' && user.role !== 'SUPER_ADMIN')) return;
    loadArticles();
    if (user.role === 'COUNSELOR' || user.role === 'SUPER_ADMIN') loadAppointments();
    if (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') {
      loadAssessments();
      loadAccounts();
    }

    if (user.role !== 'COUNSELOR' && user.role !== 'SUPER_ADMIN') return;
    const token = useAuthStore.getState().accessToken;
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
    const es = new EventSource(
      `${apiBase}/appointments/notifications/stream?token=${encodeURIComponent(token)}`,
    );
    es.onmessage = () => {
      loadAppointments();
    };
    return () => es.close();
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
            Vui lòng đăng nhập bằng tài khoản ADMIN hoặc COUNSELOR.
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

  if (user.role !== 'ADMIN' && user.role !== 'COUNSELOR' && user.role !== 'SUPER_ADMIN') {
    return (
      <div className="min-h-screen bg-[#FAF9F6]">
        <SiteHeader />
        <main className="mx-auto max-w-2xl p-8 text-center">
          <p className="text-sm text-red-700">
            Bạn không có quyền truy cập trang quản trị ({user.role}).
          </p>
        </main>
      </div>
    );
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const token = useAuthStore.getState().accessToken;
      const apiBase = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
      const res = await fetch(`${apiBase}/knowledge/cms/upload-image`, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });
      if (!res.ok) throw new Error('Upload ảnh thất bại');
      const data = (await res.json()) as { url: string };
      setCoverImageUrl(`${apiBase}${data.url}`);
      setMessage('Đã upload ảnh bìa.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload ảnh thất bại');
    } finally {
      setUploading(false);
    }
  }

  async function handleSaveArticle(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (title.trim().length < 5) {
      setError('Tiêu đề phải có ít nhất 5 ký tự.');
      return;
    }
    if (!editingId && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.trim())) {
      setError('Slug chỉ gồm chữ thường, số và dấu gạch ngang (vd: ky-nang-giam-stress).');
      return;
    }
    if (summary.trim().length < 10) {
      setError('Tóm tắt phải có ít nhất 10 ký tự.');
      return;
    }
    if (content.trim().length < 20) {
      setError('Nội dung bài viết phải có ít nhất 20 ký tự.');
      return;
    }

    try {
      if (editingId) {
        await apiFetch(`/knowledge/cms/articles/${editingId}`, {
          method: 'PATCH',
          body: JSON.stringify({
            title,
            category,
            summary,
            content,
            coverImageUrl: coverImageUrl || undefined,
          }),
        });
        setMessage('Đã cập nhật bài viết.');
      } else {
        await apiFetch('/knowledge/cms/articles', {
          method: 'POST',
          body: JSON.stringify({
            title,
            slug,
            category,
            summary,
            content,
            coverImageUrl: coverImageUrl || undefined,
          }),
        });
        setMessage('Đã tạo bài viết nháp (DRAFT).');
      }
      setEditingId(null);
      setTitle('');
      setSlug('');
      setSummary('');
      setContent('');
      setCoverImageUrl('');
      await loadArticles();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lưu bài viết thất bại');
    }
  }

  async function handleTransition(id: string, action: 'submit' | 'approve' | 'publish') {
    setError(null);
    setMessage(null);
    try {
      await apiFetch(`/knowledge/cms/articles/${id}/${action}`, { method: 'POST' });
      setMessage(`Đã chuyển trạng thái bài viết (${action}).`);
      await loadArticles();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Thao tác thất bại');
    }
  }

  async function handleSaveAssessment(e: React.FormEvent) {
    e.preventDefault();
    if (!editingAssmId) return;
    try {
      await apiFetch(`/assessments/admin/${editingAssmId}`, {
        method: 'PATCH',
        body: JSON.stringify({ title: assmTitle, description: assmDesc }),
      });
      setMessage('Đã cập nhật thang đo.');
      setEditingAssmId(null);
      await loadAssessments();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Cập nhật thang đo thất bại');
    }
  }

  async function toggleAssessmentActive(item: AdminAssessment) {
    try {
      await apiFetch(`/assessments/admin/${item.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ isActive: !item.isActive }),
      });
      await loadAssessments();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Thao tác thất bại');
    }
  }

  async function openQuestionEditor(assmId: string) {
    setError(null);
    setMessage(null);
    try {
      const data = await apiFetch<{
        versionNumber: number;
        submissionCount: number;
        questions: Array<{ prompt: string; isHighRisk: boolean; options: Array<{ label: string; score: number }> }>;
      }>(`/assessments/admin/${assmId}/questions`);
      setQEditorAssmId(assmId);
      setQVersionInfo({ versionNumber: data.versionNumber, submissionCount: data.submissionCount });
      setQList(
        data.questions.map((q) => ({
          prompt: q.prompt,
          isHighRisk: q.isHighRisk,
          options: q.options.map((o) => ({ label: o.label, score: o.score })),
        })),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể tải câu hỏi');
    }
  }

  async function saveQuestions() {
    if (!qEditorAssmId) return;
    setError(null);
    setMessage(null);
    try {
      const res = await apiFetch<{ versionNumber: number; bumped: boolean }>(
        `/assessments/admin/${qEditorAssmId}/questions`,
        {
          method: 'PUT',
          body: JSON.stringify({ questions: qList }),
        },
      );
      setMessage(
        res.bumped
          ? `Đã tạo phiên bản mới v${res.versionNumber} với bộ câu hỏi cập nhật.`
          : `Đã cập nhật bộ câu hỏi (v${res.versionNumber}).`,
      );
      setQEditorAssmId(null);
      await loadAssessments();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lưu câu hỏi thất bại');
    }
  }

  async function updateAppointmentStatus(
    id: string,
    status: 'CONFIRMED' | 'COMPLETED' | 'CANCELLED',
  ) {
    try {
      await apiFetch(`/appointments/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      setMessage(`Đã cập nhật lịch hẹn (${status}).`);
      await loadAppointments();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Cập nhật lịch hẹn thất bại');
    }
  }

  async function handleProvisionUser(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    try {
      await apiFetch('/auth/users', {
        method: 'POST',
        body: JSON.stringify({
          username: newUsername,
          displayName: newDisplayName,
          password: newPassword,
          role: newRole,
        }),
      });
      setMessage(`Đã cấp tài khoản ${newUsername} (${newRole}).`);
      setNewUsername('');
      setNewDisplayName('');
      await loadAccounts();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Cấp tài khoản thất bại');
    }
  }

  async function handleChangeAccountRole(id: string, role: AdminAccount['role']) {
    try {
      await apiFetch(`/auth/users/${id}/role`, {
        method: 'PATCH',
        body: JSON.stringify({ role }),
      });
      setMessage('Đã cập nhật role tài khoản.');
      await loadAccounts();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đổi role thất bại');
    }
  }

  async function handleToggleAccountStatus(acc: AdminAccount) {
    const nextStatus = acc.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    try {
      await apiFetch(`/auth/users/${acc.id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: nextStatus }),
      });
      setMessage(`Đã ${nextStatus === 'SUSPENDED' ? 'khóa' : 'mở khóa'} tài khoản ${acc.username}.`);
      await loadAccounts();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Cập nhật trạng thái thất bại');
    }
  }

  async function handleCreateSlot(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    try {
      await apiFetch('/appointments/availability', {
        method: 'POST',
        body: JSON.stringify({
          startAt: new Date(`${slotDate}T${slotStartTime}:00`).toISOString(),
          endAt: new Date(`${slotDate}T${slotEndTime}:00`).toISOString(),
        }),
      });
      setMessage('Đã mở khung giờ trống mới.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Mở khung giờ thất bại');
    }
  }

  const timeOptions = Array.from({ length: 45 }, (_, i) => {
    const totalMins = 7 * 60 + i * 15;
    const h = String(Math.floor(totalMins / 60)).padStart(2, '0');
    const m = String(totalMins % 60).padStart(2, '0');
    return `${h}:${m}`;
  });

  const tabs: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
    { id: 'knowledge', label: 'Góc Kiến thức', icon: <BookOpen className="h-4 w-4" /> },
    ...(user.role === 'ADMIN' || user.role === 'SUPER_ADMIN'
      ? [{ id: 'assessment' as const, label: 'Thang đo Tâm lý', icon: <ClipboardCheck className="h-4 w-4" /> }]
      : []),
    { id: 'appointments', label: 'Lịch Tư vấn', icon: <Calendar className="h-4 w-4" /> },
    ...(user.role === 'ADMIN' || user.role === 'SUPER_ADMIN'
      ? [{ id: 'accounts' as const, label: 'Quản lý Tài khoản', icon: <Users className="h-4 w-4" /> }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1600px] px-6 py-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1E293B]">Trang Quản trị</h1>
            <p className="text-sm text-[#64748B]">
              {user.displayName} ({user.role})
            </p>
          </div>
        </div>

        {/* 4-Tab Navigation */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-[#E2E8F0] pb-3">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setMessage(null);
                setError(null);
                router.replace(`/admin?tab=${t.id}`);
              }}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${tab === t.id
                ? 'bg-[#52796F] text-white shadow-sm'
                : 'bg-white text-[#64748B] hover:text-[#1E293B]'
                }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {message && (
          <p className="mt-4 rounded-xl bg-[#A4C3B2]/25 px-4 py-2.5 text-sm font-medium text-[#52796F]">
            {message}
          </p>
        )}
        {error && (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700">{error}</p>
        )}

        {/* TAB 1: KNOWLEDGE */}
        {tab === 'knowledge' && (
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <Card className="p-6 sm:p-8 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#1E293B]">
                  {editingId ? <Edit3 className="h-4 w-4 text-[#52796F]" /> : <Plus className="h-4 w-4 text-[#52796F]" />}
                  {editingId ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}
                </h2>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setPreviewMode(!previewMode)}
                    className="px-3 py-1.5 text-xs"
                  >
                    {previewMode ? 'Quay lại soạn thảo' : 'Xem trước'}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setShowGuide(true)}
                    className="px-3 py-1.5 text-xs"
                  >
                    Hướng dẫn đăng bài
                  </Button>
                </div>
              </div>

              {previewMode ? (
                <div className="mt-4 space-y-3 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] p-5">
                  <Badge>{category}</Badge>
                  <h3 className="text-xl font-bold text-[#1E293B]">{title || 'Chưa có tiêu đề'}</h3>
                  <p className="text-sm text-[#64748B]">{summary || 'Chưa có tóm tắt'}</p>
                  <div className="whitespace-pre-wrap text-sm leading-relaxed text-[#1E293B]">
                    {content || 'Chưa có nội dung'}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSaveArticle} className="mt-4 space-y-4">
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Tiêu đề bài viết"
                    required
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-4 py-2.5 text-base font-medium"
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    {!editingId && (
                      <input
                        value={slug}
                        onChange={(e) => setSlug(e.target.value)}
                        placeholder="Slug (vd: ky-nang-giam-stress)"
                        required
                        className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2 text-sm"
                      />
                    )}
                    <input
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="Chủ đề"
                      required
                      className={`w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2 text-sm ${editingId ? 'sm:col-span-2' : ''}`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#64748B]">Ảnh bìa</label>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={handleImageUpload}
                        disabled={uploading}
                        className="hidden"
                      />
                      <Button
                        type="button"
                        variant="secondary"
                        disabled={uploading}
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3 py-2 text-xs"
                      >
                        <ImagePlus className="h-4 w-4" />
                        {uploading ? 'Đang tải ảnh...' : 'Chọn & Upload ảnh'}
                      </Button>
                      <input
                        value={coverImageUrl}
                        onChange={(e) => setCoverImageUrl(e.target.value)}
                        placeholder="Hoặc dán URL ảnh bìa..."
                        className="flex-1 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-xs"
                      />
                    </div>
                    {coverImageUrl && (
                      <div className="mt-2.5 space-y-1.5">
                        <img
                          src={coverImageUrl}
                          alt="Preview ảnh bìa"
                          className="max-h-44 w-full rounded-xl border border-[#E2E8F0] object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setCoverImageUrl('')}
                          className="text-xs font-medium text-red-600 hover:underline"
                        >
                          Xóa ảnh bìa
                        </button>
                      </div>
                    )}
                  </div>
                  <textarea
                    rows={2}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Tóm tắt ngắn gọn"
                    required
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm"
                  />
                  <textarea
                    rows={12}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Nội dung chi tiết (hỗ trợ Markdown: ## Tiêu đề, * Danh sách, **In đậm**)"
                    required
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-4 py-3 text-sm leading-relaxed"
                  />
                  <div className="flex gap-2">
                    <Button type="submit" className="px-6">
                      {editingId ? 'Lưu thay đổi' : 'Tạo nháp'}
                    </Button>
                    {editingId && (
                      <Button type="button" variant="outline" onClick={() => setEditingId(null)}>
                        Hủy
                      </Button>
                    )}
                  </div>
                </form>
              )}
            </Card>

            <Card className="p-5 lg:col-span-1">
              <h2 className="text-base font-semibold text-[#1E293B]">
                Danh sách bài viết ({articles.length})
              </h2>
              <div className="mt-4 max-h-[75vh] space-y-3 overflow-y-auto pr-1">
                {articles.map((art) => (
                  <div
                    key={art.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6]/60 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge>{art.status}</Badge>
                        <span className="text-xs text-[#64748B]">{art.category}</span>
                      </div>
                      <h3 className="mt-1 text-sm font-semibold text-[#1E293B]">{art.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setEditingId(art.id);
                          setTitle(art.title);
                          setSlug(art.slug);
                          setCategory(art.category);
                          setSummary(art.summary);
                          setContent(art.content);
                          setCoverImageUrl(art.coverImageUrl ?? '');
                        }}
                        className="px-3 py-1.5 text-xs"
                      >
                        Sửa
                      </Button>
                      {art.status === 'DRAFT' && (
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => handleTransition(art.id, 'submit')}
                          className="px-3 py-1.5 text-xs"
                        >
                          <Send className="h-3.5 w-3.5" />
                          Gửi duyệt
                        </Button>
                      )}
                      {art.status === 'REVIEW' && (
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => handleTransition(art.id, 'approve')}
                          className="px-3 py-1.5 text-xs"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Duyệt
                        </Button>
                      )}
                      {art.status === 'APPROVED' && (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') && (
                        <Button
                          type="button"
                          onClick={() => handleTransition(art.id, 'publish')}
                          className="px-3 py-1.5 text-xs"
                        >
                          Xuất bản
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* TAB 2: ASSESSMENT */}
        {tab === 'assessment' && (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') && (
          <Card className="mt-6 p-6">
            <h2 className="text-base font-semibold text-[#1E293B]">
              Quản lý Thang đo Tâm lý ({assessments.length})
            </h2>
            {editingAssmId && (
              <form
                onSubmit={handleSaveAssessment}
                className="mt-4 space-y-3 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] p-4"
              >
                <input
                  value={assmTitle}
                  onChange={(e) => setAssmTitle(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm"
                />
                <textarea
                  rows={2}
                  value={assmDesc}
                  onChange={(e) => setAssmDesc(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm"
                />
                <div className="flex gap-2">
                  <Button type="submit" className="px-4 py-1.5 text-xs">Lưu thang đo</Button>
                  <Button type="button" variant="outline" onClick={() => setEditingAssmId(null)} className="px-4 py-1.5 text-xs">Hủy</Button>
                </div>
              </form>
            )}
            <div className="mt-4 space-y-3">
              {assessments.map((assm) => (
                <div
                  key={assm.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6]/60 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge active={assm.isActive}>{assm.isActive ? 'Đang bật' : 'Đang ẩn'}</Badge>
                      <span className="text-xs text-[#64748B]">{assm.code}</span>
                    </div>
                    <h3 className="mt-1 text-sm font-semibold text-[#1E293B]">{assm.title}</h3>
                    <p className="mt-0.5 text-xs text-[#64748B]">{assm.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => openQuestionEditor(assm.id)}
                      className="px-3 py-1.5 text-xs"
                    >
                      Câu hỏi
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setEditingAssmId(assm.id);
                        setAssmTitle(assm.title);
                        setAssmDesc(assm.description);
                      }}
                      className="px-3 py-1.5 text-xs"
                    >
                      Sửa
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => toggleAssessmentActive(assm)}
                      className="px-3 py-1.5 text-xs"
                    >
                      {assm.isActive ? 'Ẩn' : 'Bật'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {qEditorAssmId && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
                <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#A4C3B2] bg-[#FAF9F6] p-6 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-[#1E293B]">
                      Chỉnh sửa bộ câu hỏi (v{qVersionInfo?.versionNumber})
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      {qVersionInfo && qVersionInfo.submissionCount > 0
                        ? `Phiên bản hiện tại đã có ${qVersionInfo.submissionCount} lượt làm — khi lưu sẽ tự động nâng lên v${qVersionInfo.versionNumber + 1}.`
                        : 'Chưa có lượt làm bài — cập nhật trực tiếp trên phiên bản hiện tại.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() =>
                        setQList((prev) => [
                          ...prev,
                          {
                            prompt: 'Câu hỏi mới...',
                            isHighRisk: false,
                            options: [
                              { label: 'Không bao giờ', score: 0 },
                              { label: 'Thỉnh thoảng', score: 1 },
                              { label: 'Thường xuyên', score: 2 },
                              { label: 'Luôn luôn', score: 3 },
                            ],
                          },
                        ])
                      }
                      className="px-3 py-1.5 text-xs"
                    >
                      + Thêm câu hỏi ({qList.length})
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setQEditorAssmId(null)}
                      className="px-3 py-1.5 text-xs"
                    >
                      Đóng
                    </Button>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {qList.map((q, qi) => (
                    <div key={qi} className="rounded-xl border border-[#E2E8F0] bg-white p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#52796F]">Câu {qi + 1}</span>
                        <div className="flex items-center gap-3">
                          <label className="flex cursor-pointer items-center gap-1 text-xs text-[#64748B] hover:text-[#1E293B]">
                            <input
                              type="checkbox"
                              checked={q.isHighRisk}
                              onChange={(e) => {
                                const next = [...qList];
                                next[qi].isHighRisk = e.target.checked;
                                setQList(next);
                              }}
                              className="cursor-pointer"
                            />
                            Nguy cơ cao
                          </label>
                          <button
                            type="button"
                            onClick={() => setQList((prev) => prev.filter((_, idx) => idx !== qi))}
                            className="cursor-pointer rounded px-1.5 py-0.5 text-xs text-red-600 transition hover:bg-red-50 hover:underline"
                          >
                            Xóa
                          </button>
                        </div>
                      </div>
                      <input
                        value={q.prompt}
                        onChange={(e) => {
                          const next = [...qList];
                          next[qi].prompt = e.target.value;
                          setQList(next);
                        }}
                        className="w-full rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-sm"
                      />

                      <div className="space-y-1.5 pt-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-[#64748B]">Đáp án &amp; Điểm</span>
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...qList];
                              next[qi].options.push({
                                label: 'Lựa chọn mới',
                                score: next[qi].options.length,
                              });
                              setQList(next);
                            }}
                            className="cursor-pointer rounded px-1.5 py-0.5 text-xs font-medium text-[#52796F] transition hover:bg-[#A4C3B2]/20 hover:underline"
                          >
                            + Thêm đáp án
                          </button>
                        </div>
                        {q.options.map((opt, oi) => (
                          <div key={oi} className="flex items-center gap-2">
                            <input
                              value={opt.label}
                              onChange={(e) => {
                                const next = [...qList];
                                next[qi].options[oi].label = e.target.value;
                                setQList(next);
                              }}
                              placeholder="Nhãn đáp án"
                              className="flex-1 rounded-lg border border-[#E2E8F0] bg-[#FAF9F6] px-2.5 py-1 text-xs"
                            />
                            <input
                              type="number"
                              value={opt.score}
                              onChange={(e) => {
                                const next = [...qList];
                                next[qi].options[oi].score = Number(e.target.value);
                                setQList(next);
                              }}
                              className="w-16 rounded-lg border border-[#E2E8F0] bg-[#FAF9F6] px-2 py-1 text-xs"
                            />
                            {q.options.length > 2 && (
                              <button
                                type="button"
                                onClick={() => {
                                  const next = [...qList];
                                  next[qi].options = next[qi].options.filter((_, idx) => idx !== oi);
                                  setQList(next);
                                }}
                                className="cursor-pointer rounded px-1.5 py-0.5 text-xs text-red-500 transition hover:bg-red-50 hover:underline"
                              >
                                Xóa
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex gap-2">
                  <Button type="button" onClick={saveQuestions} className="px-4 py-2 text-xs">
                    Lưu bộ câu hỏi
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setQEditorAssmId(null)} className="px-4 py-2 text-xs">
                    Đóng
                  </Button>
                </div>
                </div>
              </div>
            )}
          </Card>
        )}

        {/* TAB 3: APPOINTMENTS */}
        {tab === 'appointments' && (
          <div className="mt-6 space-y-6">
            <Card className="p-6">
              <h2 className="text-base font-semibold text-[#1E293B]">
                Mở khung giờ trống mới
              </h2>
              <form onSubmit={handleCreateSlot} className="mt-3 flex flex-wrap items-end gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#64748B]">Ngày</label>
                  <input
                    type="date"
                    value={slotDate}
                    onChange={(e) => setSlotDate(e.target.value)}
                    required
                    className="mt-1 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#64748B]">Bắt đầu</label>
                  <select
                    value={slotStartTime}
                    onChange={(e) => setSlotStartTime(e.target.value)}
                    className="mt-1 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-xs"
                  >
                    {timeOptions.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#64748B]">Kết thúc</label>
                  <select
                    value={slotEndTime}
                    onChange={(e) => setSlotEndTime(e.target.value)}
                    className="mt-1 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-xs"
                  >
                    {timeOptions.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <Button type="submit" className="px-4 py-2 text-xs">
                  Mở khung giờ
                </Button>
              </form>
            </Card>

            {(user.role === 'COUNSELOR' || user.role === 'SUPER_ADMIN') && (
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="border-[#F6BD60]/60 bg-[#F6BD60]/10 p-5">
                <h3 className="text-sm font-bold text-[#1E293B]">
                  Nhắc lịch hôm nay ({todayReminders.length})
                </h3>
                <div className="mt-3 space-y-2">
                  {todayReminders.map((r) => (
                    <div key={r.id} className="rounded-lg bg-white p-3 text-xs">
                      <span className="font-semibold">{r.student.displayName}</span> —{' '}
                      {new Date(r.availability.startAt).toLocaleTimeString('vi-VN', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  ))}
                  {todayReminders.length === 0 && (
                    <p className="text-xs text-[#64748B]">Không có ca hẹn nào trong hôm nay.</p>
                  )}
                </div>
              </Card>

              <Card className="p-5">
                <h3 className="text-sm font-bold text-[#1E293B]">
                  Thông báo lịch hẹn mới ({notifications.length})
                </h3>
                <div className="mt-3 max-h-40 space-y-2 overflow-y-auto">
                  {notifications.slice(0, 5).map((n) => (
                    <div key={n.id} className="rounded-lg bg-[#FAF9F6] p-2.5 text-xs text-[#64748B]">
                      <span className="font-medium text-[#1E293B]">{n.templateCode}</span> •{' '}
                      {new Date(n.createdAt).toLocaleString('vi-VN')}
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <p className="text-xs text-[#64748B]">Chưa có thông báo mới.</p>
                  )}
                </div>
              </Card>
            </div>
            )}

            {(user.role === 'COUNSELOR' || user.role === 'SUPER_ADMIN') && (
            <Card className="p-6">
              <h2 className="text-base font-semibold text-[#1E293B]">
                Quản lý Lịch Tư vấn ({appointments.length})
              </h2>
              <div className="mt-4 space-y-3">
                {appointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6]/60 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <Badge>{apt.status}</Badge>
                      <p className="mt-1 text-sm font-semibold text-[#1E293B]">
                        Học sinh: {apt.student.displayName} • Chuyên viên: {apt.counselor.displayName}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {new Date(apt.availability.startAt).toLocaleString('vi-VN')}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {apt.status === 'PENDING' && (
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => updateAppointmentStatus(apt.id, 'CONFIRMED')}
                          className="px-3 py-1.5 text-xs"
                        >
                          Xác nhận
                        </Button>
                      )}
                      {apt.status === 'CONFIRMED' && (
                        <Button
                          type="button"
                          onClick={() => updateAppointmentStatus(apt.id, 'COMPLETED')}
                          className="px-3 py-1.5 text-xs"
                        >
                          Hoàn thành
                        </Button>
                      )}
                      {apt.status !== 'CANCELLED' && apt.status !== 'COMPLETED' && (
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => updateAppointmentStatus(apt.id, 'CANCELLED')}
                          className="px-3 py-1.5 text-xs"
                        >
                          Hủy
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
                {appointments.length === 0 && (
                  <p className="text-sm text-[#64748B]">Chưa có lịch hẹn nào.</p>
                )}
              </div>
            </Card>
            )}
          </div>
        )}

        {/* TAB 4: ACCOUNTS */}
        {tab === 'accounts' && (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') && (
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <Card className="p-6 lg:col-span-1">
              <h2 className="flex items-center gap-2 text-base font-semibold text-[#1E293B]">
                <UserPlus className="h-4 w-4 text-[#52796F]" />
                Cấp tài khoản mới
              </h2>
              <form onSubmit={handleProvisionUser} className="mt-4 space-y-3">
                <input
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="Tên đăng nhập"
                  required
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
                <input
                  value={newDisplayName}
                  onChange={(e) => setNewDisplayName(e.target.value)}
                  placeholder="Tên hiển thị"
                  required
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Mật khẩu"
                  required
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as typeof newRole)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-sm"
                >
                  <option value="STUDENT">STUDENT</option>
                  <option value="TEACHER">TEACHER</option>
                  <option value="COUNSELOR">COUNSELOR</option>
                  <option value="PRINCIPAL">PRINCIPAL</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
                <Button type="submit" className="w-full">
                  Tạo tài khoản
                </Button>
              </form>
            </Card>

            <Card className="p-6 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-[#1E293B]">
                  Danh sách tài khoản ({accounts.length})
                </h2>
                <input
                  value={accountQuery}
                  onChange={(e) => setAccountQuery(e.target.value)}
                  placeholder="Tìm username hoặc tên..."
                  className="rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-1.5 text-xs"
                />
              </div>

              <div className="mt-4 space-y-3">
                {accounts
                  .filter(
                    (a) =>
                      !accountQuery.trim() ||
                      a.username.toLowerCase().includes(accountQuery.toLowerCase()) ||
                      a.displayName.toLowerCase().includes(accountQuery.toLowerCase()),
                  )
                  .map((acc) => (
                    <div
                      key={acc.id}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6]/60 p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge active={acc.status === 'ACTIVE'}>{acc.status}</Badge>
                          <span className="text-xs font-medium text-[#64748B]">@{acc.username}</span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[#1E293B]">{acc.displayName}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={acc.role}
                          onChange={(e) =>
                            handleChangeAccountRole(acc.id, e.target.value as AdminAccount['role'])
                          }
                          className="rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#1E293B]"
                        >
                          <option value="STUDENT">STUDENT</option>
                          <option value="TEACHER">TEACHER</option>
                          <option value="COUNSELOR">COUNSELOR</option>
                          <option value="PRINCIPAL">PRINCIPAL</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>
                        <Button
                          type="button"
                          variant={acc.status === 'ACTIVE' ? 'outline' : 'secondary'}
                          onClick={() => handleToggleAccountStatus(acc)}
                          className="px-3 py-1.5 text-xs"
                        >
                          {acc.status === 'ACTIVE' ? 'Khóa' : 'Mở khóa'}
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </Card>
          </div>
        )}
      </main>

      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <Card className="max-w-lg p-6">
            <h2 className="text-lg font-bold text-[#1E293B]">Hướng dẫn đăng bài Góc Kiến thức</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[#64748B]">
              <li>Nhập <strong>Tiêu đề</strong>, <strong>Slug</strong> (chữ thường không dấu, nối bằng dấu gạch ngang) và <strong>Chủ đề</strong>.</li>
              <li>Bấm <strong>Chọn &amp; Upload ảnh</strong> để tải ảnh bìa lên (tối đa 5MB).</li>
              <li>Viết <strong>Tóm tắt</strong> và <strong>Nội dung</strong> (dùng <code>## Tiêu đề</code>, <code>* Danh sách</code>, <code>**In đậm**</code>).</li>
              <li>Bấm <strong>Xem trước</strong> để kiểm tra bố cục, sau đó bấm <strong>Tạo nháp</strong>.</li>
              <li>Ở danh sách bên phải, bấm <strong>Gửi duyệt → Duyệt → Xuất bản</strong> để bài viết hiện lên Góc Kiến thức.</li>
            </ol>
            <div className="mt-5 text-right">
              <Button type="button" onClick={() => setShowGuide(false)}>Đã hiểu</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
