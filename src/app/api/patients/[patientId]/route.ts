import { NextResponse } from 'next/server';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { deleteClinicPatient } from '@/lib/patients/patients';
import { patientIdParamSchema } from '@/lib/validations/patient';

interface RouteContext {
  params: Promise<{ patientId: string }>;
}

export async function DELETE(_req: Request, context: RouteContext) {
  try {
    // 1. Authentication & Authorization
    const { clinic } = await getClinicAdmin();

    // 2. Input Validation (Zod)
    const params = await context.params;
    const { patientId } = patientIdParamSchema.parse(params);

    // 3. Business Logic / Database Operations
    const result = await deleteClinicPatient({
      clinicId: clinic.id,
      patientId,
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
