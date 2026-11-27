'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Card } from './Card';

interface ResultCardProps {
  title: string;
  subtitle?: string;
  meta?: string;
  badge?: { label: string; variant?: 'default' | 'success' | 'warning' | 'error' | 'info' };
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
}

const badgeVariantMap = {
  default: 'bg-slate-100 text-slate-600 border-slate-200',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  error: 'bg-rose-50 text-rose-600 border-rose-200',
  info: 'bg-gradient-to-br from-[rgba(13,148,136,0.1)] to-[rgba(13,148,136,0.05)] text-[#0d9488] border-[rgba(13,148,136,0.15)]',
};

export function ResultCard({
  title,
  subtitle,
  meta,
  badge,
  actions,
  children,
  className,
  onClick,
}: ResultCardProps) {
  return (
    <Card
      hover={!!onClick}
      padding="none"
      className={cn(
        'group relative overflow-hidden',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {/* Teal left accent bar on hover */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#0d9488] to-[#14b8a6] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="p-5 lg:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-sm font-semibold text-slate-900 truncate">{title}</h3>
              {badge && (
                <span className={cn(
                  'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border',
                  badgeVariantMap[badge.variant || 'default']
                )}>
                  {badge.label}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="text-xs text-slate-500 line-clamp-2">{subtitle}</p>
            )}
          </div>

          <div className="flex items-center gap-2">
            {meta && (
              <span className="text-xs text-slate-400 font-medium whitespace-nowrap">{meta}</span>
            )}
            {actions}
          </div>
        </div>

        {children && <div className="mt-3">{children}</div>}
      </div>
    </Card>
  );
}
