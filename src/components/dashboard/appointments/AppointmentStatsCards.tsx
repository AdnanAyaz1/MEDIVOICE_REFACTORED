'use client';

import { StatCard } from '@/components/ui/card';
import type { AppointmentStatsCardsProps } from '@/types';
import {
  Calendar as CalendarIcon,
  CalendarCheck2,
  CheckCircle2,
  Clock,
} from 'lucide-react';

export function AppointmentStatsCards({ stats }: AppointmentStatsCardsProps) {
  const confirmedRate =
    stats.total > 0
      ? `${Math.round((stats.confirmed / stats.total) * 100)}% of bookings`
      : '0% of bookings';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Bookings"
        value={stats.total}
        icon={<CalendarIcon className="w-5 h-5" />}
        change={{ value: 'All appointments', positive: true }}
      />
      <StatCard
        label="Confirmed"
        value={stats.confirmed}
        icon={<CheckCircle2 className="w-5 h-5" />}
        iconClassName="from-emerald-500/15 to-emerald-500/5 border-emerald-500/15 text-emerald-600"
        change={{ value: confirmedRate, positive: stats.confirmed > 0 }}
      />
      <StatCard
        label="Scheduled"
        value={stats.scheduled}
        icon={<Clock className="w-5 h-5" />}
        iconClassName="from-amber-500/15 to-amber-500/5 border-amber-500/15 text-amber-600"
        change={{ value: 'Awaiting confirmation', positive: true }}
      />
      <StatCard
        label="Completed"
        value={stats.completed}
        icon={<CalendarCheck2 className="w-5 h-5" />}
        iconClassName="from-slate-500/10 to-slate-500/5 border-slate-200 text-slate-600"
        change={{ value: 'Finished visits', positive: true }}
      />
    </div>
  );
}
