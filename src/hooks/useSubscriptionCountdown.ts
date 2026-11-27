'use client';

import { useState, useEffect } from 'react';
import { SUBSCRIPTION_STATUS } from '@/constants/billing';
import type { UseSubscriptionCountdownOptions } from '@/types/billing';

export function useSubscriptionCountdown({
  subscription,
  onTrialExpired,
}: UseSubscriptionCountdownOptions) {
  const [now, setNow] = useState(() => Date.now());

  // Live countdown ticker that syncs every second during active trials
  useEffect(() => {
    if (!subscription?.trialEnd) return;

    const timer = setInterval(() => {
      const current = Date.now();
      setNow(current);

      const remaining = new Date(subscription.trialEnd!).getTime() - current;
      if (remaining <= 0) {
        clearInterval(timer);
        onTrialExpired?.();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [subscription?.trialEnd, onTrialExpired]);

  const trialMillisRemaining = subscription?.trialEnd
    ? Math.max(0, new Date(subscription.trialEnd).getTime() - now)
    : 0;

  const trialMinutesRemaining = Math.ceil(trialMillisRemaining / (1000 * 60));
  const trialDaysRemaining = Math.ceil(trialMillisRemaining / (1000 * 60 * 60 * 24));
  const hasTrialRemaining = trialMillisRemaining > 0;
  const trialSecondsRemaining = Math.ceil(trialMillisRemaining / 1000);

  const trialText =
    trialSecondsRemaining <= 60
      ? `${trialSecondsRemaining} ${trialSecondsRemaining === 1 ? 'second' : 'seconds'}`
      : trialMinutesRemaining <= 60
      ? `${trialMinutesRemaining} ${trialMinutesRemaining === 1 ? 'minute' : 'minutes'}`
      : `${trialDaysRemaining} ${trialDaysRemaining === 1 ? 'day' : 'days'}`;

  // Trial is only active if trialEnd is in the future and has remaining time
  const isTrial =
    hasTrialRemaining &&
    (subscription?.status === SUBSCRIPTION_STATUS.TRIALING ||
      subscription?.status === SUBSCRIPTION_STATUS.ACTIVE);

  // Active paid plan applies if status is active, OR if status was trialing but trial period has expired
  const isActive =
    !hasTrialRemaining &&
    (subscription?.status === SUBSCRIPTION_STATUS.ACTIVE ||
      subscription?.status === SUBSCRIPTION_STATUS.TRIALING);

  const isPastDue = subscription?.status === SUBSCRIPTION_STATUS.PAST_DUE;
  const isCanceled = subscription?.status === SUBSCRIPTION_STATUS.CANCELED;

  return {
    trialMillisRemaining,
    trialMinutesRemaining,
    trialDaysRemaining,
    trialSecondsRemaining,
    hasTrialRemaining,
    trialText,
    isTrial,
    isActive,
    isPastDue,
    isCanceled,
  };
}
