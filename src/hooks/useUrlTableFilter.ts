'use client';

import { ALL_FILTER_VALUE } from '@/constants/table';
import type { TableFilterOption } from '@/types';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export function useUrlTableFilter(
  label: string,
  options: readonly TableFilterOption[],
  paramKey?: string,
  initialValue: string = ALL_FILTER_VALUE
) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);

  const key = paramKey ?? label.toLowerCase();
  const selectedValue = searchParams.get(key) ?? initialValue;

  const activeOption = options.find(
    (opt) => opt.value === selectedValue && opt.value !== ALL_FILTER_VALUE
  );

  const handleSelect = (value: string) => {
    const nextValue =
      selectedValue === value && value !== ALL_FILTER_VALUE ? ALL_FILTER_VALUE : value;

    const params = new URLSearchParams(searchParams.toString());
    params.delete('page');
    if (nextValue === ALL_FILTER_VALUE) {
      params.delete(key);
    } else {
      params.set(key, nextValue);
    }

    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });

    setOpen(false);
  };

  const toggleOpen = () => setOpen((prev) => !prev);
  const close = () => setOpen(false);

  return {
    open,
    selectedValue,
    activeOption,
    toggleOpen,
    close,
    handleSelect,
  };
}
