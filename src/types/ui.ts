import type { LucideIcon } from 'lucide-react';
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
import type { AppointmentStatus } from './appointments';
import type { CallOutcome, CallSentiment } from './calls';

export type VisiblePage = number | 'ellipsis';

export interface PaginationProps {
  totalPages?: number;
  shownCount?: number;
  totalCount?: number;
  pageSize?: number;
  isLoading?: boolean;
  onPageSizeChange?: (pageSize: number) => void;
  className?: string;
}

export interface UsePaginationOptions {
  totalPages?: number;
  pageSize?: number;
  onPageSizeChange?: (pageSize: number) => void;
}

export interface DropdownProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  align?: 'left' | 'right';
  direction?: 'down' | 'up';
  className?: string;
}

export interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'glass' | 'elevated';
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export interface AppointmentCardProps {
  patientName: string;
  patientPhone: string;
  date: string;
  time: string;
  duration?: number;
  status: AppointmentStatus;
  actions?: ReactNode;
  className?: string;
  onClick?: () => void;
}

export interface CallCardProps {
  patientPhone: string;
  patientName?: string;
  duration: string;
  outcome: CallOutcome;
  summary?: string;
  time: string;
  sentiment?: CallSentiment;
  actions?: ReactNode;
  className?: string;
  onClick?: () => void;
}

export interface DocumentCardProps {
  title: string;
  contentPreview?: string;
  uploadedAt?: string;
  wordCount?: number;
  actions?: ReactNode;
  className?: string;
  onClick?: () => void;
}

export interface ResultCardProps {
  title: string;
  subtitle?: string;
  meta?: string;
  badge?: { label: string; variant?: 'default' | 'success' | 'warning' | 'error' | 'info' };
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
}

export interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  change?: { value: string; positive: boolean };
  className?: string;
  iconClassName?: string;
}

export interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  containerClassName?: string;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  required?: boolean;
  hint?: string;
  icon?: LucideIcon | ReactNode;
  rightElement?: ReactNode;
  containerClassName?: string;
  labelClassName?: string;
}

export interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  fullScreen?: boolean;
  className?: string;
}

export interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export interface ConfirmDeleteModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  description: string;
  itemName?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isLoading?: boolean;
}

