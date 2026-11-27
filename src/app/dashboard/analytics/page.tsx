'use client';

import { motion } from 'framer-motion';
import { PageHeader } from '@/components/dashboard/PageHeader';
import {
  AnalyticsStatCards,
  DailyCallsChart,
  OutcomeDistributionChart,
  SentimentDistributionChart,
} from '@/components/dashboard/calendar/analytics';
import { SettingsSkeleton } from '@/components/skeletons';
import { TableFilter } from '@/components/ui/filter';
import { ANALYTICS_PAGE_VARIANTS, ANALYTICS_RANGE_OPTIONS } from '@/constants';
import { useAnalytics } from '@/hooks';

export default function AnalyticsPage() {
  const {
    stats,
    outcomeData,
    sentimentData,
    dailyCalls,
    handleDaysFilter,
    isLoading,
  } = useAnalytics();

  return (
    <motion.div
      className="space-y-6"
      variants={ANALYTICS_PAGE_VARIANTS}
      initial="hidden"
      animate="visible"
    >
      <PageHeader
        title="Analytics"
        description="Monitor AI receptionist call volume, outcomes, and patient sentiment trends."
        actions={
          <TableFilter
            label="Range"
            options={ANALYTICS_RANGE_OPTIONS}
            initialValue="14"
            onFilter={handleDaysFilter}
            align="right"
          />
        }
      />

      {isLoading ? (
        <SettingsSkeleton />
      ) : (
        <>
          <AnalyticsStatCards stats={stats} />

          <DailyCallsChart data={dailyCalls} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <OutcomeDistributionChart data={outcomeData} />
            <SentimentDistributionChart data={sentimentData} />
          </div>
        </>
      )}
    </motion.div>
  );
}
