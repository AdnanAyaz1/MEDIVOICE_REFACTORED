'use client';

import { Phone } from 'lucide-react';
import { useCallAgentModal } from '@/hooks';
import { CallAgentModal } from './CallAgentModal';

export function CallAgentTrigger() {
  const {
    clinicName,
    canStartCall,
    isOpen,
    session,
    isConnecting,
    error,
    transcriptMessages,
    chatInput,
    setChatInput,
    isSending,
    handleSendChat,
    handleOpenCall,
    handleCloseCall,
  } = useCallAgentModal();

  return (
    <>
      <button
        type="button"
        onClick={handleOpenCall}
        disabled={!canStartCall}
        className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
      >
        <Phone className="h-4 w-4" />
        Call Agent
      </button>

      <CallAgentModal
        open={isOpen}
        onClose={handleCloseCall}
        session={session}
        clinicName={clinicName}
        isConnecting={isConnecting}
        error={error}
        messages={transcriptMessages}
        chatInput={chatInput}
        onChatInputChange={setChatInput}
        onSendChat={handleSendChat}
        isSending={isSending}
      />
    </>
  );
}
