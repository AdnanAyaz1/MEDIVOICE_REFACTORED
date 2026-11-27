'use client';

import { CallsOverTimeChart } from './CallsOverTimeChart';
import { OutcomePieChart } from './OutcomePieChart';
import type { ChartProps } from '@/types';

export function DashboardCharts({ calls, appointments }: ChartProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2">
        <CallsOverTimeChart calls={calls} appointments={appointments} />
      </div>
      <OutcomePieChart calls={calls} />
    </div>
  );
}
