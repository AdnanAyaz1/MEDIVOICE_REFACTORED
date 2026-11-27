'use client';

import { Loader2 } from 'lucide-react';
import type { SubscriptionPlan } from '@/types/billing';

interface CheckoutSkeletonProps {
  plan?: SubscriptionPlan;
}

export function CheckoutSkeleton({ plan = 'BASIC' }: CheckoutSkeletonProps) {
  const isPro = plan === 'PRO';

  return (
    <div className="flex flex-col items-center justify-center min-h-[420px] gap-3.5 rounded-3xl border border-slate-200/80 bg-white/80 p-12 backdrop-blur-sm shadow-xs animate-in fade-in duration-300 text-center">
      <div className="relative flex items-center justify-center">
        <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-[#0d9488]">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      </div>
      <p className="text-base font-bold text-slate-900 tracking-tight">
        Preparing secure Stripe checkout...
      </p>
      <p className="text-xs text-slate-500 max-w-sm">
        {isPro
          ? 'Setting up immediate activation for MediVoice Pro.'
          : 'Initializing your 14-day free trial for MediVoice Basic (zero charge today).'}
      </p>
    </div>
  );
}
