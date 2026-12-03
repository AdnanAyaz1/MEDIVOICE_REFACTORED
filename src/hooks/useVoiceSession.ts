'use client';

import { useMemo } from 'react';
import { useSession } from '@livekit/components-react';
import { TokenSource } from 'livekit-client';

export function useVoiceSession(clinicId: string) {
  const tokenSource = useMemo(
    () =>
      TokenSource.custom(async () => {
        const res = await fetch('/api/livekit/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ clinicId }),
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Could not start voice call');
        }

        return {
          serverUrl: data.serverUrl,
          participantToken: data.token,
        };
      }),
    [clinicId]
  );

  const session = useSession(tokenSource);

  return {
    session,
    isConnected: session.isConnected,
    isConnecting: session.connectionState === 'connecting',
    startCall: async () => {
      await session.room.startAudio().catch(() => {});
      await session.start({ tracks: { microphone: { enabled: true } } });
    },
  };
}
