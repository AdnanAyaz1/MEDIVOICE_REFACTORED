import { Prisma } from '@prisma/client';
import { getOrSetCache, invalidateCacheByPrefix } from '@/lib/cache/server-cache';
import { generateCallSummary } from '@/lib/calls/summarize';
import { AppError } from '@/lib/errors/app-errors';
import { accelerateCache, prisma } from '@/lib/prisma';
import type { CallMessageInput, CallsQueryInput, CreateCallInput } from '@/lib/validations/calls';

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

export function formatCallMessages(messages?: CallMessageInput[]): string | undefined {
  if (!messages || messages.length === 0) {
    return undefined;
  }

  return messages
    .map((msg) => `${msg.sender === 'agent' ? 'Agent' : 'Caller'}: ${msg.text.trim()}`)
    .join('\n');
}

async function resolveSentiment(
  explicitSentiment: CreateCallInput['sentiment'],
  transcript?: string
): Promise<'positive' | 'neutral' | 'negative' | undefined> {
  if (explicitSentiment) {
    return explicitSentiment;
  }

  if (!transcript || transcript.trim().length === 0) {
    return undefined;
  }

  try {
    const { analyzeSentiment } = await import('@/lib/sentiment');
    const result = await analyzeSentiment(transcript.slice(0, 1500));
    const normalized = result.label.toLowerCase();
    if (normalized === 'positive' || normalized === 'negative' || normalized === 'neutral') {
      return normalized;
    }
    return 'neutral';
  } catch {
    return undefined;
  }
}

export interface CreateClinicCallParams extends CreateCallInput {
  clinicId: string;
}

export async function createClinicCall({
  clinicId,
  patientPhone,
  patientName,
  duration,
  outcome,
  sentiment,
  summary,
  transcript,
  messages,
}: CreateClinicCallParams) {
  const formattedTranscript = transcript?.trim() || formatCallMessages(messages);
  const [resolvedSentiment, resolvedSummary] = await Promise.all([
    resolveSentiment(sentiment, formattedTranscript),
    summary?.trim()
      ? Promise.resolve(summary.trim())
      : formattedTranscript
        ? generateCallSummary(formattedTranscript)
        : Promise.resolve(undefined),
  ]);

  const call = await prisma.call.create({
    data: {
      clinicId,
      patientPhone,
      patientName: patientName ?? null,
      duration,
      outcome,
      sentiment: resolvedSentiment ?? null,
      summary: resolvedSummary ?? null,
      transcript: formattedTranscript ?? null,
    },
  });

  invalidateCacheByPrefix(`calls:${clinicId}:`);
  invalidateCacheByPrefix(`analytics:${clinicId}:`);

  return {
    id: call.id,
    patientPhone: call.patientPhone,
    patientName: call.patientName ?? undefined,
    duration: call.duration,
    outcome: call.outcome,
    sentiment: call.sentiment ?? undefined,
    summary: call.summary ?? undefined,
    transcript: call.transcript ?? undefined,
    createdAt: call.createdAt.toISOString(),
  };
}

export async function summarizeClinicCall({
  clinicId,
  callId,
}: {
  clinicId: string;
  callId: string;
}) {
  const existing = await prisma.call.findFirst({
    where: { id: callId, clinicId },
  });

  if (!existing) {
    throw new AppError('Call record not found.', 404, 'RECORD_NOT_FOUND');
  }

  if (!existing.transcript || existing.transcript.trim().length === 0) {
    throw new AppError('This call has no transcript to summarize.', 400, 'TRANSCRIPT_REQUIRED');
  }

  const summary = await generateCallSummary(existing.transcript);

  const updated = await prisma.call.update({
    where: { id: existing.id },
    data: { summary },
  });

  invalidateCacheByPrefix(`calls:${clinicId}:`);
  invalidateCacheByPrefix(`analytics:${clinicId}:`);

  return {
    id: updated.id,
    patientPhone: updated.patientPhone,
    patientName: updated.patientName ?? undefined,
    duration: updated.duration,
    outcome: updated.outcome,
    sentiment: updated.sentiment ?? undefined,
    summary: updated.summary ?? undefined,
    transcript: updated.transcript ?? undefined,
    createdAt: updated.createdAt.toISOString(),
  };
}
