'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

interface SearchBarProps {
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  placeholder = 'Search...',
  className = 'max-w-lg w-full',
}: SearchBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get('search') ?? '');

  useEffect(() => {
    const currentSearch = searchParams.get('search') ?? '';
    const trimmed = query.trim();
    if (trimmed === currentSearch) return;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      params.delete('page');
      if (trimmed) {
        params.set('search', trimmed);
      } else {
        params.delete('search');
      }
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }, 300);

    return () => clearTimeout(timer);
  }, [query, pathname, router, searchParams]);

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
