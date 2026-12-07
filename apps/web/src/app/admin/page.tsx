'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Edit3, Plus, Send, UserPlus } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { Badge, Button, Card } from '@/components/ui';
import { apiFetch } from '@/lib/api-client';
import { useAuthStore } from '@/lib/auth-store';

interface CmsArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  content: string;
  coverImageUrl?: string | null;
  status: 'DRAFT' | 'REVIEW' | 'APPROVED' | 'PUBLISHED';
  version: number;
}

export default function AdminPage() {
  const user = useAuthStore((s) => s.user);
  const [articles, setArticles] = useState<CmsArticle[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Article form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('Áp lực học tập');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  // Provision user form state
  const [newUsername, setNewUsername] = useState('');
  const [newDisplayName, setNewDisplayName] = useState('');
  const [newPassword, setNewPassword] = useState('DemoPass123!');
  const [newRole, setNewRole] = useState<'STUDENT' | 'TEACHER' | 'COUNSELOR' | 'PRINCIPAL' | 'ADMIN'>('STUDENT');

  async function loadArticles() {
    try {
      const data = await apiFetch<CmsArticle[]>('/knowledge/cms/articles');
      setArticles(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể tải danh sách bài viết');
    }
  }

  useEffect(() => {
    if (user && (user.role === 'ADMIN' || user.role === 'COUNSELOR')) {
      loadArticles();
    }
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FAF9F6]">
        <SiteHeader />
        <main className="mx-auto max-w-2xl p-8 text-center">
          <p className="text-sm text-[#64748B]">Vui lòng đăng nhập bằng tài khoản ADMIN hoặc COUNSELOR.</p>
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

  if (user.role !== 'ADMIN' && user.role !== 'COUNSELOR') {
    return (
      <div className="min-h-screen bg-[#FAF9F6]">
        <SiteHeader />
        <main className="mx-auto max-w-2xl p-8 text-center">
          <p className="text-sm text-red-700">Bạn không có quyền truy cập trang quản trị ({user.role}).</p>
        </main>
      </div>
    );
  }

  function startEdit(art: CmsArticle) {
    setEditingId(art.id);
    setTitle(art.title);
    setSlug(art.slug);
    setCategory(art.category);
    setSummary(art.summary);
    setContent(art.content);
    setCoverImageUrl(art.coverImageUrl ?? '');
    setMessage(null);
  }

  function resetForm() {
    setEditingId(null);
    setTitle('');
    setSlug('');
    setCategory('Áp lực học tập');
    setSummary('');
    setContent('');
    setCoverImageUrl('');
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
      resetForm();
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
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Cấp tài khoản thất bại');
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1E293B]">Quản trị nội dung &amp; Tài khoản</h1>
            <p className="text-sm text-[#64748B]">
              Đăng nhập: {user.displayName} ({user.role})
            </p>
          </div>
        </div>

        {message && (
          <p className="mt-4 rounded-xl bg-[#A4C3B2]/25 px-4 py-2.5 text-sm font-medium text-[#52796F]">
            {message}
          </p>
        )}
        {error && (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700">{error}</p>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Article Editor */}
          <Card className="p-6 lg:col-span-1">
            <h2 className="flex items-center gap-2 text-base font-semibold text-[#1E293B]">
              {editingId ? <Edit3 className="h-4 w-4 text-[#52796F]" /> : <Plus className="h-4 w-4 text-[#52796F]" />}
              {editingId ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}
            </h2>

            <form onSubmit={handleSaveArticle} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#64748B]">Tiêu đề</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>

              {!editingId && (
                <div>
                  <label className="block text-xs font-medium text-[#64748B]">Slug</label>
                  <input
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="vd: ky-nang-giam-stress"
                    required
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-sm"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#64748B]">Chủ đề</label>
                <input
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#64748B]">Ảnh bìa (Upload hoặc dán URL)</label>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="mt-1 block w-full text-xs text-[#64748B] file:mr-3 file:rounded-lg file:border-0 file:bg-[#A4C3B2]/30 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-[#52796F]"
                />
                <input
                  value={coverImageUrl}
                  onChange={(e) => setCoverImageUrl(e.target.value)}
                  placeholder="https://... hoặc /uploads/..."
                  className="mt-2 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-xs"
                />
                {coverImageUrl && (
                  <img
                    src={coverImageUrl}
                    alt="Preview"
                    className="mt-2 h-28 w-full rounded-xl object-cover"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#64748B]">Tóm tắt</label>
                <textarea
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  required
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#64748B]">Nội dung</label>
                <textarea
                  rows={5}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button type="submit" className="flex-1">
                  {editingId ? 'Lưu thay đổi' : 'Tạo nháp'}
                </Button>
                {editingId && (
                  <Button type="button" variant="outline" onClick={resetForm}>
                    Hủy
                  </Button>
                )}
              </div>
            </form>

            {user.role === 'ADMIN' && (
              <div className="mt-8 border-t border-[#E2E8F0] pt-6">
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#1E293B]">
                  <UserPlus className="h-4 w-4 text-[#52796F]" />
                  Cấp tài khoản mới
                </h2>
                <form onSubmit={handleProvisionUser} className="mt-3 space-y-2.5">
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
                  <Button type="submit" variant="secondary" className="w-full">
                    Tạo tài khoản
                  </Button>
                </form>
              </div>
            )}
          </Card>

          {/* Article List */}
          <Card className="p-6 lg:col-span-2">
            <h2 className="text-base font-semibold text-[#1E293B]">
              Danh sách bài viết CMS ({articles.length})
            </h2>

            <div className="mt-4 space-y-3">
              {articles.map((art) => (
                <div
                  key={art.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6]/60 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge>{art.status}</Badge>
                      <span className="text-xs text-[#64748B]">{art.category}</span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-semibold text-[#1E293B]">{art.title}</h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-[#64748B]">{art.summary}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => startEdit(art)}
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
                    {art.status === 'APPROVED' && user.role === 'ADMIN' && (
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
      </main>
    </div>
  );
}
