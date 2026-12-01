import { NextResponse } from 'next/server';
import { verifyAgentApiKey } from '@/lib/auth/verify-agent-key';
import { handleApiError } from '@/lib/errors/handle-api-errors';

export async function GET(req: Request) {
  try {
    const authError = verifyAgentApiKey(req);
    if (authError) return authError;

    const { searchParams } = new URL(req.url);
    const timeZone = searchParams.get('tz') || 'UTC';
    const now = new Date();

    const dateFormatter = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });

    const dayFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'long',
    });

    const timeFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });

    return NextResponse.json({
      success: true,
      timeZone,
      iso: now.toISOString(),
      date: dateFormatter.format(now),
      dayOfWeek: dayFormatter.format(now),
      time: timeFormatter.format(now),
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
