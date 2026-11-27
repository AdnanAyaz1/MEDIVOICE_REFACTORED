'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'glass' | 'elevated';
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-5 lg:p-6',
  lg: 'p-6 lg:p-8',
};

const variantMap = {
  default: [
    'bg-white/80 backdrop-blur-sm',
    'border border-[rgba(13,148,136,0.06)]',
    'shadow-[0_1px_3px_rgba(15,23,42,0.03),0_4px_16px_-4px_rgba(15,23,42,0.05)]',
  ].join(' '),
  glass: [
    'bg-white/60 backdrop-blur-xl',
    'border border-[rgba(13,148,136,0.08)]',
    'shadow-[0_4px_30px_rgba(15,23,42,0.04)]',
  ].join(' '),
  elevated: [
    'bg-white/90 backdrop-blur-sm',
    'border border-[rgba(13,148,136,0.1)]',
    'shadow-[0_4px_16px_-4px_rgba(13,148,136,0.12),0_8px_32px_-8px_rgba(15,23,42,0.08)]',
  ].join(' '),
};

const hoverMap = {
  true: 'transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[rgba(13,148,136,0.2)] hover:shadow-[0_4px_16px_-4px_rgba(13,148,136,0.12),0_8px_32px_-8px_rgba(15,23,42,0.08)]',
  false: '',
};

export function Card({
  children,
  className,
  variant = 'default',
  hover = false,
  padding = 'md',
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl',
        variantMap[variant],
        paddingMap[padding],
        hover && hoverMap.true,
        className
      )}
    >
      {children}
    </div>
  );
}
