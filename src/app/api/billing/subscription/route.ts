import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { AppError } from '@/lib/errors/app-errors';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { prisma } from '@/lib/prisma';
import { stripe, STRIPE_PRICES } from '@/lib/stripe';
import { fromUnixTimestamp } from '@/lib/utils';
import { updateSubscriptionSchema } from '@/lib/validations';
import {
  resolveTrialConfiguration,
  SUBSCRIPTION_STATUS,
  SECONDS_PER_MINUTE,
  SECONDS_PER_DAY,
} from '@/constants/billing';
import { NextResponse } from 'next/server';
import type Stripe from 'stripe';

/**
 * GET /api/billing/subscription
 * Retrieves the clinic's current subscription from PostgreSQL.
 */
export async function GET() {
  try {
    const { clinic } = await getClinicAdmin();

    let subscription = await prisma.subscription.findUnique({
      where: { clinicId: clinic.id },
    });

    // If subscription is in trialing state but trial period has expired, sync latest state with Stripe
    if (
      subscription &&
      subscription.stripeSubscriptionId &&
      subscription.trialEnd &&
      new Date(subscription.trialEnd).getTime() <= Date.now() &&
      subscription.status === SUBSCRIPTION_STATUS.TRIALING
    ) {
      try {
        const liveSub = await stripe.subscriptions.retrieve(subscription.stripeSubscriptionId);
        const firstItem = liveSub.items.data[0];

        // If an invoice is generated/pending at trial end, finalize & charge it immediately
        if (liveSub.latest_invoice) {
          const invoiceId =
            typeof liveSub.latest_invoice === 'string'
              ? liveSub.latest_invoice
              : liveSub.latest_invoice.id;

          try {
            const inv = await stripe.invoices.retrieve(invoiceId);
            if (inv.status === 'draft') {
              await stripe.invoices.finalizeInvoice(invoiceId);
            }
            if (inv.status === 'draft' || inv.status === 'open') {
              await stripe.invoices.pay(invoiceId);
            }
          } catch {
            // Ignored if already paid or requires 3D Secure
          }
        }

        subscription = await prisma.subscription.update({
          where: { clinicId: clinic.id },
          data: {
            status: liveSub.status,
            trialStart: fromUnixTimestamp(liveSub.trial_start),
            trialEnd: fromUnixTimestamp(liveSub.trial_end),
            currentPeriodStart:
              fromUnixTimestamp(firstItem?.current_period_start) ?? subscription.currentPeriodStart,
            currentPeriodEnd:
              fromUnixTimestamp(firstItem?.current_period_end) ?? subscription.currentPeriodEnd,
          },
        });
      } catch {
        // Fallback: transition locally to active if Stripe sync is temporarily unreachable
        subscription = await prisma.subscription.update({
          where: { clinicId: clinic.id },
          data: {
            status: SUBSCRIPTION_STATUS.ACTIVE,
          },
        });
      }
    }

    return NextResponse.json({
      success: true,
      subscription: subscription
        ? {
            id: subscription.id,
            plan: subscription.plan,
            interval: subscription.interval,
            status: subscription.status,
            trialStart: subscription.trialStart,
            trialEnd: subscription.trialEnd,
            currentPeriodStart: subscription.currentPeriodStart,
            currentPeriodEnd: subscription.currentPeriodEnd,
            cancelAtPeriodEnd: subscription.cancelAtPeriodEnd,
            canceledAt: subscription.canceledAt,
            endedAt: subscription.endedAt,
          }
        : null,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

/**
 * PATCH /api/billing/subscription
 * Updates an active subscription:
 * - Switch Plan (BASIC <-> PRO)
 * - Switch Interval (MONTHLY <-> QUARTERLY <-> YEARLY)
 * - Adjust Trial duration (e.g. trialMinutes: 5 for live testing!)
 */
export async function PATCH(req: Request) {
  try {
    const { clinic } = await getClinicAdmin();

    const body = await req.json();
    const data = updateSubscriptionSchema.parse(body);

    const subscription = await prisma.subscription.findUnique({
      where: { clinicId: clinic.id },
    });

    if (!subscription || subscription.status === SUBSCRIPTION_STATUS.CANCELED) {
      throw new AppError(
        'No active subscription found for this clinic to update.',
        404,
        'SUBSCRIPTION_NOT_FOUND'
      );
    }

    // 1. Fetch live subscription items from Stripe
    const sub = await stripe.subscriptions.retrieve(subscription.stripeSubscriptionId);
    const currentItem = sub.items.data[0];

    if (!currentItem) {
      throw new AppError(
        'Subscription item not found in Stripe.',
        500,
        'SUBSCRIPTION_ITEM_NOT_FOUND'
      );
    }

    const newPlan = data.plan || subscription.plan;
    const newInterval = data.interval || subscription.interval;
    const newPriceId = STRIPE_PRICES[newPlan][newInterval];

    // 2. Build Stripe update parameters
    const updateParams: Stripe.SubscriptionUpdateParams = {
      items: [
        {
          id: currentItem.id,
          price: newPriceId,
        },
      ],
      proration_behavior: 'always_invoice',
      metadata: {
        clinicId: clinic.id,
        plan: newPlan,
        interval: newInterval,
      },
    };

    // Dynamically resolve trial configuration from central constants
    const trialConfig = resolveTrialConfiguration(newPlan, newInterval);

    if (data.trialMinutes || trialConfig?.type === 'minutes') {
      const minutes = data.trialMinutes || trialConfig?.minutes || 0;
      if (minutes > 0) {
        updateParams.trial_end = Math.floor(Date.now() / 1000) + minutes * SECONDS_PER_MINUTE;
      }
    } else if (trialConfig?.type === 'days') {
      updateParams.trial_end = Math.floor(Date.now() / 1000) + trialConfig.days * SECONDS_PER_DAY;
    } else if (sub.status === 'trialing' && !trialConfig) {
      updateParams.trial_end = 'now';
    }

    // 3. Commit update to Stripe
    const updatedStripeSub = await stripe.subscriptions.update(
      subscription.stripeSubscriptionId,
      updateParams
    );

    if (updatedStripeSub.latest_invoice && !updateParams.trial_end) {
      const invoiceId =
        typeof updatedStripeSub.latest_invoice === 'string'
          ? updatedStripeSub.latest_invoice
          : updatedStripeSub.latest_invoice.id;
      try {
        const inv = await stripe.invoices.retrieve(invoiceId);
        if (inv.status === 'draft') {
          await stripe.invoices.finalizeInvoice(invoiceId);
        }
        if (inv.status === 'draft' || inv.status === 'open') {
          await stripe.invoices.pay(invoiceId);
        }
      } catch {
        // Fallback to Stripe's automatic collection cycle
      }
    }

    const firstItem = updatedStripeSub.items.data[0];

    // 4. Synchronize local database
    const updatedDbSub = await prisma.subscription.update({
      where: { clinicId: clinic.id },
      data: {
        plan: newPlan,
        interval: newInterval,
        stripePriceId: firstItem?.price.id || newPriceId,
        status: updatedStripeSub.status,
        trialStart: fromUnixTimestamp(updatedStripeSub.trial_start),
        trialEnd: fromUnixTimestamp(updatedStripeSub.trial_end),
        currentPeriodStart: fromUnixTimestamp(firstItem?.current_period_start),
        currentPeriodEnd: fromUnixTimestamp(firstItem?.current_period_end),
        cancelAtPeriodEnd: updatedStripeSub.cancel_at_period_end,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Subscription updated successfully.',
      subscription: updatedDbSub,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

/**
 * DELETE /api/billing/subscription
 * Cancels a subscription:
 * - Default: Cancel at period end (?immediate=false)
 * - Immediate: Cancel immediately (?immediate=true)
 */
export async function DELETE(req: Request) {
  try {
    const { clinic } = await getClinicAdmin();

    const { searchParams } = new URL(req.url);
    const isImmediate = searchParams.get('immediate') === 'true';

    const subscription = await prisma.subscription.findUnique({
      where: { clinicId: clinic.id },
    });

    if (!subscription || subscription.status === SUBSCRIPTION_STATUS.CANCELED) {
      throw new AppError('No active subscription found to cancel.', 404, 'SUBSCRIPTION_NOT_FOUND');
    }

    let updatedDbSub;

    if (isImmediate) {
      // Cancel immediately on Stripe
      await stripe.subscriptions.cancel(subscription.stripeSubscriptionId);

      updatedDbSub = await prisma.subscription.update({
        where: { clinicId: clinic.id },
        data: {
          status: SUBSCRIPTION_STATUS.CANCELED,
          cancelAtPeriodEnd: false,
          canceledAt: new Date(),
          endedAt: new Date(),
        },
      });
    } else {
      // Cancel at period end on Stripe
      await stripe.subscriptions.update(subscription.stripeSubscriptionId, {
        cancel_at_period_end: true,
      });

      updatedDbSub = await prisma.subscription.update({
        where: { clinicId: clinic.id },
        data: {
          cancelAtPeriodEnd: true,
          canceledAt: new Date(),
        },
      });
    }

    return NextResponse.json({
      success: true,
      message: isImmediate
        ? 'Subscription canceled immediately.'
        : 'Subscription will cancel automatically at the end of the current billing period.',
      subscription: updatedDbSub,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
