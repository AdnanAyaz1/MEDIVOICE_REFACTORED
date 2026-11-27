'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export interface UseTablePaginationOptions<T> {
  items: T[];
  totalCount: number;
  loadedCount?: number;
  initialPageSize?: number;
  onFetchMore?: (skip: number, take: number) => Promise<void>;
}

export function useTablePagination<T>({
  items,
  totalCount,
  loadedCount,
  initialPageSize = 15,
  onFetchMore,
}: UseTablePaginationOptions<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const isPrefetchingRef = useRef(false);

  const batchSize = pageSize * 4;
  const currentLoaded = loadedCount ?? items.length;
  const effectiveTotal = Math.max(totalCount, items.length);

  const totalPages = Math.max(1, Math.ceil(effectiveTotal / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, safePage, pageSize]);

  const fetchMore = useCallback(
    async (skip: number, take: number, showLoader: boolean) => {
      if (!onFetchMore || isPrefetchingRef.current) return;
      isPrefetchingRef.current = true;
      if (showLoader) setIsFetchingMore(true);

      try {
        await onFetchMore(skip, take);
      } finally {
        isPrefetchingRef.current = false;
        if (showLoader) setIsFetchingMore(false);
      }
    },
    [onFetchMore]
  );

  // Background prefetch when reaching the second-to-last loaded page (e.g., page 3 of 4)
  useEffect(() => {
    if (!onFetchMore || currentLoaded === 0 || currentLoaded >= totalCount) {
      return;
    }

    const prefetchThreshold = currentLoaded - pageSize;
    if (safePage * pageSize >= prefetchThreshold) {
      void fetchMore(currentLoaded, batchSize, false);
    }
  }, [safePage, pageSize, batchSize, currentLoaded, totalCount, onFetchMore, fetchMore]);

  const goToPage = useCallback(
    async (page: number) => {
      const targetPage = Math.max(1, Math.min(page, totalPages));
      const neededCount = Math.min(targetPage * pageSize, totalCount);

      if (neededCount > currentLoaded && onFetchMore) {
        const take = Math.max(batchSize, neededCount - currentLoaded);
        await fetchMore(currentLoaded, take, true);
      }

      setCurrentPage(targetPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [totalPages, pageSize, totalCount, currentLoaded, onFetchMore, batchSize, fetchMore]
  );

  const changePageSize = useCallback((nextSize: number) => {
    setPageSize(nextSize);
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const resetPage = useCallback(() => {
    setCurrentPage(1);
  }, []);

  return {
    currentPage: safePage,
    totalPages,
    totalItems: effectiveTotal,
    pageSize,
    paginatedItems,
    isFetchingMore,
    goToPage,
    changePageSize,
    resetPage,
  };
}
