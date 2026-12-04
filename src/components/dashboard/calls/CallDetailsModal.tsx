'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, MessageSquare, Clock, FileText, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal/Modal';
import { MarkdownRenderer } from '@/components/ui/markdown';
import { CallInfoCard } from './CallInfoCard';
import { CALL_OUTCOME_CONFIG, CALL_SENTIMENT_CONFIG } from '@/constants';
import { formatDuration, formatDate, formatTime } from '@/lib/utils';
import type { CallDetailsModalProps } from '@/types';

export function CallDetailsModal({
  call,
  open,
  onClose,
  onSummarize,
  isSummarizing = false,
}: CallDetailsModalProps) {
  const [showTranscript, setShowTranscript] = useState(false);

  if (!call) return null;

  const outcome = CALL_OUTCOME_CONFIG[call.outcome] ?? CALL_OUTCOME_CONFIG.completed;
  const sentiment = call.sentiment ? CALL_SENTIMENT_CONFIG[call.sentiment] : null;

  return (
    <Modal open={open} onClose={onClose} title="Call Details" size="lg">
      <div className="space-y-5">
        {/* Patient & Outcome */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {call.patientName || 'Unknown Patient'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{call.patientPhone}</p>
          </div>
          <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${outcome.className}`}>
            {outcome.label}
          </span>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <CallInfoCard label="Duration" value={formatDuration(call.duration)} icon={<Clock className="w-3.5 h-3.5" />} />
          <CallInfoCard label="Date" value={formatDate(call.createdAt)} icon={<FileText className="w-3.5 h-3.5" />} />
          <CallInfoCard label="Time" value={formatTime(call.createdAt)} icon={<Clock className="w-3.5 h-3.5" />} />
        </div>

        {/* Sentiment */}
        {sentiment && (
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-50/80 border border-[rgba(13,148,136,0.06)]">
            <span className={`w-2 h-2 rounded-full ${sentiment.dotClass}`} />
            <span className="text-xs font-medium text-slate-600">Sentiment:</span>
            <span className={`text-xs font-semibold ${sentiment.className}`}>{sentiment.label}</span>
          </div>
        )}

        {/* Summary */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Summary</h4>
            {onSummarize && call.transcript && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                isLoading={isSummarizing}
                onClick={() => onSummarize(call)}
                leftIcon={<Sparkles className="w-3.5 h-3.5 text-[#0d9488]" />}
              >
                {call.summary ? 'Regenerate' : 'Generate Summary'}
              </Button>
            )}
          </div>
          {call.summary ? (
            <div className="bg-slate-50/80 border border-[rgba(13,148,136,0.06)] rounded-xl p-4">
              <MarkdownRenderer content={call.summary} />
            </div>
          ) : (
            <div className="bg-slate-50/80 border border-dashed border-slate-200 rounded-xl p-4 text-xs text-slate-400">
              {call.transcript
                ? 'No summary yet. Click "Generate Summary" to create one from the transcript.'
                : 'No summary or transcript available for this call.'}
            </div>
          )}
        </div>

        {/* Transcript */}
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setShowTranscript(!showTranscript)}
            className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider hover:text-slate-700 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Transcript
            {showTranscript ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {showTranscript && (
            <div className="bg-slate-900 rounded-xl p-4 max-h-80 overflow-y-auto">
              {call.transcript ? (
                <div className="space-y-3">
                  {call.transcript.split('\n').filter(Boolean).map((line, i) => {
                    const isAgent = line.toLowerCase().startsWith('agent:') || line.toLowerCase().startsWith('ai:');
                    const isCaller = line.toLowerCase().startsWith('caller:') || line.toLowerCase().startsWith('patient:');
                    const text = line.replace(/^(agent|ai|caller|patient):\s*/i, '');

                    return (
                      <div key={i} className={`flex gap-2 ${isCaller ? 'flex-row-reverse' : ''}`}>
                        <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          isAgent ? 'bg-[#0d9488] text-white' : 'bg-slate-700 text-slate-300'
                        }`}>
                          {isAgent ? 'AI' : 'P'}
                        </div>
                        <div className={`max-w-[80%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                          isAgent
                            ? 'bg-[#0d9488]/10 text-teal-100'
                            : 'bg-slate-800 text-slate-300'
                        }`}>
                          {text}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-500 text-center py-4">No transcript available for this call.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
