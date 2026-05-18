export type RoleName = 'ROLE_USER' | 'ROLE_ADMIN' | 'ROLE_DOCTOR' | 'ROLE_CONTENT_MANAGER';

export interface User {
  id: string;
  email: string;
  phone?: string;
  firstName: string;
  lastName: string;
  roles: RoleName[];
  active: boolean;
}

export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface LoginRequest {
  login: string;
  password: string;
}
