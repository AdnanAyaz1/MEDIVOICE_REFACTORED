'use client';

import {
  BarVisualizer,
  StartAudio,
  VoiceAssistantControlBar,
  useAgent,
} from '@livekit/components-react';

export function ActiveCallView() {
  const { state, microphoneTrack } = useAgent();

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="h-20 w-48">
        <BarVisualizer state={state} track={microphoneTrack} barCount={5} />
      </div>
      <p className="text-sm font-medium capitalize text-slate-600">{state}</p>
      <StartAudio label="Click to allow audio" />
      <VoiceAssistantControlBar />
    </div>
  );
}
