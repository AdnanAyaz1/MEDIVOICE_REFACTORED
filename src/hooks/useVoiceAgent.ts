'use client';
import { useCallback, useState } from 'react';
interface VoiceSession {
  token: string;
  serverUrl: string;
  roomName: string;
}
export function useVoiceAgent(clinicId: string) {
  const [session, setSession] = useState<VoiceSession | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const startCall = useCallback(
    async (patientName = 'Web Caller') => {
      setIsConnecting(true);
      setError(null);
      try {
        const res = await fetch('/api/livekit/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ clinicId, patientName }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Could not start voice call');
        }
        setSession({
          token: data.token,
          serverUrl: data.serverUrl,
          roomName: data.roomName,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Connection failed');
      } finally {
        setIsConnecting(false);
      }
    },
    [clinicId]
  );
  const endCall = useCallback(() => {
    setSession(null);
  }, []);
  return { session, isConnecting, error, startCall, endCall };
}
