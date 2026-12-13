'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Clock, Search } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { Badge, Card } from '@/components/ui';
import { KNOWLEDGE_CATEGORIES, MOCK_ARTICLES } from '@/data/mockData';
import { apiFetch } from '@/lib/api-client';
import { useAuthStore } from '@/lib/auth-store';

interface ApiArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  coverImageUrl?: string | null;
}

export default function KnowledgePage() {
  const user = useAuthStore((s) => s.user);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [apiArticles, setApiArticles] = useState<ApiArticle[] | null>(null);

  useEffect(() => {
    if (!user) {
      setApiArticles(null);
      return;
    }
    apiFetch<ApiArticle[]>('/knowledge/articles')
      .then(setApiArticles)
      .catch(() => setApiArticles(null));
  }, [user]);

  const sourceArticles = (apiArticles ?? []).map((a, idx) => ({
    slug: a.slug,
    title: a.title,
    category: a.category,
    summary: a.summary,
    readTime: '4 phút đọc',
    featured: idx === 0,
    accentColor: idx % 2 === 0 ? '#A4C3B2' : '#F6BD60',
    coverImageUrl: a.coverImageUrl ?? null,
  }));

  const filtered = sourceArticles.filter((a) => {
    const matchCat =
      selectedCategory === 'Tất cả' || a.category === selectedCategory;
    const matchQuery =
      !query.trim() ||
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.summary.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  const featured = filtered.find((a) => a.featured) ?? filtered[0];
  const rest = filtered.filter((a) => a.slug !== featured?.slug);

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1600px] px-6 py-10 lg:px-12">
        {/* Hero Search & Category Filters */}
        <section className="max-w-3xl">
          <h1 className="text-2xl font-bold text-[#1E293B] sm:text-3xl">
            Góc Kiến thức
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Những bài viết ngắn, dễ đọc giúp bạn hiểu hơn về cảm xúc và cách chăm sóc sức khỏe tinh thần mỗi ngày.
          </p>

          <div className="relative mt-5">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#64748B]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm kiếm bài viết, chủ đề..."
              className="w-full rounded-xl border border-[#E2E8F0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1E293B] outline-none focus:border-[#6B9080]"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {KNOWLEDGE_CATEGORIES.map((cat) => (
              <Badge
                key={cat}
                active={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Badge>
            ))}
          </div>
        </section>

        {/* Featured Post */}
        {featured && (
          <section className="mt-8">
            <Link href={`/knowledge/${featured.slug}`}>
              <Card className="grid overflow-hidden transition hover:border-[#A4C3B2] md:grid-cols-5">
                <div
                  className="flex min-h-44 items-center justify-center p-6 md:col-span-2"
                  style={{ backgroundColor: `${featured.accentColor}30` }}
                >
                  <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none">
                    <circle cx="60" cy="60" r="46" fill={featured.accentColor} fillOpacity="0.45" />
                    <circle cx="60" cy="60" r="28" fill="#52796F" fillOpacity="0.35" />
                  </svg>
                </div>
                <div className="flex flex-col justify-center p-6 md:col-span-3 md:p-8">
                  <div className="flex items-center gap-2">
                    <Badge>{featured.category}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                      <Clock className="h-3.5 w-3.5" />
                      {featured.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-[#1E293B]">
                    {featured.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {featured.summary}
                  </p>
                </div>
              </Card>
            </Link>
          </section>
        )}

        {/* 3-Column Grid */}
        <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {rest.map((article) => (
            <Link key={article.slug} href={`/knowledge/${article.slug}`}>
              <Card className="flex h-full flex-col overflow-hidden transition hover:border-[#A4C3B2]">
                <div
                  className="flex h-32 items-center justify-center"
                  style={{ backgroundColor: `${article.accentColor}25` }}
                >
                  <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none">
                    <rect x="14" y="14" width="52" height="52" rx="18" fill={article.accentColor} fillOpacity="0.5" />
                  </svg>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <Badge>{article.category}</Badge>
                    <h3 className="mt-3 line-clamp-2 text-base font-semibold text-[#1E293B]">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#64748B]">
                      {article.summary}
                    </p>
                  </div>
                  <p className="mt-4 inline-flex items-center gap-1 text-xs text-[#64748B]">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </p>
                </div>
              </Card>
            </Link>
          ))}
        </section>

        {!user && (
          <Card className="mt-8 p-6 text-center">
            <p className="text-sm text-[#64748B]">
              Vui lòng đăng nhập để xem dữ liệu bài viết của trường từ hệ thống.
            </p>
            <Link
              href="/login"
              className="mt-3 inline-block rounded-xl bg-[#52796F] px-4 py-2 text-sm font-medium text-white"
            >
              Đăng nhập
            </Link>
          </Card>
        )}

        {user && filtered.length === 0 && (
          <p className="mt-8 text-sm text-[#64748B]">
            Không tìm thấy bài viết phù hợp với từ khóa của bạn.
          </p>
        )}
      </main>
    </div>
  );
}
