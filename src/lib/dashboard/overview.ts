import { getClinicAnalytics } from '@/lib/analytics/analytics';
import { getOrSetCache } from '@/lib/cache/server-cache';
import { accelerateCache, prisma } from '@/lib/prisma';

const OVERVIEW_CACHE_TTL_MS = 30_000;

const PEAK_HOUR_SLOTS = [
  { label: '6am', minHour: 6, maxHour: 7 },
  { label: '8am', minHour: 8, maxHour: 9 },
  { label: '10am', minHour: 10, maxHour: 11 },
  { label: '12pm', minHour: 12, maxHour: 13 },
  { label: '2pm', minHour: 14, maxHour: 15 },
  { label: '4pm', minHour: 16, maxHour: 17 },
  { label: '6pm', minHour: 18, maxHour: 19 },
  { label: '8pm', minHour: 20, maxHour: 23 },
] as const;

export async function getClinicDashboardOverview({
  clinicId,
  days = 14,
}: {
  clinicId: string;
  days?: number;
}) {
  const cacheKey = `dashboard-overview:${clinicId}:${days}`;

  return getOrSetCache(cacheKey, OVERVIEW_CACHE_TTL_MS, async () => {
    const now = new Date();
    const startOfToday = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0, 0)
    );
    const endOfToday = new Date(startOfToday);
    endOfToday.setUTCDate(endOfToday.getUTCDate() + 1);

    const rangeStart = new Date(startOfToday);
    rangeStart.setUTCDate(rangeStart.getUTCDate() - (days - 1));

    const [
      analytics,
      totalAppointments,
      totalDocuments,
      callsToday,
      appointmentsToday,
      rangeCallsTimestamps,
      recentCallsRaw,
      upcomingAppointmentsRaw,
    ] = await Promise.all([
      getClinicAnalytics({ clinicId, days }),
      prisma.appointment.count({
        where: { clinicId },
        cacheStrategy: accelerateCache(30, 60),
      }),
      prisma.document.count({
        where: { clinicId },
        cacheStrategy: accelerateCache(30, 60),
      }),
      prisma.call.count({
        where: { clinicId, createdAt: { gte: startOfToday, lt: endOfToday } },
        cacheStrategy: accelerateCache(30, 60),
      }),
      prisma.appointment.count({
        where: { clinicId, date: { gte: startOfToday, lt: endOfToday } },
        cacheStrategy: accelerateCache(30, 60),
      }),
      prisma.call.findMany({
        where: { clinicId, createdAt: { gte: rangeStart } },
        select: { createdAt: true },
        cacheStrategy: accelerateCache(30, 60),
      }),
      prisma.call.findMany({
        where: { clinicId },
        orderBy: { createdAt: 'desc' },
        take: 5,
        cacheStrategy: accelerateCache(30, 60),
      }),
      prisma.appointment.findMany({
        where: {
          clinicId,
          status: { in: ['scheduled', 'confirmed'] },
        },
        orderBy: { date: 'desc' },
        take: 5,
        cacheStrategy: accelerateCache(30, 60),
      }),
    ]);

    const hourBuckets = PEAK_HOUR_SLOTS.map((slot) => ({
      hour: slot.label,
      calls: 0,
    }));

    for (const row of rangeCallsTimestamps) {
      const h = row.createdAt.getUTCHours();
      const idx = PEAK_HOUR_SLOTS.findIndex(
        (slot) => h >= slot.minHour && h <= slot.maxHour
      );
      if (idx !== -1) {
        hourBuckets[idx].calls += 1;
      }
    }

    const recentCalls = recentCallsRaw.map((call) => ({
      id: call.id,
      patientPhone: call.patientPhone,
      patientName: call.patientName ?? undefined,
      duration: call.duration,
      outcome: call.outcome,
      sentiment: call.sentiment ?? undefined,
      summary: call.summary ?? undefined,
      createdAt: call.createdAt.toISOString(),
    }));

    const upcomingAppointments = upcomingAppointmentsRaw.map((apt) => ({
      id: apt.id,
      patientName: apt.patientName,
      patientPhone: apt.patientPhone,
      date: apt.date.toISOString(),
      duration: apt.duration,
      status: apt.status,
      reason: apt.reason ?? undefined,
      createdAt: apt.createdAt.toISOString(),
    }));

    return {
      stats: {
        ...analytics.stats,
        totalAppointments,
        totalDocuments,
      },
      today: {
        callsToday,
        appointmentsToday,
        totalDocuments,
      },
      peakHours: hourBuckets,
      dailyCalls: analytics.dailyCalls,
      outcomeData: analytics.outcomeData,
      sentimentData: analytics.sentimentData,
      recentCalls,
      upcomingAppointments,
    };
  });
}
