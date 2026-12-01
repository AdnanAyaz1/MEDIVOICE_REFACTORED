import crypto from 'crypto';
import { prisma } from '@/lib/prisma';
import { getAuth } from '@/lib/auth/use-auth';
import { getOrSetCache, invalidateCacheKey } from '@/lib/cache/server-cache';
import { AppError } from '@/lib/errors/app-errors';

const CLINIC_ADMIN_TTL_MS = 60_000;

export function invalidateClinicAdminCache(userId: string): void {
  invalidateCacheKey(`clinic-admin:${userId}`);
}

export function assertValidAgentApiKey(req: Request): void {
  const expected = process.env.INTERNAL_AGENT_API_KEY ?? '';
  if (!expected) {
    throw new AppError('INTERNAL_AGENT_API_KEY is not configured.', 500, 'INTERNAL_ERROR');
  }

  const provided = req.headers.get('x-agent-api-key') ?? '';
  if (
    !provided ||
    provided.length !== expected.length ||
    !crypto.timingSafeEqual(Buffer.from(provided), Buffer.from(expected))
  ) {
    throw new AppError('Unauthorized agent.', 401, 'UNAUTHORIZED');
  }
}

export async function getClinicAdmin(req?: Request) {
  if (req && req.headers.has('x-agent-api-key')) {
    assertValidAgentApiKey(req);

    const { searchParams } = new URL(req.url);
    const clinicId = (
      req.headers.get('x-clinic-id') ??
      searchParams.get('clinicId') ??
      ''
    ).trim();

    if (!clinicId) {
      throw new AppError('clinicId is required for agent requests.', 400, 'BAD_REQUEST');
    }

    const clinic = await prisma.clinic.findUnique({
      where: { id: clinicId },
    });

    if (!clinic) {
      throw new AppError('No clinic found for this clinicId.', 404, 'NOT_FOUND');
    }

    return {
      user: null,
      clinic,
    };
  }

  const session = await getAuth();

  if (!session?.user) {
    throw new AppError('Please sign in to continue.', 401, 'UNAUTHORIZED');
  }

  const user = await getOrSetCache(
    `clinic-admin:${session.user.id}`,
    CLINIC_ADMIN_TTL_MS,
    () =>
      prisma.user.findUnique({
        where: {
          id: session.user.id,
        },
        include: {
          clinic: true,
        },
      })
  );

  if (!user || !user.clinic) {
    throw new AppError('No clinic found for this user.', 404, 'NOT_FOUND');
  }

  if (user.role !== 'ADMIN') {
    throw new AppError('Only clinic administrators can perform this action.', 403, 'FORBIDDEN');
  }

  return {
    user,
    clinic: user.clinic,
  };
}
