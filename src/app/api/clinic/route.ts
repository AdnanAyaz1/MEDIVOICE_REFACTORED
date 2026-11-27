import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { clinicOnboardingSchema } from '@/lib/validations/clinic';
import { AppError } from '@/lib/errors/app-errors';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { getAuth } from '@/lib/auth/use-auth';

export async function GET() {
  try {
    const session = await getAuth();
    if (!session || !session.user) {
      throw new AppError('Please sign in to continue.', 401, 'UNAUTHORIZED');
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: { clinic: true },
    });

    if (!user || !user.clinic) {
      throw new AppError('No clinic found for this user.', 404, 'NOT_FOUND');
    }

    return NextResponse.json({
      success: true,
      clinic: user.clinic,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getAuth();
    if (!session || !session.user) {
      throw new AppError('Please sign in to continue.', 401, 'UNAUTHORIZED');
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (!user || !user.clinicId) {
      throw new AppError('No clinic found for this user.', 404, 'NOT_FOUND');
    }

    const body = await req.json();

    const result = clinicOnboardingSchema.safeParse(body);

    if (!result.success) {
      throw result.error;
    }

    const { name, email, phone, address, description } = result.data;

    const updatedClinic = await prisma.clinic.update({
      where: { id: user.clinicId },
      data: {
        name,
        email: email || null,
        phone: phone || null,
        address: address || null,
        description: description || null,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Clinic details updated successfully!',
      clinic: updatedClinic,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
