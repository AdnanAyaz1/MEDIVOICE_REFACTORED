import type { WebhookEvent } from 'livekit-server-sdk';
import { createClinicCall } from '@/lib/calls/calls';
import { prisma } from '@/lib/prisma';

/**
 * Extracts clinicId from room names formatted as `clinic_<clinicId>_<timestamp>`.
 */
export function parseClinicIdFromRoomName(roomName?: string): string | null {
  if (!roomName) return null;
  const match = /^clinic_([^_]+)_\d+$/.exec(roomName);
  return match?.[1] ?? null;
}

function parseClinicIdFromMetadata(metadata?: string): string | null {
  if (!metadata) return null;
  try {
    const parsed = JSON.parse(metadata) as { clinicId?: unknown };
    return typeof parsed.clinicId === 'string' && parsed.clinicId.length > 0
      ? parsed.clinicId
      : null;
  } catch {
    return null;
  }
}

function computeRoomDurationSeconds(event: WebhookEvent): number {
  const created = Number(event.room?.creationTime ?? 0);
  const finished = Number(event.createdAt ?? 0);
  if (!created || !finished || finished < created) {
    return 0;
  }
  return Math.round(finished - created);
}

/**
 * Processes verified LiveKit webhook events.
 * On `room_finished`, creates a fallback Call record if neither the client nor agent
 * already persisted a call for this clinic during the room's lifetime.
 */
export async function handleLiveKitWebhookEvent(event: WebhookEvent): Promise<void> {
  if (event.event !== 'room_finished' || !event.room) {
    return;
  }

  const clinicId =
    parseClinicIdFromRoomName(event.room.name) ??
    parseClinicIdFromMetadata(event.room.metadata);

  if (!clinicId) {
    return;
  }

  const clinic = await prisma.clinic.findUnique({
    where: { id: clinicId },
    select: { id: true },
  });

  if (!clinic) {
    return;
  }

  const roomStartedAt = event.room.creationTime
    ? new Date(Number(event.room.creationTime) * 1000)
    : new Date(Date.now() - 60_000);

  const existingCall = await prisma.call.findFirst({
    where: {
      clinicId,
      createdAt: { gte: roomStartedAt },
    },
    select: { id: true },
  });

  if (existingCall) {
    return;
  }

  await createClinicCall({
    clinicId,
    patientPhone: 'Web Portal',
    duration: computeRoomDurationSeconds(event),
    outcome: 'completed',
    summary: `LiveKit room ${event.room.name} completed.`,
  });
}
