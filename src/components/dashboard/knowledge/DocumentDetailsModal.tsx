'use client';

import { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import { Modal } from '@/components/ui/modal/Modal';
import { MarkdownRenderer } from '@/components/ui/markdown';
import { ProcessingTimeline } from './ProcessingTimeline';
import { DocumentContentView } from './DocumentContentView';
import { cn, formatDate, formatTime } from '@/lib/utils';
import {
  wordCount,
  readingTime,
  formatFileSize,
  getFileTypeConfig,
  parseTabularData,
} from '@/lib/knowledge';
import type { DocumentDetailsModalProps, ProcessingStep } from '@/types';

export function DocumentDetailsModal({ document: doc, open, onClose }: DocumentDetailsModalProps) {
  const [fullContent, setFullContent] = useState<string | null>(null);
  const [processingSteps, setProcessingSteps] = useState<ProcessingStep[]>([]);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'table' | 'markdown' | 'raw'>('table');
  const [summaryMode, setSummaryMode] = useState<'markdown' | 'raw'>('markdown');

  useEffect(() => {
    if (!open || !doc) {
      setFullContent(null);
      setProcessingSteps([]);
      setDownloadUrl(null);
      return;
    }

    setViewMode(doc.fileType === 'csv' ? 'table' : 'markdown');
    setFullContent(doc.content || doc.preview || 'No content available.');
    setProcessingSteps([
      { id: '1', step: 'File Ingestion', status: 'completed' },
      { id: '2', step: 'Text Extraction & Parsing', status: 'completed' },
      { id: '3', step: 'Vector Embeddings Generated', status: 'completed' },
    ]);
  }, [open, doc]);

  if (!doc) return null;

  const displayContent = fullContent ?? doc.content ?? doc.preview ?? '';
  const words = wordCount(displayContent);
  const fileTypeConfig = getFileTypeConfig(doc.fileType);
  const tabularData = parseTabularData(displayContent);

  return (
    <Modal open={open} onClose={onClose} title={doc.title} size="lg">
      <div className="space-y-5">
        {/* Metadata Bar */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          {doc.fileType && (
            <span className="flex items-center gap-1.5 font-medium">
              <span
                className={cn(
                  'px-1.5 py-0.5 rounded text-[10px] font-bold border',
                  fileTypeConfig.className
                )}
              >
                {fileTypeConfig.label}
              </span>
              <span>{fileTypeConfig.fullLabel}</span>
            </span>
          )}
          {doc.fileSize && <span>• {formatFileSize(doc.fileSize)}</span>}
          <span>• {words} words</span>
          <span>• {readingTime(words)}</span>
          {doc.category && (
            <>
              <span>•</span>
              <span className="px-2 py-0.5 rounded-full bg-[rgba(13,148,136,0.08)] text-[#0d9488] font-medium">
                {doc.category}
              </span>
            </>
          )}
          <span>
            • Uploaded {formatDate(doc.createdAt)} at {formatTime(doc.createdAt)}
          </span>
        </div>

        {/* Download file button */}
        {downloadUrl && (
          <a
            href={downloadUrl}
            download={doc.originalFilename}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-[#0d9488] bg-[rgba(13,148,136,0.06)] hover:bg-[rgba(13,148,136,0.12)] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download Original File
          </a>
        )}

        {/* Keywords */}
        {doc.keywords && doc.keywords.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {doc.keywords.map((kw, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-lg text-[10px] font-medium bg-slate-100 text-slate-600"
              >
                {kw}
              </span>
            ))}
          </div>
        )}

        {/* Summary */}
        {doc.summary && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Summary
              </h4>
              <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/60 text-[11px] font-medium">
                <button
                  type="button"
                  onClick={() => setSummaryMode('markdown')}
                  className={cn(
                    'px-2.5 py-0.5 rounded-md transition-all duration-150',
                    summaryMode === 'markdown'
                      ? 'bg-white text-[#0d9488] shadow-sm font-semibold'
                      : 'text-slate-500 hover:text-slate-800'
                  )}
                >
                  Formatted
                </button>
                <button
                  type="button"
                  onClick={() => setSummaryMode('raw')}
                  className={cn(
                    'px-2.5 py-0.5 rounded-md transition-all duration-150',
                    summaryMode === 'raw'
                      ? 'bg-white text-[#0d9488] shadow-sm font-semibold'
                      : 'text-slate-500 hover:text-slate-800'
                  )}
                >
                  Raw Text
                </button>
              </div>
            </div>
            {summaryMode === 'raw' ? (
              <div className="text-xs text-slate-200 leading-relaxed bg-slate-900 border border-slate-800 rounded-xl p-4 whitespace-pre-wrap font-mono shadow-inner">
                {doc.summary}
              </div>
            ) : (
              <div className="bg-slate-50/80 border border-[rgba(13,148,136,0.06)] rounded-xl p-4">
                <MarkdownRenderer content={doc.summary} />
              </div>
            )}
          </div>
        )}

        {/* Processing Pipeline */}
        {processingSteps.length > 0 && <ProcessingTimeline steps={processingSteps} />}

        {/* Content Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Content
            </h4>
            <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/60 text-[11px] font-medium">
              {tabularData && (
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={cn(
                    'px-2.5 py-0.5 rounded-md transition-all duration-150',
                    viewMode === 'table'
                      ? 'bg-white text-[#0d9488] shadow-sm font-semibold'
                      : 'text-slate-500 hover:text-slate-800'
                  )}
                >
                  Table View
                </button>
              )}
              <button
                type="button"
                onClick={() => setViewMode('markdown')}
                className={cn(
                  'px-2.5 py-0.5 rounded-md transition-all duration-150',
                  viewMode === 'markdown'
                    ? 'bg-white text-[#0d9488] shadow-sm font-semibold'
                    : 'text-slate-500 hover:text-slate-800'
                )}
              >
                Formatted
              </button>
              <button
                type="button"
                onClick={() => setViewMode('raw')}
                className={cn(
                  'px-2.5 py-0.5 rounded-md transition-all duration-150',
                  viewMode === 'raw'
                    ? 'bg-white text-[#0d9488] shadow-sm font-semibold'
                    : 'text-slate-500 hover:text-slate-800'
                )}
              >
                Raw Text
              </button>
            </div>
          </div>

          <DocumentContentView
            content={displayContent}
            loading={loading}
            viewMode={viewMode}
            tabularData={tabularData}
          />
        </div>
      </div>
    </Modal>
  );
}
