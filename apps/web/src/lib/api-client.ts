import { useAuthStore } from './auth-store';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

const ERROR_TRANSLATIONS: Record<string, string> = {
  'endAt must be after startAt': 'Thời gian kết thúc phải sau thời gian bắt đầu.',
  'Slot is already booked': 'Khung giờ này đã có người đặt, vui lòng chọn giờ khác.',
  'Invalid credentials': 'Sai mã trường, tên đăng nhập hoặc mật khẩu.',
  'School not found': 'Không tìm thấy mã trường.',
  'Username already exists in this school': 'Tên đăng nhập đã tồn tại trong trường này.',
  'Slug already exists in this school': 'Slug bài viết đã tồn tại trong trường này.',
  'Assessment code already exists in this school': 'Mã thang đo đã tồn tại trong trường này.',
  'Article not found': 'Không tìm thấy bài viết.',
  'Assessment not found': 'Không tìm thấy thang đo.',
  'Availability slot not found': 'Không tìm thấy khung giờ.',
  'Unauthorized': 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.',
  'Forbidden resource': 'Bạn không có quyền thực hiện thao tác này.',
};

function formatErrorMessage(raw: unknown, status: number): string {
  const text = Array.isArray(raw)
    ? raw.join(', ')
    : typeof raw === 'string'
      ? raw
      : `Yêu cầu thất bại (${status})`;
  return ERROR_TRANSLATIONS[text] ?? text;
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  retry = true,
): Promise<T> {
  const { accessToken, refreshToken, setSession, clearSession } =
    useAuthStore.getState();
  const headers = new Headers(options.headers);
  headers.set('Content-Type', 'application/json');
  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (res.status === 401 && !path.startsWith('/auth/')) {
    if (retry && refreshToken) {
      const refreshRes = await fetch(`${API_BASE}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });
      if (refreshRes.ok) {
        const data = await refreshRes.json();
        setSession(data.accessToken, data.refreshToken, data.user);
        return apiFetch<T>(path, options, false);
      }
    }
    clearSession();
    if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
      window.location.href = '/login';
    }
  }

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(formatErrorMessage(errBody.message, res.status));
  }

  return res.json() as Promise<T>;
}
