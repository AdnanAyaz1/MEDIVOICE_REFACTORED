'use client';

export function AuthSkeleton() {
  return (
    <div className="w-full max-w-[440px] animate-in fade-in duration-300">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-slate-200/60 space-y-6">
        {/* Brand Header Skeleton */}
        <div className="flex flex-col items-center space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-slate-100 animate-pulse" />
            <div className="h-5 w-24 rounded-lg bg-slate-100 animate-pulse" />
          </div>
          <div className="h-4 w-20 rounded-full bg-teal-50 border border-teal-100 animate-pulse" />
          <div className="h-6 w-44 rounded-lg bg-slate-100 animate-pulse" />
          <div className="h-3.5 w-56 rounded bg-slate-100 animate-pulse" />
        </div>

        {/* Inputs Skeleton */}
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="h-3.5 w-16 rounded bg-slate-200/80 animate-pulse" />
            <div className="h-11 w-full rounded-xl bg-slate-50 border border-slate-200 animate-pulse" />
          </div>
          <div className="space-y-1.5">
            <div className="h-3.5 w-16 rounded bg-slate-200/80 animate-pulse" />
            <div className="h-11 w-full rounded-xl bg-slate-50 border border-slate-200 animate-pulse" />
          </div>
        </div>

        {/* Button Skeleton */}
        <div className="h-11 w-full rounded-xl bg-teal-600/20 border border-teal-600/30 animate-pulse" />

        {/* Footer Skeleton */}
        <div className="flex justify-center pt-2 border-t border-slate-100">
          <div className="h-3.5 w-48 rounded bg-slate-100 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
