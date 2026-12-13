'use client';

import { useState } from 'react';
import { Lock, Menu, Send, Sparkles, Trash2, X } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { Badge, Button, Card } from '@/components/ui';
import { apiFetch } from '@/lib/api-client';
import { useAuthStore } from '@/lib/auth-store';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  safetyState?: 'NORMAL' | 'NEEDS_SUPPORT' | 'URGENT';
}

interface ChatResponse {
  message: string;
  safetyState: 'NORMAL' | 'NEEDS_SUPPORT' | 'URGENT';
}

const QUICK_PROMPTS = [
  'Mình đang áp lực thi cử',
  'Mình thấy khó hòa nhập với bạn bè',
  'Mình chỉ muốn tâm sự',
];

const TOPIC_HISTORY = [
  'Áp lực điểm số & kỳ thi',
  'Cải thiện giấc ngủ ban đêm',
  'Cân bằng cảm xúc tuổi học trò',
];

export default function ChatPage() {
  const user = useAuthStore((s) => s.user);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        'Chào bạn, mình là Người bạn đồng hành. Hôm nay bạn cảm thấy thế nào? Bạn có thể chia sẻ bất cứ điều gì đang bận tâm nhé.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  function renderInline(text: string) {
    const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        return <em key={i} className="italic">{part.slice(1, -1)}</em>;
      }
      return <span key={i}>{part}</span>;
    });
  }

  function renderChatContent(content: string) {
    return content.split(/\n+/).map((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return null;
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        return (
          <div key={idx} className="flex gap-2 pl-1">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-60" />
            <span>{renderInline(trimmed.slice(2))}</span>
          </div>
        );
      }
      return <p key={idx}>{renderInline(trimmed)}</p>;
    });
  }

  async function sendText(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const endpoint = user ? '/chat/message' : '/chat/anonymous';
      const res = await apiFetch<ChatResponse>(endpoint, {
        method: 'POST',
        body: JSON.stringify({
          message: trimmed,
          history: nextMessages.slice(-10).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      setMessages([
        ...nextMessages,
        { role: 'assistant', content: res.message, safetyState: res.safetyState },
      ]);
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: 'assistant',
          content:
            'Mình vẫn đang ở đây lắng nghe bạn. Nếu cần hỗ trợ trực tiếp, bạn có thể đặt lịch với chuyên viên tâm lý trường bất cứ lúc nào.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#1E293B]">Chủ đề gợi ý</h2>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="rounded-lg p-1 text-[#64748B] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-3 space-y-2">
          {TOPIC_HISTORY.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => {
                sendText(topic);
                setDrawerOpen(false);
              }}
              className="flex w-full items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2.5 text-left text-xs font-medium text-[#1E293B] transition hover:border-[#A4C3B2]"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#52796F]" />
              <span>{topic}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-[#A4C3B2]/20 p-3 text-xs leading-relaxed text-[#52796F]">
        <div className="flex items-center gap-1.5 font-semibold">
          <Lock className="h-3.5 w-3.5" />
          <span>Bảo mật &amp; Ẩn danh</span>
        </div>
        <p className="mt-1 text-[#64748B]">
          Nội dung trò chuyện chỉ tồn tại trong phiên hiện tại và không được lưu trữ mặc định.
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6]">
      <SiteHeader />

      <div className="mx-auto flex w-full max-w-[1600px] flex-1 gap-6 px-6 py-6 lg:px-12">
        {/* Desktop Sidebar (25%) */}
        <aside className="hidden w-1/4 shrink-0 lg:block">
          <Card className="h-[calc(100vh-8rem)]">{sidebarContent}</Card>
        </aside>

        {/* Mobile Drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-40 flex bg-slate-900/30 lg:hidden">
            <div className="h-full w-72 bg-white shadow-lg">{sidebarContent}</div>
            <div className="flex-1" onClick={() => setDrawerOpen(false)} />
          </div>
        )}

        {/* Main Chat (75%) */}
        <Card className="flex h-[calc(100vh-8rem)] flex-1 flex-col overflow-hidden">
          {/* Chat Header */}
          <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="rounded-xl p-1.5 text-[#64748B] hover:bg-slate-100 lg:hidden"
                aria-label="Mở chủ đề"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A4C3B2]/35 text-sm font-bold text-[#52796F]">
                NB
              </div>
              <div>
                <h1 className="text-sm font-semibold text-[#1E293B]">
                  Người bạn đồng hành
                </h1>
                <p className="flex items-center gap-1.5 text-xs text-[#64748B]">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Luôn sẵn sàng lắng nghe
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={() => setMessages(messages.slice(0, 1))}
              className="px-3 py-1.5 text-xs"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Làm mới
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#6B9080] text-white'
                      : 'bg-[#F1F5F9] text-[#1E293B]'
                  }`}
                >
                  <div className="space-y-1.5">{renderChatContent(m.content)}</div>
                  {m.safetyState === 'URGENT' && (
                    <p className="mt-2 rounded-xl bg-[#F6BD60]/30 px-3 py-2 text-xs font-medium text-[#1E293B]">
                      Ưu tiên an toàn: Hãy liên hệ chuyên viên tâm lý hoặc người lớn đáng tin cậy ngay lập tức.
                    </p>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1.5 rounded-2xl bg-[#F1F5F9] px-4 py-3">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#64748B]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#64748B] [animation-delay:0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#64748B] [animation-delay:0.3s]" />
                </div>
              </div>
            )}
          </div>

          {/* Quick Replies + Input */}
          <div className="border-t border-[#E2E8F0] bg-white p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {QUICK_PROMPTS.map((prompt) => (
                <Badge key={prompt} onClick={() => sendText(prompt)}>
                  {prompt}
                </Badge>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendText(input);
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Chia sẻ điều bạn đang nghĩ..."
                className="flex-1 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#1E293B] outline-none focus:border-[#6B9080]"
              />
              <Button type="submit" disabled={loading || !input.trim()}>
                <Send className="h-4 w-4" />
                Gửi
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}
