import { prisma } from '@/lib/prisma';
import { getAuth } from '@/lib/auth/use-auth';
import { getOrSetCache, invalidateCacheKey } from '@/lib/cache/server-cache';
import { AppError } from '@/lib/errors/app-errors';

const CLINIC_ADMIN_TTL_MS = 60_000;

export function invalidateClinicAdminCache(userId: string): void {
  invalidateCacheKey(`clinic-admin:${userId}`);
}

export async function getClinicAdmin() {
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
