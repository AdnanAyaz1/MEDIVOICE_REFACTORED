import { NextResponse } from 'next/server';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { analyzeSentiment } from '@/lib/sentiment';
import { sentimentAnalysisSchema } from '@/lib/validations/sentiment';

export async function POST(req: Request) {
  try {
    // 1. Authentication & Authorization
    await getClinicAdmin(req);

    // 2. Input Validation (Zod)
    const body = await req.json();
    const { text } = sentimentAnalysisSchema.parse(body);

    // 3. Business Logic
    const result = await analyzeSentiment(text);

    // 4. Return Uniform Success
    return NextResponse.json({
      success: true,
      text,
      sentiment: result.label,
      confidence: result.confidence,
      confidencePercentage: Number((result.confidence * 100).toFixed(2)),
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
