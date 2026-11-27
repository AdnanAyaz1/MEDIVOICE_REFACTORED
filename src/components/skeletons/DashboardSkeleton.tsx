'use client';

import { MSkeleton } from './MSkeleton';

export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* ── Greeting Header Skeleton ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <MSkeleton className="h-8 w-60 rounded-xl" />
          <MSkeleton className="h-4 w-80 max-w-full rounded-lg" />
        </div>
        <div className="flex items-center gap-2.5">
          <MSkeleton className="h-9 w-32 rounded-xl" />
          <MSkeleton className="h-9 w-36 rounded-xl" />
        </div>
      </div>

      {/* ── 4 KPI Stat Cards Skeleton ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.12)] shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] space-y-3"
          >
            <div className="flex items-center justify-between">
              <MSkeleton className="h-4 w-24 rounded" />
              <MSkeleton className="w-9 h-9 rounded-xl" />
            </div>
            <div className="space-y-1">
              <MSkeleton className="h-8 w-28 rounded-lg" />
              <MSkeleton className="h-3.5 w-36 rounded" />
            </div>
          </div>
        ))}
      </div>

      {/* ── Charts Grid Skeleton ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart (2 cols) */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.12)] shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1.5">
              <MSkeleton className="h-5 w-44 rounded-lg" />
              <MSkeleton className="h-3.5 w-60 rounded" />
            </div>
            <MSkeleton className="h-8 w-28 rounded-xl" />
          </div>
          {/* Shimmer Chart Canvas */}
          <div className="h-72 flex items-end gap-3 pt-8 px-2 border-b border-slate-100">
            {Array.from({ length: 12 }).map((_, idx) => (
              <MSkeleton
                key={idx}
                className="flex-1 rounded-t-lg"
                style={{ height: `${30 + ((idx * 17) % 65)}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between pt-2">
            <MSkeleton className="h-3 w-16 rounded" />
            <MSkeleton className="h-3 w-16 rounded" />
            <MSkeleton className="h-3 w-16 rounded" />
          </div>
        </div>

        {/* Side Distribution Chart (1 col) */}
        <div className="p-6 rounded-2xl bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.12)] shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4">
          <MSkeleton className="h-5 w-36 rounded-lg" />
          <MSkeleton className="h-3.5 w-48 rounded" />
          {/* Donut Shimmer */}
          <div className="h-52 flex items-center justify-center">
            <div className="w-40 h-40 rounded-full border-8 border-slate-100 relative flex items-center justify-center">
              <MSkeleton className="w-20 h-20 rounded-full" />
            </div>
          </div>
          <div className="space-y-2 pt-2">
            <MSkeleton className="h-3.5 w-full rounded" />
            <MSkeleton className="h-3.5 w-full rounded" />
          </div>
        </div>
      </div>

      {/* ── Recent Activity / Split Section Skeleton ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {Array.from({ length: 2 }).map((_, colIdx) => (
          <div
            key={colIdx}
            className="p-6 rounded-2xl bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.12)] shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4"
          >
            <div className="flex items-center justify-between">
              <MSkeleton className="h-5 w-40 rounded-lg" />
              <MSkeleton className="h-4 w-20 rounded" />
            </div>
            <div className="divide-y divide-slate-100">
              {Array.from({ length: 4 }).map((_, itemIdx) => (
                <div key={itemIdx} className="py-3 flex items-center gap-3">
                  <MSkeleton className="w-9 h-9 rounded-xl flex-shrink-0" />
                  <div className="flex-1 space-y-1.5">
                    <MSkeleton className="h-4 w-48 rounded" />
                    <MSkeleton className="h-3 w-32 rounded" />
                  </div>
                  <MSkeleton className="h-4 w-16 rounded flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
