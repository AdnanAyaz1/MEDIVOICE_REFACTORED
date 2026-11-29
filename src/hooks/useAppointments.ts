/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { api } from '@/lib/api-client';
import type {
  Appointment,
  AppointmentsListResponse,
  AppointmentStats,
} from '@/types';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

const EMPTY_STATS: AppointmentStats = {
  total: 0,
  confirmed: 0,
  scheduled: 0,
  completed: 0,
  cancelled: 0,
};

export function useAppointments() {
  const searchParams = useSearchParams();

  const search = searchParams.get('search') ?? '';
  const status = searchParams.get('status') ?? '';
  const sortBy = searchParams.get('sortBy') ?? '';
  const sortOrder = searchParams.get('sortOrder') ?? '';

  const page = Number(searchParams.get('page')) || 1;

  const [pageSize, setPageSize] = useState(10);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [stats, setStats] = useState<AppointmentStats>(EMPTY_STATS);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const batchSize = pageSize * 4;

  // Stores records at their actual positions.
  const cacheRef = useRef<Appointment[]>([]);

  // Tracks which filters the cache belongs to.
  const cacheKeyRef = useRef('');

  // Tracks the currently active API request.
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const filtersKey = JSON.stringify({
      search,
      status,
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
      setAppointments(cachedRecords);
      setIsLoading(false);
      return;
    }

    // Handle pages beyond the available records.
    if (total > 0 && startIndex >= total) {
      setAppointments([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    // Find the batch required by the selected page.
    const batchStart = Math.floor(startIndex / batchSize) * batchSize;

    // Create a new request controller.
    const controller = new AbortController();
    abortControllerRef.current = controller;

    async function fetchAppointments() {
      try {
        const params = new URLSearchParams({
          skip: String(batchStart),
          take: String(batchSize),
        });

        if (search) params.set('search', search);

        if (status && status !== 'all') {
          params.set('status', status);
        }

        if (sortBy && ['asc', 'desc'].includes(sortOrder)) {
          params.set('sortBy', sortBy);
          params.set('sortOrder', sortOrder);
        }

        const data = await api.get<AppointmentsListResponse>(
          `/api/appointments?${params.toString()}`,
          {
            errorMessage: 'Failed to load appointments.',
            signal: controller.signal,
          }
        );

        // Ignore aborted or outdated responses.
        if (!data || controller.signal.aborted || abortControllerRef.current !== controller) {
          return;
        }

        // Store records at their actual positions.
        (data.appointments ?? []).forEach((apt, index) => {
          cacheRef.current[batchStart + index] = apt;
        });

        setStats(data.stats ?? EMPTY_STATS);
        setTotal(data.total ?? 0);

        // Display only the currently requested page.
        setAppointments(cacheRef.current.slice(startIndex, endIndex));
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

    void fetchAppointments();

    // Abort the request when dependencies change or component unmounts.
    return () => {
      controller.abort();
    };
  }, [page, search, status, sortBy, sortOrder, pageSize]);

  const handleViewAppointment = useCallback((apt: Appointment) => {
    setSelectedAppointment(apt);
  }, []);

  const closeAppointmentModal = useCallback(() => {
    setSelectedAppointment(null);
  }, []);

  const handleCancelAppointment = useCallback(async (apt: Appointment) => {
    if (apt.status === 'cancelled') return;

    const data = await api.patch<{ appointment: Appointment }>(
      `/api/appointments/${apt.id}`,
      {
        body: {},
        showSuccess: true,
        successMessage: 'Appointment cancelled.',
        errorMessage: 'Failed to cancel appointment.',
      }
    );

    if (data?.appointment) {
      cacheRef.current = cacheRef.current.map((item) =>
        item?.id === apt.id ? data.appointment : item
      );
      setAppointments((prev) =>
        prev.map((item) => (item.id === apt.id ? data.appointment : item))
      );
      setSelectedAppointment((prev) =>
        prev?.id === apt.id ? data.appointment : prev
      );
      setStats((prev) => ({
        ...prev,
        [apt.status]: Math.max(0, prev[apt.status] - 1),
        cancelled: prev.cancelled + 1,
      }));
    }
  }, []);

  const totalPages = Math.ceil(total / pageSize) || 1;
  const showCount = (page - 1) * pageSize + appointments.length;

  return {
    appointments,
    total,
    totalPages,
    stats,
    isLoading,
    showCount,
    pageSize,
    setPageSize,
    selectedAppointment,
    handleViewAppointment,
    closeAppointmentModal,
    handleCancelAppointment,
  };
}
