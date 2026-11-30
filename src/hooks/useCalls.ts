'use client';

import { ALL_FILTER_VALUE, BATCH_SIZE_MULTIPLIER, DEFAULT_PAGE_SIZE } from '@/constants/table';
import { api } from '@/lib/api-client';
import type { Call, CallsListResponse } from '@/types';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

export function useCalls() {
  // step 1 : take out the filter and sorting search params
  const searchParams = useSearchParams();

  const search = searchParams.get('search') ?? '';
  const outcome = searchParams.get('outcome') ?? '';
  const sentiment = searchParams.get('sentiment') ?? '';
  const sortBy = searchParams.get('sortBy') ?? '';
  const sortOrder = searchParams.get('sortOrder') ?? '';

  // step 2 define the states for the output and loading state ... ignore total for now
  const [calls, setCalls] = useState<Call[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [selectedCall, setSelectedCall] = useState<Call | null>(null);
  const [callToDelete, setCallToDelete] = useState<Call | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // step 3 .... get the page number and the page size and then calculate the batch size ... these are one of the most important states
  const page = Number(searchParams.get('page')) || 1;
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const batchSize = pageSize * BATCH_SIZE_MULTIPLIER;

  // step 4 create a cache for the total records and a key to update the cache when it changes.... here in thiscase the key would be our filters if any of those chanegs we will update our cache
  const cacheRef = useRef<Call[]>([]);
  const cacheKeyRef = useRef('');

  // step 5 create an abort controller .. it is created so that if a new request comes in before the current request has been completed .. then it aborts the current request and proceeds with the new one.. it acts like a guard so that we do not get the respose of a previous request for the new one.
  const abortControllerRef = useRef<AbortController | null>(null);

  // step 6 ftech the data inside useeffetc ... the dependencies should not contain the state of records .... only the filters and the page size should be there .... in simple terms do not make a state its dependency which is updated inside it like the calls state that is updated inside it if you make it a dep then the page would go inside an inifinite loop.

  useEffect(() => {
    /// the first thing that i want to do is abort the previous request .... if there is any request still bieng processed i want to terminate it first then move forward with this new one.

    abortControllerRef.current?.abort();

    setIsLoading(true);

    // now create a key for the cache ... for the first time it would be this variable we have defined here but if any of the  filters change we will update the key in the next step
    const filtersKey = JSON.stringify({
      search,
      outcome,
      sentiment,
      sortBy,
      sortOrder,
      pageSize,
    });

    // ==========================================================
    // if the keys have changes then first update the keys ... then create a fresh state for cache as new record will come in ... if it was just the page change nothing would have changed but now when we apply filters we do not need the previous data we want only the data that matches the condition.
    // ==========================================================

    if (cacheKeyRef.current !== filtersKey) {
      cacheKeyRef.current = filtersKey;
      cacheRef.current = [];
      setTotal(0);
    }

    // now if the filters havee not changed if want to see if the cache have the data i want... for this purpose i check the current cache and based on the page number and page size i want to fetch the records out of it .... but for that i would need to provide it the starting and the ending index of the records i want .... lets say if i am on page three i want the records from 20 to 30

    // now in order to calculate the satrting index i use this formula ... it is quite simple.
    // to get the ending index i use this one which is even simpler
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const cachedCalls = cacheRef.current.slice(startIndex, endIndex);

    // now to verify the results of the cache i first check the length of the response and if it is equal to the desired records then i check the next condition that each returned value if not a garbish value.

    if (cachedCalls.length === pageSize && cachedCalls.every(Boolean)) {
      setCalls(cachedCalls);
      setIsLoading(false);
      return;
    }

    // so far so good we got the resuts from the cache and updated the calls ... but if we do not get our desired response from the cache then its time to hit the api route.

    // the first thing you need to do is create an abort controller for this api request.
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
        // now we have the new data ... we update the cache and the provide the required records to the user and then update the total records

        // now insert the new entries in the cache
        data.calls.forEach((call) => {
          cacheRef.current.push(call);
        });

        setCalls(cacheRef.current.slice(startIndex, endIndex));

        setTotal(data.total);
      }

      // reset the abort controller ref
      abortControllerRef.current = null;
      setIsLoading(false);
    }

    void fetchCalls();

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize, search, outcome, sentiment, sortBy, sortOrder]);

  // now we retuen the total pages and other data
  // here we use math.ciel method and in some places you may have seen math.floor() method as well ... there is a slight differnce between them

  // if i have  a value say 2.5 then
  // floor -> 2
  // ceil -> 3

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
  };
}
