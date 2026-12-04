'use client';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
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
  SENTIMENT_CHART_COLORS,
} from '@/constants';
import type { SentimentDistributionChartProps } from '@/types';

export function SentimentDistributionChart({ data }: SentimentDistributionChartProps) {
  const getColor = (name: string, index: number) =>
    SENTIMENT_CHART_COLORS[name.toLowerCase()] ??
    ANALYTICS_COLORS[index % ANALYTICS_COLORS.length];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_1px_3px_-1px_rgba(0,0,0,0.03)] p-4 sm:p-6">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">Sentiment Distribution</h3>
      <div className="h-64 flex items-center justify-center">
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
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                {data.map((item, index) => (
                  <Cell
                    key={`sentiment-${item.name}`}
                    fill={getColor(item.name, index)}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-xs text-slate-400">No sentiment data yet</p>
        )}
      </div>
      <div className="flex flex-wrap gap-3 mt-2">
        {data.map((item, i) => (
          <div key={item.name} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: getColor(item.name, i) }}
            />
            <span className="text-[11px] text-slate-600 capitalize">{item.name}</span>
            <span className="text-[11px] font-semibold text-slate-900">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
