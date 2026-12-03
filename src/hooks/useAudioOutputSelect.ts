'use client';

import { useCallback, useState } from 'react';
import { useMediaDeviceSelect } from '@livekit/components-react';

/**
 * Manages audio output (speaker/headphone) device enumeration and switching
 * within a LiveKit SessionProvider/RoomContext.
 */
export function useAudioOutputSelect() {
  const [error, setError] = useState<string | null>(null);

  const { devices, activeDeviceId, setActiveMediaDevice } = useMediaDeviceSelect({
    kind: 'audiooutput',
    onError: (err) => {
      setError(err.message || 'Unable to switch audio output device.');
    },
  });

  const handleSelectDevice = useCallback(
    async (deviceId: string) => {
      setError(null);
      try {
        await setActiveMediaDevice(deviceId);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Unable to switch audio output device.';
        setError(message);
      }
    },
    [setActiveMediaDevice]
  );

  return {
    devices,
    activeDeviceId,
    error,
    handleSelectDevice,
  };
}
