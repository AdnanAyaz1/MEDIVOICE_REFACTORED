'use client';

import { MSkeleton } from './MSkeleton';

export function AnalyticsSkeleton() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* ── Page Header Skeleton ── */}
      <div className="space-y-2">
        <MSkeleton className="h-8 w-56 rounded-xl" />
        <MSkeleton className="h-4 w-96 max-w-full rounded-lg" />
      </div>

      {/* ── 4 KPI Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.12)] shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] space-y-3"
          >
            <div className="flex items-center justify-between">
              <MSkeleton className="h-4 w-24 rounded" />
              <MSkeleton className="w-8 h-8 rounded-xl" />
            </div>
            <MSkeleton className="h-8 w-28 rounded-lg" />
            <MSkeleton className="h-3.5 w-36 rounded" />
          </div>
        ))}
      </div>

      {/* ── Visual Analytics Cards ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.12)] shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4"
          >
            <div className="space-y-1.5">
              <MSkeleton className="h-5 w-48 rounded-lg" />
              <MSkeleton className="h-3.5 w-64 rounded" />
            </div>
            <div className="h-64 flex items-end gap-3 pt-8 px-2 border-b border-slate-100">
              {Array.from({ length: 8 }).map((_, idx) => (
                <MSkeleton
                  key={idx}
                  className="flex-1 rounded-t-lg"
                  style={{ height: `${25 + ((idx * 23) % 70)}%` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
