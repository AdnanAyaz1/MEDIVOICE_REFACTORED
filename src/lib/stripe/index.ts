import Stripe from 'stripe';
import type { SubscriptionPlan, BillingInterval } from '@/types/billing';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export const STRIPE_PRICES: Record<SubscriptionPlan, Record<BillingInterval, string>> = {
  BASIC: {
    MONTHLY: process.env.STRIPE_BASIC_MONTHLY_PRICE_ID!,
    QUARTERLY: process.env.STRIPE_BASIC_QUARTERLY_PRICE_ID!,
    YEARLY: process.env.STRIPE_BASIC_YEARLY_PRICE_ID!,
  },
  PRO: {
    MONTHLY: process.env.STRIPE_PRO_MONTHLY_PRICE_ID!,
    QUARTERLY: process.env.STRIPE_PRO_QUARTERLY_PRICE_ID!,
    YEARLY: process.env.STRIPE_PRO_YEARLY_PRICE_ID!,
  },
};

