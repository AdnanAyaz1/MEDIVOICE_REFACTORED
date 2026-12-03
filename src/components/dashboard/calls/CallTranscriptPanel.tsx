'use client';

import { Send } from 'lucide-react';
import type { CallTranscriptPanelProps } from '@/types/calls';

export function CallTranscriptPanel({
  messages,
  register,
  errors,
  onSubmit,
  isSending,
}: CallTranscriptPanelProps) {
  const hasError = Boolean(errors.message?.message);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Live Transcript &amp; Chat
        </span>
        <span className="text-[11px] text-slate-400">{messages.length} messages</span>
      </div>

      <div className="max-h-44 overflow-y-auto space-y-2 pr-1">
        {messages.length === 0 ? (
          <p className="py-4 text-center text-xs text-slate-400">
            Speak or type below — messages will be recorded with this call.
          </p>
        ) : (
          messages.map((msg) => {
            const isCaller = msg.sender === 'caller';
            return (
              <div key={msg.id} className={`flex ${isCaller ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[82%] rounded-xl px-3 py-1.5 text-xs leading-relaxed ${
                    isCaller
                      ? 'bg-teal-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-700'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })
        )}
      </div>

      <form onSubmit={onSubmit} className="space-y-1 pt-1">
        <div className="flex items-center gap-2">
          <input
            type="text"
            {...register('message')}
            placeholder="Type a message to the agent..."
            aria-invalid={hasError}
            className={`flex-1 rounded-lg border bg-white px-3 py-1.5 text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-1 ${
              hasError
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500'
                : 'border-slate-200 focus:border-teal-500 focus:ring-teal-500'
            }`}
          />
          <button
            type="submit"
            disabled={isSending}
            aria-label="Send message"
            className="inline-flex items-center justify-center rounded-lg bg-teal-600 p-1.5 text-white hover:bg-teal-700 disabled:opacity-40 transition-colors"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
        {errors.message?.message && (
          <p className="text-[11px] text-red-600">{errors.message.message}</p>
        )}
      </form>
    </div>
  );
}
