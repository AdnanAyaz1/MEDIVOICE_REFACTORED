'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Card } from './Card';

interface DocumentCardProps {
  title: string;
  contentPreview?: string;
  uploadedAt?: string;
  wordCount?: number;
  actions?: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function DocumentCard({
  title,
  contentPreview,
  uploadedAt,
  wordCount,
  actions,
  className,
  onClick,
}: DocumentCardProps) {
  return (
    <Card
      hover={!!onClick}
      padding="none"
      className={cn(
        'group relative overflow-hidden',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {/* Teal left accent bar on hover */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#0d9488] to-[#14b8a6] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="p-5 lg:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[rgba(13,148,136,0.12)] to-[rgba(13,148,136,0.06)] border border-[rgba(13,148,136,0.1)] flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-[#0d9488]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-slate-900 truncate">{title}</h3>
            </div>
            {contentPreview && (
              <p className="text-xs text-slate-500 line-clamp-2 mt-1 ml-10 leading-relaxed">{contentPreview}</p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right">
              {wordCount != null && (
                <p className="text-[10px] text-slate-400">{wordCount.toLocaleString()} words</p>
              )}
              {uploadedAt && (
                <p className="text-[10px] text-slate-400 mt-0.5">{uploadedAt}</p>
              )}
            </div>
            {actions}
          </div>
        </div>
      </div>
    </Card>
  );
}
