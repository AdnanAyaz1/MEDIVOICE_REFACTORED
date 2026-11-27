import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { clinicOnboardingSchema } from '@/lib/validations/clinic';
import { AppError } from '@/lib/errors/app-errors';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { getAuth } from '@/lib/auth/use-auth';

export async function POST(req: Request) {
  try {
    const session = await getAuth();
    if (!session) {
      throw new AppError('Please sign in to continue.', 401, 'UNAUTHORIZED');
    }

    // Ensure a user cannot own or belong to multiple clinics
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (user?.clinicId) {
      throw new AppError('You are already associated with a clinic. Each user can only belong to a single clinic.', 409, 'CLINIC_EXISTS');
    }

    const body = await req.json();

    const result = clinicOnboardingSchema.safeParse(body);

    if (!result.success) {
      throw result.error;
    }

    const { name, email, phone, address, description } = result.data;

    const [clinic] = await prisma.$transaction([
      prisma.clinic.create({
        data: {
          name,
          email: email || null,
          phone: phone || null,
          address: address || null,
          description: description || null,
          users: {
            connect: { id: session.user.id },
          },
        },
      }),

      prisma.user.update({
        where: { id: session.user.id },
        data: {
          onboarding: true,
          role: 'ADMIN',
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: 'Clinic onboarded successfully!',
      clinic,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
