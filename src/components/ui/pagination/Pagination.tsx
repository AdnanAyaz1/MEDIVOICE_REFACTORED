'use client';

import { PaginationSkeleton } from '@/components/skeletons';
import { Dropdown } from '@/components/ui/dropdown';
import { TABLE_PAGE_SIZE_OPTIONS } from '@/constants/table';
import { usePagination } from '@/hooks';
import { cn } from '@/lib/utils';
import type { PaginationProps } from '@/types';
import { Check, ChevronDown } from 'lucide-react';

export function Pagination({
  totalPages = 1,
  shownCount,
  totalCount,
  pageSize,
  isLoading = false,
  onPageSizeChange,
  className,
}: PaginationProps) {
  const {
    currentPage,
    pages,
    sizeOpen,
    toggleSizeOpen,
    closeSizeOpen,
    handlePageClick,
    handlePageSizeSelect,
  } = usePagination({ totalPages, pageSize, onPageSizeChange });

  if (isLoading) {
    return <PaginationSkeleton className={className} />;
  }

  return (
    <nav
      aria-label="Pagination"
      className={cn(
        'flex flex-col sm:flex-row sm:items-center gap-3 pt-2 justify-between',
        className
      )}
    >
      {/* Statistics are always displayed. */}
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-xs text-slate-500">
          Showing <span className="font-semibold text-slate-800">{shownCount}</span>{' '}
          {shownCount === 1 ? 'result' : 'results'} of{' '}
          <span className="font-semibold text-slate-800">{totalCount}</span>
        </p>

        {/* Page-size selector is optional. */}

        <div className="relative inline-flex">
          <button
            type="button"
            onClick={toggleSizeOpen}
            className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:border-slate-300 transition-colors cursor-pointer"
          >
            <span>{pageSize} / page</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-60" />
          </button>

          <Dropdown
            open={sizeOpen}
            onClose={closeSizeOpen}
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
                    onClick={() => handlePageSizeSelect(val)}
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
      </div>

      {/* Render the generated page numbers. */}
      <div className="flex items-center justify-end gap-1.5">
        {pages.map((page, index) => {
          if (page === 'ellipsis') {
            return (
              <span
                key={`ellipsis-${index}`}
                className="inline-flex items-center justify-center w-9 h-9 text-xs text-slate-400"
              >
                ...
              </span>
            );
          }

          const isActive = page === currentPage;

          return (
            <button
              key={page}
              type="button"
              onClick={() => handlePageClick(page)}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'inline-flex items-center justify-center w-9 h-9 rounded-xl border text-xs font-medium transition-all duration-200 cursor-pointer',
                isActive
                  ? 'border-[#0d9488] bg-[rgba(13,148,136,0.08)] text-[#0d9488]'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-800'
              )}
            >
              {page}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
