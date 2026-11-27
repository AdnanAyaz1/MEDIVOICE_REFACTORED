'use client';

import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '@/components/ui/card';
import { ChartTooltip } from './ChartTooltip';
import { CHART_COLORS } from '@/constants';
import type { WeeklyBarChartProps } from '@/types';

export function WeeklyBarChart({ calls }: WeeklyBarChartProps) {
  const data = useMemo(() => {
    const hours = ['6am', '8am', '10am', '12pm', '2pm', '4pm', '6pm', '8pm'];
    const hourRanges = [6, 8, 10, 12, 14, 16, 18, 20];

    return hours.map((hour, i) => {
      const startHour = hourRanges[i];
      const endHour = hourRanges[i + 1] ?? 24;
      const count = calls.filter((c) => {
        const h = new Date(c.createdAt).getHours();
        return h >= startHour && h < endHour;
      }).length;
      return { hour, calls: count };
    });
  }, [calls]);

  const hasData = data.some((d) => d.calls > 0);

  return (
    <Card variant="glass" padding="lg" className="h-full">
      <div className="mb-4">
        <h3 className="text-sm font-bold text-slate-900 tracking-tight">Peak Hours</h3>
        <p className="text-[11px] text-slate-400 mt-0.5">Call volume by time of day</p>
      </div>
      <div className="h-44">
        {!hasData ? (
          <div className="flex h-full items-center justify-center text-xs text-slate-400">
            No data yet
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(13,148,136,0.06)" vertical={false} />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="calls" fill={CHART_COLORS.teal} radius={[4, 4, 0, 0]} maxBarSize={28} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
}
