'use client';

import { CalendarDays, List } from 'lucide-react';
import type { AppointmentViewSwitcherProps } from '@/types';

export function AppointmentViewSwitcher({
  activeTab,
  onTabChange,
}: AppointmentViewSwitcherProps) {
  return (
    <div className="inline-flex items-center p-1 rounded-xl bg-white border border-slate-200/80 shadow-sm self-start sm:self-auto">
      <button
        type="button"
        onClick={() => onTabChange('calendar')}
        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
          activeTab === 'calendar'
            ? 'bg-teal-500 text-white shadow-sm shadow-teal-500/20'
            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
        }`}
      >
        <CalendarDays className="w-4 h-4" />
        Calendar View
      </button>
      <button
        type="button"
        onClick={() => onTabChange('table')}
        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
          activeTab === 'table'
            ? 'bg-teal-500 text-white shadow-sm shadow-teal-500/20'
            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
        }`}
      >
        <List className="w-4 h-4" />
        Table View
      </button>
    </div>
  );
}
