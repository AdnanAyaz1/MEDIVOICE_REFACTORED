import { NextResponse } from 'next/server';

import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { createCheckoutSession } from '@/lib/stripe/checkout';
import { stripe } from '@/lib/stripe';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { AppError } from '@/lib/errors/app-errors';
import { checkoutSchema } from '@/lib/validations';

export async function POST(req: Request) {
  try {
    // 1. Authenticate and authorize clinic admin
    const { clinic } = await getClinicAdmin();

    // 2. Validate request body
    const body = await req.json();
    const { plan, interval } = checkoutSchema.parse(body);

    // 3. Create embedded Checkout Session
    const checkout = await createCheckoutSession({
      clinicId: clinic.id,
      plan,
      interval,
    });

    // 4. Return client secret to initialize Stripe Elements
    return NextResponse.json({
      success: true,
      checkout: {
        sessionId: checkout.sessionId,
        clientSecret: checkout.clientSecret,
      },
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get('session_id');

    if (!sessionId || !sessionId.startsWith('cs_')) {
      throw new AppError(
        'Valid session_id query parameter is required.',
        400,
        'INVALID_SESSION_ID'
      );
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    return NextResponse.json({
      success: true,
      session: {
        id: session.id,
        status: session.status,
        paymentStatus: session.payment_status,
        customerEmail: session.customer_details?.email,
        plan: session.metadata?.plan,
        interval: session.metadata?.interval,
      },
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
