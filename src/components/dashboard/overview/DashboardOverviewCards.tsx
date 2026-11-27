'use client';

import { Calendar, FileText, Phone, Users } from 'lucide-react';
import { StatCard } from '@/components/ui/card/StatCard';
import type { DashboardOverviewCardsProps } from '@/types';

export function DashboardOverviewCards({ stats }: DashboardOverviewCardsProps) {
  const completionRate =
    stats.totalCalls > 0
      ? `${Math.round((stats.completedCalls / stats.totalCalls) * 100)}% completed`
      : '0% completed';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Calls"
        value={stats.totalCalls.toString()}
        icon={<Phone className="w-5 h-5" />}
        change={{ value: completionRate, positive: stats.completedCalls > 0 }}
      />
      <StatCard
        label="Patients"
        value={stats.totalPatients.toString()}
        icon={<Users className="w-5 h-5" />}
        change={{ value: 'Active directory', positive: true }}
      />
      <StatCard
        label="Appointments"
        value={stats.totalAppointments.toString()}
        icon={<Calendar className="w-5 h-5" />}
        change={{ value: 'Clinic schedule', positive: true }}
      />
      <StatCard
        label="Knowledge Docs"
        value={stats.totalDocuments.toString()}
        icon={<FileText className="w-5 h-5" />}
        change={{ value: 'Indexed for AI', positive: true }}
      />
    </div>
  );
}
