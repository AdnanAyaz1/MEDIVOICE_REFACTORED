'use client';

import {
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  CalendarCheck2,
} from 'lucide-react';
import type { AppointmentStatsCardsProps } from '@/types';

export function AppointmentStatsCards({ stats }: AppointmentStatsCardsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
          <CalendarIcon className="w-4 h-4 text-teal-600" />
          Total Bookings
        </div>
        <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
      </div>
      <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Confirmed
        </div>
        <p className="text-2xl font-bold text-emerald-700">{stats.confirmed}</p>
      </div>
      <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
          <Clock className="w-4 h-4 text-teal-600" />
          Scheduled
        </div>
        <p className="text-2xl font-bold text-teal-700">{stats.scheduled}</p>
      </div>
      <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
          <CalendarCheck2 className="w-4 h-4 text-slate-500" />
          Completed
        </div>
        <p className="text-2xl font-bold text-slate-700">{stats.completed}</p>
      </div>
    </div>
  );
}
