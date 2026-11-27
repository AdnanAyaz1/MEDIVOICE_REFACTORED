'use client';

import { motion } from 'framer-motion';
import { Check, ArrowRight, Loader2, Zap } from 'lucide-react';
import { ONBOARDING_PLANS } from '@/constants';
import type { OnboardingPlanCardProps } from '@/types';

export function OnboardingPlanCard({
  plans = ONBOARDING_PLANS,
  selectedPlan,
  onSelectPlan,
  onContinue,
  isLoading,
}: OnboardingPlanCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-2xl"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Choose Your Clinic Plan</h2>
        <p className="mt-1 text-xs text-slate-500">
          Scale your practice with 24/7 AI voice receptionist capabilities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {plans.map((plan) => {
          const isSelected = selectedPlan === plan.id;
          return (
            <div
              key={plan.id}
              onClick={() => onSelectPlan(plan.id)}
              className={`relative cursor-pointer rounded-3xl border p-6 backdrop-blur-xl transition-all duration-200 shadow-sm ${
                isSelected
                  ? 'border-teal-500 bg-white/95 shadow-xl shadow-teal-500/10 ring-2 ring-teal-500/20'
                  : 'border-slate-200/90 bg-white/70 hover:border-slate-300 hover:bg-white/90'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 right-6">
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-teal-600 to-teal-700 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md shadow-teal-600/20">
                    <Zap className="h-3 w-3" /> Most Popular
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                    isSelected
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {isSelected && <Check className="h-3 w-3" />}
                </div>
              </div>

              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-slate-900">${plan.price}</span>
                <span className="text-xs font-medium text-slate-500">/month</span>
              </div>

              <div className="space-y-2.5 border-t border-slate-100 pt-5">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2.5 text-xs text-slate-600">
                    <div className="flex h-4 w-4 items-center justify-center rounded-full bg-teal-50 text-teal-600 flex-shrink-0">
                      <Check className="h-2.5 w-2.5" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        disabled={isLoading}
        onClick={onContinue}
        className="group relative flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-teal-600/20 transition-all duration-200 hover:from-teal-500 hover:to-teal-600 hover:shadow-teal-600/30 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin text-white" />
            <span>Setting up subscription...</span>
          </>
        ) : (
          <>
            <span>Continue to Checkout</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </>
        )}
      </button>

      <p className="mt-3 text-center text-[11px] text-slate-400">
        14-day free trial included. Cancel anytime from your billing portal.
      </p>
    </motion.div>
  );
}
