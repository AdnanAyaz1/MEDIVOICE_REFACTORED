'use client';

import { Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AiAgentSectionProps } from '@/types/settings';

export function AiAgentSection({ register, errors }: AiAgentSectionProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex items-center gap-3 mb-1">
        <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
          <Bot className="w-4 h-4 text-[#0d9488]" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-900">AI Agent</h3>
          <p className="text-sm text-slate-500">Configure how your voice agent behaves</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {/* Greeting Message */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Greeting Message <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={2}
            placeholder="Greeting phrase used when answering a call"
            className={cn(
              'w-full rounded-xl border bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all resize-none',
              errors.greetingMessage
                ? 'border-rose-300 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10'
                : 'border-slate-200 focus:border-[#0d9488] focus:bg-white focus:ring-2 focus:ring-[rgba(13,148,136,0.1)]'
            )}
            {...register('greetingMessage')}
          />
          {errors.greetingMessage && (
            <p className="mt-1 text-xs text-rose-500">{errors.greetingMessage.message}</p>
          )}
        </div>

        {/* Escalation Rules */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Escalation Rules
          </label>
          <textarea
            rows={2}
            placeholder="Protocol for escalating complex patient inquiries to live staff"
            className={cn(
              'w-full rounded-xl border bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all resize-none',
              errors.escalationRules
                ? 'border-rose-300 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10'
                : 'border-slate-200 focus:border-[#0d9488] focus:bg-white focus:ring-2 focus:ring-[rgba(13,148,136,0.1)]'
            )}
            {...register('escalationRules')}
          />
          {errors.escalationRules && (
            <p className="mt-1 text-xs text-rose-500">{errors.escalationRules.message}</p>
          )}
        </div>
      </div>
    </div>
  );
}
