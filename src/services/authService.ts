import { apiPost } from './api';
import type { AuthCredentials, RegisterPayload, AuthResponse, User } from '@/types';

const mockUser: User = {
  id: 'user-001',
  email: 'john@example.com',
  displayName: 'John Doe',
  avatar: '/images/avatar.png',
  phone: '+1 (555) 123-4567',
  addresses: [
    {
      id: 'addr-001',
      label: 'Home',
      street: '123 Maple Street',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94105',
      isDefault: true,
    },
    {
      id: 'addr-002',
      label: 'Office',
      street: '456 Market Street',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94103',
      isDefault: false,
    },
  ],
  defaultAddressId: 'addr-001',
};

export async function login(credentials: AuthCredentials): Promise<AuthResponse> {
  const response = await apiPost<AuthResponse, AuthCredentials>(
    '/auth/login',
    credentials,
    { user: mockUser, token: 'mock-jwt-token-xyz' }
  );
  return response.data;
}

export async function register(payload: RegisterPayload): Promise<AuthResponse> {
  const response = await apiPost<AuthResponse, RegisterPayload>(
    '/auth/register',
    payload,
    {
      user: { ...mockUser, email: payload.email, displayName: payload.displayName },
      token: 'mock-jwt-token-new',
    }
  );
  return response.data;
}

export async function logout(): Promise<void> {
  await apiPost('/auth/logout', {}, { success: true });
}

export async function getCurrentUser(): Promise<User> {
  const response = await apiPost<User>('/auth/me', {}, mockUser);
  return response.data;
}
