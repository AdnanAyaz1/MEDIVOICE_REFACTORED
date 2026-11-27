'use client';

import { cn } from '@/lib/utils';
import type { PricingCardProps } from '@/types/billing';
import {
  BILLING_PLANS,
  resolveTrialConfiguration,
  getPlanTrialDurationText,
  getPlanCtaText,
} from '@/constants/billing';
import { Check, Clock, Loader2, ShieldCheck, Sparkles, Zap } from 'lucide-react';

export function PricingCard({
  plan,
  interval,
  isCurrentPlan = false,
  isTrial = false,
  trialDaysRemaining = null,
  trialRemainingText = null,
  loading = false,
  onSelectPlan,
}: PricingCardProps) {
  const currentPricing = plan.pricing[interval];
  const isPro = plan.id === BILLING_PLANS.PRO.id;
  const trialConfig = resolveTrialConfiguration(plan.id, interval);
  const trialDurationText = getPlanTrialDurationText(plan.id, interval);
  const hasTrial = Boolean(trialConfig);

  return (
    <div
      className={cn(
        'relative flex flex-col justify-between rounded-3xl transition-all duration-300',
        'border bg-white/80 backdrop-blur-md p-8 md:p-10 shadow-sm',
        isPro
          ? 'border-[#0d9488]/40 ring-2 ring-[#0d9488]/20 shadow-[0_12px_36px_-12px_rgba(13,148,136,0.18)]'
          : 'border-slate-200/90 hover:border-slate-300 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)]'
      )}
    >
      {/* Popular Ribbon for Pro */}
      {isPro && !isCurrentPlan && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0d9488] to-[#0f766e] px-4 py-1 text-xs font-semibold text-white shadow-md shadow-teal-900/20 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Most Popular & Recommended
          </div>
        </div>
      )}

      {/* Current Active Plan Badge */}
      {isCurrentPlan && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-1 text-xs font-semibold text-white shadow-md shadow-emerald-900/20 uppercase tracking-wider">
            {isTrial && (trialRemainingText || trialDaysRemaining !== null) ? (
              <>
                <Clock className="w-3.5 h-3.5" />
                Trial Active •{' '}
                {trialRemainingText
                  ? `${trialRemainingText} Remaining`
                  : `${trialDaysRemaining} ${trialDaysRemaining === 1 ? 'Day' : 'Days'} Remaining`}
              </>
            ) : (
              <>
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                Your Current Active Plan
              </>
            )}
          </div>
        </div>
      )}

      {/* Top Details */}
      <div className="space-y-6">
        {/* Title & Tagline */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{plan.name}</h2>
              {isPro ? (
                <span className="inline-flex items-center gap-1 rounded-md bg-teal-50 px-2 py-0.5 text-xs font-bold text-[#0d9488] border border-teal-200/50">
                  <Zap className="w-3 h-3 fill-current" />
                  Growth Scale
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 border border-slate-200">
                  Standard
                </span>
              )}
            </div>
            <p className="mt-1.5 text-sm font-medium text-slate-600">{plan.tagline}</p>
          </div>
        </div>

        {/* Pricing Display */}
        <div className="rounded-2xl bg-slate-50/80 p-5 border border-slate-100/90">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              ${currentPricing.pricePerMonth}
            </span>
            <span className="text-sm font-semibold text-slate-500">/ month</span>
          </div>

          <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium capitalize">{currentPricing.periodText}</span>
            {currentPricing.savingsPercent && (
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-bold text-emerald-800">
                Save {currentPricing.savingsPercent}%
              </span>
            )}
          </div>

          {/* Trial / Billing Notice */}
          <div className="mt-3.5 pt-3 border-t border-slate-200/60 flex items-center gap-2 text-xs text-slate-600">
            {isCurrentPlan && isTrial && trialDaysRemaining !== null ? (
              <div className="flex items-center justify-between w-full">
                <span className="font-semibold text-emerald-700 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  {trialDaysRemaining} {trialDaysRemaining === 1 ? 'day' : 'days'} free remaining
                </span>
                <span className="text-slate-500 font-medium">Zero charge today</span>
              </div>
            ) : hasTrial && trialDurationText ? (
              <>
                <Clock className="w-3.5 h-3.5 text-[#0d9488]" />
                <span className="font-medium text-slate-700">Includes {trialDurationText} free trial</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500">Zero charge today</span>
              </>
            ) : (
              <>
                <Zap className="w-3.5 h-3.5 text-[#0d9488]" />
                <span className="font-medium text-slate-700">Immediate activation</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500">{currentPricing.periodText}</span>
              </>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div>
          <button
            type="button"
            disabled={loading || isCurrentPlan}
            onClick={() => onSelectPlan(plan.id)}
            className={cn(
              'w-full py-3.5 px-6 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
              isCurrentPlan
                ? 'bg-emerald-50 text-emerald-800 border-2 border-emerald-500/40 cursor-default opacity-100 shadow-none'
                : isPro
                  ? 'bg-gradient-to-r from-[#0d9488] to-[#0f766e] text-white shadow-lg shadow-teal-700/25 hover:shadow-teal-700/35 hover:brightness-105 active:scale-[0.99] focus-visible:ring-[#0d9488] cursor-pointer'
                  : 'bg-slate-900 text-white hover:bg-slate-800 shadow-md shadow-slate-900/10 active:scale-[0.99] focus-visible:ring-slate-900 cursor-pointer'
            )}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Redirecting to Checkout...</span>
              </>
            ) : isCurrentPlan ? (
              <span className="flex items-center gap-1.5 font-bold">
                <Check className="w-4 h-4 stroke-[3]" />
                {isTrial && trialDaysRemaining !== null
                  ? `Active Trial (${trialDaysRemaining}d left)`
                  : 'Current Active Plan'}
              </span>
            ) : (
              <>
                <span>{getPlanCtaText(plan.id, interval)}</span>
                <span className="text-white/70">→</span>
              </>
            )}
          </button>

          <p className="mt-2 text-center text-[11px] text-slate-400">
            {hasTrial && trialDurationText
              ? `Cancel anytime during your ${trialDurationText} trial with one click.`
              : 'Immediate billing activation. Cancel anytime with one click.'}
          </p>
        </div>

        {/* Feature List */}
        <div className="space-y-3.5 pt-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
            What&apos;s included in {plan.name}:
          </p>

          <ul className="space-y-3">
            {plan.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                <div
                  className={cn(
                    'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
                    isPro ? 'bg-teal-100 text-[#0d9488]' : 'bg-slate-200 text-slate-700'
                  )}
                >
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </div>
                <span className={cn(idx === 0 && isPro && 'font-semibold text-slate-900')}>
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Security & HIPAA footnote inside card */}
      <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          HIPAA & BAA Included
        </span>
        <span>Instant Activation</span>
      </div>
    </div>
  );
}
