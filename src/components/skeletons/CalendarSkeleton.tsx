'use client';

import { MSkeleton } from './MSkeleton';

export function CalendarSkeleton() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* ── Page Header Skeleton ── */}
      <div className="space-y-2">
        <MSkeleton className="h-8 w-56 rounded-xl" />
        <MSkeleton className="h-4 w-96 max-w-full rounded-lg" />
      </div>

      {/* ── Top Bar Controls Skeleton ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-[rgba(13,148,136,0.12)] shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)]">
        {/* Left: Date Stepper & Month Name */}
        <div className="flex items-center gap-3">
          <MSkeleton className="w-10 h-10 rounded-xl" />
          <div className="space-y-1.5">
            <MSkeleton className="h-5 w-40 rounded-lg" />
            <MSkeleton className="h-3.5 w-28 rounded-md" />
          </div>
          <div className="flex items-center gap-1.5 ml-4 pl-4 border-l border-slate-200">
            <MSkeleton className="w-8 h-8 rounded-lg" />
            <MSkeleton className="w-14 h-8 rounded-lg" />
            <MSkeleton className="w-8 h-8 rounded-lg" />
          </div>
        </div>

        {/* Right: View Toggles & Status Filter */}
        <div className="flex items-center gap-3">
          <MSkeleton className="h-9 w-32 rounded-xl" />
          <div className="flex items-center rounded-xl bg-slate-100 p-1 gap-1">
            <MSkeleton className="h-7 w-16 rounded-lg" />
            <MSkeleton className="h-7 w-16 rounded-lg" />
            <MSkeleton className="h-7 w-16 rounded-lg" />
          </div>
        </div>
      </div>

      {/* ── Calendar Grid Skeleton ── */}
      <div className="rounded-2xl bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.12)] shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
        {/* Day-of-week Headers */}
        <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/70 p-3">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d} className="text-center">
              <MSkeleton className="h-4 w-10 mx-auto rounded" />
            </div>
          ))}
        </div>

        {/* 5-week Calendar Days Matrix */}
        <div className="grid grid-cols-7 divide-x divide-y divide-slate-100">
          {Array.from({ length: 35 }).map((_, i) => (
            <div key={i} className="min-h-[110px] p-2.5 space-y-2">
              <div className="flex justify-between items-center">
                <MSkeleton className="w-6 h-6 rounded-full" />
                {i % 4 === 0 && <MSkeleton className="w-2 h-2 rounded-full" />}
              </div>
              {i % 3 === 0 && (
                <div className="space-y-1">
                  <MSkeleton className="h-5 w-full rounded-md" />
                  {i % 6 === 0 && <MSkeleton className="h-5 w-4/5 rounded-md" />}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
