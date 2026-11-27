'use client';

import { MSkeleton } from './MSkeleton';

export function SettingsSkeleton() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
        {/* Header Skeleton */}
        <div className="flex items-center gap-3">
          <MSkeleton className="w-8 h-8 rounded-lg" />
          <div className="space-y-1.5">
            <MSkeleton className="h-5 w-32 rounded-md" />
            <MSkeleton className="h-3.5 w-64 rounded-md" />
          </div>
        </div>

        {/* Input Fields Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Clinic Name */}
          <div className="space-y-1.5">
            <MSkeleton className="h-4 w-24 rounded" />
            <MSkeleton className="h-10 w-full rounded-xl" />
          </div>

          {/* Contact Email */}
          <div className="space-y-1.5">
            <MSkeleton className="h-4 w-28 rounded" />
            <MSkeleton className="h-10 w-full rounded-xl" />
          </div>

          {/* Phone Number */}
          <div className="space-y-1.5">
            <MSkeleton className="h-4 w-28 rounded" />
            <MSkeleton className="h-10 w-full rounded-xl" />
          </div>

          {/* Spacer / balance */}
          <div className="hidden md:block" />

          {/* Physical Address */}
          <div className="space-y-1.5 md:col-span-2">
            <MSkeleton className="h-4 w-32 rounded" />
            <MSkeleton className="h-10 w-full rounded-xl" />
          </div>

          {/* Specialty / Description */}
          <div className="space-y-1.5 md:col-span-2">
            <MSkeleton className="h-4 w-40 rounded" />
            <MSkeleton className="h-20 w-full rounded-xl" />
          </div>
        </div>
      </div>

      {/* Save Button Skeleton */}
      <div className="flex justify-end">
        <MSkeleton className="h-10 w-32 rounded-xl" />
      </div>
    </div>
  );
}
