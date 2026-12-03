import { WebhookReceiver } from 'livekit-server-sdk';
import { NextResponse } from 'next/server';
import { AppError } from '@/lib/errors/app-errors';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { handleLiveKitWebhookEvent } from '@/lib/livekit/webhook';

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const authHeader = req.headers.get('authorization');

    const apiKey = process.env.LIVEKIT_API_KEY;
    const apiSecret = process.env.LIVEKIT_API_SECRET;

    if (!authHeader || !apiKey || !apiSecret) {
      throw new AppError(
        'Missing LiveKit webhook authorization or credentials.',
        400,
        'INVALID_WEBHOOK_SIGNATURE'
      );
    }

    const receiver = new WebhookReceiver(apiKey, apiSecret);
    let event;
    try {
      event = await receiver.receive(body, authHeader);
    } catch {
      throw new AppError('Invalid LiveKit webhook signature.', 401, 'INVALID_WEBHOOK_SIGNATURE');
    }

    await handleLiveKitWebhookEvent(event);

    return NextResponse.json({ success: true, received: true });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
