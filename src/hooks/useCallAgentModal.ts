'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api-client';
import { useCallTranscript } from './useCallTranscript';
import { useVoiceSession } from './useVoiceSession';

interface ClinicIdentityResponse {
  clinic?: {
    id?: string;
    name?: string;
  };
}

export function useCallAgentModal() {
  const [clinicId, setClinicId] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [isLoadingClinic, setIsLoadingClinic] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadClinic() {
      const data = await api.get<ClinicIdentityResponse>('/api/clinic', {
        errorMessage: 'Failed to load clinic details.',
      });

      if (active && data?.clinic?.id) {
        setClinicId(data.clinic.id);
        setClinicName(data.clinic.name ?? '');
      }

      if (active) {
        setIsLoadingClinic(false);
      }
    }

    void loadClinic();

    return () => {
      active = false;
    };
  }, []);

  const { session, isConnected, isConnecting, startCall } = useVoiceSession(clinicId);
  const {
    transcriptMessages,
    chatInput,
    setChatInput,
    isSending,
    handleSendChat,
    saveCallRecord,
    resetTranscriptState,
  } = useCallTranscript(session);

  const handleOpenCall = useCallback(async () => {
    if (!clinicId) return;

    resetTranscriptState();
    setError(null);
    setIsOpen(true);

    try {
      await startCall();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to connect to the voice agent.';
      setError(message);
    }
  }, [clinicId, resetTranscriptState, startCall]);

  const handleCloseCall = useCallback(async () => {
    setIsOpen(false);
    setError(null);

    try {
      await saveCallRecord(clinicName);
    } catch {
      // Ignore save errors when closing modal
    }

    try {
      await session.end();
    } catch {
      // Ignore disconnect errors when closing modal
    }
  }, [clinicName, saveCallRecord, session]);

  return {
    clinicName,
    isLoadingClinic,
    canStartCall: Boolean(clinicId) && !isLoadingClinic,
    isOpen,
    session,
    isConnected,
    isConnecting,
    error,
    transcriptMessages,
    chatInput,
    setChatInput,
    isSending,
    handleSendChat,
    handleOpenCall,
    handleCloseCall,
  };
}
