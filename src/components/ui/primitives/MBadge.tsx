'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MBadgeProps {
  children: ReactNode;
  variant?: 'default' | 'info' | 'success' | 'warning' | 'error' | 'outline';
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

const variantMap = {
  default: 'bg-slate-100 text-slate-600 border-slate-200',
  info: 'bg-gradient-to-br from-[rgba(13,148,136,0.1)] to-[rgba(13,148,136,0.05)] text-[#0d9488] border-[rgba(13,148,136,0.15)]',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  error: 'bg-rose-50 text-rose-600 border-rose-200',
  outline: 'bg-transparent text-slate-600 border-slate-200',
};

const dotColorMap = {
  default: 'bg-slate-400',
  info: 'bg-[#0d9488]',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  error: 'bg-rose-500',
  outline: 'bg-slate-400',
};

const sizeMap = {
  sm: 'px-1.5 py-0.5 text-[10px]',
  md: 'px-2 py-0.5 text-xs',
};

export function MBadge({ children, variant = 'default', size = 'sm', dot, className }: MBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-semibold border',
        sizeMap[size],
        variantMap[variant],
        className
      )}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', dotColorMap[variant])} />}
      {children}
    </span>
  );
}
