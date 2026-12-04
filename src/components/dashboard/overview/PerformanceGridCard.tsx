'use client';

import { Calendar, CheckCircle2, Clock, Phone, TrendingUp } from 'lucide-react';
import { PerformanceCard } from '@/components/dashboard/PerformanceCard';
import type { PerformanceGridCardProps } from '@/types';

export function PerformanceGridCard({ stats }: PerformanceGridCardProps) {
  const successRate =
    stats.totalCalls > 0
      ? Math.round((stats.completedCalls / stats.totalCalls) * 100)
      : 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_1px_3px_-1px_rgba(0,0,0,0.03)] p-4 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-4 h-4 text-[#0d9488]" />
        <h3 className="text-sm font-semibold text-slate-900">Performance</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <PerformanceCard
          label="Success Rate"
          value={successRate}
          suffix="%"
          icon={CheckCircle2}
          trend={{
            value: successRate >= 80 ? 'Good' : 'Fair',
            positive: successRate >= 80,
          }}
        />
        <PerformanceCard
          label="Avg Call Duration"
          value={stats.avgDuration}
          suffix="s"
          icon={Clock}
        />
        <PerformanceCard
          label="Total Calls"
          value={stats.totalCalls}
          icon={Phone}
        />
        <PerformanceCard
          label="Total Appointments"
          value={stats.totalAppointments}
          icon={Calendar}
        />
      </div>
    </div>
  );
}
