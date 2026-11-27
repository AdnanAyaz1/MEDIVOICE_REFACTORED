import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';
import { AppError } from '@/lib/errors/app-errors';

export async function getOrCreateStripeCustomer(clinicId: string) {
  const clinic = await prisma.clinic.findUnique({
    where: { id: clinicId },
  });

  if (!clinic) {
    throw new AppError('Clinic not found.', 404, 'NOT_FOUND');
  }

  // Reuse existing Stripe customer
  if (clinic.stripeCustomerId) {
    return clinic.stripeCustomerId;
  }

  // Create a new Stripe customer
  const customer = await stripe.customers.create(
    {
      name: clinic.name,
      email: clinic.email ?? undefined,
      phone: clinic.phone ?? undefined,
      metadata: {
        clinicId: clinic.id,
      },
    },
    {
      idempotencyKey: `clinic-customer-${clinic.id}`,
    }
  );

  // Save Stripe customer ID
  await prisma.clinic.update({
    where: { id: clinic.id },
    data: {
      stripeCustomerId: customer.id,
    },
  });

  return customer.id;
}
