import { NextResponse } from 'next/server';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { retrieveChunks } from '@/lib/rag/retrieval';
import { retrieveQuerySchema } from '@/lib/validations/retrieve';

export async function POST(req: Request) {
  try {
    // 1. Authentication & Authorization
    const { clinic } = await getClinicAdmin(req);

    // 2. Input Validation (Zod)
    const body = await req.json();
    const { question, topK } = retrieveQuerySchema.parse(body);

    // 3. Business Logic / Vector Retrieval
    const sources = await retrieveChunks(clinic.id, question, topK);

    // 4. Return Uniform Success
    return NextResponse.json({
      success: true,
      question,
      sources,
      totalResults: sources.length,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
