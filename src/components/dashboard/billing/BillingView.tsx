'use client';

import { CheckoutContainer } from '@/components/billing';
import { BILLING_PLANS } from '@/constants/billing';
import { useBilling } from '@/hooks';
import { ArrowLeft } from 'lucide-react';
import { BillingIntervalToggle } from './BillingIntervalToggle';
import { CurrentSubscriptionBanner } from './CurrentSubscriptionBanner';
import { ManageSubscriptionModal } from './ManageSubscriptionModal';
import { PricingCard } from './PricingCard';

export function BillingView() {
  const {
    interval,
    setInterval,
    subscription,
    loading,
    selectedCheckoutPlan,
    setSelectedCheckoutPlan,
    isManageModalOpen,
    openManageModal,
    closeManageModal,
    fetchSubscription,
    handleSelectPlan,
    hasActiveSubscription,
    currentPlan,
    isTrial,
    trialDaysRemaining,
    trialRemainingText,
  } = useBilling();

  return (
    <div className="space-y-10 max-w-6xl mx-auto pb-12">
      {/* Current Subscription Status */}
      <CurrentSubscriptionBanner
        subscription={subscription}
        loading={loading}
        onManagePayment={hasActiveSubscription ? openManageModal : undefined}
        onTrialExpired={fetchSubscription}
      />

      {/* Embedded Checkout Mode if Plan is Selected */}
      {selectedCheckoutPlan ? (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setSelectedCheckoutPlan(null)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all plans</span>
            </button>

            <span className="text-xs text-slate-500 font-medium">
              Step 2 of 2: Confirm Payment Details
            </span>
          </div>

          <CheckoutContainer
            plan={selectedCheckoutPlan}
            interval={interval}
            onCancel={() => setSelectedCheckoutPlan(null)}
          />
        </div>
      ) : (
        <>
          {/* Interval Selector Section */}
          <div className="text-center space-y-4 pt-2">
            <div className="space-y-1">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
                Choose the Right Plan for Your Clinic
              </h2>
              <p className="text-sm text-slate-500 max-w-xl mx-auto">
                Switch between monthly, quarterly, or yearly billing anytime. Upgrade or downgrade
                without interruption to your clinic phone lines.
              </p>
            </div>

            {/* 3-Mode Interval Switcher */}
            <BillingIntervalToggle
              selectedInterval={interval}
              onChange={setInterval}
              className="pt-2"
            />
          </div>

          {/* 2 Plans Grid: Basic & Pro */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            <PricingCard
              plan={BILLING_PLANS.BASIC}
              interval={interval}
              isCurrentPlan={currentPlan === 'BASIC'}
              isTrial={isTrial && currentPlan === 'BASIC'}
              trialDaysRemaining={currentPlan === 'BASIC' ? trialDaysRemaining : null}
              trialRemainingText={currentPlan === 'BASIC' ? trialRemainingText : null}
              onSelectPlan={handleSelectPlan}
            />

            <PricingCard
              plan={BILLING_PLANS.PRO}
              interval={interval}
              isCurrentPlan={currentPlan === 'PRO'}
              isTrial={isTrial && currentPlan === 'PRO'}
              trialDaysRemaining={currentPlan === 'PRO' ? trialDaysRemaining : null}
              trialRemainingText={currentPlan === 'PRO' ? trialRemainingText : null}
              onSelectPlan={handleSelectPlan}
            />
          </div>
        </>
      )}

      {/* Custom Manage Subscription Modal (Zero external Stripe redirects!) */}
      {subscription && (
        <ManageSubscriptionModal
          open={isManageModalOpen}
          onClose={closeManageModal}
          subscription={subscription}
          onSubscriptionUpdated={fetchSubscription}
        />
      )}
    </div>
  );
}
