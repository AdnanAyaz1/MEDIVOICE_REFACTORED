import crypto from 'crypto';
import { NextResponse } from 'next/server';

export function verifyAgentApiKey(req: Request): NextResponse | null {
  const expected = process.env.INTERNAL_AGENT_API_KEY ?? '';
  if (!expected) {
    return NextResponse.json(
      { success: false, error: 'INTERNAL_AGENT_API_KEY is not configured.' },
      { status: 500 }
    );
  }

  const provided = req.headers.get('x-agent-api-key') ?? '';
  if (!provided || provided.length !== expected.length) {
    return NextResponse.json({ success: false, error: 'Unauthorized agent' }, { status: 401 });
  }

  const isValid = crypto.timingSafeEqual(Buffer.from(provided), Buffer.from(expected));
  if (!isValid) {
    return NextResponse.json({ success: false, error: 'Unauthorized agent' }, { status: 401 });
  }

  return null;
}
