'use client';

import { ALL_FILTER_VALUE, BATCH_SIZE_MULTIPLIER, DEFAULT_PAGE_SIZE } from '@/constants/table';
import { api } from '@/lib/api-client';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export interface UseTableDataOptions<TItem, TResponse> {
  endpoint: string;
  filterKeys?: readonly string[];
  errorMessage: string;
  extractItems: (data: TResponse) => TItem[];
  extractTotal: (data: TResponse) => number;
  onDataFetched?: (data: TResponse) => void;
}

export function useTableData<TItem, TResponse>({
  endpoint,
  filterKeys = [],
  errorMessage,
  extractItems,
  extractTotal,
  onDataFetched,
}: UseTableDataOptions<TItem, TResponse>) {
  const searchParams = useSearchParams();

  const search = searchParams.get('search') ?? '';
  const sortBy = searchParams.get('sortBy') ?? '';
  const sortOrder = searchParams.get('sortOrder') ?? '';

  const filterEntries = filterKeys.map((key) => [key, searchParams.get(key) ?? ''] as const);
  const filterValuesKey = JSON.stringify(filterEntries);

  const [items, setItems] = useState<TItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [total, setTotal] = useState(0);

  const page = Number(searchParams.get('page')) || 1;
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const batchSize = pageSize * BATCH_SIZE_MULTIPLIER;

  const cacheRef = useRef<TItem[]>([]);
  const cacheKeyRef = useRef('');
  const abortControllerRef = useRef<AbortController | null>(null);

  const extractItemsRef = useRef(extractItems);
  const extractTotalRef = useRef(extractTotal);
  const onDataFetchedRef = useRef(onDataFetched);
  extractItemsRef.current = extractItems;
  extractTotalRef.current = extractTotal;
  onDataFetchedRef.current = onDataFetched;

  useEffect(() => {
    abortControllerRef.current?.abort();

    setIsLoading(true);

    const filtersKey = JSON.stringify({
      search,
      filterValuesKey,
      sortBy,
      sortOrder,
      pageSize,
    });

    if (cacheKeyRef.current !== filtersKey) {
      cacheKeyRef.current = filtersKey;
      cacheRef.current = [];
      setTotal(0);
    }

    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const cachedItems = cacheRef.current.slice(startIndex, endIndex);

    if (cachedItems.length === pageSize && cachedItems.every(Boolean)) {
      setItems(cachedItems);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    async function fetchRecords() {
      const skip = (page - 1) * pageSize;

      const params = new URLSearchParams({
        skip: String(skip),
        take: String(batchSize),
      });

      if (search) params.set('search', search);

      const parsedFilters = JSON.parse(filterValuesKey) as [string, string][];
      parsedFilters.forEach(([key, value]) => {
        if (value && value !== ALL_FILTER_VALUE) {
          params.set(key, value);
        }
      });

      if (sortBy && sortOrder) {
        params.set('sortBy', sortBy);
        params.set('sortOrder', sortOrder);
      }

      const data = await api.get<TResponse>(`${endpoint}?${params.toString()}`, {
        errorMessage,
        signal: controller.signal,
      });

      if (controller.signal.aborted) {
        return;
      }

      if (data) {
        extractItemsRef.current(data).forEach((item) => {
          cacheRef.current.push(item);
        });

        setItems(cacheRef.current.slice(startIndex, endIndex));
        setTotal(extractTotalRef.current(data));
        onDataFetchedRef.current?.(data);
      }

      abortControllerRef.current = null;
      setIsLoading(false);
    }

    void fetchRecords();

    return () => controller.abort();
  }, [endpoint, errorMessage, page, pageSize, batchSize, search, filterValuesKey, sortBy, sortOrder]);

  const totalPages = Math.ceil(total / pageSize) || 1;
  const showCount = (page - 1) * pageSize + items.length;

  return {
    items,
    setItems,
    total,
    setTotal,
    totalPages,
    isLoading,
    showCount,
    pageSize,
    setPageSize,
    cacheRef,
  };
}
