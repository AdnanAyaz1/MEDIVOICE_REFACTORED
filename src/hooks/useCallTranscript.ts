'use client';

import { useCallback, useEffect, useMemo, useRef } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSessionMessages } from '@livekit/components-react';
import type { UseSessionReturn } from '@livekit/components-react';
import { useForm } from 'react-hook-form';
import { api } from '@/lib/api-client';
import { callChatSchema, type CallChatInput } from '@/lib/validations/calls';
import type { CallTranscriptMessage } from '@/types/calls';

export function useCallTranscript(session: UseSessionReturn) {
  const { messages, send, isSending } = useSessionMessages(session);
  const startedAtRef = useRef<number | null>(null);
  const hasSavedRef = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<CallChatInput>({
    resolver: zodResolver(callChatSchema),
    defaultValues: { message: '' },
  });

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

  const onSubmitChat = useMemo(
    () =>
      handleSubmit(async ({ message }) => {
        if (isSending) return;
        reset({ message: '' });

        try {
          await send(message);
        } catch {
          reset({ message });
          setError('message', { message: 'Failed to send message. Please try again.' });
        }
      }),
    [handleSubmit, isSending, reset, send, setError]
  );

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
    reset({ message: '' });
    startedAtRef.current = null;
    hasSavedRef.current = false;
  }, [reset]);

  return {
    transcriptMessages,
    register,
    chatErrors: errors,
    isSending,
    onSubmitChat,
    saveCallRecord,
    resetTranscriptState,
  };
}
