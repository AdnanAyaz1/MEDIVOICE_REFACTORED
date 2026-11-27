'use client';

import { useCallback, useState } from 'react';

export function useTableFilter(initialValue = 'all') {
  const [selectedValue, setSelectedValue] = useState<string>(initialValue);

  const handleFilter = useCallback((nextValue: string) => {
    setSelectedValue(nextValue || 'all');
  }, []);

  const resetFilter = useCallback(() => {
    setSelectedValue(initialValue);
  }, [initialValue]);

  return {
    selectedValue,
    handleFilter,
    resetFilter,
  };
}
