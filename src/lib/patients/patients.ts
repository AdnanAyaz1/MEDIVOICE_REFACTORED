import { Prisma } from '@prisma/client';
import { getOrSetCache, invalidateCacheByPrefix } from '@/lib/cache/server-cache';
import { AppError } from '@/lib/errors/app-errors';
import { accelerateCache, prisma } from '@/lib/prisma';
import type { PatientFormInput, PatientsQueryInput } from '@/lib/validations/patient';

const PATIENTS_CACHE_TTL_MS = 30_000;

export interface ListClinicPatientsParams extends PatientsQueryInput {
  clinicId: string;
}

export async function listClinicPatients({
  clinicId,
  skip,
  take,
  search,
  sortBy,
  sortOrder,
}: ListClinicPatientsParams) {
  const cacheKey = `patients:${clinicId}:${JSON.stringify({
    skip,
    take,
    search: search ?? '',
    sortBy: sortBy ?? '',
    sortOrder: sortOrder ?? '',
  })}`;

  return getOrSetCache(cacheKey, PATIENTS_CACHE_TTL_MS, async () => {
    const where: Prisma.PatientWhereInput = { clinicId };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { patientId: { contains: search, mode: 'insensitive' } },
        { phone: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { address: { contains: search, mode: 'insensitive' } },
      ];
    }

    const orderBy: Prisma.PatientOrderByWithRelationInput =
      sortBy && sortOrder ? { [sortBy]: sortOrder } : { createdAt: 'desc' };

    const [records, total] = await Promise.all([
      prisma.patient.findMany({
        where,
        orderBy,
        skip,
        take,
        cacheStrategy: accelerateCache(30, 60),
        include: {
          _count: {
            select: {
              calls: true,
              appointments: true,
            },
          },
        },
      }),
      prisma.patient.count({
        where,
        cacheStrategy: accelerateCache(30, 60),
      }),
    ]);

    const patients = records.map((patient) => ({
      id: patient.id,
      patientId: patient.patientId,
      name: patient.name,
      phone: patient.phone,
      email: patient.email ?? undefined,
      dateOfBirth: patient.dateOfBirth ? patient.dateOfBirth.toISOString() : undefined,
      address: patient.address ?? undefined,
      insuranceInfo:
        patient.insuranceInfo && typeof patient.insuranceInfo === 'object'
          ? (patient.insuranceInfo as Record<string, unknown>)
          : undefined,
      medicalNotes: patient.medicalNotes ?? undefined,
      createdAt: patient.createdAt.toISOString(),
      updatedAt: patient.updatedAt.toISOString(),
      _count: patient._count,
    }));

    return { patients, total };
  });
}

export async function createClinicPatient({
  clinicId,
  data,
}: {
  clinicId: string;
  data: PatientFormInput;
}) {
  const existingCount = await prisma.patient.count({ where: { clinicId } });
  const generatedCode = `PAT-${String(1001 + existingCount + Math.floor(Math.random() * 90)).padStart(4, '0')}`;

  const created = await prisma.patient.create({
    data: {
      clinicId,
      patientId: generatedCode,
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : null,
      address: data.address || null,
      medicalNotes: data.medicalNotes || null,
    },
    include: {
      _count: {
        select: {
          calls: true,
          appointments: true,
        },
      },
    },
  });

  invalidateCacheByPrefix(`patients:${clinicId}:`);
  invalidateCacheByPrefix(`analytics:${clinicId}:`);

  return {
    id: created.id,
    patientId: created.patientId,
    name: created.name,
    phone: created.phone,
    email: created.email ?? undefined,
    dateOfBirth: created.dateOfBirth ? created.dateOfBirth.toISOString() : undefined,
    address: created.address ?? undefined,
    medicalNotes: created.medicalNotes ?? undefined,
    createdAt: created.createdAt.toISOString(),
    updatedAt: created.updatedAt.toISOString(),
    _count: created._count,
  };
}

export async function deleteClinicPatient({
  clinicId,
  patientId,
}: {
  clinicId: string;
  patientId: string;
}) {
  const existing = await prisma.patient.findFirst({
    where: { id: patientId, clinicId },
    select: { id: true },
  });

  if (!existing) {
    throw new AppError('Patient record not found.', 404, 'RECORD_NOT_FOUND');
  }

  await prisma.patient.delete({
    where: { id: patientId },
  });

  invalidateCacheByPrefix(`patients:${clinicId}:`);
  invalidateCacheByPrefix(`analytics:${clinicId}:`);

  return { deleted: true, id: patientId };
}
