import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { stripe } from '@/lib/stripe';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { AppError } from '@/lib/errors/app-errors';
import { cancelSubscriptionSchema } from '@/lib/validations';
import { SUBSCRIPTION_STATUS } from '@/constants/billing';

/**
 * POST /api/billing/subscription/cancel
 * Convenient POST route to cancel active subscription:
 * Body: { immediate?: boolean }
 */
export async function POST(req: Request) {
  try {
    const { clinic } = await getClinicAdmin();

    const rawBody = await req.json().catch(() => ({}));
    const parsed = cancelSubscriptionSchema.safeParse(rawBody);
    const isImmediate = parsed.success ? Boolean(parsed.data.immediate) : false;

    const subscription = await prisma.subscription.findUnique({
      where: { clinicId: clinic.id },
    });

    if (!subscription || subscription.status === SUBSCRIPTION_STATUS.CANCELED) {
      throw new AppError(
        'No active subscription found to cancel.',
        404,
        'SUBSCRIPTION_NOT_FOUND'
      );
    }

    let updatedDbSub;

    if (isImmediate) {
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
