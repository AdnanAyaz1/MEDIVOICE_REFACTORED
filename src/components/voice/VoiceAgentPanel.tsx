'use client';

import { useMemo } from 'react';
import {
  RoomAudioRenderer,
  RoomContext,
  SessionProvider,
  useSession,
} from '@livekit/components-react';
import '@livekit/components-styles';
import { TokenSource } from 'livekit-client';
import { ActiveCallView } from './ActiveCallView';

interface VoiceAgentPanelProps {
  clinicId: string;
}

export function VoiceAgentPanel({ clinicId }: VoiceAgentPanelProps) {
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
        return { serverUrl: data.serverUrl, participantToken: data.token };
      }),
    [clinicId]
  );

  const session = useSession(tokenSource);

  if (!session.isConnected) {
    return (
      <div className="flex w-full max-w-sm flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <button
          type="button"
          onClick={() => session.start()}
          disabled={session.connectionState === 'connecting'}
          className="w-full rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
        >
          {session.connectionState === 'connecting' ? 'Connecting...' : 'Call AI Receptionist'}
        </button>
      </div>
    );
  }

  return (
    <SessionProvider session={session}>
      <RoomContext.Provider value={session.room}>
        <RoomAudioRenderer />
        <ActiveCallView />
      </RoomContext.Provider>
    </SessionProvider>
  );
}
