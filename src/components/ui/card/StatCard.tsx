'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Card } from './Card';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  change?: { value: string; positive: boolean };
  className?: string;
  iconClassName?: string;
}

export function StatCard({ icon, label, value, change, className, iconClassName }: StatCardProps) {
  return (
    <Card hover padding="lg" className={cn('group relative overflow-hidden h-full', className)}>
      {/* Gradient accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#0d9488]/20 via-[#0d9488]/40 to-[#0d9488]/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="flex items-start justify-between gap-4 h-full">
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1 tracking-wide">{label}</p>
            <p className="text-3xl font-bold text-slate-900 tracking-tight leading-none">{value}</p>
          </div>
          {change && (
            <div className={cn(
              'mt-3 flex items-center gap-1 text-xs font-semibold',
              change.positive ? 'text-emerald-600' : 'text-rose-500'
            )}>
              <span className={cn(
                'inline-block w-0 h-0 border-l-[3px] border-r-[3px] border-b-[4px] border-l-transparent border-r-transparent',
                change.positive
                  ? 'border-b-emerald-600'
                  : 'border-t-rose-500 border-b-transparent rotate-180'
              )} />
              {change.value}
            </div>
          )}
        </div>

        <div className={cn(
          'flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br border flex items-center justify-center transition-all duration-300 group-hover:shadow-[0_0_16px_-4px_rgba(13,148,136,0.25)]',
          iconClassName ?? 'from-[rgba(13,148,136,0.12)] to-[rgba(13,148,136,0.06)] border-[rgba(13,148,136,0.1)] text-[#0d9488]'
        )}>
          {icon}
        </div>
      </div>
    </Card>
  );
}
