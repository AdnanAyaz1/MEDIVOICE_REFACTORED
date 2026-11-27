'use client';

import { motion } from 'framer-motion';
import { AgentStatus, PageHeader } from '@/components/dashboard';
import {
  DailyCallsChart,
  OutcomeDistributionChart,
  SentimentDistributionChart,
} from '@/components/dashboard/calendar/analytics';
import {
  DashboardOverviewCards,
  PeakHoursChart,
  PerformanceGridCard,
  QuickActionsCard,
  RecentCallsCard,
  TodaySummaryCard,
  UpcomingAppointmentsCard,
} from '@/components/dashboard/overview';
import { SettingsSkeleton } from '@/components/skeletons';
import { TableFilter } from '@/components/ui/filter';
import { ANALYTICS_PAGE_VARIANTS, ANALYTICS_RANGE_OPTIONS } from '@/constants';
import { useDashboardOverview } from '@/hooks';

export default function DashboardPage() {
  const {
    stats,
    today,
    peakHours,
    dailyCalls,
    outcomeData,
    sentimentData,
    recentCalls,
    upcomingAppointments,
    handleDaysFilter,
    isLoading,
  } = useDashboardOverview();

  return (
    <motion.div
      className="space-y-6"
      variants={ANALYTICS_PAGE_VARIANTS}
      initial="hidden"
      animate="visible"
    >
      <PageHeader
        title="Dashboard Overview"
        description="Overview of your clinic's AI phone agent activity, patients, and schedule."
        actions={
          <div className="flex items-center gap-3">
            <TableFilter
              label="Range"
              options={ANALYTICS_RANGE_OPTIONS}
              initialValue="14"
              onFilter={handleDaysFilter}
              align="right"
            />
            <AgentStatus />
          </div>
        }
      />

      {isLoading ? (
        <SettingsSkeleton />
      ) : (
        <>
          <DashboardOverviewCards stats={stats} />

          <DailyCallsChart data={dailyCalls} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <OutcomeDistributionChart data={outcomeData} />
            <SentimentDistributionChart data={sentimentData} />
          </div>

          <PeakHoursChart data={peakHours} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <TodaySummaryCard today={today} />
            <div className="lg:col-span-2">
              <PerformanceGridCard stats={stats} />
            </div>
          </div>

          <QuickActionsCard />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RecentCallsCard calls={recentCalls} />
            <UpcomingAppointmentsCard appointments={upcomingAppointments} />
          </div>
        </>
      )}
    </motion.div>
  );
}
