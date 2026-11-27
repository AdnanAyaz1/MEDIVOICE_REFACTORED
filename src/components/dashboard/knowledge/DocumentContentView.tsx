'use client';

import { MSkeleton } from '@/components/ui/primitives/MSkeleton';
import { MarkdownRenderer } from '@/components/ui/markdown';
import type { DocumentContentViewProps } from '@/types';

export function DocumentContentView({
  content,
  loading = false,
  viewMode,
  tabularData,
}: DocumentContentViewProps) {
  if (loading) {
    return (
      <div className="space-y-2 py-3">
        <MSkeleton className="h-4 w-full rounded" />
        <MSkeleton className="h-4 w-5/6 rounded" />
        <MSkeleton className="h-4 w-4/6 rounded" />
        <MSkeleton className="h-4 w-3/4 rounded" />
      </div>
    );
  }

  if (viewMode === 'table' && tabularData) {
    return (
      <div className="border border-[rgba(13,148,136,0.12)] rounded-xl overflow-hidden max-h-96 overflow-x-auto overflow-y-auto bg-white shadow-sm">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-[rgba(13,148,136,0.06)] border-b border-[rgba(13,148,136,0.12)]">
              {tabularData.headers.map((header, i) => (
                <th
                  key={i}
                  className="px-3.5 py-2.5 text-left font-semibold text-slate-700 whitespace-nowrap tracking-tight"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tabularData.rows.map((row, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-slate-50/70 transition-colors">
                {row.map((cell, cellIdx) => (
                  <td key={cellIdx} className="px-3.5 py-2 text-slate-700 whitespace-nowrap">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (viewMode === 'raw') {
    return (
      <div className="text-xs text-slate-200 leading-relaxed bg-slate-900 border border-slate-800 rounded-xl p-5 max-h-96 overflow-y-auto whitespace-pre-wrap font-mono shadow-inner">
        {content || 'Empty document'}
      </div>
    );
  }

  return (
    <div className="bg-slate-50/80 border border-[rgba(13,148,136,0.08)] rounded-xl p-5 max-h-96 overflow-y-auto">
      {content ? (
        <MarkdownRenderer content={content} />
      ) : (
        <p className="text-sm text-slate-400 italic">Empty document</p>
      )}
    </div>
  );
}
