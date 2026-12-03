import { NextResponse } from 'next/server';
import { listClinicAppointments } from '@/lib/appointments/appointments';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { appointmentsQuerySchema } from '@/lib/validations/appointments';

export async function GET(req: Request) {
  try {
    // 1. Authentication & Authorization
    const { clinic } = await getClinicAdmin(req);

    // 2. Input Validation (Zod)
    const { searchParams } = new URL(req.url);
    const { date, from, to, ...query } = appointmentsQuerySchema.parse({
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

    const hasDateFilter = Boolean(date || from || to);

    // 3. Business Logic / Database Operations
    const { appointments, total, stats } = await listClinicAppointments({
      clinicId: clinic.id,
      ...query,
      ...(hasDateFilter ? { take: 200 } : {}),
    });

    const filtered = hasDateFilter
      ? appointments.filter((apt) => {
          const aptDay = apt.date.slice(0, 10);
          if (date && aptDay !== date) return false;
          if (from && aptDay < from) return false;
          if (to && aptDay > to) return false;
          return true;
        })
      : appointments;

    // 4. Return Uniform Success
    return NextResponse.json({
      success: true,
      appointments: filtered,
      total: hasDateFilter ? filtered.length : total,
      stats,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
