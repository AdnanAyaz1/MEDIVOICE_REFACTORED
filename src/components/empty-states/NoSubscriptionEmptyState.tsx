'use client';

import { Sparkles, ShieldCheck } from 'lucide-react';

export function NoSubscriptionEmptyState() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-r from-slate-50 via-teal-50/20 to-transparent p-5 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Left Side: Icon & Context */}
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 border border-slate-200">
            <Sparkles className="h-5 w-5 text-teal-600" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 border border-slate-200">
                No Active Subscription
              </span>
            </div>

            <p className="mt-1 text-sm font-semibold text-slate-900">
              Choose a plan below to activate your AI receptionist with a 14-day free trial.
            </p>
          </div>
        </div>

        {/* Right Side: Reassurance */}
        <div className="flex items-center gap-2 text-xs text-slate-500 pl-13 sm:pl-0">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Cancel anytime • HIPAA Compliant</span>
        </div>
      </div>
    </div>
  );
}
