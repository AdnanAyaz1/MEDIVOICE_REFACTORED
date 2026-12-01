import { RoomAgentDispatch, RoomConfiguration } from '@livekit/protocol';
import { AccessToken } from 'livekit-server-sdk';
import { NextResponse } from 'next/server';
import { z } from 'zod';
const tokenRequestSchema = z.object({
  clinicId: z.string().min(1),
  patientName: z.string().min(1).max(80).default('Guest Caller'),
});
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { clinicId, patientName } = tokenRequestSchema.parse(body);
    const apiKey = process.env.LIVEKIT_API_KEY;
    const apiSecret = process.env.LIVEKIT_API_SECRET;
    const serverUrl = process.env.LIVEKIT_URL;
    const agentName = process.env.LIVEKIT_AGENT_NAME || 'medivoice-receptionist';
    if (!apiKey || !apiSecret || !serverUrl) {
      return NextResponse.json(
        { success: false, error: 'LiveKit environment variables are not configured.' },
        { status: 500 }
      );
    }
    // Generate a unique room & participant identity per voice call
    const roomName = `clinic_${clinicId}_${Date.now()}`;
    const identity = `caller_${crypto.randomUUID().slice(0, 8)}`;
    // 1. Create the participant's AccessToken (expires in 15 minutes)
    const at = new AccessToken(apiKey, apiSecret, {
      identity,
      name: patientName,
      ttl: '15m',
    });
    // 2. Grant permission to join this specific room and publish microphone audio
    at.addGrant({
      room: roomName,
      roomJoin: true,
      canPublish: true,
      canSubscribe: true,
    });
    // 3. Instruct LiveKit Cloud to dispatch our voice agent on room creation
    at.roomConfig = new RoomConfiguration({
      agents: [
        new RoomAgentDispatch({
          agentName,
          metadata: JSON.stringify({
            clinicId,
            patientName,
            source: 'web-portal',
          }),
        }),
      ],
    });
    const token = await at.toJwt();
    return NextResponse.json({
      success: true,
      token,
      serverUrl,
      roomName,
    });
  } catch (error) {
    console.error('[POST /api/livekit/token]', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create voice session token.' },
      { status: 400 }
    );
  }
}
