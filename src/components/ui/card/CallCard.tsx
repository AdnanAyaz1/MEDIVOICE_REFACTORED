'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Card } from './Card';

interface CallCardProps {
  patientPhone: string;
  patientName?: string;
  duration: string;
  outcome: 'completed' | 'transferred' | 'missed' | 'failed';
  summary?: string;
  time: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
  actions?: ReactNode;
  className?: string;
  onClick?: () => void;
}

const outcomeConfig = {
  completed: { label: 'Completed', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  transferred: { label: 'Transferred', className: 'bg-blue-50 text-blue-600 border-blue-200' },
  missed: { label: 'Missed', className: 'bg-rose-50 text-rose-600 border-rose-200' },
  failed: { label: 'Failed', className: 'bg-slate-100 text-slate-500 border-slate-200' },
};

const sentimentIndicator = {
  positive: 'bg-emerald-400',
  neutral: 'bg-slate-300',
  negative: 'bg-rose-400',
};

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
  const config = outcomeConfig[outcome];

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
              <h3 className="text-sm font-semibold text-slate-900 truncate">
                {patientName || patientPhone}
              </h3>
              <span className={cn(
                'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border',
                config.className
              )}>
                {config.label}
              </span>
            </div>
            <p className="text-xs text-slate-500">{patientPhone}</p>
          </div>

          <div className="flex items-center gap-3">
            {sentiment && (
              <div className={cn('w-2 h-2 rounded-full', sentimentIndicator[sentiment])} />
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
