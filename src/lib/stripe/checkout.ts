import {
  resolveTrialConfiguration,
  SUBSCRIPTION_STATUS,
  STRIPE_CHECKOUT_MIN_TRIAL_DAYS,
} from '@/constants/billing';
import { AppError } from '@/lib/errors/app-errors';
import { prisma } from '@/lib/prisma';
import { stripe, STRIPE_PRICES } from '@/lib/stripe';
import type { CreateCheckoutInput } from '@/types/billing';
import { getOrCreateStripeCustomer } from './customer';

export async function createCheckoutSession({ clinicId, plan, interval }: CreateCheckoutInput) {
  // 1. Check existing subscription
  const existingSubscription = await prisma.subscription.findUnique({
    where: { clinicId },
  });

  if (existingSubscription && existingSubscription.status !== SUBSCRIPTION_STATUS.CANCELED) {
    throw new AppError(
      'Your clinic already has a subscription record. Manage or reactivate it instead.',
      409,
      'SUBSCRIPTION_RECORD_EXISTS'
    );
  }

  // 2. Resolve Stripe Price ID (plan and interval are already validated by Zod checkoutSchema)
  const priceId = STRIPE_PRICES[plan][interval];

  // 3. Get or create Stripe customer
  const customerId = await getOrCreateStripeCustomer(clinicId);

  // 4. Resolve Trial Configuration (7 days Monthly, 14 days Quarterly, or testing action)
  const trialConfig = resolveTrialConfiguration(plan, interval);
  const trialParams: { trial_period_days?: number } = {};

  if (trialConfig) {
    if (trialConfig.type === 'days') {
      trialParams.trial_period_days = trialConfig.days;
    } else if (trialConfig.type === 'minutes') {
      // Note: Stripe Checkout mandates trial duration >= 48 hours. We set minimum 2 days for initial checkout,
      // and support exact minute-based trial action via PATCH /api/billing/subscription.
      trialParams.trial_period_days = STRIPE_CHECKOUT_MIN_TRIAL_DAYS;
    }
  }

  // 5. Create Checkout Session
  const session = await stripe.checkout.sessions.create(
    {
      ui_mode: 'elements',
      mode: 'subscription',
      customer: customerId,
      line_items: [{ price: priceId, quantity: 1 }],
      return_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard/billing/return?session_id={CHECKOUT_SESSION_ID}`,
      metadata: { clinicId, plan, interval },
      subscription_data: {
        ...trialParams,
        metadata: { clinicId, plan, interval },
      },
    },
    {
      // Guarantees rapid double-clicks return the EXACT same session
      idempotencyKey: `checkout_${clinicId}_${plan}_${interval}`,
    }
  );

  if (!session.client_secret) {
    throw new AppError('Unable to initialize checkout.', 500, 'CHECKOUT_INITIALIZATION_FAILED');
  }

  return {
    sessionId: session.id,
    clientSecret: session.client_secret,
  };
}
