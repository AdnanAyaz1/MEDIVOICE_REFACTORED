'use client';

import '@livekit/components-styles';
import {
  ControlBar,
  RoomAudioRenderer,
  SessionProvider,
  StartAudio,
} from '@livekit/components-react';
import type { UseSessionReturn } from '@livekit/components-react';
import type { CallTranscriptMessage } from '@/hooks/useCallTranscript';
import { Modal } from '@/components/ui/modal';
import { CallAgentActiveView } from './CallAgentActiveView';
import { CallTranscriptPanel } from './CallTranscriptPanel';

interface CallAgentModalProps {
  open: boolean;
  onClose: () => void;
  session: UseSessionReturn;
  clinicName: string;
  isConnecting: boolean;
  error: string | null;
  messages: CallTranscriptMessage[];
  chatInput: string;
  onChatInputChange: (value: string) => void;
  onSendChat: () => void;
  isSending: boolean;
}

export function CallAgentModal({
  open,
  onClose,
  session,
  clinicName,
  isConnecting,
  error,
  messages,
  chatInput,
  onChatInputChange,
  onSendChat,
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
              chatInput={chatInput}
              onChatInputChange={onChatInputChange}
              onSendChat={onSendChat}
              isSending={isSending}
            />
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
