import { PrismaClient } from '@prisma/client';
import { withAccelerate } from '@prisma/extension-accelerate';

export const isAccelerateEnabled = Boolean(
  process.env.DATABASE_URL?.startsWith('prisma://') ||
    process.env.DATABASE_URL?.startsWith('prisma+postgres://')
);

function createAcceleratedClient() {
  return new PrismaClient().$extends(withAccelerate());
}

export type AcceleratedPrismaClient = ReturnType<typeof createAcceleratedClient>;

function createPrismaClient(): AcceleratedPrismaClient {
  const client = new PrismaClient();
  return (isAccelerateEnabled
    ? client.$extends(withAccelerate())
    : client) as unknown as AcceleratedPrismaClient;
}

const globalForPrisma = globalThis as unknown as {
  prisma: AcceleratedPrismaClient | undefined;
};

export const prisma: AcceleratedPrismaClient =
  globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export function accelerateCache(
  ttl = 30,
  swr = 60
): { ttl: number; swr: number } | undefined {
  return isAccelerateEnabled ? { ttl, swr } : undefined;
}
