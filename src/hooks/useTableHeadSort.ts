'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export function useTableHeadSort() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeSortBy = searchParams.get('sortBy');
  const activeSortOrder = searchParams.get('sortOrder');

  const handleSort = (sortKey: string) => {
    let nextSortBy: string | null = sortKey;
    let nextSortOrder: 'asc' | 'desc' | null = 'desc';

    if (activeSortBy === sortKey) {
      if (activeSortOrder === 'desc') {
        nextSortOrder = 'asc';
      } else if (activeSortOrder === 'asc') {
        nextSortBy = null;
        nextSortOrder = null;
      }
    }

    const params = new URLSearchParams(searchParams.toString());
    params.delete('page');

    if (nextSortBy && nextSortOrder) {
      params.set('sortBy', nextSortBy);
      params.set('sortOrder', nextSortOrder);
    } else {
      params.delete('sortBy');
      params.delete('sortOrder');
    }

    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return {
    activeSortBy,
    activeSortOrder,
    handleSort,
  };
}
