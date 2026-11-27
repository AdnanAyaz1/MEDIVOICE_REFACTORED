'use client';

import { Phone, TrendingUp, Users, Calendar } from 'lucide-react';
import { StatCard } from '@/components/ui/card/StatCard';
import type { AnalyticsStatCardsProps } from '@/types';

export function AnalyticsStatCards({ stats }: AnalyticsStatCardsProps) {
  const completedRate = stats.totalCalls > 0
    ? `${Math.round((stats.completedCalls / stats.totalCalls) * 100)}% rate`
    : '0% rate';

  const formattedAvgDuration = stats.avgDuration > 0
    ? `${Math.floor(stats.avgDuration / 60)}m ${stats.avgDuration % 60}s`
    : '0m';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Calls"
        value={stats.totalCalls.toString()}
        icon={<Phone className="w-5 h-5" />}
        change={{ value: `${stats.totalCalls} total`, positive: true }}
      />
      <StatCard
        label="Completed Calls"
        value={stats.completedCalls.toString()}
        icon={<TrendingUp className="w-5 h-5" />}
        change={{ value: completedRate, positive: stats.completedCalls > 0 }}
      />
      <StatCard
        label="Total Patients"
        value={stats.totalPatients.toString()}
        icon={<Users className="w-5 h-5" />}
        change={{ value: 'Active directory', positive: true }}
      />
      <StatCard
        label="Avg. Duration"
        value={formattedAvgDuration}
        icon={<Calendar className="w-5 h-5" />}
        change={{ value: 'per call', positive: true }}
      />
    </div>
  );
}
