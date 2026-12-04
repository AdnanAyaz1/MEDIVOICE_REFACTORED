'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ANALYTICS_AXIS_TICK_STYLE,
  ANALYTICS_COLORS,
  ANALYTICS_GRID_STROKE,
  ANALYTICS_TOOLTIP_STYLE,
} from '@/constants';
import type { PeakHoursChartProps } from '@/types';

export function PeakHoursChart({ data }: PeakHoursChartProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_1px_3px_-1px_rgba(0,0,0,0.03)] p-4 sm:p-6">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-slate-900">Peak Hours</h3>
        <p className="text-xs text-slate-400 mt-0.5">Call volume by time of day</p>
      </div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke={ANALYTICS_GRID_STROKE} />
            <XAxis dataKey="hour" tick={ANALYTICS_AXIS_TICK_STYLE} />
            <YAxis tick={ANALYTICS_AXIS_TICK_STYLE} allowDecimals={false} />
            <Tooltip contentStyle={ANALYTICS_TOOLTIP_STYLE} />
            <Bar
              dataKey="calls"
              fill={ANALYTICS_COLORS[0]}
              radius={[6, 6, 0, 0]}
              barSize={26}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
