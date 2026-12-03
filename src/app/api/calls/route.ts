import { NextResponse } from 'next/server';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { createClinicCall, listClinicCalls } from '@/lib/calls/calls';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { callsQuerySchema, createCallSchema } from '@/lib/validations/calls';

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

export async function POST(req: Request) {
  try {
    // 1. Authentication & Authorization (supports both clinic session and agent API key)
    const { clinic } = await getClinicAdmin(req);

    // 2. Input Validation (Zod)
    const body = await req.json();
    const data = createCallSchema.parse(body);

    // 3. Business Logic / Database Operations
    const call = await createClinicCall({
      clinicId: clinic.id,
      ...data,
    });

    // 4. Return Uniform Success
    return NextResponse.json(
      {
        success: true,
        call,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
