import { Prisma } from '@prisma/client';
import { getOrSetCache } from '@/lib/cache/server-cache';
import { accelerateCache, prisma } from '@/lib/prisma';
import type { DocumentsQueryInput } from '@/lib/validations/knowledge';

const DOCUMENTS_CACHE_TTL_MS = 30_000;

export interface ListClinicDocumentsParams extends DocumentsQueryInput {
  clinicId: string;
}

export async function listClinicDocuments({
  clinicId,
  skip,
  take,
  search,
  status,
  sortBy,
  sortOrder,
}: ListClinicDocumentsParams) {
  if (status && status !== 'all' && status !== 'ready') {
    return { documents: [], total: 0 };
  }

  const cacheKey = `documents:${clinicId}:${JSON.stringify({
    skip,
    take,
    search: search ?? '',
    status: status ?? '',
    sortBy: sortBy ?? '',
    sortOrder: sortOrder ?? '',
  })}`;

  return getOrSetCache(cacheKey, DOCUMENTS_CACHE_TTL_MS, async () => {
    const where: Prisma.DocumentWhereInput = { clinicId };

    if (search) {
      where.OR = [
        { fileName: { contains: search, mode: 'insensitive' } },
        {
          chunks: {
            some: {
              content: { contains: search, mode: 'insensitive' },
            },
          },
        },
      ];
    }

    const orderBy: Prisma.DocumentOrderByWithRelationInput =
      sortBy === 'title' && sortOrder
        ? { fileName: sortOrder }
        : sortBy === 'createdAt' && sortOrder
          ? { createdAt: sortOrder }
          : { createdAt: 'desc' };

    const include = {
      _count: {
        select: { chunks: true },
      },
      chunks: {
        take: 1,
        orderBy: { chunkIndex: 'asc' as const },
        select: { content: true },
      },
    };

    const [records, total] = await Promise.all([
      prisma.document.findMany({
        where,
        orderBy,
        skip,
        take,
        include,
      }),
      prisma.document.count({
        where,
        cacheStrategy: accelerateCache(30, 60),
      }),
    ]);

    const documents = records.map((doc) => {
      const ext = doc.fileName.split('.').pop()?.toLowerCase() ?? 'txt';
      const firstChunk = doc.chunks[0]?.content ?? '';
      const preview =
        firstChunk.length > 140
          ? `${firstChunk.slice(0, 140)}...`
          : firstChunk || `${doc._count.chunks} indexed chunks`;

      return {
        id: doc.id,
        title: doc.fileName,
        content: firstChunk,
        preview,
        status: 'ready' as const,
        fileType: ext,
        originalFilename: doc.fileName,
        createdAt: doc.createdAt.toISOString(),
        updatedAt: doc.updatedAt.toISOString(),
      };
    });

    return { documents, total };
  });
}
