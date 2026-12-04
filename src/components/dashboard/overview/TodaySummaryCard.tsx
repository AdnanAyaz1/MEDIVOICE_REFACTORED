'use client';

import { Activity } from 'lucide-react';
import type { TodaySummaryCardProps } from '@/types';

export function TodaySummaryCard({ today }: TodaySummaryCardProps) {
  const rows = [
    { label: 'Calls today', value: today.callsToday },
    { label: 'Appointments today', value: today.appointmentsToday },
    { label: 'Documents', value: today.totalDocuments },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_1px_3px_-1px_rgba(0,0,0,0.03)] p-4 sm:p-6 flex flex-col justify-between">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-4 h-4 text-[#0d9488]" />
        <h3 className="text-sm font-semibold text-slate-900">Today</h3>
      </div>

      <div className="space-y-4">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between text-sm">
            <span className="text-slate-500">{row.label}</span>
            <span className="font-semibold text-slate-900">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
