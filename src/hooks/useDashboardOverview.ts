'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '@/lib/api-client';
import type {
  AnalyticsChartItem,
  Appointment,
  Call,
  DailyCallItem,
  DashboardOverviewStats,
  DashboardTodayStats,
  PeakHourItem,
} from '@/types';

interface DashboardOverviewResponse {
  success: boolean;
  stats: DashboardOverviewStats;
  today: DashboardTodayStats;
  peakHours: PeakHourItem[];
  dailyCalls: DailyCallItem[];
  outcomeData: AnalyticsChartItem[];
  sentimentData: AnalyticsChartItem[];
  recentCalls: Call[];
  upcomingAppointments: Appointment[];
}

const EMPTY_STATS: DashboardOverviewStats = {
  totalCalls: 0,
  completedCalls: 0,
  totalPatients: 0,
  avgDuration: 0,
  totalAppointments: 0,
  totalDocuments: 0,
};

const EMPTY_TODAY: DashboardTodayStats = {
  callsToday: 0,
  appointmentsToday: 0,
  totalDocuments: 0,
};

export function useDashboardOverview() {
  const [stats, setStats] = useState<DashboardOverviewStats>(EMPTY_STATS);
  const [today, setToday] = useState<DashboardTodayStats>(EMPTY_TODAY);
  const [peakHours, setPeakHours] = useState<PeakHourItem[]>([]);
  const [dailyCalls, setDailyCalls] = useState<DailyCallItem[]>([]);
  const [outcomeData, setOutcomeData] = useState<AnalyticsChartItem[]>([]);
  const [sentimentData, setSentimentData] = useState<AnalyticsChartItem[]>([]);
  const [recentCalls, setRecentCalls] = useState<Call[]>([]);
  const [upcomingAppointments, setUpcomingAppointments] = useState<Appointment[]>([]);
  const [daysFilter, setDaysFilter] = useState<string>('14');
  const [isLoading, setIsLoading] = useState(true);
  const requestIdRef = useRef(0);

  const fetchOverview = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setIsLoading(true);
    const days = daysFilter === 'all' ? '14' : daysFilter;
    const data = await api.get<DashboardOverviewResponse>(
      `/api/dashboard?days=${days}`,
      {
        errorMessage: 'Failed to load dashboard overview.',
      }
    );

    if (requestId !== requestIdRef.current) return;

    if (data) {
      setStats(data.stats ?? EMPTY_STATS);
      setToday(data.today ?? EMPTY_TODAY);
      setPeakHours(data.peakHours ?? []);
      setDailyCalls(data.dailyCalls ?? []);
      setOutcomeData(data.outcomeData ?? []);
      setSentimentData(data.sentimentData ?? []);
      setRecentCalls(data.recentCalls ?? []);
      setUpcomingAppointments(data.upcomingAppointments ?? []);
    }

    setIsLoading(false);
  }, [daysFilter]);

  useEffect(() => {
    void fetchOverview();
  }, [fetchOverview]);

  const handleDaysFilter = useCallback((value: string) => {
    setDaysFilter(value === 'all' ? '14' : value);
  }, []);

  return {
    stats,
    today,
    peakHours,
    dailyCalls,
    outcomeData,
    sentimentData,
    recentCalls,
    upcomingAppointments,
    daysFilter,
    handleDaysFilter,
    isLoading,
    refetchOverview: fetchOverview,
  };
}
