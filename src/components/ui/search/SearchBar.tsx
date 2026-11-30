'use client';

import { Input } from '@/components/ui/input';
import { DEFAULT_TABLE_SEARCH_PLACEHOLDER } from '@/constants/table';
import { useSearchBar } from '@/hooks';
import type { SearchBarProps } from '@/types';
import { Search } from 'lucide-react';

export function SearchBar({
  placeholder = DEFAULT_TABLE_SEARCH_PLACEHOLDER,
  className = 'max-w-lg w-full',
}: SearchBarProps) {
  const { query, setQuery } = useSearchBar();

  return (
    <Input
      type="text"
      icon={Search}
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder={placeholder}
      containerClassName={className}
      className="h-9 bg-white"
    />
  );
}
