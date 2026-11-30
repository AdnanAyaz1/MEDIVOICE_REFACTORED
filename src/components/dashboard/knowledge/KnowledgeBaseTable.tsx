'use client';

import {
  StatusBadge,
  TableBody,
  TableCell,
  TableContainer,
  TableDateCell,
  TableHead,
  TableIdentityCell,
  TableRowActions,
} from '@/components/ui/tables';
import { DOCUMENT_STATUS_CONFIG, KNOWLEDGE_TABLE_COLUMNS } from '@/constants';
import { cleanDocumentPreview, formatFileSize, getFileTypeConfig, wordCount } from '@/lib/knowledge';
import { cn } from '@/lib/utils';
import type { DocumentsTableProps } from '@/types';
import { FileText } from 'lucide-react';

export function KnowledgeBaseTable({
  documents,
  isLoading = false,
  onView,
  onDelete,
}: DocumentsTableProps) {
  return (
    <TableContainer>
      <TableHead columns={KNOWLEDGE_TABLE_COLUMNS} />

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
                <TableIdentityCell
                  icon={<FileText className="w-4 h-4 text-[#0d9488]" />}
                  title={doc.title}
                  badge={
                    doc.fileType ? (
                      <span
                        className={cn(
                          'px-1.5 py-0.5 rounded text-[9px] font-bold border',
                          fileTypeConfig.className
                        )}
                      >
                        {fileTypeConfig.label}
                      </span>
                    ) : undefined
                  }
                  subtitle={
                    doc.fileSize
                      ? formatFileSize(doc.fileSize)
                      : `${wordCount(doc.content ?? '')} words`
                  }
                  subtitleClassName="text-[10px]"
                />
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
                <TableDateCell date={doc.createdAt} />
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
