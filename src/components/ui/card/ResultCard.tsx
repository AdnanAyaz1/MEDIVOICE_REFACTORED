'use client';

import { RESULT_CARD_BADGE_VARIANT_MAP } from '@/constants/ui';
import { cn } from '@/lib/utils';
import type { ResultCardProps } from '@/types';
import { Card } from './Card';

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
      onClick={onClick}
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
                <span
                  className={cn(
                    'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border',
                    RESULT_CARD_BADGE_VARIANT_MAP[badge.variant || 'default']
                  )}
                >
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
