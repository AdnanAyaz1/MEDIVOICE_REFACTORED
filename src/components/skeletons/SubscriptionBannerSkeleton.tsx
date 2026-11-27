'use client';

import { MSkeleton } from './MSkeleton';

export function SubscriptionBannerSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-sm p-5 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Left Side: Icon & Details */}
        <div className="flex items-center gap-3.5">
          <MSkeleton className="h-10 w-10 shrink-0 rounded-xl" />
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <MSkeleton className="h-5 w-28 rounded-full" />
              <MSkeleton className="h-4 w-24 rounded-md" />
            </div>
            <MSkeleton className="h-4 w-72 max-w-full rounded-md" />
          </div>
        </div>

        {/* Right Side: Action Button */}
        <div className="flex items-center gap-3">
          <MSkeleton className="h-8 w-44 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
