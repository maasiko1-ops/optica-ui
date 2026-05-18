import { api, saveTokens, clearTokens } from './api';
import { User } from '@/types/user';

export interface LoginPayload  { login: string; password: string; }
export interface RegisterPayload { email: string; password: string; firstName: string; lastName: string; phone?: string; }

function decodeJwt(token: string): Record<string, unknown> {
  try {
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
  } catch {
    return {};
  }
}

export function userFromToken(token: string): User | null {
  const p = decodeJwt(token);
  if (!p.sub) return null;
  return {
    id:        p.sub as string,
    email:     (p.email     as string) ?? '',
    firstName: (p.firstName as string) ?? '',
    lastName:  (p.lastName  as string) ?? '',
    roles:     (p.roles     as User['roles']) ?? [],
    active:    true,
  };
}

export async function login(payload: LoginPayload): Promise<User> {
  const { data } = await api.post<{ accessToken: string; refreshToken: string }>(
    '/api/v1/auth/login', payload
  );
  saveTokens(data.accessToken, data.refreshToken);
  return userFromToken(data.accessToken)!;
}

export async function register(payload: RegisterPayload): Promise<User> {
  const { data } = await api.post<{ accessToken: string; refreshToken: string }>(
    '/api/v1/auth/register', payload
  );
  saveTokens(data.accessToken, data.refreshToken);
  return userFromToken(data.accessToken)!;
}

export async function logout(refreshToken: string): Promise<void> {
  try { await api.post('/api/v1/auth/logout', { refreshToken }); } catch { /* ignore */ }
  clearTokens();
}

export async function getMe(): Promise<User> {
  const { data } = await api.get<User>('/api/v1/auth/me');
  return data;
}
