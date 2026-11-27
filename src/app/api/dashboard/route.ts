import { NextResponse } from 'next/server';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { getClinicDashboardOverview } from '@/lib/dashboard/overview';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { analyticsQuerySchema } from '@/lib/validations/analytics';

export async function GET(req: Request) {
  try {
    // 1. Authentication & Authorization
    const { clinic } = await getClinicAdmin();

    // 2. Input Validation (Zod)
    const { searchParams } = new URL(req.url);
    const { days } = analyticsQuerySchema.parse({
      days: searchParams.get('days') ?? undefined,
    });

    // 3. Business Logic / Database Operations
    const overview = await getClinicDashboardOverview({
      clinicId: clinic.id,
      days,
    });

    // 4. Return Uniform Success
    return NextResponse.json({
      success: true,
      ...overview,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
