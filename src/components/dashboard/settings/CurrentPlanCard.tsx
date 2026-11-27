'use client';

import { CreditCard, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import type { CurrentPlanCardProps } from '@/types';

export function CurrentPlanCard({ sub, plan, trialDaysLeft }: CurrentPlanCardProps) {
  const isTrialing = sub?.subscriptionStatus === 'trialing';
  const isActive = sub?.subscriptionStatus === 'active';
  const isCancelled = sub?.subscriptionStatus === 'cancelled';
  const isPastDue = sub?.subscriptionStatus === 'past_due';

  const billingDateText = sub?.trialEndsAt
    ? formatDate(sub.trialEndsAt)
    : sub?.currentPeriodEnd
    ? formatDate(sub.currentPeriodEnd)
    : '—';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
            <CreditCard className="w-4 h-4 text-[#0d9488]" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Current Plan</h3>
            <p className="text-sm text-slate-500">Manage your subscription and billing</p>
          </div>
        </div>

        {isTrialing && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            Trial — {trialDaysLeft} days left
          </span>
        )}
        {isActive && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3" />
            Active
          </span>
        )}
        {isPastDue && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-700 border border-red-200">
            <AlertTriangle className="w-3 h-3" />
            Past Due
          </span>
        )}
        {isCancelled && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500 border border-slate-200">
            Cancelled
          </span>
        )}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Plan</p>
          <p className="mt-1 text-xl font-bold text-slate-900">{plan?.name || 'No Plan'}</p>
          {plan && <p className="text-sm text-slate-400">{plan.price}</p>}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Status</p>
          <p className="mt-1 text-xl font-bold text-slate-900 capitalize">
            {sub?.subscriptionStatus || 'None'}
          </p>
          {sub?.cancelAtPeriodEnd && (
            <p className="text-sm text-amber-600">Cancels at period end</p>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">{isTrialing ? 'Trial Ends' : 'Next Billing'}</p>
          <p className="mt-1 text-xl font-bold text-slate-900">{billingDateText}</p>
        </div>
      </div>
    </div>
  );
}
