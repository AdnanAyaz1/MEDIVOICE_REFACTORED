'use client';

import type { CallInfoCardProps } from '@/types';

export function CallInfoCard({ label, value, icon }: CallInfoCardProps) {
  return (
    <div className="px-3 py-2.5 rounded-xl bg-slate-50/80 border border-[rgba(13,148,136,0.06)]">
      <div className="flex items-center gap-1.5">
        {icon && <span className="text-slate-400">{icon}</span>}
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{label}</p>
      </div>
      <p className="text-sm font-semibold text-slate-800 mt-0.5">{value}</p>
    </div>
  );
}
