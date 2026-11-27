'use client';

import { useCallback, useState } from 'react';

export type SortDirection = 'asc' | 'desc' | null;

export function useTableSort(
  initialSortBy: string | null = null,
  initialSortOrder: SortDirection = null
) {
  const [sortBy, setSortBy] = useState<string | null>(initialSortBy);
  const [sortOrder, setSortOrder] = useState<SortDirection>(initialSortOrder);

  const toggleSort = useCallback(
    (key: string) => {
      if (sortBy !== key) {
        setSortBy(key);
        setSortOrder('desc');
        return;
      }

      if (sortOrder === 'desc') {
        setSortOrder('asc');
      } else if (sortOrder === 'asc') {
        setSortBy(null);
        setSortOrder(null);
      } else {
        setSortOrder('desc');
      }
    },
    [sortBy, sortOrder]
  );

  const resetSort = useCallback(() => {
    setSortBy(initialSortBy);
    setSortOrder(initialSortOrder);
  }, [initialSortBy, initialSortOrder]);

  return {
    sortBy,
    sortOrder,
    toggleSort,
    resetSort,
  };
}
