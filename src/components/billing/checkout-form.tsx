'use client';

import React from 'react';
import { PaymentElement } from '@stripe/react-stripe-js/checkout';
import { ShieldCheck, Lock, AlertCircle, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import {
  BILLING_PLANS,
  resolveTrialConfiguration,
  getPlanTrialDurationText,
} from '@/constants/billing';
import { PaymentElementSkeleton } from '@/components/skeletons';
import { useCheckoutForm } from '@/hooks';
import type { CheckoutFormProps } from '@/types/billing';

export function CheckoutForm({ plan, interval, onCancel }: CheckoutFormProps) {
  const {
    isSubmitting,
    errorMessage,
    isCheckoutLoading,
    hasCheckoutError,
    checkoutError,
    handleSubmit,
  } = useCheckoutForm();

  const planDetails = BILLING_PLANS[plan];
  const pricing = planDetails?.pricing[interval];
  const trialConfig = resolveTrialConfiguration(plan, interval);
  const trialDurationText = getPlanTrialDurationText(plan, interval);
  const hasTrial = Boolean(trialConfig);
  const formattedTrialName = trialDurationText
    ? trialDurationText.charAt(0).toUpperCase() + trialDurationText.slice(1)
    : null;

  return (
    <div className="w-full max-w-xl mx-auto rounded-3xl border border-slate-200/90 bg-white/95 p-6 md:p-8 shadow-xl shadow-slate-900/5 backdrop-blur-md">
      {/* Header with MediVoice Branding */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0d9488] to-[#0f766e] text-white shadow-md shadow-teal-900/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">MediVoice Checkout</h2>
            <p className="text-xs text-slate-500">Secure embedded subscription setup</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 border border-emerald-200/60">
          <Lock className="w-3 h-3" />
          <span>Encrypted</span>
        </div>
      </div>

      {/* Plan & Pricing Summary */}
      <div className="my-5 rounded-2xl bg-slate-50/90 p-4 border border-slate-100 space-y-3">
        <div className="flex items-baseline justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 text-base">{planDetails.name} Plan</span>
              <span className="rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-[#0d9488] border border-teal-200/60 uppercase">
                {interval.toLowerCase()}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{planDetails.tagline}</p>
          </div>

          <div className="text-right">
            <span className="text-2xl font-extrabold text-slate-900">
              ${pricing.pricePerMonth}
            </span>
            <span className="text-xs text-slate-500 font-medium"> / mo</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-200/60">
          <span className="font-medium">{pricing.periodText}</span>
          {hasTrial && formattedTrialName ? (
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              {formattedTrialName} Free Trial Included
            </span>
          ) : (
            <span className="flex items-center gap-1 text-teal-700 font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              Immediate Access
            </span>
          )}
        </div>
      </div>

      {/* Checkout Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {hasCheckoutError && (
          <div className="flex items-start gap-3 rounded-xl bg-red-50 p-3.5 border border-red-200 text-xs text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
            <span>{checkoutError || 'Failed to initialize payment form.'}</span>
          </div>
        )}

        {errorMessage && (
          <div className="flex items-start gap-3 rounded-xl bg-red-50 p-3.5 border border-red-200 text-xs text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Stripe Payment Element with Shimmer Loader */}
        <div className="min-h-[240px]">
          {isCheckoutLoading ? (
            <PaymentElementSkeleton />
          ) : (
            <PaymentElement />
          )}
        </div>

        {/* Security / HIPAA Assurance */}
        <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-1">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>AES-256 encrypted • HIPAA compliant • Cancel anytime</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2">
          {onCancel && (
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onCancel}
              className="w-1/3 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50 cursor-pointer"
            >
              Back
            </button>
          )}

          <button
            type="submit"
            disabled={isSubmitting || isCheckoutLoading || hasCheckoutError}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0d9488] to-[#0f766e] py-3.5 px-6 text-sm font-bold text-white shadow-lg shadow-teal-700/20 transition hover:shadow-teal-700/30 hover:brightness-105 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Processing subscription...</span>
              </>
            ) : hasTrial && formattedTrialName ? (
              <span>Start {formattedTrialName} Free Trial</span>
            ) : (
              <span>Pay ${pricing.totalBilled} & Activate {planDetails.name}</span>
            )}
          </button>
        </div>

        <p className="text-center text-[11px] text-slate-400">
          {hasTrial && trialDurationText
            ? `Your card will not be charged until the end of your ${trialDurationText} trial period.`
            : 'Your subscription will be activated immediately upon payment. Cancel anytime.'}
        </p>
      </form>
    </div>
  );
}
