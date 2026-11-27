import { Prisma } from '@prisma/client';
import { getOrSetCache, invalidateCacheByPrefix } from '@/lib/cache/server-cache';
import { AppError } from '@/lib/errors/app-errors';
import { accelerateCache, prisma } from '@/lib/prisma';
import type { CallsQueryInput } from '@/lib/validations/calls';

const CALLS_CACHE_TTL_MS = 30_000;

export interface ListClinicCallsParams extends CallsQueryInput {
  clinicId: string;
}

export async function listClinicCalls({
  clinicId,
  skip,
  take,
  search,
  outcome,
  sentiment,
  sortBy,
  sortOrder,
}: ListClinicCallsParams) {
  const cacheKey = `calls:${clinicId}:${JSON.stringify({
    skip,
    take,
    search: search ?? '',
    outcome: outcome ?? '',
    sentiment: sentiment ?? '',
    sortBy: sortBy ?? '',
    sortOrder: sortOrder ?? '',
  })}`;

  return getOrSetCache(cacheKey, CALLS_CACHE_TTL_MS, async () => {
    const where: Prisma.CallWhereInput = { clinicId };

    if (outcome && outcome !== 'all') {
      where.outcome = outcome;
    }

    if (sentiment && sentiment !== 'all') {
      where.sentiment = sentiment;
    }

    if (search) {
      where.OR = [
        { patientName: { contains: search, mode: 'insensitive' } },
        { patientPhone: { contains: search, mode: 'insensitive' } },
        { summary: { contains: search, mode: 'insensitive' } },
        { transcript: { contains: search, mode: 'insensitive' } },
      ];
    }

    const orderBy: Prisma.CallOrderByWithRelationInput =
      sortBy && sortOrder ? { [sortBy]: sortOrder } : { createdAt: 'desc' };

    const [records, total] = await Promise.all([
      prisma.call.findMany({
        where,
        orderBy,
        skip,
        take,
        cacheStrategy: accelerateCache(30, 60),
      }),
      prisma.call.count({
        where,
        cacheStrategy: accelerateCache(30, 60),
      }),
    ]);

    const calls = records.map((call) => ({
      id: call.id,
      patientPhone: call.patientPhone,
      patientName: call.patientName ?? undefined,
      duration: call.duration,
      outcome: call.outcome,
      sentiment: call.sentiment ?? undefined,
      summary: call.summary ?? undefined,
      transcript: call.transcript ?? undefined,
      createdAt: call.createdAt.toISOString(),
    }));

    return { calls, total };
  });
}

export async function deleteClinicCall({
  clinicId,
  callId,
}: {
  clinicId: string;
  callId: string;
}) {
  const existing = await prisma.call.findFirst({
    where: { id: callId, clinicId },
    select: { id: true },
  });

  if (!existing) {
    throw new AppError('Call record not found.', 404, 'RECORD_NOT_FOUND');
  }

  await prisma.call.delete({
    where: { id: callId },
  });

  invalidateCacheByPrefix(`calls:${clinicId}:`);
  invalidateCacheByPrefix(`analytics:${clinicId}:`);

  return { deleted: true, id: callId };
}
