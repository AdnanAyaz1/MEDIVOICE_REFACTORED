/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { api } from '@/lib/api-client';
import type { Call, CallsListResponse } from '@/types';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export function useCalls() {
  const searchParams = useSearchParams();

  const search = searchParams.get('search') ?? '';
  const outcome = searchParams.get('outcome') ?? '';
  const sentiment = searchParams.get('sentiment') ?? '';
  const sortBy = searchParams.get('sortBy') ?? '';
  const sortOrder = searchParams.get('sortOrder') ?? '';

  const page = Number(searchParams.get('page')) || 1;

  const [pageSize, setPageSize] = useState(10);
  const [calls, setCalls] = useState<Call[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const batchSize = pageSize * 4;

  // Stores records at their actual positions.
  const cacheRef = useRef<Call[]>([]);

  // Tracks which filters the cache belongs to.
  const cacheKeyRef = useRef('');

  // Tracks the currently active API request.
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const filtersKey = JSON.stringify({
      search,
      outcome,
      sentiment,
      sortBy,
      sortOrder,
      pageSize,
    });

    // Cancel the previous request.
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;

    // Reset cache when filters or sorting change.
    if (cacheKeyRef.current !== filtersKey) {
      cacheRef.current = [];
      cacheKeyRef.current = filtersKey;
      setTotal(0);
    }

    const startIndex = (page - 1) * pageSize;
    const endIndex = page * pageSize;

    // Check whether the requested page is already cached.
    const cachedRecords = cacheRef.current.slice(startIndex, endIndex);

    if (
      total > 0 &&
      startIndex < total &&
      cachedRecords.length === Math.min(pageSize, total - startIndex) &&
      cachedRecords.every(Boolean)
    ) {
      setCalls(cachedRecords);
      setIsLoading(false);
      return;
    }

    // Handle pages beyond the available records.
    if (total > 0 && startIndex >= total) {
      setCalls([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    // Find the batch required by the selected page.
    const batchStart = Math.floor(startIndex / batchSize) * batchSize;

    // Create a new request controller.
    const controller = new AbortController();
    abortControllerRef.current = controller;

    async function fetchCalls() {
      try {
        const params = new URLSearchParams({
          skip: String(batchStart),
          take: String(batchSize),
        });

        if (search) params.set('search', search);

        if (outcome && outcome !== 'all') {
          params.set('outcome', outcome);
        }

        if (sentiment && sentiment !== 'all') {
          params.set('sentiment', sentiment);
        }

        if (sortBy && ['asc', 'desc'].includes(sortOrder)) {
          params.set('sortBy', sortBy);
          params.set('sortOrder', sortOrder);
        }

        const data = await api.get<CallsListResponse>(`/api/calls?${params.toString()}`, {
          errorMessage: 'Failed to load calls.',
          signal: controller.signal,
        });

        // Ignore aborted or outdated responses.
        if (!data || controller.signal.aborted || abortControllerRef.current !== controller) {
          return;
        }

        // Store records at their actual positions.
        (data.calls ?? []).forEach((call, index) => {
          cacheRef.current[batchStart + index] = call;
        });

        setTotal(data.total ?? 0);

        // Display only the currently requested page.
        setCalls(cacheRef.current.slice(startIndex, endIndex));
      } catch (error) {
        // Aborted requests are expected.
        if (!controller.signal.aborted) {
          throw error;
        }
      } finally {
        // Only the latest request can update loading state.
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
          setIsLoading(false);
        }
      }
    }

    void fetchCalls();

    // Abort the request when dependencies change or component unmounts.
    return () => {
      controller.abort();
    };
  }, [page, search, outcome, sentiment, sortBy, sortOrder, pageSize]);

  const totalPages = Math.ceil(total / pageSize) || 1;
  const showCount = (page - 1) * pageSize + calls.length;

  return {
    calls,
    total,
    totalPages,
    isLoading,
    showCount,
    pageSize,
    setPageSize,
  };
}
