'use client';

import { Volume2 } from 'lucide-react';
import { useAudioOutputSelect } from '@/hooks/useAudioOutputSelect';

export function AudioOutputSelect() {
  const { devices, activeDeviceId, error, handleSelectDevice } = useAudioOutputSelect();

  if (devices.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-xs space-y-1">
      <label
        htmlFor="audio-output-select"
        className="flex items-center gap-1.5 text-xs font-medium text-slate-600"
      >
        <Volume2 className="h-3.5 w-3.5 text-slate-500" />
        Speaker / Headphones
      </label>
      <select
        id="audio-output-select"
        value={activeDeviceId}
        onChange={(e) => void handleSelectDevice(e.target.value)}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
      >
        {devices.map((device, index) => (
          <option key={device.deviceId} value={device.deviceId}>
            {device.label || `Audio Output ${index + 1}`}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
