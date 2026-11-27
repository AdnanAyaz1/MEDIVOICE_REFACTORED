'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function AnimatedCard({
  children,
  className,
  hover = true,
  onClick,
}: AnimatedCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-xl bg-white border border-slate-200 shadow-sm',
        hover && 'transition-all duration-200 hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
}

function AnimatedCardContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('p-4', className)}>
      {children}
    </div>
  );
}

export { AnimatedCardContent };
