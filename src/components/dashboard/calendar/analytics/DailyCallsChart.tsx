'use client';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import {
  ANALYTICS_TOOLTIP_STYLE,
  ANALYTICS_AXIS_TICK_STYLE,
  ANALYTICS_GRID_STROKE,
  ANALYTICS_COLORS,
} from '@/constants';
import type { DailyCallsChartProps } from '@/types';

export function DailyCallsChart({ data }: DailyCallsChartProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_1px_3px_-1px_rgba(0,0,0,0.03)] p-4 sm:p-6">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">Calls Over Time</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke={ANALYTICS_GRID_STROKE} />
            <XAxis dataKey="date" tick={ANALYTICS_AXIS_TICK_STYLE} />
            <YAxis tick={ANALYTICS_AXIS_TICK_STYLE} />
            <Tooltip contentStyle={ANALYTICS_TOOLTIP_STYLE} />
            <Bar dataKey="calls" fill={ANALYTICS_COLORS[0]} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
