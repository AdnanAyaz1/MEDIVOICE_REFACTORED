'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSessionMessages } from '@livekit/components-react';
import type { UseSessionReturn } from '@livekit/components-react';
import { api } from '@/lib/api-client';

export interface CallTranscriptMessage {
  id: string;
  sender: 'agent' | 'caller';
  text: string;
  timestamp: number;
}

export function useCallTranscript(session: UseSessionReturn) {
  const { messages, send, isSending } = useSessionMessages(session);
  const [chatInput, setChatInput] = useState('');
  const startedAtRef = useRef<number | null>(null);
  const hasSavedRef = useRef(false);

  useEffect(() => {
    if (session.isConnected) {
      if (startedAtRef.current === null) {
        startedAtRef.current = Date.now();
        hasSavedRef.current = false;
      }
    } else {
      startedAtRef.current = null;
    }
  }, [session.isConnected]);

  const transcriptMessages = useMemo<CallTranscriptMessage[]>(() => {
    return messages
      .filter((msg) => msg.message.trim().length > 0)
      .map((msg) => {
        const sender: 'agent' | 'caller' =
          msg.type === 'agentTranscript'
            ? 'agent'
            : msg.type === 'userTranscript'
              ? 'caller'
              : msg.from?.isLocal
                ? 'caller'
                : 'agent';

        return {
          id: msg.id,
          sender,
          text: msg.message.trim(),
          timestamp: msg.timestamp,
        };
      });
  }, [messages]);

  const handleSendChat = useCallback(async () => {
    const trimmed = chatInput.trim();
    if (!trimmed || isSending) return;

    setChatInput('');
    try {
      await send(trimmed);
    } catch {
      setChatInput(trimmed);
    }
  }, [chatInput, isSending, send]);

  const saveCallRecord = useCallback(
    async (patientName?: string) => {
      if (hasSavedRef.current || transcriptMessages.length === 0) {
        return;
      }

      hasSavedRef.current = true;
      const duration = startedAtRef.current
        ? Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000))
        : 0;

      await api.post('/api/calls', {
        body: {
          patientPhone: 'Web Portal',
          patientName: patientName || 'Web Caller',
          duration,
          outcome: 'completed',
          messages: transcriptMessages.map(({ sender, text, timestamp }) => ({
            sender,
            text,
            timestamp,
          })),
        },
        showSuccess: true,
        successMessage: 'Call transcript saved.',
        showError: false,
      });
    },
    [transcriptMessages]
  );

  const resetTranscriptState = useCallback(() => {
    setChatInput('');
    startedAtRef.current = null;
    hasSavedRef.current = false;
  }, []);

  return {
    transcriptMessages,
    chatInput,
    setChatInput,
    isSending,
    handleSendChat,
    saveCallRecord,
    resetTranscriptState,
  };
}
