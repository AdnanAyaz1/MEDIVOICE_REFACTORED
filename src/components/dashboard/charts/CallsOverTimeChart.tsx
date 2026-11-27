'use client';

import { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '@/components/ui/card';
import { ChartTooltip } from './ChartTooltip';
import { CHART_COLORS, DAYS_OF_WEEK } from '@/constants';
import type { ChartProps } from '@/types';

export function CallsOverTimeChart({ calls, appointments }: ChartProps) {
  const data = useMemo(() => {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const recentCalls = calls.filter((c) => new Date(c.createdAt) >= weekAgo);
    const recentApts = appointments.filter((a) => new Date(a.date) >= weekAgo);

    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(weekAgo.getTime() + i * 24 * 60 * 60 * 1000);
      const dayStr = DAYS_OF_WEEK[date.getDay()];
      const dayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);

      const dayCalls = recentCalls.filter((c) => {
        const d = new Date(c.createdAt);
        return d >= dayStart && d < dayEnd;
      }).length;

      const dayApts = recentApts.filter((a) => {
        const d = new Date(a.date);
        return d >= dayStart && d < dayEnd;
      }).length;

      return { day: dayStr, calls: dayCalls, appointments: dayApts };
    });
  }, [calls, appointments]);

  const hasData = data.some((d) => d.calls > 0 || d.appointments > 0);

  return (
    <Card variant="glass" padding="lg" className="h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 tracking-tight">Calls & Appointments</h3>
          <p className="text-[11px] text-slate-400 mt-0.5">This week&apos;s activity</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[10px] font-medium text-slate-500">
            <span className="w-2 h-2 rounded-full bg-[#0d9488]" />
            Calls
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-medium text-slate-500">
            <span className="w-2 h-2 rounded-full bg-[#14b8a6]" />
            Appointments
          </span>
        </div>
      </div>
      <div className="h-56">
        {!hasData ? (
          <div className="flex h-full items-center justify-center text-xs text-slate-400">
            No data yet — calls will appear here
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="callsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CHART_COLORS.teal} stopOpacity={0.2} />
                  <stop offset="100%" stopColor={CHART_COLORS.teal} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="aptsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CHART_COLORS.tealLight} stopOpacity={0.15} />
                  <stop offset="100%" stopColor={CHART_COLORS.tealLight} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(13,148,136,0.06)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Area
                type="monotone"
                dataKey="calls"
                stroke={CHART_COLORS.teal}
                strokeWidth={2}
                fill="url(#callsGradient)"
                dot={false}
                activeDot={{ r: 4, fill: CHART_COLORS.teal, stroke: '#fff', strokeWidth: 2 }}
              />
              <Area
                type="monotone"
                dataKey="appointments"
                stroke={CHART_COLORS.tealLight}
                strokeWidth={2}
                fill="url(#aptsGradient)"
                dot={false}
                activeDot={{ r: 4, fill: CHART_COLORS.tealLight, stroke: '#fff', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
}
