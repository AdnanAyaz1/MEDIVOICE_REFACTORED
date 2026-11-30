'use client';

import { TableFilter } from '@/components/ui/filter';
import { SearchBar } from '@/components/ui/search';
import { cn } from '@/lib/utils';
import type { TableToolbarProps } from '@/types';

export function TableToolbar({
  searchPlaceholder,
  filters,
  className,
}: TableToolbarProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      <SearchBar placeholder={searchPlaceholder} />

      {filters?.map((filter) => (
        <TableFilter
          key={filter.columnId}
          label={filter.label}
          paramKey={filter.columnId}
          options={filter.options}
        />
      ))}
    </div>
  );
}
