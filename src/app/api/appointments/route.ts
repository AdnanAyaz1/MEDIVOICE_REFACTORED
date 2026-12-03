import { NextResponse } from 'next/server';
import { createClinicAppointment, listClinicAppointments } from '@/lib/appointments/appointments';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { appointmentsQuerySchema, createAppointmentSchema } from '@/lib/validations/appointments';

export async function GET(req: Request) {
  try {
    // 1. Authentication & Authorization
    const { clinic } = await getClinicAdmin(req);

    // 2. Input Validation (Zod)
    const { searchParams } = new URL(req.url);
    const query = appointmentsQuerySchema.parse({
      skip: searchParams.get('skip') ?? undefined,
      take: searchParams.get('take') ?? undefined,
      search: searchParams.get('search') ?? undefined,
      status: searchParams.get('status') ?? undefined,
      sortBy: searchParams.get('sortBy') ?? undefined,
      sortOrder: searchParams.get('sortOrder') ?? undefined,
      date: searchParams.get('date') ?? undefined,
      from: searchParams.get('from') ?? undefined,
      to: searchParams.get('to') ?? undefined,
    });

    // 3. Business Logic / Database Operations
    const { appointments, total, stats } = await listClinicAppointments({
      clinicId: clinic.id,
      ...query,
    });

    // 4. Return Uniform Success
    return NextResponse.json({
      success: true,
      appointments,
      total,
      stats,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

export async function POST(req: Request) {
  try {
    // 1. Authentication & Authorization
    const { clinic } = await getClinicAdmin(req);

    // 2. Input Validation (Zod)
    const body = await req.json();
    const data = createAppointmentSchema.parse(body);

    // 3. Business Logic / Database Operations
    const result = await createClinicAppointment({
      clinicId: clinic.id,
      ...data,
    });

    // 4. Return Uniform Success
    return NextResponse.json(
      {
        success: true,
        ...result,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
