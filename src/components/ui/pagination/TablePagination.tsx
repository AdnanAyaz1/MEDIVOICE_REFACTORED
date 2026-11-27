'use client';

import { useState } from 'react';
import { Check, ChevronDown, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { Dropdown } from '@/components/ui/dropdown';
import { TABLE_PAGE_SIZE_OPTIONS } from '@/constants/table';
import { cn } from '@/lib/utils';

interface TablePaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  isFetchingMore?: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  className?: string;
}

function getVisiblePages(currentPage: number, totalPages: number): (number | 'ellipsis')[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push('ellipsis');
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < totalPages - 1) pages.push('ellipsis');
  pages.push(totalPages);

  return pages;
}

export function TablePagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  isFetchingMore = false,
  onPageChange,
  onPageSizeChange,
  className,
}: TablePaginationProps) {
  const [sizeOpen, setSizeOpen] = useState(false);

  if (totalItems === 0) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);
  const visiblePages = getVisiblePages(currentPage, totalPages);

  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 rounded-2xl border border-[rgba(13,148,136,0.06)] bg-white/80 backdrop-blur-sm',
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
        <span>
          Showing <span className="font-semibold text-slate-800">{startItem}</span>–
          <span className="font-semibold text-slate-800">{endItem}</span> of{' '}
          <span className="font-semibold text-slate-800">{totalItems}</span>
        </span>

        {onPageSizeChange && (
          <div className="relative inline-flex">
            <button
              type="button"
              onClick={() => setSizeOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:border-slate-300 transition-colors cursor-pointer"
            >
              <span>{pageSize} / page</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            <Dropdown
              open={sizeOpen}
              onClose={() => setSizeOpen(false)}
              align="left"
              direction="up"
              className="w-32"
            >
              <div className="px-1">
                {TABLE_PAGE_SIZE_OPTIONS.map((opt) => {
                  const val = Number(opt.value);
                  const isSelected = pageSize === val;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        onPageSizeChange(val);
                        setSizeOpen(false);
                      }}
                      className={cn(
                        'w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer',
                        isSelected
                          ? 'bg-[rgba(13,148,136,0.08)] text-[#0d9488]'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      )}
                    >
                      <span>{opt.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>
            </Dropdown>
          </div>
        )}

        {isFetchingMore && (
          <span className="inline-flex items-center gap-1 text-[#0d9488] font-medium">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            Loading records...
          </span>
        )}
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          disabled={currentPage <= 1 || isFetchingMore}
          onClick={() => void onPageChange(currentPage - 1)}
          aria-label="Previous page"
          className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {visiblePages.map((page, idx) =>
          page === 'ellipsis' ? (
            <span key={`ellipsis-${idx}`} className="px-1.5 text-xs text-slate-400">
              …
            </span>
          ) : (
            <button
              key={page}
              type="button"
              disabled={isFetchingMore}
              onClick={() => void onPageChange(page)}
              className={cn(
                'inline-flex items-center justify-center min-w-8 h-8 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:pointer-events-none',
                page === currentPage
                  ? 'bg-[#0d9488] text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              )}
            >
              {page}
            </button>
          )
        )}

        <button
          type="button"
          disabled={currentPage >= totalPages || isFetchingMore}
          onClick={() => void onPageChange(currentPage + 1)}
          aria-label="Next page"
          className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
