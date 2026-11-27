import { NextResponse } from 'next/server';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { listClinicCalls } from '@/lib/calls/calls';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { callsQuerySchema } from '@/lib/validations/calls';

export async function GET(req: Request) {
  try {
    // 1. Authentication & Authorization
    const { clinic } = await getClinicAdmin();

    // 2. Input Validation (Zod)
    const { searchParams } = new URL(req.url);
    const query = callsQuerySchema.parse({
      skip: searchParams.get('skip') ?? undefined,
      take: searchParams.get('take') ?? undefined,
      search: searchParams.get('search') ?? undefined,
      outcome: searchParams.get('outcome') ?? undefined,
      sentiment: searchParams.get('sentiment') ?? undefined,
      sortBy: searchParams.get('sortBy') ?? undefined,
      sortOrder: searchParams.get('sortOrder') ?? undefined,
    });

    // 3. Business Logic / Database Operations
    const { calls, total } = await listClinicCalls({
      clinicId: clinic.id,
      ...query,
    });

    // 4. Return Uniform Success
    return NextResponse.json({
      success: true,
      calls,
      total,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
