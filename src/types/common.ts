export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface User extends BaseEntity {
  email: string;
  full_name: string;
  avatar?: string;
  role: 'user' | 'admin';
  isActive: boolean;
}

export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export type Theme = 'light' | 'dark' | 'system';

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';
