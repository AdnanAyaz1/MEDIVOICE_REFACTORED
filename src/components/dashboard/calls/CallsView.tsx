'use client';

import { CallsTable } from '@/components/dashboard/calls/CallsTable';
import { Pagination } from '@/components/ui/pagination';
import { TableToolbar } from '@/components/ui/tables';
import { CALL_COLUMN_FILTERS } from '@/constants/calls';
import { useCalls } from '@/hooks';

export function CallsView() {
  const { calls, total, totalPages, isLoading, showCount, pageSize, setPageSize } = useCalls();

  return (
    <>
      <TableToolbar searchPlaceholder="Search calls..." filters={CALL_COLUMN_FILTERS} />

      <CallsTable calls={calls} isLoading={isLoading} />

      <Pagination
        totalPages={totalPages}
        shownCount={showCount}
        totalCount={total}
        pageSize={pageSize}
        isLoading={isLoading}
        onPageSizeChange={setPageSize}
      />
    </>
  );
}
