import { prisma } from '@/lib/prisma';
import { getAuth } from '@/lib/auth/use-auth';
import { AppError } from '@/lib/errors/app-errors';

export async function getClinicAdmin() {
  const session = await getAuth();

  if (!session?.user) {
    throw new AppError('Please sign in to continue.', 401, 'UNAUTHORIZED');
  }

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
