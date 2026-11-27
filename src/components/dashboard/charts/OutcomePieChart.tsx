'use client';

import { useMemo } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '@/components/ui/card';
import { ChartTooltip } from './ChartTooltip';
import { CHART_COLORS } from '@/constants';
import type { OutcomePieChartProps } from '@/types';

export function OutcomePieChart({ calls }: OutcomePieChartProps) {
  const data = useMemo(() => {
    if (calls.length === 0) return [];
    const counts: Record<string, number> = {};
    calls.forEach((c) => {
      counts[c.outcome] = (counts[c.outcome] || 0) + 1;
    });
    const colors: Record<string, string> = {
      completed: CHART_COLORS.emerald,
      missed: CHART_COLORS.rose,
      in_progress: CHART_COLORS.amber,
      voicemail: CHART_COLORS.slate,
    };
    return Object.entries(counts).map(([name, value]) => ({
      name: name.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
      value: Math.round((value / calls.length) * 100),
      color: colors[name] || CHART_COLORS.slate,
    }));
  }, [calls]);

  return (
    <Card variant="glass" padding="lg" className="h-full">
      <div className="mb-4">
        <h3 className="text-sm font-bold text-slate-900 tracking-tight">Call Outcomes</h3>
        <p className="text-[11px] text-slate-400 mt-0.5">Distribution of call results</p>
      </div>
      {data.length === 0 ? (
        <div className="flex h-36 items-center justify-center text-xs text-slate-400">
          No outcome data yet
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <div className="w-36 h-36 flex-shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={38}
                  outerRadius={60}
                  paddingAngle={3}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 space-y-2.5">
            {data.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-slate-600">{item.name}</span>
                </div>
                <span className="text-xs font-bold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
