'use client';

import { SEARCH_DEBOUNCE_MS } from '@/constants/table';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export function useSearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get('search') ?? '');

  useEffect(() => {
    const currentSearch = searchParams.get('search') ?? '';
    const trimmed = query.trim();
    if (trimmed === currentSearch) return;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      params.delete('page');
      if (trimmed) {
        params.set('search', trimmed);
      } else {
        params.delete('search');
      }
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [query, pathname, router, searchParams]);

  return {
    query,
    setQuery,
  };
}
