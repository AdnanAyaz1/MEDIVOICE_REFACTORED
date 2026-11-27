'use client';

import type { PerformanceCardProps } from '@/types';

export function PerformanceCard({
  label,
  value,
  suffix,
  icon: Icon,
  trend,
}: PerformanceCardProps) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-white/50 border border-[rgba(13,148,136,0.06)]">
      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[rgba(13,148,136,0.1)] to-[rgba(13,148,136,0.05)] border border-[rgba(13,148,136,0.08)] flex items-center justify-center text-[#0d9488] flex-shrink-0">
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[11px] text-slate-400 font-medium">{label}</p>
        <div className="flex items-baseline gap-1">
          <p className="text-lg font-bold text-slate-900 leading-none">
            {value}
            {suffix && <span className="text-xs font-medium text-slate-400 ml-0.5">{suffix}</span>}
          </p>
          {trend && (
            <span className={`text-[10px] font-semibold ${trend.positive ? 'text-emerald-600' : 'text-rose-500'}`}>
              {trend.value}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
