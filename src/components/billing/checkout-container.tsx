'use client';

import React from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { CheckoutElementsProvider } from '@stripe/react-stripe-js/checkout';
import { CheckoutForm } from './checkout-form';
import { STRIPE_ELEMENTS_APPEARANCE } from '@/constants/billing';
import { CheckoutSkeleton } from '@/components/skeletons';
import { CheckoutErrorState } from '@/components/error-states';
import { useCheckoutSession } from '@/hooks';
import type { CheckoutContainerProps } from '@/types/billing';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '');

export function CheckoutContainer({ plan, interval, onCancel }: CheckoutContainerProps) {
  const { clientSecret, loading, error, retry } = useCheckoutSession({ plan, interval });

  // 1. Loading State -> Dedicated Skeleton
  if (loading) {
    return <CheckoutSkeleton plan={plan} />;
  }

  // 2. Error State -> Dedicated Error State Component
  if (error || !clientSecret) {
    return (
      <CheckoutErrorState
        error={error}
        onRetry={retry}
        onCancel={onCancel}
      />
    );
  }

  // 3. Populated State -> Stripe Elements Provider & Form
  return (
    <CheckoutElementsProvider
      stripe={stripePromise}
      options={{
        clientSecret,
        elementsOptions: {
          appearance: STRIPE_ELEMENTS_APPEARANCE,
        },
      }}
    >
      <CheckoutForm plan={plan} interval={interval} onCancel={onCancel} />
    </CheckoutElementsProvider>
  );
}
