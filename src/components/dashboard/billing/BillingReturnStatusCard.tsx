'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { ReturnStatusErrorState } from '@/components/error-states';
import { ReturnStatusSkeleton } from '@/components/skeletons';
import { useCheckoutReturn } from '@/hooks';

export function BillingReturnStatusCard() {
  const { session, loading, error, isComplete, isOpen, trialConfig, trialText } =
    useCheckoutReturn();

  if (loading) {
    return <ReturnStatusSkeleton />;
  }

  if (error || !session) {
    return <ReturnStatusErrorState error={error} />;
  }

  return (
    <div className="max-w-lg mx-auto rounded-3xl border border-slate-200/90 bg-white p-8 md:p-10 shadow-xl shadow-slate-900/5 text-center space-y-6 animate-in fade-in duration-300">
      {isComplete ? (
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 shadow-md shadow-emerald-700/10">
          <CheckCircle2 className="w-8 h-8" />
        </div>
      ) : isOpen ? (
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 shadow-md shadow-blue-700/10">
          <Clock className="w-8 h-8" />
        </div>
      ) : (
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
          <Clock className="w-8 h-8" />
        </div>
      )}

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          {isComplete
            ? 'Subscription Confirmed!'
            : isOpen
              ? 'Payment Processing'
              : 'Checkout Status'}
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          {isComplete
            ? trialConfig
              ? `Your ${trialText} trial has been initiated. Webhook synchronization will automatically link your subscription features.`
              : 'Your subscription has been successfully authorized and activated.'
            : isOpen
              ? 'Your payment authorization is being finalized. You can monitor your subscription status in the billing dashboard.'
              : 'Your checkout session has been received.'}
        </p>
      </div>

      <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 text-left text-xs space-y-2">
        <div className="flex justify-between py-1 border-b border-slate-200/60">
          <span className="text-slate-500 font-medium">Plan</span>
          <span className="text-slate-900 font-bold uppercase">
            {session.plan || 'MediVoice Plan'}
          </span>
        </div>
        {session.interval && (
          <div className="flex justify-between py-1 border-b border-slate-200/60">
            <span className="text-slate-500 font-medium">Billing Interval</span>
            <span className="text-slate-900 font-semibold uppercase">{session.interval}</span>
          </div>
        )}
        <div className="flex justify-between py-1 border-b border-slate-200/60">
          <span className="text-slate-500 font-medium">Trial Period</span>
          <span className="text-emerald-700 font-semibold">{trialText}</span>
        </div>
        <div className="flex justify-between py-1">
          <span className="text-slate-500 font-medium">Status</span>
          <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
            {session.status || 'Received'}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
        <ShieldCheck className="w-4 h-4 text-emerald-600" />
        <span>Syncing securely via official Stripe webhooks</span>
      </div>

      <div className="pt-2">
        <Link
          href="/dashboard/billing"
          className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-to-r from-[#0d9488] to-[#0f766e] py-3.5 px-6 text-sm font-bold text-white shadow-lg shadow-teal-700/20 hover:shadow-teal-700/30 hover:brightness-105 transition active:scale-[0.99]"
        >
          <span>Go to Billing Dashboard</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
