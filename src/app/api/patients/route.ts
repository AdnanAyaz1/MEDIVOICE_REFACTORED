import { NextResponse } from 'next/server';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { createClinicPatient, listClinicPatients } from '@/lib/patients/patients';
import { patientFormSchema, patientsQuerySchema } from '@/lib/validations/patient';

export async function GET(req: Request) {
  try {
    // 1. Authentication & Authorization
    const { clinic } = await getClinicAdmin(req);

    // 2. Input Validation (Zod)
    const { searchParams } = new URL(req.url);
    const query = patientsQuerySchema.parse({
      skip: searchParams.get('skip') ?? undefined,
      take: searchParams.get('take') ?? undefined,
      search: searchParams.get('search') ?? undefined,
      sortBy: searchParams.get('sortBy') ?? undefined,
      sortOrder: searchParams.get('sortOrder') ?? undefined,
    });

    // 3. Business Logic / Database Operations
    const { patients, total } = await listClinicPatients({
      clinicId: clinic.id,
      ...query,
    });

    // 4. Return Uniform Success
    return NextResponse.json({
      success: true,
      patients,
      total,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

export async function POST(req: Request) {
  try {
    // 1. Authentication & Authorization
    const { clinic } = await getClinicAdmin(req);

    // 2. Input Validation (Zod)
    const body = await req.json();
    const data = patientFormSchema.parse(body);

    // 3. Business Logic / Database Operations
    const patient = await createClinicPatient({
      clinicId: clinic.id,
      data,
    });

    // 4. Return Uniform Success
    return NextResponse.json({
      success: true,
      patient,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
