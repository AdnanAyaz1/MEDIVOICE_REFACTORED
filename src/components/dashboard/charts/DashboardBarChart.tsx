'use client';

import { WeeklyBarChart } from './WeeklyBarChart';
import type { WeeklyBarChartProps } from '@/types';

export function DashboardBarChart({ calls }: WeeklyBarChartProps) {
  return <WeeklyBarChart calls={calls} />;
}
