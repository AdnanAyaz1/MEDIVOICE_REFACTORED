'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BILLING_INTERVAL_OPTIONS } from '@/constants/billing';
import type { BillingIntervalToggleProps } from '@/types/billing';

export function BillingIntervalToggle({
  selectedInterval,
  onChange,
  className,
}: BillingIntervalToggleProps) {
  return (
    <div className={cn('flex flex-col items-center gap-3', className)}>
      {/* Segmented Pill Container */}
      <div className="relative inline-flex items-center rounded-2xl bg-slate-100/90 p-1.5 shadow-inner border border-slate-200/80 backdrop-blur-sm">
        {BILLING_INTERVAL_OPTIONS.map((option) => {
          const isSelected = selectedInterval === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id)}
              className={cn(
                'relative z-10 flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d9488]/40',
                isSelected ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
              )}
            >
              {isSelected && (
                <motion.div
                  layoutId="billingIntervalPill"
                  className="absolute inset-0 z-[-1] rounded-xl bg-white shadow-sm shadow-slate-200/70 border border-slate-200/60"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                />
              )}

              <span>{option.label}</span>

              {option.badge && (
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold tracking-tight transition-colors',
                    isSelected
                      ? 'bg-teal-50 text-[#0d9488] border border-teal-200/60'
                      : 'bg-emerald-100/80 text-emerald-800'
                  )}
                >
                  <Sparkles className="w-2.5 h-2.5" />
                  {option.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Helpful context subtitle */}
      <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        Free trial available on eligible plans. Switch or cancel anytime with zero disruption.
      </p>
    </div>
  );
}
