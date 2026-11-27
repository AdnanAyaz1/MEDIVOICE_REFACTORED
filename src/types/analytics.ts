export interface AnalyticsStats {
  totalCalls: number;
  completedCalls: number;
  totalPatients: number;
  avgDuration: number;
}

export interface AnalyticsChartItem {
  name: string;
  value: number;
}

export interface DailyCallItem {
  date: string;
  calls: number;
}

export interface UseAnalyticsDataReturn {
  stats: AnalyticsStats;
  outcomeData: AnalyticsChartItem[];
  sentimentData: AnalyticsChartItem[];
  dailyCalls: DailyCallItem[];
  isLoading: boolean;
}

export interface AnalyticsStatCardsProps {
  stats: AnalyticsStats;
}

export interface DailyCallsChartProps {
  data: DailyCallItem[];
}

export interface OutcomeDistributionChartProps {
  data: AnalyticsChartItem[];
}

export interface SentimentDistributionChartProps {
  data: AnalyticsChartItem[];
}
