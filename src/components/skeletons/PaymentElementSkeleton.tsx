'use client';

import { Loader2 } from 'lucide-react';
import { MSkeleton } from './MSkeleton';

export function PaymentElementSkeleton() {
  return (
    <div className="space-y-4 py-2 animate-in fade-in duration-300">
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0d9488]" />
        <span>Loading secure Stripe payment fields...</span>
      </div>
      <MSkeleton className="h-11 w-full rounded-xl" />
      <div className="grid grid-cols-2 gap-3">
        <MSkeleton className="h-11 w-full rounded-xl" />
        <MSkeleton className="h-11 w-full rounded-xl" />
      </div>
      <MSkeleton className="h-11 w-full rounded-xl" />
    </div>
  );
}
