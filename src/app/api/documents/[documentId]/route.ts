import { NextResponse } from 'next/server';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { deleteClinicDocument } from '@/lib/rag/documents';
import { documentIdParamSchema } from '@/lib/validations/knowledge';

interface RouteContext {
  params: Promise<{ documentId: string }>;
}

export async function DELETE(_req: Request, context: RouteContext) {
  try {
    // 1. Authentication & Authorization
    const { clinic } = await getClinicAdmin();

    // 2. Input Validation (Zod)
    const params = await context.params;
    const { documentId } = documentIdParamSchema.parse(params);

    // 3. Business Logic / Database Operations
    const result = await deleteClinicDocument({
      clinicId: clinic.id,
      documentId,
    });

    // 4. Return Uniform Success
    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
