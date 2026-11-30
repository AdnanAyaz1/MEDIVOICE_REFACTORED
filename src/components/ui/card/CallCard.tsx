'use client';

import { StatusBadge } from '@/components/ui/tables';
import { CALL_OUTCOME_CONFIG, CALL_SENTIMENT_CONFIG } from '@/constants/calls';
import { cn } from '@/lib/utils';
import type { CallCardProps } from '@/types';
import { Card } from './Card';

export function CallCard({
  patientPhone,
  patientName,
  duration,
  outcome,
  summary,
  time,
  sentiment,
  actions,
  className,
  onClick,
}: CallCardProps) {
  const config = CALL_OUTCOME_CONFIG[outcome];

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
              <h3 className="text-sm font-semibold text-slate-900 truncate">
                {patientName || patientPhone}
              </h3>
              <StatusBadge
                label={config.label}
                className={config.className}
                dotClass={config.dotClass}
              />
            </div>
            <p className="text-xs text-slate-500">{patientPhone}</p>
          </div>

          <div className="flex items-center gap-3">
            {sentiment && (
              <div className={cn('w-2 h-2 rounded-full', CALL_SENTIMENT_CONFIG[sentiment].dotClass)} />
            )}
            <div className="text-right">
              <p className="text-xs font-medium text-slate-600">{duration}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">{time}</p>
            </div>
            {actions}
          </div>
        </div>

        {summary && (
          <p className="mt-3 text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {summary.replace(/^#+\s+/gm, '').replace(/[*_~`#]/g, '').trim()}
          </p>
        )}
      </div>
    </Card>
  );
}
