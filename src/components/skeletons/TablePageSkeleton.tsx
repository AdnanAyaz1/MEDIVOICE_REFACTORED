'use client';

import { MSkeleton } from './MSkeleton';
import type { TablePageSkeletonProps } from '@/types';

export function TablePageSkeleton({
  showStats = false,
  statCount = 4,
  rowCount = 7,
}: TablePageSkeletonProps) {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* ── Page Header Skeleton ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <MSkeleton className="h-8 w-64 rounded-xl" />
          <MSkeleton className="h-4 w-96 max-w-full rounded-lg" />
        </div>
        <div className="flex items-center gap-2.5">
          <MSkeleton className="h-9 w-32 rounded-xl" />
          <MSkeleton className="h-9 w-36 rounded-xl" />
        </div>
      </div>

      {/* ── Optional KPI Stat Cards ── */}
      {showStats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: statCount }).map((_, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.12)] shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] space-y-3"
            >
              <div className="flex items-center justify-between">
                <MSkeleton className="h-4 w-24 rounded" />
                <MSkeleton className="w-8 h-8 rounded-xl" />
              </div>
              <MSkeleton className="h-8 w-28 rounded-lg" />
            </div>
          ))}
        </div>
      )}

      {/* ── Search & Filter Toolbar Skeleton ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-[rgba(13,148,136,0.12)] shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)]">
        <div className="flex items-center gap-2.5 flex-1 max-w-md">
          <MSkeleton className="w-9 h-9 rounded-xl flex-shrink-0" />
          <MSkeleton className="h-9 w-full rounded-xl" />
        </div>
        <div className="flex items-center gap-2">
          <MSkeleton className="h-9 w-28 rounded-xl" />
          <MSkeleton className="h-9 w-28 rounded-xl" />
          <MSkeleton className="h-9 w-10 rounded-xl" />
        </div>
      </div>

      {/* ── Data Table Skeleton ── */}
      <div className="rounded-2xl bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.12)] shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
        {/* Table Header Columns */}
        <div className="grid grid-cols-5 gap-4 px-6 py-4 border-b border-slate-100 bg-slate-50/60">
          <MSkeleton className="h-4 w-28 rounded" />
          <MSkeleton className="h-4 w-24 rounded" />
          <MSkeleton className="h-4 w-32 rounded" />
          <MSkeleton className="h-4 w-20 rounded" />
          <MSkeleton className="h-4 w-16 ml-auto rounded" />
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-slate-100">
          {Array.from({ length: rowCount }).map((_, i) => (
            <div key={i} className="grid grid-cols-5 gap-4 px-6 py-4 items-center">
              {/* Primary Identity / Name with Avatar */}
              <div className="flex items-center gap-3">
                <MSkeleton className="w-8 h-8 rounded-full flex-shrink-0" />
                <div className="space-y-1">
                  <MSkeleton className="h-4 w-32 rounded" />
                  <MSkeleton className="h-3 w-20 rounded" />
                </div>
              </div>
              <MSkeleton className="h-4 w-28 rounded" />
              <MSkeleton className="h-4 w-36 rounded" />
              <MSkeleton className="h-6 w-24 rounded-full" />
              <div className="flex justify-end gap-2">
                <MSkeleton className="w-8 h-8 rounded-lg" />
                <MSkeleton className="w-8 h-8 rounded-lg" />
              </div>
            </div>
          ))}
        </div>

        {/* Table Pagination Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/30">
          <MSkeleton className="h-4 w-40 rounded" />
          <div className="flex items-center gap-1.5">
            <MSkeleton className="w-8 h-8 rounded-lg" />
            <MSkeleton className="w-8 h-8 rounded-lg" />
            <MSkeleton className="w-8 h-8 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}
