import { toNextJsHandler } from 'better-auth/next-js';
import { auth } from '@/lib/auth/auth';
import { handleApiError } from '@/lib/errors/handle-api-errors';

const handler = toNextJsHandler(auth);

export async function GET(req: Request) {
  try {
    return await handler.GET(req);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

export async function POST(req: Request) {
  try {
    return await handler.POST(req);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
