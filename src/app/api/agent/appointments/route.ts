import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { listClinicAppointments } from '@/lib/appointments/appointments';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { prisma } from '@/lib/prisma';
import { appointmentsQuerySchema } from '@/lib/validations/appointments';

const agentAppointmentsQuerySchema = appointmentsQuerySchema.extend({
  clinicId: z.string().trim().min(1, 'clinicId is required'),
  date: z
    .string()
    .trim()
    .refine(
      (val) => val.toLowerCase() === 'today' || /^\d{4}-\d{2}-\d{2}$/.test(val),
      'date must be YYYY-MM-DD or "today"'
    )
    .optional(),
});

function isAuthorizedAgent(req: Request): { ok: boolean; misconfigured?: boolean } {
  const expected = process.env.INTERNAL_AGENT_API_KEY ?? '';
  if (!expected) {
    return { ok: false, misconfigured: true };
  }

  const provided = req.headers.get('x-agent-api-key') ?? '';
  if (!provided || provided.length !== expected.length) {
    return { ok: false };
  }

  return {
    ok: crypto.timingSafeEqual(Buffer.from(provided), Buffer.from(expected)),
  };
}

export async function GET(req: Request) {
  try {
    const auth = isAuthorizedAgent(req);
    if (auth.misconfigured) {
      return NextResponse.json(
        { success: false, error: 'INTERNAL_AGENT_API_KEY is not configured.' },
        { status: 500 }
      );
    }
    if (!auth.ok) {
      return NextResponse.json({ success: false, error: 'Unauthorized agent' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const { clinicId, date, ...query } = agentAppointmentsQuerySchema.parse({
      clinicId: searchParams.get('clinicId') ?? req.headers.get('x-clinic-id') ?? undefined,
      date: searchParams.get('date') ?? undefined,
      skip: searchParams.get('skip') ?? undefined,
      take: searchParams.get('take') ?? undefined,
      search: searchParams.get('search') ?? undefined,
      status: searchParams.get('status') ?? undefined,
      sortBy: searchParams.get('sortBy') ?? undefined,
      sortOrder: searchParams.get('sortOrder') ?? undefined,
    });

    const clinic = await prisma.clinic.findUnique({
      where: { id: clinicId },
      select: { id: true, name: true },
    });

    if (!clinic) {
      return NextResponse.json({ success: false, error: 'Clinic not found' }, { status: 404 });
    }

    const resolvedDate =
      date?.toLowerCase() === 'today' ? new Date().toISOString().slice(0, 10) : date;

    const { appointments, total, stats } = await listClinicAppointments({
      clinicId: clinic.id,
      ...query,
      ...(resolvedDate ? { take: 200 } : {}),
    });

    const filtered = resolvedDate
      ? appointments.filter((apt) => apt.date.startsWith(resolvedDate))
      : appointments;

    return NextResponse.json({
      success: true,
      clinicName: clinic.name,
      serverToday: new Date().toISOString().slice(0, 10),
      date: resolvedDate ?? null,
      total: resolvedDate ? filtered.length : total,
      appointments: filtered,
      stats,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
