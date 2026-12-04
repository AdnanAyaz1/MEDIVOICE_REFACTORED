import { Prisma, type AppointmentStatus } from '@prisma/client';
import { getOrSetCache, invalidateCacheByPrefix } from '@/lib/cache/server-cache';
import { AppError } from '@/lib/errors/app-errors';
import { createClinicPatient } from '@/lib/patients/patients';
import { accelerateCache, prisma } from '@/lib/prisma';
import type { AppointmentsQueryInput } from '@/lib/validations/appointments';

const APPOINTMENTS_CACHE_TTL_MS = 30_000;

export interface ListClinicAppointmentsParams extends AppointmentsQueryInput {
  clinicId: string;
}

export async function listClinicAppointments({
  clinicId,
  skip,
  take,
  search,
  status,
  sortBy,
  sortOrder,
  date,
  from,
  to,
}: ListClinicAppointmentsParams) {
  const cacheKey = `appointments:${clinicId}:${JSON.stringify({
    skip,
    take,
    search: search ?? '',
    status: status ?? '',
    sortBy: sortBy ?? '',
    sortOrder: sortOrder ?? '',
    date: date ?? '',
    from: from ?? '',
    to: to ?? '',
  })}`;

  return getOrSetCache(cacheKey, APPOINTMENTS_CACHE_TTL_MS, async () => {
    const where: Prisma.AppointmentWhereInput = { clinicId };

    if (status && status !== 'all') {
      where.status = status;
    }

    if (date || from || to) {
      const dateFilter: Prisma.DateTimeFilter = {};
      if (date) {
        dateFilter.gte = new Date(`${date}T00:00:00.000Z`);
        dateFilter.lte = new Date(`${date}T23:59:59.999Z`);
      } else {
        if (from) dateFilter.gte = new Date(`${from}T00:00:00.000Z`);
        if (to) dateFilter.lte = new Date(`${to}T23:59:59.999Z`);
      }
      where.date = dateFilter;
    }

    if (search) {
      where.OR = [
        { patientName: { contains: search, mode: 'insensitive' } },
        { patientPhone: { contains: search, mode: 'insensitive' } },
        { reason: { contains: search, mode: 'insensitive' } },
        { notes: { contains: search, mode: 'insensitive' } },
      ];
    }

    const orderBy: Prisma.AppointmentOrderByWithRelationInput =
      sortBy && sortOrder ? { [sortBy]: sortOrder } : { date: 'desc' };

    const [records, total, grouped] = await Promise.all([
      prisma.appointment.findMany({
        where,
        orderBy,
        skip,
        take,
        cacheStrategy: accelerateCache(30, 60),
      }),
      prisma.appointment.count({
        where,
        cacheStrategy: accelerateCache(30, 60),
      }),
      prisma.appointment.groupBy({
        by: ['status'],
        where: { clinicId },
        _count: { _all: true },
      }),
    ]);

    let clinicTotal = 0;
    const stats = {
      total: 0,
      confirmed: 0,
      scheduled: 0,
      completed: 0,
      cancelled: 0,
    };

    for (const row of grouped as Array<{ status: AppointmentStatus; _count: { _all: number } }>) {
      stats[row.status] = row._count._all;
      clinicTotal += row._count._all;
    }
    stats.total = clinicTotal;

    const appointments = records.map((apt) => ({
      id: apt.id,
      patientName: apt.patientName,
      patientPhone: apt.patientPhone,
      date: apt.date.toISOString(),
      duration: apt.duration,
      status: apt.status,
      reason: apt.reason ?? undefined,
      notes: apt.notes ?? undefined,
      createdAt: apt.createdAt.toISOString(),
    }));

    return { appointments, total, stats };
  });
}

export async function cancelClinicAppointment({
  clinicId,
  appointmentId,
}: {
  clinicId: string;
  appointmentId: string;
}) {
  const existing = await prisma.appointment.findFirst({
    where: { id: appointmentId, clinicId },
    select: { id: true },
  });

  if (!existing) {
    throw new AppError('Appointment not found.', 404, 'RECORD_NOT_FOUND');
  }

  const updated = await prisma.appointment.update({
    where: { id: appointmentId },
    data: { status: 'cancelled' },
  });

  invalidateCacheByPrefix(`appointments:${clinicId}:`);

    return {
    appointment: {
      id: updated.id,
      patientName: updated.patientName,
      patientPhone: updated.patientPhone,
      date: updated.date.toISOString(),
      duration: updated.duration,
      status: updated.status,
      reason: updated.reason ?? undefined,
      notes: updated.notes ?? undefined,
      createdAt: updated.createdAt.toISOString(),
    },
  };
}

export async function createClinicAppointment({
  clinicId,
  patientName,
  patientPhone,
  date,
  duration,
  reason,
  notes,
  patientId,
}: {
  clinicId: string;
  patientName: string;
  patientPhone: string;
  date: string;
  duration: number;
  reason?: string;
  notes?: string;
  patientId?: string;
}) {
  const start = new Date(date);
  const end = new Date(start.getTime() + duration * 60_000);

  const dayStart = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate()));
  const dayEnd = new Date(dayStart.getTime() + 86_400_000);

  const dayAppointments = await prisma.appointment.findMany({
    where: {
      clinicId,
      status: { not: 'cancelled' },
      date: { gte: dayStart, lt: dayEnd },
    },
    select: { date: true, duration: true },
  });

  const hasConflict = dayAppointments.some((apt) => {
    const aptStart = apt.date.getTime();
    const aptEnd = aptStart + apt.duration * 60_000;
    return start.getTime() < aptEnd && end.getTime() > aptStart;
  });

  if (hasConflict) {
    throw new AppError('This time slot is already booked.', 409, 'SLOT_CONFLICT');
  }

  let resolvedPatientId = patientId;
  if (!resolvedPatientId) {
    const matchedPatient = await prisma.patient.findFirst({
      where: { clinicId, phone: patientPhone },
      select: { id: true },
    });

    if (matchedPatient) {
      resolvedPatientId = matchedPatient.id;
    } else {
      const createdPatient = await createClinicPatient({
        clinicId,
        data: {
          name: patientName,
          phone: patientPhone,
        },
      });
      resolvedPatientId = createdPatient.id;
    }
  }

  const created = await prisma.appointment.create({
    data: {
      clinicId,
      patientName,
      patientPhone,
      date: start,
      duration,
      status: 'scheduled',
      reason: reason || null,
      notes: notes || null,
      patientId: resolvedPatientId || null,
    },
  });

  invalidateCacheByPrefix(`appointments:${clinicId}:`);

  return {
    appointment: {
      id: created.id,
      patientName: created.patientName,
      patientPhone: created.patientPhone,
      date: created.date.toISOString(),
      duration: created.duration,
      status: created.status,
      reason: created.reason ?? undefined,
      notes: created.notes ?? undefined,
      createdAt: created.createdAt.toISOString(),
    },
  };
}
