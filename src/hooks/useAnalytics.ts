'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '@/lib/api-client';
import type {
  AnalyticsChartItem,
  AnalyticsStats,
  DailyCallItem,
} from '@/types';

interface AnalyticsApiResponse {
  success: boolean;
  stats: AnalyticsStats;
  outcomeData: AnalyticsChartItem[];
  sentimentData: AnalyticsChartItem[];
  dailyCalls: DailyCallItem[];
}

const EMPTY_STATS: AnalyticsStats = {
  totalCalls: 0,
  completedCalls: 0,
  totalPatients: 0,
  avgDuration: 0,
};

export function useAnalytics() {
  const [stats, setStats] = useState<AnalyticsStats>(EMPTY_STATS);
  const [outcomeData, setOutcomeData] = useState<AnalyticsChartItem[]>([]);
  const [sentimentData, setSentimentData] = useState<AnalyticsChartItem[]>([]);
  const [dailyCalls, setDailyCalls] = useState<DailyCallItem[]>([]);
  const [daysFilter, setDaysFilter] = useState<string>('14');
  const [isLoading, setIsLoading] = useState(true);
  const requestIdRef = useRef(0);

  const fetchAnalytics = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setIsLoading(true);
    const days = daysFilter === 'all' ? '14' : daysFilter;
    const data = await api.get<AnalyticsApiResponse>(
      `/api/analytics?days=${days}`,
      {
        errorMessage: 'Failed to load analytics.',
      }
    );

    if (requestId !== requestIdRef.current) return;

    if (data) {
      setStats(data.stats ?? EMPTY_STATS);
      setOutcomeData(data.outcomeData ?? []);
      setSentimentData(data.sentimentData ?? []);
      setDailyCalls(data.dailyCalls ?? []);
    }

    setIsLoading(false);
  }, [daysFilter]);

  useEffect(() => {
    void fetchAnalytics();
  }, [fetchAnalytics]);

  const handleDaysFilter = useCallback((value: string) => {
    setDaysFilter(value === 'all' ? '14' : value);
  }, []);

  return {
    stats,
    outcomeData,
    sentimentData,
    dailyCalls,
    daysFilter,
    handleDaysFilter,
    isLoading,
    refetchAnalytics: fetchAnalytics,
  };
}
