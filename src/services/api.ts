const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('gramseva_jwt');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || 'API request failed');
  }
  return res.json();
}

export const api = {
  health: () => request<{ status: string; database: string }>('/health'),
  login: (phone: string, password: string) =>
    request<{ token: string; user: unknown }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ phone, password }),
    }),
  register: (payload: { name: string; phone: string; password: string; role?: string }) =>
    request<{ token: string; user: unknown }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getServices: () => request<unknown[]>('/services'),
  getBookings: () => request<unknown[]>('/applications'),
  createBooking: (payload: unknown) =>
    request<unknown>('/applications', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateBookingStatus: (id: string, status: string) =>
    request<unknown>(`/applications/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),
};
