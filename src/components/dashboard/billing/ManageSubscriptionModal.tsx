'use client';

import { Modal } from '@/components/ui/modal/Modal';
import { BILLING_PLANS, BILLING_INTERVAL_OPTIONS } from '@/constants/billing';
import { useManageSubscription } from '@/hooks';
import type { ManageSubscriptionModalProps } from '@/types/billing';
import { Check, Loader2, ShieldAlert, Zap } from 'lucide-react';

export function ManageSubscriptionModal({
  open,
  onClose,
  subscription,
  onSubscriptionUpdated,
}: ManageSubscriptionModalProps) {
  const {
    selectedPlan,
    setSelectedPlan,
    selectedInterval,
    setSelectedInterval,
    updating,
    canceling,
    showCancelConfirm,
    setShowCancelConfirm,
    immediateCancel,
    setImmediateCancel,
    currentPricing,
    isChanged,
    handleUpdate,
    handleCancelSubscription,
  } = useManageSubscription({
    subscription,
    onSubscriptionUpdated,
    onClose,
  });

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Manage Subscription"
      description="Update your clinic's tier, payment schedule, or manage status directly."
      size="lg"
    >
      <div className="space-y-6 pt-2">
        {/* Tier Selector */}
        <div className="space-y-2.5">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Select Plan Tier
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Basic Option */}
            <button
              type="button"
              onClick={() => setSelectedPlan('BASIC')}
              className={`relative flex flex-col p-4 rounded-2xl border text-left transition cursor-pointer ${
                selectedPlan === 'BASIC'
                  ? 'border-teal-500 bg-teal-50/40 ring-2 ring-teal-500/20'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">Basic</span>
                {selectedPlan === 'BASIC' && (
                  <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Standard AI receptionist for small practices
              </p>
              <span className="mt-3 text-lg font-extrabold text-slate-900">
                ${BILLING_PLANS.BASIC.pricing[selectedInterval].pricePerMonth}
                <span className="text-xs font-normal text-slate-500"> / mo</span>
              </span>
            </button>

            {/* Pro Option */}
            <button
              type="button"
              onClick={() => setSelectedPlan('PRO')}
              className={`relative flex flex-col p-4 rounded-2xl border text-left transition cursor-pointer ${
                selectedPlan === 'PRO'
                  ? 'border-teal-500 bg-teal-50/40 ring-2 ring-teal-500/20'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 flex items-center gap-1.5">
                  <span>Pro</span>
                  <Zap className="w-3.5 h-3.5 text-[#0d9488] fill-current" />
                </span>
                {selectedPlan === 'PRO' && (
                  <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                High-volume intelligence & EHR integrations
              </p>
              <span className="mt-3 text-lg font-extrabold text-slate-900">
                ${BILLING_PLANS.PRO.pricing[selectedInterval].pricePerMonth}
                <span className="text-xs font-normal text-slate-500"> / mo</span>
              </span>
            </button>
          </div>
        </div>

        {/* Interval Selector */}
        <div className="space-y-2.5">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Billing Frequency
          </label>
          <div className="grid grid-cols-3 gap-2 p-1.5 rounded-xl bg-slate-100 border border-slate-200/80">
            {BILLING_INTERVAL_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedInterval(option.id)}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition cursor-pointer text-center ${
                  selectedInterval === option.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option.shortLabel || option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Card */}
        <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3.5 flex items-center justify-between text-xs">
          <div>
            <span className="text-slate-500 font-medium">Billed total: </span>
            <span className="font-bold text-slate-900">
              ${currentPricing.totalBilled} ({currentPricing.periodText})
            </span>
          </div>
          {currentPricing.savingsPercent && (
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-bold text-emerald-800">
              Save {currentPricing.savingsPercent}%
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-1">
          <button
            type="button"
            disabled={updating || !isChanged}
            onClick={() => handleUpdate()}
            className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-[#0d9488] to-[#0f766e] text-white text-sm font-bold shadow-md shadow-teal-800/20 transition hover:brightness-105 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
          >
            {updating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Updating on Stripe...</span>
              </>
            ) : (
              <span>Update Subscription Plan</span>
            )}
          </button>
        </div>

        {/* Cancellation Section */}
        <div className="pt-4 border-t border-slate-200/80">
          {!showCancelConfirm ? (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-800">Cancel Subscription</p>
                <p className="text-[11px] text-slate-500">
                  {subscription.cancelAtPeriodEnd
                    ? 'Subscription is already scheduled to cancel at period end.'
                    : 'Stop recurring billing for your clinic.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCancelConfirm(true)}
                className="text-xs font-semibold text-red-600 hover:text-red-700 hover:underline cursor-pointer"
              >
                Cancel Subscription...
              </button>
            </div>
          ) : (
            <div className="rounded-2xl border border-red-200 bg-red-50/60 p-4 space-y-3 animate-in fade-in duration-200">
              <div className="flex items-center gap-2 text-xs font-bold text-red-900">
                <ShieldAlert className="w-4 h-4 text-red-600" />
                <span>Confirm Cancellation</span>
              </div>

              <div className="space-y-1.5 text-xs text-slate-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="cancel_mode"
                    checked={!immediateCancel}
                    onChange={() => setImmediateCancel(false)}
                    className="accent-red-600"
                  />
                  <span>
                    <strong>Cancel at period end</strong> (Keep service until current cycle ends)
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="cancel_mode"
                    checked={immediateCancel}
                    onChange={() => setImmediateCancel(true)}
                    className="accent-red-600"
                  />
                  <span>
                    <strong>Cancel immediately</strong> (Revoke phone lines and AI receptionist now)
                  </span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCancelConfirm(false)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Keep Subscription
                </button>
                <button
                  type="button"
                  disabled={canceling}
                  onClick={handleCancelSubscription}
                  className="px-3.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition cursor-pointer flex items-center gap-1.5"
                >
                  {canceling ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Canceling...</span>
                    </>
                  ) : (
                    <span>Confirm Cancel</span>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
