'use client';

import { Dropdown } from '@/components/ui/dropdown';
import { cn } from '@/lib/utils';
import { Check, ChevronDown, ListFilter } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export interface TableFilterOption {
  label: string;
  value: string;
}

interface TableFilterProps {
  label: string;
  options: readonly TableFilterOption[];
  paramKey?: string;

  initialValue?: string;
  align?: 'left' | 'right';
  className?: string;
}

export function TableFilter({
  label,
  options,
  paramKey,

  initialValue = 'all',
  align = 'left',
  className,
}: TableFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);

  const key = paramKey ?? label.toLowerCase();
  const selectedValue = searchParams.get(key) ?? initialValue;

  const activeOption = options.find((opt) => opt.value === selectedValue && opt.value !== 'all');

  const handleSelect = (value: string) => {
    const nextValue = selectedValue === value && value !== 'all' ? 'all' : value;

    const params = new URLSearchParams(searchParams.toString());
    params.delete('page');
    if (nextValue === 'all') {
      params.delete(key);
    } else {
      params.set(key, nextValue);
    }

    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });

    setOpen(false);
  };

  return (
    <div className={cn('relative inline-flex', className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          'inline-flex items-center gap-2 h-9 px-3 rounded-xl border text-xs font-medium transition-all duration-200 cursor-pointer',
          activeOption
            ? 'border-[#0d9488] bg-[rgba(13,148,136,0.06)] text-[#0d9488]'
            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-800'
        )}
      >
        <ListFilter className="w-3.5 h-3.5" />
        <span>{activeOption ? `${label}: ${activeOption.label}` : label}</span>
        <ChevronDown className="w-3.5 h-3.5 opacity-60" />
      </button>

      <Dropdown open={open} onClose={() => setOpen(false)} align={align}>
        <div className="px-1">
          {options.map((opt) => {
            const isSelected = selectedValue === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleSelect(opt.value)}
                className={cn(
                  'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer',
                  isSelected
                    ? 'bg-[rgba(13,148,136,0.08)] text-[#0d9488]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                )}
              >
                <span
                  className={cn(
                    'w-4 h-4 rounded border flex items-center justify-center flex-shrink-0',
                    isSelected ? 'bg-[#0d9488] border-[#0d9488] text-white' : 'border-slate-300'
                  )}
                >
                  {isSelected && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                </span>
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </Dropdown>
    </div>
  );
}
