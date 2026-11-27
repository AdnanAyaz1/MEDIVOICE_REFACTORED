'use client';

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import {
  ANALYTICS_COLORS,
  ANALYTICS_PIE_TOOLTIP_STYLE,
} from '@/constants';
import type { OutcomeDistributionChartProps } from '@/types';

export function OutcomeDistributionChart({ data }: OutcomeDistributionChartProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_1px_3px_-1px_rgba(0,0,0,0.03)] p-6">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">Call Outcomes</h3>
      <div className="h-64 flex items-center justify-center">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={ANALYTICS_COLORS[index % ANALYTICS_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip contentStyle={ANALYTICS_PIE_TOOLTIP_STYLE} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-xs text-slate-400">No data yet</p>
        )}
      </div>
      <div className="flex flex-wrap gap-3 mt-2">
        {data.map((item, i) => (
          <div key={item.name} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: ANALYTICS_COLORS[i % ANALYTICS_COLORS.length] }}
            />
            <span className="text-[11px] text-slate-600 capitalize">{item.name}</span>
            <span className="text-[11px] font-semibold text-slate-900">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
