import { NextResponse } from 'next/server';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { deleteClinicCall } from '@/lib/calls/calls';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { callIdParamSchema } from '@/lib/validations/calls';

interface RouteContext {
  params: Promise<{ callId: string }>;
}

export async function DELETE(_req: Request, context: RouteContext) {
  try {
    // 1. Authentication & Authorization
    const { clinic } = await getClinicAdmin();

    // 2. Input Validation (Zod)
    const params = await context.params;
    const { callId } = callIdParamSchema.parse(params);

    // 3. Business Logic / Database Operations
    const result = await deleteClinicCall({
      clinicId: clinic.id,
      callId,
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
