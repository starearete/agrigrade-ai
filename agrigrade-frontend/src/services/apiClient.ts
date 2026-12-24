export function isLocalBrowserHost(): boolean {
  return (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  );
}

/**
 * Resolves the backend API base URL. Uses same-origin '/api/v1' on hosted origins
 * when no external VITE_API_URL is configured (or if VITE_API_URL accidentally points to localhost),
 * avoiding cross-origin preflight CORS errors against sleeping/rate-limited backend edges.
 */
export function getApiBaseUrl(): string {
  const configured = (import.meta.env.VITE_API_URL as string | undefined)?.trim();
  const isLocal = isLocalBrowserHost();
  if (configured) {
    const pointsToLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(configured);
    if (isLocal || !pointsToLocal) {
      return configured.replace(/\/+$/, '');
    }
  }
  if (!isLocal) {
    return '/api/v1';
  }
  return 'https://agrigrade-backend-0g8z.onrender.com/api/v1';
}

export function getBackendOrigin(): string {
  return getApiBaseUrl().replace(/\/api\/v1\/?$/, '');
}

const BASE_URL = getApiBaseUrl();

/**
 * Resolves the Python AI engine origin from VITE_AI_ENGINE_URL, or falls back to
 * local FastAPI only when running on localhost so hosted HTTPS pages avoid local probes.
 */
export function getAiEngineBaseUrl(): string | null {
  const configured = (import.meta.env.VITE_AI_ENGINE_URL as string | undefined)?.trim();
  if (configured) {
    return configured.replace(/\/api\/v1(\/ai\/analyze)?\/?$/i, '').replace(/\/+$/, '');
  }
  if (isLocalBrowserHost()) {
    return 'http://127.0.0.1:5000';
  }
  return null;
}

export class ApiError extends Error {
  status: number;
  data: any;

  constructor(message: string, status: number, data?: any) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${BASE_URL}${endpoint.startsWith('/') ? endpoint : '/' + endpoint}`;
  const token = localStorage.getItem('AGRIGRADE_ACCESS_TOKEN');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config: RequestInit = {
    ...options,
    headers,
  };

  const response = await fetch(url, config);

  if (response.status === 204) {
    return {} as T;
  }

  let data: any;
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    data = await response.json();
  } else {
    data = await response.text();
  }

  if (!response.ok) {
    const message =
      typeof data === 'object' && data !== null && data.message
        ? data.message
        : typeof data === 'string' && data.length > 0
        ? data
        : `Request failed with status ${response.status}`;

    if (response.status === 401) {
      localStorage.removeItem('AGRIGRADE_ACCESS_TOKEN');
      localStorage.removeItem('AGRIGRADE_REFRESH_TOKEN');
      localStorage.removeItem('AGRIGRADE_SESSION_USER');
    }

    throw new ApiError(message, response.status, data);
  }

  return data as T;
}

export const apiClient = {
  get<T>(endpoint: string, params?: Record<string, any>, headers?: Record<string, string>): Promise<T> {
    let url = endpoint;
    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          searchParams.append(key, String(value));
        }
      });
      const qs = searchParams.toString();
      if (qs) {
        url += (url.includes('?') ? '&' : '?') + qs;
      }
    }
    return request<T>(url, { method: 'GET', headers });
  },

  post<T>(endpoint: string, body?: any, headers?: Record<string, string>): Promise<T> {
    return request<T>(endpoint, {
      method: 'POST',
      body: body !== undefined ? JSON.stringify(body) : undefined,
      headers,
    });
  },

  put<T>(endpoint: string, body?: any, headers?: Record<string, string>): Promise<T> {
    return request<T>(endpoint, {
      method: 'PUT',
      body: body !== undefined ? JSON.stringify(body) : undefined,
      headers,
    });
  },

  patch<T>(endpoint: string, body?: any, headers?: Record<string, string>): Promise<T> {
    return request<T>(endpoint, {
      method: 'PATCH',
      body: body !== undefined ? JSON.stringify(body) : undefined,
      headers,
    });
  },

  delete<T>(endpoint: string, headers?: Record<string, string>): Promise<T> {
    return request<T>(endpoint, { method: 'DELETE', headers });
  },

  async postFormData<T>(endpoint: string, formData: FormData): Promise<T> {
    const url = `${BASE_URL}${endpoint.startsWith('/') ? endpoint : '/' + endpoint}`;
    const token = localStorage.getItem('AGRIGRADE_ACCESS_TOKEN');
    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: formData,
    });

    if (response.status === 204) {
      return {} as T;
    }

    let data: any;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    if (!response.ok) {
      const message =
        typeof data === 'object' && data !== null && data.message
          ? data.message
          : typeof data === 'string' && data.length > 0
          ? data
          : `Upload failed with status ${response.status}`;
      throw new ApiError(message, response.status, data);
    }

    return data as T;
  },
};
