'use client';

import {
  BarVisualizer,
  useIsSpeaking,
  useLocalParticipant,
  useMediaDeviceSelect,
  useVoiceAssistant,
} from '@livekit/components-react';

interface ActiveCallViewProps {
  roomName: string;
  mediaError: string | null;
  onEndCall: () => void;
}

export function ActiveCallView({ roomName, mediaError, onEndCall }: ActiveCallViewProps) {
  const { state, audioTrack, agent } = useVoiceAssistant();
  const { localParticipant, isMicrophoneEnabled } = useLocalParticipant();
  const isUserSpeaking = useIsSpeaking(localParticipant);
  const { devices, activeDeviceId, setActiveMediaDevice } = useMediaDeviceSelect({
    kind: 'audioinput',
    requestPermissions: true,
  });

  const handleToggleMic = async () => {
    await localParticipant.setMicrophoneEnabled(!isMicrophoneEnabled);
  };

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-xl border bg-white p-6 shadow-sm">
      <div className="h-20 w-48">
        <BarVisualizer state={state} track={audioTrack} barCount={5} />
      </div>

      <div className="flex flex-col items-center gap-1 text-center">
        <p className="text-sm font-semibold capitalize text-slate-800">
          Agent Status: {state}
        </p>
        <p className="text-xs text-slate-500">
          {agent ? `Connected to ${agent.identity}` : 'Waiting for agent to join room...'}
        </p>
        <p className="font-mono text-[11px] text-slate-400">Room: {roomName}</p>
      </div>

      {/* Live Mic & Voice Detection Diagnostics */}
      <div className="flex w-full items-center justify-between rounded-lg border bg-slate-50 px-3 py-2 text-xs">
        <span className="font-medium text-slate-700">
          Mic: {isMicrophoneEnabled ? 'ON' : 'MUTED / OFF'}
        </span>
        <span
          className={`rounded-full px-2 py-0.5 font-semibold ${
            isUserSpeaking
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-slate-200 text-slate-600'
          }`}
        >
          {isUserSpeaking ? 'Voice Detected' : 'Silent'}
        </span>
      </div>

      {/* Microphone Input Selector */}
      {devices.length > 0 && (
        <div className="w-full">
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Microphone Input
          </label>
          <select
            value={activeDeviceId}
            onChange={(e) => setActiveMediaDevice(e.target.value)}
            className="w-full rounded-lg border bg-white px-2.5 py-1.5 text-xs text-slate-700"
          >
            {devices.map((device) => (
              <option key={device.deviceId} value={device.deviceId}>
                {device.label || `Microphone (${device.deviceId.slice(0, 6)})`}
              </option>
            ))}
          </select>
        </div>
      )}

      {mediaError && (
        <p className="w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
          {mediaError}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="button"
          onClick={handleToggleMic}
          className={`rounded-lg px-4 py-2 text-sm font-semibold ${
            isMicrophoneEnabled
              ? 'bg-slate-200 text-slate-800 hover:bg-slate-300'
              : 'bg-amber-500 text-white hover:bg-amber-600'
          }`}
        >
          {isMicrophoneEnabled ? 'Mute Mic' : 'Enable Mic'}
        </button>
        <button
          type="button"
          onClick={onEndCall}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
        >
          End Call
        </button>
      </div>
    </div>
  );
}
