'use client';

import { api } from '@/lib/api-client';
import { buildTableQueryString } from '@/lib/table-query';
import type { Call, CallsListResponse } from '@/types';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTablePagination } from './useTablePagination';
import type { SortDirection } from './useTableSort';

const INITIAL_PAGE_SIZE = 15;
const INITIAL_BATCH_SIZE = INITIAL_PAGE_SIZE * 4;

export function useCalls() {
  const [calls, setCalls] = useState<Call[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCall, setSelectedCall] = useState<Call | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [outcomeFilter, setOutcomeFilter] = useState('all');
  const [sentimentFilter, setSentimentFilter] = useState('all');
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<SortDirection>(null);
  const requestIdRef = useRef(0);

  const buildQuery = useCallback(
    (skip: number, take: number) =>
      buildTableQueryString({
        skip,
        take,
        search: searchQuery,
        filters: {
          outcome: outcomeFilter,
          sentiment: sentimentFilter,
        },
        sortBy,
        sortOrder,
      }),
    [searchQuery, outcomeFilter, sentimentFilter, sortBy, sortOrder]
  );

  const fetchCalls = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setIsLoading(true);
  //  BUILD QUERY skip=0&take=60&search=sar&outcome=completed&sentiment=positive&sortBy=duration&sortOrder=desc
    const data = await api.get<CallsListResponse>(
      `/api/calls?${buildQuery(0, INITIAL_BATCH_SIZE)}`,
      {
        errorMessage: 'Failed to load calls.',
      }
    );

    if (requestId !== requestIdRef.current) return;

    if (data) {
      const list = data.calls ?? [];
      setCalls(list);
      setLoadedCount(list.length);
      setTotalCount(data.total ?? list.length);
    }

    setIsLoading(false);
  }, [buildQuery]);

  const fetchMoreCalls = useCallback(
    async (skip: number, take: number) => {
      const requestId = requestIdRef.current;
      const data = await api.get<CallsListResponse>(`/api/calls?${buildQuery(skip, take)}`, {
        errorMessage: 'Failed to load more calls.',
      });

      if (requestId !== requestIdRef.current) return;

      if (data?.calls?.length) {
        setCalls((prev) => [...prev, ...data.calls]);
        setLoadedCount((prev) => prev + data.calls.length);
        setTotalCount(data.total ?? 0);
      }
    },
    [buildQuery]
  );

  const pagination = useTablePagination({
    items: calls,
    totalCount,
    loadedCount,
    initialPageSize: INITIAL_PAGE_SIZE,
    onFetchMore: fetchMoreCalls,
  });
  const { resetPage } = pagination;

  useEffect(() => {
    resetPage();
    void fetchCalls();
  }, [resetPage, fetchCalls]);

  const handleSort = useCallback((nextSortBy: string | null, nextSortOrder: SortDirection) => {
    setSortBy(nextSortBy);
    setSortOrder(nextSortOrder);
  }, []);

  const handleViewCall = useCallback((call: Call) => {
    setSelectedCall(call);
  }, []);

  const closeCallModal = useCallback(() => {
    setSelectedCall(null);
  }, []);

  const handleDeleteCall = useCallback(async (call: Call) => {
    const data = await api.delete<{ deleted: boolean; id: string }>(`/api/calls/${call.id}`, {
      showSuccess: true,
      successMessage: 'Call record deleted.',
      errorMessage: 'Failed to delete call record.',
    });

    if (data?.deleted) {
      setCalls((prev) => prev.filter((item) => item.id !== call.id));
      setLoadedCount((prev) => Math.max(0, prev - 1));
      setTotalCount((prev) => Math.max(0, prev - 1));
      setSelectedCall((prev) => (prev?.id === call.id ? null : prev));
    }
  }, []);

  return {
    calls,
    paginatedCalls: pagination.paginatedItems,
    pagination,
    isLoading,
    handleSearch: setSearchQuery,
    handleOutcomeFilter: setOutcomeFilter,
    handleSentimentFilter: setSentimentFilter,
    handleSort,
    selectedCall,
    handleViewCall,
    closeCallModal,
    handleDeleteCall,
    refetchCalls: fetchCalls,
  };
}
