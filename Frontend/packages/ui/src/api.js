/**
 * HTTP client dùng chung. Access token giữ trong bộ nhớ; refresh token nằm
 * trong cookie httpOnly (path /api/auth). Gặp 401 sẽ tự refresh một lần.
 */
export class ApiError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

const BASE = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) || '';
const MEDIA_BASE = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_MEDIA_URL) || BASE;

/** Chuyển đường dẫn media (/media/...) sang URL đầy đủ khi frontend chạy trên Cloudflare Pages / tách domain. */
export function mediaUrl(path) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  const base = String(MEDIA_BASE || '').replace(/\/$/, '');
  return base ? `${base}${path}` : path;
}

let accessToken = null;
let refreshing = null;
const listeners = new Set();

export function setAccessToken(t) {
  accessToken = t;
}

/** Đăng ký callback khi phiên hết hạn hẳn (refresh thất bại). */
export function onSessionExpired(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

async function raw(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    credentials: 'include',
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  if (res.status === 204) return { res, data: null };
  const data = await res.json().catch(() => null);
  return { res, data };
}

export async function refreshSession() {
  if (!refreshing) {
    refreshing = raw('POST', '/api/auth/refresh')
      .then(({ res, data }) => {
        if (!res.ok) throw new ApiError(res.status, data?.error?.code, data?.error?.message);
        setAccessToken(data.accessToken);
        return data;
      })
      .finally(() => {
        refreshing = null;
      });
  }
  return refreshing;
}

async function request(method, path, body) {
  let { res, data } = await raw(method, path, body);
  if (res.status === 401 && accessToken && !path.startsWith('/api/auth/')) {
    try {
      await refreshSession();
      ({ res, data } = await raw(method, path, body));
    } catch {
      setAccessToken(null);
      listeners.forEach((fn) => fn());
    }
  }
  if (!res.ok) {
    const e = data?.error || {};
    throw new ApiError(res.status, e.code || 'ERROR', e.message || 'Có lỗi xảy ra', e.details);
  }
  return data;
}

export const api = {
  get: (p) => request('GET', p),
  post: (p, b = {}) => request('POST', p, b),
  patch: (p, b) => request('PATCH', p, b),
  put: (p, b) => request('PUT', p, b),
  del: (p) => request('DELETE', p),
};

/** Tạo query string bỏ qua giá trị rỗng. */
export function qs(params) {
  const s = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '')).toString();
  return s ? `?${s}` : '';
}
