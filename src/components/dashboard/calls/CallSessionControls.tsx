'use client';

import { ControlBar, RoomAudioRenderer, StartAudio } from '@livekit/components-react';

export function CallSessionControls() {
  return (
    <>
      <div className="flex flex-col items-center gap-2">
        <StartAudio label="Click to enable audio playback" />
        <ControlBar
          controls={{
            microphone: true,
            camera: false,
            screenShare: false,
            chat: false,
            leave: false,
          }}
        />
      </div>
      <RoomAudioRenderer />
    </>
  );
}
