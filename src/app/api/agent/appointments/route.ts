import { NextResponse } from 'next/server';
import { z } from 'zod';
import { listClinicAppointments } from '@/lib/appointments/appointments';
import { verifyAgentApiKey } from '@/lib/auth/verify-agent-key';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { prisma } from '@/lib/prisma';
import { appointmentsQuerySchema } from '@/lib/validations/appointments';

const dateOrTodaySchema = z
  .string()
  .trim()
  .refine(
    (val) => val.toLowerCase() === 'today' || /^\d{4}-\d{2}-\d{2}$/.test(val),
    'must be YYYY-MM-DD or "today"'
  );

const agentAppointmentsQuerySchema = appointmentsQuerySchema.extend({
  clinicId: z.string().trim().min(1, 'clinicId is required'),
  date: dateOrTodaySchema.optional(),
  from: dateOrTodaySchema.optional(),
  to: dateOrTodaySchema.optional(),
});

function resolveDateToken(val: string | undefined, todayIso: string): string | undefined {
  if (!val) return undefined;
  return val.toLowerCase() === 'today' ? todayIso : val;
}

export async function GET(req: Request) {
  try {
    const authError = verifyAgentApiKey(req);
    if (authError) return authError;

    const { searchParams } = new URL(req.url);
    const { clinicId, date, from, to, ...query } = agentAppointmentsQuerySchema.parse({
      clinicId: searchParams.get('clinicId') ?? req.headers.get('x-clinic-id') ?? undefined,
      date: searchParams.get('date') ?? undefined,
      from: searchParams.get('from') ?? undefined,
      to: searchParams.get('to') ?? undefined,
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

    const serverToday = new Date().toISOString().slice(0, 10);
    const resolvedDate = resolveDateToken(date, serverToday);
    const resolvedFrom = resolveDateToken(from, serverToday);
    const resolvedTo = resolveDateToken(to, serverToday);
    const hasDateFilter = Boolean(resolvedDate || resolvedFrom || resolvedTo);

    const { appointments, total, stats } = await listClinicAppointments({
      clinicId: clinic.id,
      ...query,
      ...(hasDateFilter ? { take: 200 } : {}),
    });

    const filtered = appointments.filter((apt) => {
      const aptDay = apt.date.slice(0, 10);
      if (resolvedDate && aptDay !== resolvedDate) return false;
      if (resolvedFrom && aptDay < resolvedFrom) return false;
      if (resolvedTo && aptDay > resolvedTo) return false;
      return true;
    });

    return NextResponse.json({
      success: true,
      clinicName: clinic.name,
      serverToday,
      date: resolvedDate ?? null,
      from: resolvedFrom ?? null,
      to: resolvedTo ?? null,
      total: hasDateFilter ? filtered.length : total,
      appointments: filtered,
      stats,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
