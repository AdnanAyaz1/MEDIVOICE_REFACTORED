'use client';

import type { ChartTooltipProps } from '@/types';

export function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.1)] rounded-xl px-3 py-2 shadow-[0_4px_16px_-4px_rgba(15,23,42,0.1)]">
      <p className="text-[10px] text-slate-400 font-medium mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-xs font-bold text-slate-900">
          {p.value}
        </p>
      ))}
    </div>
  );
}
