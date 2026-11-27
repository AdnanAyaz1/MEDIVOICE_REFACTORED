'use client';

import { Loader2 } from 'lucide-react';

export function ReturnStatusSkeleton() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500/10 text-[#0d9488] border border-teal-500/20">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Confirming Subscription</h2>
        <p className="text-xs text-slate-500 max-w-xs mx-auto">
          Checking your Stripe Checkout session with our secure servers...
        </p>
      </div>
    </div>
  );
}
