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
  ANALYTICS_COLORS,
  ANALYTICS_PIE_TOOLTIP_STYLE,
  ANALYTICS_AXIS_TICK_STYLE,
  ANALYTICS_GRID_STROKE,
} from '@/constants';
import type { SentimentDistributionChartProps } from '@/types';

export function SentimentDistributionChart({ data }: SentimentDistributionChartProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_1px_3px_-1px_rgba(0,0,0,0.03)] p-6">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">Sentiment Distribution</h3>
      <div className="h-48 flex items-center justify-center">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={ANALYTICS_GRID_STROKE} />
              <XAxis type="number" tick={ANALYTICS_AXIS_TICK_STYLE} />
              <YAxis
                type="category"
                dataKey="name"
                tick={ANALYTICS_AXIS_TICK_STYLE}
                width={80}
              />
              <Tooltip contentStyle={ANALYTICS_PIE_TOOLTIP_STYLE} />
              <Bar dataKey="value" fill={ANALYTICS_COLORS[1]} radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-xs text-slate-400">No sentiment data yet</p>
        )}
      </div>
    </div>
  );
}
