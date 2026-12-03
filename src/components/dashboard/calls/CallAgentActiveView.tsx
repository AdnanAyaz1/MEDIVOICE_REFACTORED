'use client';

import { BarVisualizer } from '@livekit/components-react';
import { useVoiceAgentStatus } from '@/hooks/useVoiceAgentStatus';

export function CallAgentActiveView() {
  const { state, microphoneTrack } = useVoiceAgentStatus();

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-6">
      <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700 border border-teal-200">
        <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
        <span className="capitalize">Agent state: {state}</span>
      </div>

      <div className="w-full h-36 flex items-center justify-center rounded-xl bg-slate-900 p-4">
        <BarVisualizer track={microphoneTrack} state={state} barCount={5} className="h-24 w-48" />
      </div>
    </div>
  );
}
