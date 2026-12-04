'use client';

import { cn } from '@/lib/utils';
import type { PageHeaderProps } from '@/types';

export function PageHeader({ title, description, accent = true, actions, className }: PageHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6 sm:mb-8',
        className
      )}
    >
      <div className={cn('relative', accent && 'pl-5 sm:pl-6')}>
        {accent && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-[#0d9488] to-[#14b8a6] rounded-full" />
        )}
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">{title}</h1>
        {description && (
          <p className="text-sm text-slate-500 mt-1">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}
