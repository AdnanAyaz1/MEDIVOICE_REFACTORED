'use client';

import { useAgent } from '@livekit/components-react';

export function useVoiceAgentStatus() {
  const { state, microphoneTrack } = useAgent();

  return {
    state,
    microphoneTrack,
  };
}
