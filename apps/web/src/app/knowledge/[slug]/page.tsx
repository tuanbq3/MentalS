'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Clock, MessageCircleHeart } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { Badge, Card } from '@/components/ui';
import { MOCK_ARTICLES } from '@/data/mockData';
import { apiFetch } from '@/lib/api-client';
import { useAuthStore } from '@/lib/auth-store';

interface ArticleDetail {
  title: string;
  category: string;
  summary?: string;
  content: string | string[];
  coverImageUrl?: string | null;
  readTime?: string;
}

export default function KnowledgeDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? '';
  const user = useAuthStore((s) => s.user);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);
  const [article, setArticle] = useState<ArticleDetail | null>(null);
  const [notFoundErr, setNotFoundErr] = useState(false);

  useEffect(() => {
    if (!slug || !user) return;
    apiFetch<ArticleDetail>(`/knowledge/articles/slug/${encodeURIComponent(slug)}`)
      .then((data) => {
        setArticle(data);
        setNotFoundErr(false);
      })
      .catch(() => {
        setNotFoundErr(true);
      });
  }, [slug, user]);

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
        <main className="mx-auto max-w-3xl px-4 py-12 text-center">
          <p className="text-sm text-[#64748B]">Vui lòng đăng nhập để đọc bài viết.</p>
          <Link href="/login" className="mt-4 inline-block rounded-xl bg-[#52796F] px-4 py-2 text-sm font-medium text-white">
            Đăng nhập
          </Link>
        </main>
      </div>
    );
  }

  if (notFoundErr) {
    return (
      <div className="min-h-screen bg-[#FAF9F6]">
        <SiteHeader />
        <main className="mx-auto max-w-3xl px-4 py-12 text-center">
          <p className="text-base text-[#64748B]">Không tìm thấy bài viết này.</p>
          <Link href="/knowledge" className="mt-4 inline-block text-sm font-medium text-[#52796F] hover:underline">
            Quay lại Góc kiến thức
          </Link>
        </main>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-[#FAF9F6]">
        <SiteHeader />
        <main className="mx-auto max-w-3xl px-4 py-12 text-sm text-[#64748B]">
          Đang tải bài viết...
        </main>
      </div>
    );
  }

  const blocks = Array.isArray(article.content)
    ? article.content
    : article.content.split(/\n+/);

  function renderInline(text: string) {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={i} className="font-semibold text-[#1E293B]">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <span key={i}>{part}</span>
      ),
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <SiteHeader />

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Link
          href="/knowledge"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52796F] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại Góc kiến thức
        </Link>

        <article className="mt-6">
          <div className="flex items-center gap-3">
            <Badge>{article.category}</Badge>
            <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime ?? '4 phút đọc'}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold leading-snug text-[#1E293B]">
            {article.title}
          </h1>

          {article.summary && (
            <p className="mt-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-base leading-relaxed text-[#64748B]">
              {article.summary}
            </p>
          )}

          {article.coverImageUrl && (
            <img
              src={article.coverImageUrl}
              alt={article.title}
              className="mt-6 max-h-80 w-full rounded-2xl object-cover"
            />
          )}

          <div className="mt-6 space-y-3 text-base leading-relaxed text-[#1E293B] sm:text-lg">
            {blocks.map((line, idx) => {
              const trimmed = line.trim();
              if (!trimmed) return null;
              if (trimmed.startsWith('### ')) {
                return (
                  <h3 key={idx} className="pt-4 text-lg font-semibold text-[#52796F]">
                    {renderInline(trimmed.replace(/^###\s+/, ''))}
                  </h3>
                );
              }
              if (trimmed.startsWith('## ')) {
                return (
                  <h2 key={idx} className="pt-4 text-xl font-bold text-[#1E293B]">
                    {renderInline(trimmed.replace(/^##\s+/, ''))}
                  </h2>
                );
              }
              if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
                return (
                  <div key={idx} className="flex gap-2.5 pl-2">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#52796F]" />
                    <p>{renderInline(trimmed.replace(/^[*-]\s+/, ''))}</p>
                  </div>
                );
              }
              if (/^\d+\.\s+/.test(trimmed)) {
                const num = trimmed.match(/^(\d+\.)\s+/)?.[1];
                return (
                  <div key={idx} className="flex gap-2.5 pl-2">
                    <span className="font-semibold text-[#52796F]">{num}</span>
                    <p>{renderInline(trimmed.replace(/^\d+\.\s+/, ''))}</p>
                  </div>
                );
              }
              return <p key={idx}>{renderInline(trimmed)}</p>;
            })}
          </div>
        </article>

        <Card className="mt-10 bg-[#A4C3B2]/15 p-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-semibold text-[#1E293B]">
                Bạn thấy đồng cảm với bài viết này?
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Hãy chia sẻ với chuyên viên hoặc Người bạn đồng hành tại đây.
              </p>
            </div>
            <Link
              href="/chat"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#52796F] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#43655C]"
            >
              <MessageCircleHeart className="h-4 w-4" />
              Trò chuyện ngay
            </Link>
          </div>
        </Card>
      </main>
    </div>
  );
}
