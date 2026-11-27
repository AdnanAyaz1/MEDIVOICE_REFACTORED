import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { AppError } from "@/lib/errors/app-errors";
import { embedTexts } from "./embeddings";


export type RetrievedChunk = {
  id: string;
  content: string;
  chunkIndex: number;
  documentId: string;
  similarity: number;
};

export async function retrieveChunks(
  clinicId: string,
  question: string,
  topK: number = 5
): Promise<RetrievedChunk[]> {
  // 1. Validate input
  if (!question.trim()) {
    throw new AppError("Question cannot be empty.", 400, "EMPTY_QUESTION");
  }

  if (!Number.isInteger(topK) || topK < 1 || topK > 20) {
    throw new AppError("topK must be an integer between 1 and 20.", 400, "INVALID_TOP_K");
  }

  // 2. Generate embedding for the user's question
  const [queryEmbedding] = await embedTexts([question]);

  if (!queryEmbedding || queryEmbedding.length !== 384) {
    throw new AppError("Invalid query embedding: expected 384 dimensions.", 500, "INVALID_EMBEDDING_DIMENSIONS");
  }

  // 3. Convert embedding array into pgvector format
  const vector = `[${queryEmbedding.join(",")}]`;

  // 4. Find the most similar document chunks scoped to the clinic
  const chunks = await prisma.$queryRaw<RetrievedChunk[]>(
    Prisma.sql`
      SELECT
        dc."id",
        dc."content",
        dc."chunkIndex",
        dc."documentId",
        1 - (dc."embedding" <=> ${vector}::vector) AS "similarity"
      FROM "DocumentChunk" dc
      INNER JOIN "Document" d ON d."id" = dc."documentId"
      WHERE d."clinicId" = ${clinicId}
        AND dc."embedding" IS NOT NULL
      ORDER BY dc."embedding" <=> ${vector}::vector ASC
      LIMIT ${topK}
    `
  );

  // 5. Return matching chunks
  return chunks;
}