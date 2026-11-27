'use client';

import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  label: string;
  className: string;
  dotClass: string;
}

export function StatusBadge({ label, className, dotClass }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border',
        className
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full', dotClass)} />
      {label}
    </span>
  );
}
