'use client';

import { useState } from 'react';
import { api } from '@/lib/api-client';
import { BILLING_PLANS } from '@/constants/billing';
import type {
  SubscriptionPlan,
  BillingInterval,
  UseManageSubscriptionOptions,
} from '@/types/billing';

export function useManageSubscription({
  subscription,
  onSubscriptionUpdated,
  onClose,
}: UseManageSubscriptionOptions) {
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan>(subscription.plan);
  const [selectedInterval, setSelectedInterval] = useState<BillingInterval>(subscription.interval);
  const [updating, setUpdating] = useState(false);
  const [canceling, setCanceling] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [immediateCancel, setImmediateCancel] = useState(false);

  const currentPricing = BILLING_PLANS[selectedPlan]?.pricing[selectedInterval];
  const isChanged =
    selectedPlan !== subscription.plan || selectedInterval !== subscription.interval;

  const handleUpdate = async () => {
    setUpdating(true);
    const data = await api.patch<{ success: boolean; message: string }>(
      '/api/billing/subscription',
      {
        body: {
          plan: selectedPlan,
          interval: selectedInterval,
        },
        showError: true,
        showSuccess: true,
        successMessage: 'Subscription plan updated successfully!',
      }
    );

    setUpdating(false);

    if (data?.success) {
      onSubscriptionUpdated();
      onClose();
    }
  };

  const handleCancelSubscription = async () => {
    setCanceling(true);
    const data = await api.delete<{ success: boolean; message: string }>(
      `/api/billing/subscription?immediate=${immediateCancel}`,
      {
        showError: true,
        showSuccess: true,
        successMessage: immediateCancel
          ? 'Subscription canceled immediately.'
          : 'Subscription will cancel at the end of the billing period.',
      }
    );

    setCanceling(false);

    if (data?.success) {
      setShowCancelConfirm(false);
      onSubscriptionUpdated();
      onClose();
    }
  };

  return {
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
  };
}
