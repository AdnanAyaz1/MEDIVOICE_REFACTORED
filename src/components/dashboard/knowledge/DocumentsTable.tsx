'use client';

import { useMemo } from 'react';
import { Eye, FileText, Trash2 } from 'lucide-react';
import { DataTable } from '@/components/ui/table';
import { DOCUMENT_STATUS_CONFIG } from '@/constants';
import { cleanDocumentPreview, formatFileSize, getFileTypeConfig, wordCount } from '@/lib/knowledge';
import { cn, formatDate } from '@/lib/utils';
import type { DataTableColumn, Document, DocumentsTableProps } from '@/types';

export function DocumentsTable({ documents, onView, onDelete }: DocumentsTableProps) {
  const columns = useMemo<DataTableColumn<Document>[]>(
    () => [
      {
        key: 'title',
        header: 'Title',
        render: (doc) => {
          const fileTypeConfig = getFileTypeConfig(doc.fileType);
          return (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[rgba(13,148,136,0.06)] flex items-center justify-center flex-shrink-0">
                <FileText className="w-4 h-4 text-[#0d9488]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-medium text-slate-900 text-sm">{doc.title}</p>
                  {doc.fileType && (
                    <span
                      className={cn(
                        'px-1.5 py-0.5 rounded text-[9px] font-bold border',
                        fileTypeConfig.className
                      )}
                    >
                      {fileTypeConfig.label}
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  {doc.fileSize
                    ? formatFileSize(doc.fileSize)
                    : `${wordCount(doc.content ?? '')} words`}
                </p>
              </div>
            </div>
          );
        },
      },
      {
        key: 'preview',
        header: 'Preview',
        render: (doc) => {
          const rawText = doc.preview || doc.content || doc.summary || '';
          const preview = cleanDocumentPreview(rawText, 140);
          return (
            <p className="text-xs text-slate-500 line-clamp-2 max-w-md">
              {preview || 'Empty document'}
            </p>
          );
        },
      },
      {
        key: 'status',
        header: 'Status',
        render: (doc) => {
          const statusKey = doc.status || 'ready';
          const config = DOCUMENT_STATUS_CONFIG[statusKey] ?? DOCUMENT_STATUS_CONFIG.ready;
          return (
            <span
              className={cn(
                'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border',
                config.className
              )}
            >
              <span className={cn('w-1.5 h-1.5 rounded-full', config.dotClass)} />
              {config.label}
            </span>
          );
        },
      },
      {
        key: 'createdAt',
        header: 'Uploaded',
        render: (doc) => (
          <span className="text-xs font-medium text-slate-700">{formatDate(doc.createdAt)}</span>
        ),
      },
      {
        key: 'actions',
        header: '',
        className: 'text-right',
        render: (doc) => (
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => onView(doc)}
              title="View Details"
              className="p-1.5 rounded-lg text-slate-400 hover:text-[#0d9488] hover:bg-slate-100 transition-colors"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(doc)}
              title="Delete"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ),
      },
    ],
    [onView, onDelete]
  );

  return (
    <DataTable
      data={documents}
      columns={columns}
      emptyMessage="No documents yet."
      emptyIcon={<FileText className="w-6 h-6 text-slate-300" />}
    />
  );
}
