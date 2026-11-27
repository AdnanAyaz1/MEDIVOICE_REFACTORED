'use client';

import { SUBSCRIPTION_STATUS } from '@/constants/billing';
import { api } from '@/lib/api-client';
import type { BillingInterval, ClinicSubscription, SubscriptionPlan } from '@/types/billing';
import { useCallback, useEffect, useState } from 'react';

export function useBilling() {
  const [interval, setInterval] = useState<BillingInterval>('MONTHLY');
  const [subscription, setSubscription] = useState<ClinicSubscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedCheckoutPlan, setSelectedCheckoutPlan] = useState<SubscriptionPlan | null>(null);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);

  // 1. Fetch clinic's current subscription from database
  const fetchSubscription = useCallback(async () => {
    setLoading(true);
    const data = await api.get<{ success: boolean; subscription: ClinicSubscription | null }>(
      '/api/billing/subscription',
      { showError: true }
    );

    if (data?.subscription) {
      setSubscription(data.subscription);
      if (data.subscription.interval) {
        setInterval(data.subscription.interval);
      }
    } else {
      setSubscription(null);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    fetchSubscription();
  }, [fetchSubscription]);

  // 2. Open Custom Manage Subscription Dialog (No external Stripe redirect!)
  const handleOpenManageModal = () => {
    setIsManageModalOpen(true);
  };

  const handleCloseManageModal = () => {
    setIsManageModalOpen(false);
  };

  // 3. Select plan (opens custom management modal if already subscribed)
  const handleSelectPlan = (planId: SubscriptionPlan) => {
    if (subscription && subscription.status !== SUBSCRIPTION_STATUS.CANCELED) {
      setIsManageModalOpen(true);
      return;
    }

    setSelectedCheckoutPlan(planId);
  };

  const hasActiveSubscription =
    subscription !== null && subscription.status !== SUBSCRIPTION_STATUS.CANCELED;
  const currentPlan = hasActiveSubscription ? subscription.plan : null;

  const trialMillisRemaining = subscription?.trialEnd
    ? Math.max(0, new Date(subscription.trialEnd).getTime() - Date.now())
    : 0;
  const hasTrialRemaining = trialMillisRemaining > 0;
  const isTrial =
    hasTrialRemaining &&
    (subscription?.status === SUBSCRIPTION_STATUS.TRIALING ||
      subscription?.status === SUBSCRIPTION_STATUS.ACTIVE);

  const trialDaysRemaining = hasTrialRemaining
    ? Math.ceil(trialMillisRemaining / (1000 * 60 * 60 * 24))
    : null;
  const trialMinutesRemaining = hasTrialRemaining
    ? Math.ceil(trialMillisRemaining / (1000 * 60))
    : null;

  const trialRemainingText = hasTrialRemaining
    ? trialMinutesRemaining && trialMinutesRemaining <= 60
      ? `${trialMinutesRemaining} ${trialMinutesRemaining === 1 ? 'minute' : 'minutes'}`
      : `${trialDaysRemaining} ${trialDaysRemaining === 1 ? 'day' : 'days'}`
    : null;

  return {
    interval,
    setInterval,
    subscription,
    loading,
    selectedCheckoutPlan,
    setSelectedCheckoutPlan,
    isManageModalOpen,
    openManageModal: handleOpenManageModal,
    closeManageModal: handleCloseManageModal,
    fetchSubscription,
    handleSelectPlan,
    hasActiveSubscription,
    currentPlan,
    isTrial,
    trialDaysRemaining,
    trialMinutesRemaining,
    trialRemainingText,
  };
}
