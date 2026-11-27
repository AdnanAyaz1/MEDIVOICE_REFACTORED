import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { AppError } from '@/lib/errors/app-errors';
import type { SubscriptionPlan, BillingInterval } from '@/types/billing';
import { SUBSCRIPTION_STATUS } from '@/constants/billing';
import { fromUnixTimestamp } from '@/lib/utils';

type InvoiceWithSubscription = Stripe.Invoice & {
  subscription?: string | Stripe.Subscription | null;
  subscription_details?: {
    subscription?: string | Stripe.Subscription | null;
  } | null;
};

function getInvoiceSubscriptionId(invoice: Stripe.Invoice): string | undefined {
  const inv = invoice as InvoiceWithSubscription;
  const sub = inv.subscription ?? inv.subscription_details?.subscription;
  return typeof sub === 'string' ? sub : sub?.id;
}

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get('stripe-signature');

    if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
      throw new AppError('Missing webhook signature or secret.', 400, 'INVALID_WEBHOOK_SIGNATURE');
    }

    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );

    const existingEvent = await prisma.webhookEvent.findUnique({
      where: { stripeEventId: event.id },
    });

    if (existingEvent?.processedAt) {
      throw new AppError(
        `Duplicate webhook event: ${event.id}`,
        409,
        'DUPLICATE_WEBHOOK_EVENT'
      );
    }

    await prisma.webhookEvent.upsert({
      where: { stripeEventId: event.id },
      create: {
        stripeEventId: event.id,
        type: event.type,
        processedAt: null,
      },
      update: {},
    });

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const clinicId = session.metadata?.clinicId;
        const plan = (session.metadata?.plan as SubscriptionPlan) || 'BASIC';
        const interval = (session.metadata?.interval as BillingInterval) || 'MONTHLY';

        if (clinicId && session.subscription) {
          const subscriptionId =
            typeof session.subscription === 'string'
              ? session.subscription
              : session.subscription.id;

          const sub = await stripe.subscriptions.retrieve(subscriptionId);
          const firstItem = sub.items.data[0];

          await prisma.subscription.upsert({
            where: { clinicId },
            create: {
              clinicId,
              stripeSubscriptionId: sub.id,
              stripePriceId: firstItem?.price.id || '',
              plan,
              interval,
              status: sub.status,
              trialStart: fromUnixTimestamp(sub.trial_start),
              trialEnd: fromUnixTimestamp(sub.trial_end),
              currentPeriodStart: fromUnixTimestamp(firstItem?.current_period_start),
              currentPeriodEnd: fromUnixTimestamp(firstItem?.current_period_end),
              cancelAtPeriodEnd: sub.cancel_at_period_end,
            },
            update: {
              stripeSubscriptionId: sub.id,
              stripePriceId: firstItem?.price.id || '',
              plan,
              interval,
              status: sub.status,
              trialStart: fromUnixTimestamp(sub.trial_start),
              trialEnd: fromUnixTimestamp(sub.trial_end),
              currentPeriodStart: fromUnixTimestamp(firstItem?.current_period_start),
              currentPeriodEnd: fromUnixTimestamp(firstItem?.current_period_end),
              cancelAtPeriodEnd: sub.cancel_at_period_end,
            },
          });
        }
        break;
      }

      case 'customer.subscription.updated': {
        const sub = event.data.object as Stripe.Subscription;
        const firstItem = sub.items.data[0];

        const existing = await prisma.subscription.findUnique({
          where: { stripeSubscriptionId: sub.id },
        });

        if (existing) {
          await prisma.subscription.update({
            where: { stripeSubscriptionId: sub.id },
            data: {
              status: sub.status,
              stripePriceId: firstItem?.price.id || existing.stripePriceId,
              trialStart: fromUnixTimestamp(sub.trial_start),
              trialEnd: fromUnixTimestamp(sub.trial_end),
              currentPeriodStart:
                fromUnixTimestamp(firstItem?.current_period_start) ?? existing.currentPeriodStart,
              currentPeriodEnd:
                fromUnixTimestamp(firstItem?.current_period_end) ?? existing.currentPeriodEnd,
              cancelAtPeriodEnd: sub.cancel_at_period_end,
              canceledAt: fromUnixTimestamp(sub.canceled_at),
            },
          });
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const sub = event.data.object as Stripe.Subscription;

        const existing = await prisma.subscription.findUnique({
          where: { stripeSubscriptionId: sub.id },
        });

        if (existing) {
          await prisma.subscription.update({
            where: { stripeSubscriptionId: sub.id },
            data: {
              status: SUBSCRIPTION_STATUS.CANCELED,
              endedAt: fromUnixTimestamp(sub.ended_at) ?? new Date(),
            },
          });
        }
        break;
      }

      case 'invoice.created': {
        const invoice = event.data.object as Stripe.Invoice;
        const subId = getInvoiceSubscriptionId(invoice);

        if (invoice.status === 'draft' && subId) {
          try {
            await stripe.invoices.finalizeInvoice(invoice.id);
            await stripe.invoices.pay(invoice.id);
          } catch (err) {
            console.warn(`[Webhook:invoice.created] Immediate invoice charge deferred:`, err);
          }
        }
        break;
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice;
        const subId = getInvoiceSubscriptionId(invoice);

        if (subId) {
          await prisma.subscription.updateMany({
            where: { stripeSubscriptionId: subId },
            data: {
              status: SUBSCRIPTION_STATUS.ACTIVE,
            },
          });
        }
        break;
      }

      default:
        break;
    }

    await prisma.webhookEvent.update({
      where: { stripeEventId: event.id },
      data: {
        processedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      received: true,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
