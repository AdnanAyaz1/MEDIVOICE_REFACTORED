import type {
  ReactNode,
  InputHTMLAttributes,
  ButtonHTMLAttributes,
  BaseSyntheticEvent,
} from 'react';
import type { LucideIcon } from 'lucide-react';
import type { UseFormRegister, FieldErrors } from 'react-hook-form';
import type { LoginInput, SignUpInput } from '@/lib/validations/auth';

export type { LoginInput, SignUpInput };

export interface AuthUser {
  id: string;
  email: string;
  role?: string;
  name?: string;
}

export interface ClinicInfo {
  id: string;
  name: string;
  phone?: string;
}

export interface Session {
  user: AuthUser;
  clinic?: ClinicInfo;
}

export interface AuthContextType {
  user: AuthUser | null;
  clinic: ClinicInfo | null;
  clinicId: string | null;
  isLoading: boolean;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

// Auth Component Props
export interface AuthLayoutProps {
  children: ReactNode;
}

export interface AuthCardProps {
  title: string;
  subtitle: string;
  badge?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: LucideIcon;
  hint?: string;
}

export interface AuthButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  isLoading?: boolean;
  loadingText?: string;
  icon?: boolean;
}

export interface AuthAlertProps {
  message: string | null;
}

export interface PasswordCriteria {
  hasMinLength: boolean;
  hasLetter: boolean;
  hasNumber: boolean;
}

export interface PasswordStrengthProps {
  criteria: PasswordCriteria;
  show: boolean;
}

export interface SocialAuthButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  provider?: 'google';
  isLoading?: boolean;
  loadingText?: string;
}

export interface AuthDividerProps {
  label?: string;
}

// Auth Hook Returns
export interface UseSocialAuthReturn {
  isLoading: boolean;
  signInWithGoogle: () => Promise<void>;
}

export interface UseLoginFormReturn {
  register: UseFormRegister<LoginInput>;
  handleSubmit: (e?: BaseSyntheticEvent) => Promise<void>;
  errors: FieldErrors<LoginInput>;
  isSubmitting: boolean;
  reset: () => void;
}

export interface UseSignUpFormReturn {
  register: UseFormRegister<SignUpInput>;
  handleSubmit: (e?: BaseSyntheticEvent) => Promise<void>;
  errors: FieldErrors<SignUpInput>;
  isSubmitting: boolean;
  passwordValue: string;
  passwordCriteria: PasswordCriteria;
  reset: () => void;
}



