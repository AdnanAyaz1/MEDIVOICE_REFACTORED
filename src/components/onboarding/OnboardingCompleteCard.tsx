'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { ONBOARDING_STEPS } from '@/constants';
import type { OnboardingCompleteCardProps } from '@/types';

export function OnboardingCompleteCard({
  steps = ONBOARDING_STEPS,
  onDashboardClick,
}: OnboardingCompleteCardProps) {
  const router = useRouter();

  const handleClick = () => {
    if (onDashboardClick) {
      onDashboardClick();
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-md text-center"
    >
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 p-8 backdrop-blur-xl shadow-xl shadow-slate-200/60">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-gradient-to-b from-teal-500/10 to-transparent blur-2xl" />

        <div className="mb-4 text-5xl">🎉</div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">You&apos;re All Set!</h2>
        <p className="mt-1 text-xs text-slate-500">Your AI phone agent is ready to handle patient calls 24/7.</p>

        <div className="mt-6 space-y-2.5 text-left">
          {steps.map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-xs font-medium text-slate-700 shadow-sm"
            >
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-100 text-teal-700 flex-shrink-0">
                <Check className="h-3 w-3" />
              </div>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <button
          onClick={handleClick}
          type="button"
          className="group mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-teal-600/20 transition-all duration-200 hover:from-teal-500 hover:to-teal-600 hover:shadow-teal-600/30 active:scale-[0.99]"
        >
          <span>Go to Dashboard</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </motion.div>
  );
}
