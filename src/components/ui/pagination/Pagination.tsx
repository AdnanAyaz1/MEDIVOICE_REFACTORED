'use client';

import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Dropdown } from '@/components/ui/dropdown';
import { TABLE_PAGE_SIZE_OPTIONS } from '@/constants/table';
import { cn } from '@/lib/utils';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

interface PaginationProps {
  totalPages?: number;
  shownCount?: number;
  totalCount?: number;
  pageSize?: number;
  onPageSizeChange?: (pageSize: number) => void;
  className?: string;
}

const VISIBLE_PAGES = 8;

export function Pagination({
  totalPages = 1,
  shownCount,
  totalCount,
  pageSize,
  onPageSizeChange,
  className,
}: PaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [sizeOpen, setSizeOpen] = useState(false);

  const currentPage = Math.max(1, Number(searchParams.get('page')) || 1);
  const pageCount = Math.max(1, totalPages);

  const showStats =
    typeof shownCount === 'number' && typeof totalCount === 'number' && totalCount > 0;
  const showPageSize = typeof pageSize === 'number' && typeof onPageSizeChange === 'function';

  // Calculate the visible batch of pages.
  const getVisiblePages = () => {
    if (pageCount <= VISIBLE_PAGES + 2) {
      return Array.from({ length: pageCount }, (_, i) => i + 1);
    }

    let start = Math.max(2, currentPage - Math.floor(VISIBLE_PAGES / 2));
    let end = start + VISIBLE_PAGES - 1;

    // Shift the batch backward when approaching the last page.
    if (end >= pageCount) {
      end = pageCount - 1;
      start = end - VISIBLE_PAGES + 1;
    }

    const pages: (number | 'ellipsis')[] = [1];

    if (start > 2) {
      pages.push('ellipsis');
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < pageCount - 1) {
      pages.push('ellipsis');
    }

    pages.push(pageCount);

    return pages;
  };

  const pages = getVisiblePages();

  const handlePageClick = (page: number) => {
    if (page === currentPage) return;

    const params = new URLSearchParams(searchParams.toString());

    if (page <= 1) {
      params.delete('page');
    } else {
      params.set('page', String(page));
    }

    const qs = params.toString();

    router.replace(qs ? `${pathname}?${qs}` : pathname, {
      scroll: false,
    });
  };

  const handlePageSizeSelect = (nextSize: number) => {
    setSizeOpen(false);
    if (!onPageSizeChange || nextSize === pageSize) return;

    onPageSizeChange(nextSize);
    if (currentPage > 1) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete('page');
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }
  };

  return (
    <nav
      aria-label="Pagination"
      className={cn(
        'flex flex-col sm:flex-row sm:items-center gap-3 pt-2',
        showStats || showPageSize ? 'justify-between' : 'justify-end',
        className
      )}
    >
      {(showStats || showPageSize) && (
        <div className="flex flex-wrap items-center gap-3">
          {showStats && (
            <p className="text-xs text-slate-500">
              Showing <span className="font-semibold text-slate-800">{shownCount}</span>{' '}
              {shownCount === 1 ? 'result' : 'results'} of{' '}
              <span className="font-semibold text-slate-800">{totalCount}</span>
            </p>
          )}

          {showPageSize && (
            <div className="relative inline-flex">
              <button
                type="button"
                onClick={() => setSizeOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:border-slate-300 transition-colors cursor-pointer"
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
          )}
        </div>
      )}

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
