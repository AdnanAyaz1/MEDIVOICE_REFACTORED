'use client';

import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal/Modal';
import { MarkdownRenderer } from '@/components/ui/markdown';
import { cn } from '@/lib/utils';
import type { CreateDocumentModalProps } from '@/types/knowledge';

export function CreateDocumentModal({
  open,
  onClose,
  onCreate,
}: CreateDocumentModalProps) {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [tab, setTab] = useState<'write' | 'preview'>('write');
  const [summaryTab, setSummaryTab] = useState<'write' | 'preview'>('write');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = () => {
    setTitle('');
    setSummary('');
    setContent('');
    setIsSubmitting(false);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Title is required.');
      return;
    }
    if (!content.trim()) {
      toast.error('Document content is required.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onCreate(title.trim(), content.trim(), summary.trim() || undefined);
      handleClose();
    } catch {
      toast.error('Failed to create document.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  return (
    <Modal open={open} onClose={handleClose} title="Create Document" size="lg">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Title */}
        <Input
          label="Title"
          required
          type="text"
          placeholder="e.g., Office Hours, Insurance Policy"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Summary (Optional) */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-700">
              Summary (Optional, Markdown supported)
            </label>
            <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/60 text-[11px] font-medium">
              <button
                type="button"
                onClick={() => setSummaryTab('write')}
                className={cn(
                  'px-2 py-0.5 rounded-md transition-all duration-150',
                  summaryTab === 'write'
                    ? 'bg-white text-[#0d9488] shadow-sm font-semibold'
                    : 'text-slate-500 hover:text-slate-800'
                )}
              >
                Write
              </button>
              <button
                type="button"
                onClick={() => setSummaryTab('preview')}
                className={cn(
                  'px-2 py-0.5 rounded-md transition-all duration-150',
                  summaryTab === 'preview'
                    ? 'bg-white text-[#0d9488] shadow-sm font-semibold'
                    : 'text-slate-500 hover:text-slate-800'
                )}
              >
                Preview
              </button>
            </div>
          </div>

          {summaryTab === 'write' ? (
            <textarea
              rows={2}
              placeholder="Brief overview of this document..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full p-3 rounded-xl border border-[rgba(13,148,136,0.08)] focus:border-[#0d9488] focus:ring-2 focus:ring-[rgba(13,148,136,0.1)] text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50/80 transition-all outline-none resize-none"
            />
          ) : (
            <div className="min-h-[60px] p-3 rounded-xl border border-slate-200/80 bg-slate-50/50 text-xs">
              {summary ? (
                <MarkdownRenderer content={summary} />
              ) : (
                <p className="text-slate-400 italic">No summary written yet</p>
              )}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-700">
              Content (Markdown supported) <span className="text-rose-500">*</span>
            </label>
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-slate-400">{wordCount} words</span>
              <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/60 text-[11px] font-medium">
                <button
                  type="button"
                  onClick={() => setTab('write')}
                  className={cn(
                    'px-2 py-0.5 rounded-md transition-all duration-150',
                    tab === 'write'
                      ? 'bg-white text-[#0d9488] shadow-sm font-semibold'
                      : 'text-slate-500 hover:text-slate-800'
                  )}
                >
                  Write
                </button>
                <button
                  type="button"
                  onClick={() => setTab('preview')}
                  className={cn(
                    'px-2 py-0.5 rounded-md transition-all duration-150',
                    tab === 'preview'
                      ? 'bg-white text-[#0d9488] shadow-sm font-semibold'
                      : 'text-slate-500 hover:text-slate-800'
                  )}
                >
                  Preview
                </button>
              </div>
            </div>
          </div>

          {tab === 'write' ? (
            <textarea
              rows={8}
              placeholder="Paste or write full document contents in markdown format..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full p-3 rounded-xl border border-[rgba(13,148,136,0.08)] focus:border-[#0d9488] focus:ring-2 focus:ring-[rgba(13,148,136,0.1)] text-sm font-mono text-slate-900 placeholder:text-slate-400 bg-slate-50/80 transition-all outline-none resize-none"
            />
          ) : (
            <div className="min-h-[190px] max-h-[300px] overflow-y-auto p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 text-xs">
              {content ? (
                <MarkdownRenderer content={content} />
              ) : (
                <p className="text-slate-400 italic">No content written yet</p>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            className="h-9 px-4 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="h-9 px-5 rounded-xl text-xs font-semibold bg-[#0d9488] text-white hover:bg-[#0f766e] shadow-[0_2px_8px_-2px_rgba(13,148,136,0.4)] transition-all duration-200 disabled:opacity-50"
          >
            {isSubmitting ? 'Creating...' : 'Create Document'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
