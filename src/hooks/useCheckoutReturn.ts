'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { api } from '@/lib/api-client';
import { resolveTrialConfiguration, CHECKOUT_SESSION_STATUS } from '@/constants/billing';
import type { CheckoutReturnSession } from '@/types/billing';

export function useCheckoutReturn() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<CheckoutReturnSession | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError('No session ID provided in the return URL.');
      setLoading(false);
      return;
    }

    async function verifySession() {
      const data = await api.get<{
        success: boolean;
        session: CheckoutReturnSession;
      }>(`/api/billing/checkout?session_id=${encodeURIComponent(sessionId!)}`, {
        showError: false,
      });

      if (!data?.session) {
        setError('Failed to verify checkout session with our servers.');
        setLoading(false);
        return;
      }

      setSession(data.session);
      setLoading(false);
    }

    verifySession();
  }, [sessionId]);

  const isComplete = session?.status === CHECKOUT_SESSION_STATUS.COMPLETE;
  const isOpen = session?.status === CHECKOUT_SESSION_STATUS.OPEN;

  const trialConfig =
    session?.plan && session?.interval
      ? resolveTrialConfiguration(session.plan, session.interval)
      : null;

  const trialText = trialConfig
    ? trialConfig.type === 'minutes'
      ? `${trialConfig.minutes} Minutes Free`
      : `${trialConfig.days} Days Free`
    : 'None (Immediate Activation)';

  return {
    sessionId,
    session,
    loading,
    error,
    isComplete,
    isOpen,
    trialConfig,
    trialText,
  };
}
