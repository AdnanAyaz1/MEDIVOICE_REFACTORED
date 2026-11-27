import type { CallOutcome, CallSentiment } from '@prisma/client';
import { getOrSetCache } from '@/lib/cache/server-cache';
import { accelerateCache, prisma } from '@/lib/prisma';

const ANALYTICS_CACHE_TTL_MS = 30_000;

export interface GetClinicAnalyticsParams {
  clinicId: string;
  days: number;
}

export async function getClinicAnalytics({
  clinicId,
  days,
}: GetClinicAnalyticsParams) {
  const cacheKey = `analytics:${clinicId}:${days}`;

  return getOrSetCache(cacheKey, ANALYTICS_CACHE_TTL_MS, async () => {
    const startDate = new Date();
    startDate.setUTCHours(0, 0, 0, 0);
    startDate.setUTCDate(startDate.getUTCDate() - (days - 1));

    const [callAggregate, totalPatients, outcomeGroups, sentimentGroups, recentCalls] =
      await Promise.all([
        prisma.call.aggregate({
          where: { clinicId },
          _count: { _all: true },
          _avg: { duration: true },
        }),
        prisma.patient.count({
          where: { clinicId },
          cacheStrategy: accelerateCache(30, 60),
        }),
        prisma.call.groupBy({
          by: ['outcome'],
          where: { clinicId },
          _count: { _all: true },
        }),
        prisma.call.groupBy({
          by: ['sentiment'],
          where: { clinicId },
          _count: { _all: true },
        }),
        prisma.call.findMany({
          where: {
            clinicId,
            createdAt: { gte: startDate },
          },
          select: { createdAt: true },
          orderBy: { createdAt: 'asc' },
          cacheStrategy: accelerateCache(30, 60),
        }),
      ]);

    const typedOutcomes = outcomeGroups as Array<{
      outcome: CallOutcome;
      _count: { _all: number };
    }>;
    const typedSentiments = sentimentGroups as Array<{
      sentiment: CallSentiment | null;
      _count: { _all: number };
    }>;

    let completedCalls = 0;
    const outcomeData = typedOutcomes.map((row) => {
      if (row.outcome === 'completed') {
        completedCalls = row._count._all;
      }
      return {
        name: row.outcome.charAt(0).toUpperCase() + row.outcome.slice(1),
        value: row._count._all,
      };
    });

    const sentimentData = typedSentiments
      .filter((row) => row.sentiment !== null)
      .map((row) => ({
        name:
          (row.sentiment as string).charAt(0).toUpperCase() +
          (row.sentiment as string).slice(1),
        value: row._count._all,
      }));

    const dailyMap = new Map<string, number>();
    for (let i = 0; i < days; i++) {
      const d = new Date(startDate);
      d.setUTCDate(startDate.getUTCDate() + i);
      const key = d.toISOString().slice(0, 10);
      dailyMap.set(key, 0);
    }

    for (const call of recentCalls) {
      const key = call.createdAt.toISOString().slice(0, 10);
      if (dailyMap.has(key)) {
        dailyMap.set(key, (dailyMap.get(key) ?? 0) + 1);
      }
    }

    const dailyCalls = Array.from(dailyMap.entries()).map(([isoDate, calls]) => ({
      date: new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
      }),
      calls,
    }));

    return {
      stats: {
        totalCalls: callAggregate._count._all,
        completedCalls,
        totalPatients,
        avgDuration: Math.round(callAggregate._avg.duration ?? 0),
      },
      outcomeData,
      sentimentData,
      dailyCalls,
    };
  });
}
