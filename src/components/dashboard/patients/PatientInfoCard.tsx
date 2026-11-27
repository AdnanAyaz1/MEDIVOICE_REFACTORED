'use client';

import type { PatientInfoCardProps } from '@/types';

export function PatientInfoCard({ label, value }: PatientInfoCardProps) {
  return (
    <div className="px-3 py-2.5 rounded-xl bg-slate-50/80 border border-[rgba(13,148,136,0.06)]">
      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{label}</p>
      <p className="text-sm font-medium text-slate-800 mt-0.5 truncate">{value}</p>
    </div>
  );
}
