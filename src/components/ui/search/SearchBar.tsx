'use client';

import { useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { useTableSearch } from '@/hooks/useTableSearch';
import { Search } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
  debounceMs?: number;
}

export function SearchBar({
  onSearch,
  placeholder = 'Search...',
  className = 'max-w-lg w-full',
  debounceMs = 300,
}: SearchBarProps) {
  const { query, debouncedQuery, handleSearch } = useTableSearch(debounceMs);
  const onSearchRef = useRef(onSearch);
  const isFirstRenderRef = useRef(true);

  useEffect(() => {
    onSearchRef.current = onSearch;
  }, [onSearch]);

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    onSearchRef.current(debouncedQuery);
  }, [debouncedQuery]);

  return (
    <Input
      type="text"
      icon={Search}
      value={query}
      onChange={(e) => handleSearch(e.target.value)}
      placeholder={placeholder}
      containerClassName={className}
      className="h-9 bg-white"
    />
  );
}
