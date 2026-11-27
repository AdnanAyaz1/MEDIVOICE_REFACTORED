import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { AppError } from '@/lib/errors/app-errors';

export async function POST() {
  try {
    const { clinic } = await getClinicAdmin();

    if (!clinic.stripeCustomerId) {
      throw new AppError(
        'No active billing customer record found for this clinic.',
        404,
        'BILLING_CUSTOMER_NOT_FOUND'
      );
    }

    const portalSession = await stripe.billingPortal.sessions.create({
      customer: clinic.stripeCustomerId,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard/billing`,
    });

    return NextResponse.json({
      success: true,
      url: portalSession.url,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
