'use client';

import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { type ReactNode } from 'react';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '');

export function StripeProvider({
  clientSecret,
  children,
}: {
  clientSecret: string;
  children?: ReactNode;
}) {
  if (!clientSecret) return null;

  return (
    <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret }}>
      {children ?? <EmbeddedCheckout />}
    </EmbeddedCheckoutProvider>
  );
}
