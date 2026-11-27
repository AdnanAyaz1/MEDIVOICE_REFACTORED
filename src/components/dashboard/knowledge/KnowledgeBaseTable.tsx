'use client';

import { FileText } from 'lucide-react';
import { DOCUMENT_STATUS_CONFIG, KNOWLEDGE_TABLE_COLUMNS } from '@/constants';
import { cleanDocumentPreview, formatFileSize, getFileTypeConfig, wordCount } from '@/lib/knowledge';
import { cn, formatDate } from '@/lib/utils';
import type { DocumentsTableProps } from '@/types';
import { StatusBadge } from '@/components/ui/tables/StatusBadge';
import { TableBody } from '@/components/ui/tables/TableBody';
import { TableCell } from '@/components/ui/tables/TableCell';
import { TableContainer } from '@/components/ui/tables/TableContainer';
import { TableHead } from '@/components/ui/tables/TableHead';
import { TableRowActions } from '@/components/ui/tables/TableRowActions';

export function KnowledgeBaseTable({
  documents,
  onSort,
  isLoading = false,
  onView,
  onDelete,
}: DocumentsTableProps) {
  return (
    <TableContainer>
      <TableHead
        columns={KNOWLEDGE_TABLE_COLUMNS}
        onSort={onSort}
      />

      <TableBody
        items={documents}
        colSpan={KNOWLEDGE_TABLE_COLUMNS.length}
        isLoading={isLoading}
        emptyMessage="No documents yet."
        emptyIcon={<FileText className="w-6 h-6 text-slate-300" />}
        getKey={(doc) => doc.id}
        renderRow={(doc) => {
          const fileTypeConfig = getFileTypeConfig(doc.fileType);
          const statusKey = doc.status || 'ready';
          const statusConfig = DOCUMENT_STATUS_CONFIG[statusKey] ?? DOCUMENT_STATUS_CONFIG.ready;
          const preview = cleanDocumentPreview(
            doc.preview || doc.content || doc.summary || '',
            140
          );

          return (
            <>
              <TableCell>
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
              </TableCell>

              <TableCell>
                <p className="text-xs text-slate-500 line-clamp-2 max-w-md">
                  {preview || 'Empty document'}
                </p>
              </TableCell>

              <TableCell>
                <StatusBadge
                  label={statusConfig.label}
                  className={statusConfig.className}
                  dotClass={statusConfig.dotClass}
                />
              </TableCell>

              <TableCell>
                <span className="text-xs font-medium text-slate-700">
                  {formatDate(doc.createdAt)}
                </span>
              </TableCell>

              <TableCell align="right">
                <TableRowActions
                  onView={() => onView(doc)}
                  onDelete={() => onDelete(doc)}
                />
              </TableCell>
            </>
          );
        }}
      />
    </TableContainer>
  );
}
