'use client';

import React from 'react';
import { Sparkles, CreditCard, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import type { CurrentSubscriptionBannerProps } from '@/types/billing';
import { BILLING_PLANS } from '@/constants/billing';
import { SubscriptionBannerSkeleton } from '@/components/skeletons';
import { NoSubscriptionEmptyState } from '@/components/empty-states';
import { useSubscriptionCountdown } from '@/hooks';

export function CurrentSubscriptionBanner({
  subscription,
  loading = false,
  onManagePayment,
  portalLoading = false,
  onTrialExpired,
}: CurrentSubscriptionBannerProps) {
  const {
    trialText,
    isTrial,
    isActive,
    isPastDue,
    isCanceled,
  } = useSubscriptionCountdown({
    subscription,
    onTrialExpired,
  });

  // 1. Loading State -> Dedicated Skeleton Component
  if (loading) {
    return <SubscriptionBannerSkeleton />;
  }

  // 2. Empty State -> Dedicated NoSubscription Empty State Component
  if (!subscription) {
    return <NoSubscriptionEmptyState />;
  }

  const planName = BILLING_PLANS[subscription.plan]?.name || subscription.plan;

  const trialEndDate = subscription.trialEnd
    ? new Date(subscription.trialEnd).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  const renewalDate = subscription.currentPeriodEnd
    ? new Date(subscription.currentPeriodEnd).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-teal-500/25 bg-gradient-to-r from-teal-500/[0.08] via-emerald-500/[0.04] to-transparent p-5 backdrop-blur-sm shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Left Side: Status Badges & Info */}
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0d9488]/10 text-[#0d9488] border border-[#0d9488]/20">
            <Sparkles className="h-5 w-5" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              {isTrial && (
                <>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-300 shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                    Active Free Trial
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 border border-emerald-200">
                    <Clock className="w-3 h-3 text-emerald-600" />
                    {trialText} free remaining
                  </span>
                </>
              )}

              {isActive && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100/90 px-2.5 py-0.5 text-xs font-semibold text-teal-800 border border-teal-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                  Active Plan
                </span>
              )}

              {isPastDue && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 border border-amber-200">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  Payment Past Due
                </span>
              )}

              {isCanceled && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 border border-slate-200">
                  Canceled
                </span>
              )}

              <span className="text-xs font-semibold uppercase tracking-wider text-teal-900 bg-teal-50 px-2 py-0.5 rounded border border-teal-200/60">
                {subscription.plan} • {subscription.interval}
              </span>
            </div>

            <p className="mt-1.5 text-sm font-semibold text-slate-900">
              {isTrial && (
                <>
                  Evaluating MediVoice {planName} with{' '}
                  <span className="text-emerald-700 font-bold">
                    {trialText} free remaining
                  </span>
                  {trialEndDate ? ` (first charge begins on ${trialEndDate}).` : '.'}
                </>
              )}
              {isActive && (
                <>
                  MediVoice {planName} is active.
                  {subscription.cancelAtPeriodEnd
                    ? ` Cancels at period end on ${renewalDate}.`
                    : renewalDate
                    ? ` Next renewal on ${renewalDate}.`
                    : ''}
                </>
              )}
              {isPastDue && 'Please update your payment method to maintain uninterrupted service.'}
              {isCanceled && 'Your subscription has ended. Select a plan below to reactivate.'}
            </p>
          </div>
        </div>

        {/* Right Side: Quick Action & Details */}
        <div className="flex items-center gap-3 text-xs text-slate-500 pl-13 sm:pl-0">
          {isTrial && (
            <div className="hidden md:flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Zero charge during trial</span>
            </div>
          )}

          {isActive && !subscription.cancelAtPeriodEnd && (
            <div className="hidden md:flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-teal-600" />
              <span>Auto-renews</span>
            </div>
          )}

          {onManagePayment && (
            <button
              type="button"
              disabled={portalLoading}
              onClick={onManagePayment}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 shadow-xs transition hover:bg-slate-50 hover:text-slate-900 disabled:opacity-60 cursor-pointer"
            >
              <CreditCard className="w-3.5 h-3.5 text-slate-400" />
              <span>Manage Subscription</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
