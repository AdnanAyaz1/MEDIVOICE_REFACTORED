import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface RippleOptions {
  color?: string;
  duration?: number;
}

export interface AnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'default' | 'teal' | 'ghost' | 'outline' | 'destructive';
  size?: 'sm' | 'default' | 'lg';
}

export type VisiblePage = number | 'ellipsis';

export interface PaginationProps {
  totalPages?: number;
  shownCount?: number;
  totalCount?: number;
  pageSize?: number;
  onPageSizeChange?: (pageSize: number) => void;
  className?: string;
}

export interface UsePaginationOptions {
  totalPages?: number;
  pageSize?: number;
  onPageSizeChange?: (pageSize: number) => void;
}

