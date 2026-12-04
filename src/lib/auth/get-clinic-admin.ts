import crypto from 'crypto';
import { getAuth } from '@/lib/auth/use-auth';
import { getOrSetCache, invalidateCacheByPrefix, invalidateCacheKey } from '@/lib/cache/server-cache';
import { AppError } from '@/lib/errors/app-errors';
import { prisma } from '@/lib/prisma';

const CLINIC_CACHE_TTL_MS = 60_000;

export function invalidateClinicAdminCache(clinicId?: string): void {
  if (clinicId) {
    invalidateCacheKey(`auth:clinic:${clinicId}`);
    return;
  }
  invalidateCacheByPrefix('auth:clinic:');
}

function getCachedClinicById(clinicId: string) {
  return getOrSetCache(`auth:clinic:${clinicId}`, CLINIC_CACHE_TTL_MS, () =>
    prisma.clinic.findUnique({ where: { id: clinicId } })
  );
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

    const clinic = await getCachedClinicById(clinicId);

    if (!clinic) {
      throw new AppError('No clinic found for this clinicId.', 404, 'NOT_FOUND');
    }

    return {
      user: null,
      clinic,
    };
  }

  const session = await getAuth(req);

  if (!session?.user) {
    throw new AppError('Please sign in to continue.', 401, 'UNAUTHORIZED');
  }

  const sessionUser = session.user as typeof session.user & {
    clinicId?: string | null;
    role?: string | null;
  };

  if (sessionUser.clinicId) {
    if (sessionUser.role && sessionUser.role !== 'ADMIN') {
      throw new AppError('Only clinic administrators can perform this action.', 403, 'FORBIDDEN');
    }

    const clinic = await getCachedClinicById(sessionUser.clinicId);

    if (!clinic) {
      throw new AppError('No clinic found for this user.', 404, 'NOT_FOUND');
    }

    return {
      user: sessionUser,
      clinic,
    };
  }

  // Fallback for pre-existing session cookies minted before clinicId/role were added to additionalFields
  const user = await prisma.user.findUnique({
    where: {
      id: session.user.id,
    },
    include: {
      clinic: true,
    },
  });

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
