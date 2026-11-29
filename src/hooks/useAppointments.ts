'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '@/lib/api-client';
import { buildTableQueryString } from '@/lib/table-query';
import type {
  Appointment,
  AppointmentsListResponse,
  AppointmentStats,
} from '@/types';
import { useTablePagination } from './useTablePagination';
import type { SortDirection } from './useTableSort';

const INITIAL_PAGE_SIZE = 15;
const INITIAL_BATCH_SIZE = INITIAL_PAGE_SIZE * 4;

const EMPTY_STATS: AppointmentStats = {
  total: 0,
  confirmed: 0,
  scheduled: 0,
  completed: 0,
  cancelled: 0,
};

export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [stats, setStats] = useState<AppointmentStats>(EMPTY_STATS);
  const [totalCount, setTotalCount] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<SortDirection>(null);
  const requestIdRef = useRef(0);

  const buildQuery = useCallback(
    (skip: number, take: number) =>
      buildTableQueryString({
        skip,
        take,
        search: searchQuery,
        filters: { status: statusFilter },
        sortBy,
        sortOrder,
      }),
    [searchQuery, statusFilter, sortBy, sortOrder]
  );

  const fetchAppointments = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setIsLoading(true);
    const data = await api.get<AppointmentsListResponse>(
      `/api/appointments?${buildQuery(0, INITIAL_BATCH_SIZE)}`,
      {
        errorMessage: 'Failed to load appointments.',
      }
    );

    if (requestId !== requestIdRef.current) return;

    if (data) {
      const list = data.appointments ?? [];
      setAppointments(list);
      setStats(data.stats ?? EMPTY_STATS);
      setLoadedCount(list.length);
      setTotalCount(data.total ?? list.length);
    }

    setIsLoading(false);
  }, [buildQuery]);

  const fetchMoreAppointments = useCallback(
    async (skip: number, take: number) => {
      const requestId = requestIdRef.current;
      const data = await api.get<AppointmentsListResponse>(
        `/api/appointments?${buildQuery(skip, take)}`,
        {
          errorMessage: 'Failed to load more appointments.',
        }
      );

      if (requestId !== requestIdRef.current) return;

      if (data?.appointments?.length) {
        setAppointments((prev) => [...prev, ...data.appointments]);
        setLoadedCount((prev) => prev + data.appointments.length);
        setTotalCount(data.total ?? 0);
        if (data.stats) {
          setStats(data.stats);
        }
      }
    },
    [buildQuery]
  );

  const pagination = useTablePagination({
    items: appointments,
    totalCount,
    loadedCount,
    initialPageSize: INITIAL_PAGE_SIZE,
    onFetchMore: fetchMoreAppointments,
  });
  const { resetPage } = pagination;

  useEffect(() => {
    resetPage();
    void fetchAppointments();
  }, [resetPage, fetchAppointments]);

  const handleSort = useCallback((nextSortBy: string | null, nextSortOrder: SortDirection) => {
    setSortBy(nextSortBy);
    setSortOrder(nextSortOrder);
  }, []);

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

  return {
    appointments,
    paginatedAppointments: pagination.paginatedItems,
    stats,
    pagination,
    isLoading,
    handleSearch: setSearchQuery,
    handleStatusFilter: setStatusFilter,
    handleSort,
    selectedAppointment,
    handleViewAppointment,
    closeAppointmentModal,
    handleCancelAppointment,
    refetchAppointments: fetchAppointments,
  };
}
