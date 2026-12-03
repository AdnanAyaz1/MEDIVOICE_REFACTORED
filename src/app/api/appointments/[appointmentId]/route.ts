import { NextResponse } from 'next/server';
import { cancelClinicAppointment } from '@/lib/appointments/appointments';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { appointmentIdParamSchema } from '@/lib/validations/appointments';

interface RouteContext {
  params: Promise<{ appointmentId: string }>;
}

export async function PATCH(req: Request, context: RouteContext) {
  try {
    // 1. Authentication & Authorization
    const { clinic } = await getClinicAdmin(req);

    // 2. Input Validation (Zod)
    const params = await context.params;
    const { appointmentId } = appointmentIdParamSchema.parse(params);

    // 3. Business Logic / Database Operations
    const result = await cancelClinicAppointment({
      clinicId: clinic.id,
      appointmentId,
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
