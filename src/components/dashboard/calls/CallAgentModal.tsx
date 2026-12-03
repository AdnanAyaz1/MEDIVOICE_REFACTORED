'use client';

import '@livekit/components-styles';
import { SessionProvider } from '@livekit/components-react';
import { Modal } from '@/components/ui/modal';
import type { CallAgentModalProps } from '@/types/calls';
import { CallAgentActiveView } from './CallAgentActiveView';
import { CallSessionControls } from './CallSessionControls';
import { CallTranscriptPanel } from './CallTranscriptPanel';

export function CallAgentModal({
  open,
  onClose,
  session,
  clinicName,
  isConnecting,
  error,
  messages,
  register,
  chatErrors,
  onSubmitChat,
  isSending,
}: CallAgentModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Call AI Receptionist"
      description={
        clinicName
          ? `Live voice session for ${clinicName}. Speak into your microphone to test availability.`
          : 'Live voice session with your MediVoice AI receptionist.'
      }
      size="md"
    >
      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : (
        <SessionProvider session={session}>
          <div data-lk-theme="default" className="space-y-4">
            {isConnecting && (
              <p className="text-center text-xs text-slate-500">Connecting to LiveKit room...</p>
            )}
            <CallAgentActiveView />
            <CallTranscriptPanel
              messages={messages}
              register={register}
              errors={chatErrors}
              onSubmit={onSubmitChat}
              isSending={isSending}
            />
            <CallSessionControls />
          </div>
        </SessionProvider>
      )}

      <div className="mt-4 flex justify-end border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
        >
          End Call
        </button>
      </div>
    </Modal>
  );
}
