'use client';

import { useState, useEffect, useCallback } from 'react';
import { api } from '@/lib/api-client';
import type { SubscriptionPlan, BillingInterval } from '@/types/billing';
import type { CheckoutInput } from '@/lib/validations';

interface UseCheckoutSessionOptions {
  plan: SubscriptionPlan;
  interval: BillingInterval;
}

interface CheckoutResponse {
  success: boolean;
  checkout?: {
    sessionId: string;
    clientSecret: string;
  };
}

export function useCheckoutSession({ plan, interval }: UseCheckoutSessionOptions) {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const initializeCheckout = useCallback(async () => {
    setLoading(true);
    setError(null);

    const payload: CheckoutInput = { plan, interval };

    const data = await api.post<CheckoutResponse>(
      '/api/billing/checkout',
      payload,
      { showError: true }
    );

    if (data?.checkout?.clientSecret) {
      setClientSecret(data.checkout.clientSecret);
    } else {
      setError('Unable to initialize secure checkout session. Please try again.');
    }

    setLoading(false);
  }, [plan, interval]);

  useEffect(() => {
    initializeCheckout();
  }, [initializeCheckout]);

  return {
    clientSecret,
    loading,
    error,
    retry: initializeCheckout,
  };
}
