'use client';

import { useState } from 'react';
import { LiveKitRoom, RoomAudioRenderer } from '@livekit/components-react';
import { useVoiceAgent } from '@/hooks/useVoiceAgent';
import { ActiveCallView } from './ActiveCallView';

interface VoiceAgentPanelProps {
  clinicId: string;
}

export function VoiceAgentPanel({ clinicId }: VoiceAgentPanelProps) {
  const { session, isConnecting, error, startCall, endCall } = useVoiceAgent(clinicId);
  const [mediaError, setMediaError] = useState<string | null>(null);

  if (!session) {
    return (
      <div className="flex w-full max-w-md flex-col items-center gap-3 rounded-xl border bg-white p-6 shadow-sm">
        <button
          type="button"
          onClick={() => {
            setMediaError(null);
            startCall();
          }}
          disabled={isConnecting}
          className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
        >
          {isConnecting ? 'Connecting to AI Receptionist...' : 'Call AI Receptionist'}
        </button>
        {error && <p className="text-xs text-red-600">{error}</p>}
      </div>
    );
  }

  return (
    <LiveKitRoom
      token={session.token}
      serverUrl={session.serverUrl}
      connect={true}
      audio={true}
      video={false}
      onDisconnected={endCall}
      onMediaDeviceFailure={(failure) => {
        setMediaError(`Microphone error: ${failure ?? 'Permission denied or device unavailable'}`);
      }}
      onError={(err) => {
        setMediaError(`Room error: ${err.message}`);
      }}
    >
      <RoomAudioRenderer />
      <ActiveCallView
        roomName={session.roomName}
        mediaError={mediaError}
        onEndCall={endCall}
      />
    </LiveKitRoom>
  );
}
