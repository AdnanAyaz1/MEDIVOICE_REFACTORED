'use client';

import { CallsTable } from '@/components/dashboard/calls/CallsTable';
import { TableFilter } from '@/components/ui/filter';
import { Pagination } from '@/components/ui/pagination';
import { SearchBar } from '@/components/ui/search';
import { CALL_COLUMN_FILTERS } from '@/constants/calls';
import { useCalls } from '@/hooks';

export function CallsView() {
  const { calls, total, totalPages, isLoading, showCount, pageSize, setPageSize } = useCalls();

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <SearchBar placeholder="Search calls..." />

        {CALL_COLUMN_FILTERS.map((filter) => (
          <TableFilter
            key={filter.columnId}
            label={filter.label}
            paramKey={filter.columnId}
            options={filter.options}
          />
        ))}
      </div>

      <CallsTable calls={calls} isLoading={isLoading} />

      <Pagination
        totalPages={totalPages}
        shownCount={showCount}
        totalCount={total}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
      />
    </>
  );
}
