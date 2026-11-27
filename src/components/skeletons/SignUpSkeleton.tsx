'use client';

export function SignUpSkeleton() {
  return (
    <div className="w-full max-w-[500px] animate-in fade-in duration-300">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-slate-200/60 space-y-5">
        {/* Ambient Top Glow */}
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-gradient-to-b from-teal-500/10 to-transparent blur-2xl" />

        {/* Brand Header Skeleton */}
        <div className="relative flex flex-col items-center text-center space-y-2.5">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-slate-100 animate-pulse" />
            <div className="h-5 w-24 rounded-lg bg-slate-100 animate-pulse" />
          </div>
          <div className="h-4 w-28 rounded-full bg-teal-50 border border-teal-100 animate-pulse" />
          <div className="h-6 w-48 rounded-lg bg-slate-100 animate-pulse" />
          <div className="h-3.5 w-72 max-w-full rounded bg-slate-100 animate-pulse" />
        </div>

        {/* Form Fields Skeleton */}
        <div className="relative space-y-3.5">
          {/* Two-column name & clinic */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <div className="h-3.5 w-24 rounded bg-slate-200/80 animate-pulse" />
              <div className="h-10 w-full rounded-xl bg-slate-50 border border-slate-200 animate-pulse" />
            </div>
            <div className="space-y-1.5">
              <div className="h-3.5 w-24 rounded bg-slate-200/80 animate-pulse" />
              <div className="h-10 w-full rounded-xl bg-slate-50 border border-slate-200 animate-pulse" />
            </div>
          </div>

          {/* Work Email */}
          <div className="space-y-1.5">
            <div className="h-3.5 w-20 rounded bg-slate-200/80 animate-pulse" />
            <div className="h-10 w-full rounded-xl bg-slate-50 border border-slate-200 animate-pulse" />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <div className="h-3.5 w-16 rounded bg-slate-200/80 animate-pulse" />
            <div className="h-10 w-full rounded-xl bg-slate-50 border border-slate-200 animate-pulse" />
          </div>

          {/* Password Strength Checklist Skeleton */}
          <div className="space-y-1.5 pt-1">
            <div className="h-1.5 w-full rounded-full bg-slate-100 animate-pulse" />
            <div className="flex items-center gap-3 pt-1">
              <div className="h-3 w-16 rounded bg-slate-100 animate-pulse" />
              <div className="h-3 w-16 rounded bg-slate-100 animate-pulse" />
              <div className="h-3 w-16 rounded bg-slate-100 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Submit Button Skeleton */}
        <div className="relative pt-1">
          <div className="h-11 w-full rounded-xl bg-teal-600/20 border border-teal-600/30 animate-pulse" />
        </div>

        {/* Footer Skeleton */}
        <div className="relative flex justify-center pt-3 border-t border-slate-100">
          <div className="h-3.5 w-48 rounded bg-slate-100 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
