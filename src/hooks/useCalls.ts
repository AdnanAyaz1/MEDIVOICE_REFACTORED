'use client';

import { ALL_FILTER_VALUE, BATCH_SIZE_MULTIPLIER, DEFAULT_PAGE_SIZE } from '@/constants/table';
import { api } from '@/lib/api-client';
import type { Call, CallsListResponse } from '@/types';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

export function useCalls() {
  const searchParams = useSearchParams();

  const search = searchParams.get('search') ?? '';
  const outcome = searchParams.get('outcome') ?? '';
  const sentiment = searchParams.get('sentiment') ?? '';
  const sortBy = searchParams.get('sortBy') ?? '';
  const sortOrder = searchParams.get('sortOrder') ?? '';

  const [calls, setCalls] = useState<Call[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [selectedCall, setSelectedCall] = useState<Call | null>(null);
  const [callToDelete, setCallToDelete] = useState<Call | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);

  const page = Number(searchParams.get('page')) || 1;
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const batchSize = pageSize * BATCH_SIZE_MULTIPLIER;

  const cacheRef = useRef<Call[]>([]);
  const cacheKeyRef = useRef('');
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    abortControllerRef.current?.abort();
    setIsLoading(true);

    const filtersKey = JSON.stringify({
      search,
      outcome,
      sentiment,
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
    const cachedCalls = cacheRef.current.slice(startIndex, endIndex);

    if (cachedCalls.length === pageSize && cachedCalls.every(Boolean)) {
      setCalls(cachedCalls);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    async function fetchCalls() {
      const skip = (page - 1) * pageSize;

      const params = new URLSearchParams({
        skip: String(skip),
        take: String(batchSize),
      });

      if (search) params.set('search', search);

      if (outcome && outcome !== ALL_FILTER_VALUE) {
        params.set('outcome', outcome);
      }

      if (sentiment && sentiment !== ALL_FILTER_VALUE) {
        params.set('sentiment', sentiment);
      }

      if (sortBy && sortOrder) {
        params.set('sortBy', sortBy);
        params.set('sortOrder', sortOrder);
      }

      const data = await api.get<CallsListResponse>(`/api/calls?${params.toString()}`, {
        errorMessage: 'Failed to load calls.',
        signal: controller.signal,
      });

      if (controller.signal.aborted) {
        return;
      }

      if (data) {
        data.calls.forEach((call) => {
          cacheRef.current.push(call);
        });

        setCalls(cacheRef.current.slice(startIndex, endIndex));
        setTotal(data.total);
      }

      abortControllerRef.current = null;
      setIsLoading(false);
    }

    void fetchCalls();

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize, search, outcome, sentiment, sortBy, sortOrder]);

  const totalPages = Math.ceil(total / pageSize) || 1;
  const showCount = (page - 1) * pageSize + calls.length;

  const handleViewCall = useCallback((call: Call) => {
    setSelectedCall(call);
  }, []);

  const closeCallModal = useCallback(() => {
    setSelectedCall(null);
  }, []);

  const handleDeleteCall = useCallback((call: Call) => {
    setCallToDelete(call);
  }, []);

  const cancelDeleteCall = useCallback(() => {
    if (!isDeleting) {
      setCallToDelete(null);
    }
  }, [isDeleting]);

  const confirmDeleteCall = useCallback(async () => {
    if (!callToDelete) return;
    setIsDeleting(true);
    try {
      const data = await api.delete<{ deleted: boolean; id: string }>(
        `/api/calls/${callToDelete.id}`,
        {
          showSuccess: true,
          successMessage: 'Call record deleted.',
          errorMessage: 'Failed to delete call record.',
        }
      );

      if (data?.deleted) {
        cacheRef.current = cacheRef.current.filter((item) => item?.id !== callToDelete.id);
        setCalls((prev) => prev.filter((item) => item.id !== callToDelete.id));
        setTotal((prev) => (prev > 0 ? prev - 1 : 0));
        setSelectedCall((prev) => (prev?.id === callToDelete.id ? null : prev));
        setCallToDelete(null);
      }
    } finally {
      setIsDeleting(false);
    }
  }, [callToDelete]);

  const handleSummarizeCall = useCallback(async (call: Call) => {
    setIsSummarizing(true);
    try {
      const data = await api.post<{ call: Call }>(`/api/calls/${call.id}/summary`, {
        showSuccess: true,
        successMessage: 'Call summary generated.',
        errorMessage: 'Failed to generate call summary.',
      });

      if (data?.call) {
        cacheRef.current = cacheRef.current.map((item) =>
          item?.id === data.call.id ? data.call : item
        );
        setCalls((prev) =>
          prev.map((item) => (item.id === data.call.id ? data.call : item))
        );
        setSelectedCall((prev) => (prev?.id === data.call.id ? data.call : prev));
      }
    } finally {
      setIsSummarizing(false);
    }
  }, []);

  return {
    calls,
    total,
    totalPages,
    isLoading,
    showCount,
    pageSize,
    setPageSize,
    selectedCall,
    handleViewCall,
    closeCallModal,
    callToDelete,
    isDeleting,
    handleDeleteCall,
    cancelDeleteCall,
    confirmDeleteCall,
    isSummarizing,
    handleSummarizeCall,
  };
}
