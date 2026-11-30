'use client';

import { cn } from '@/lib/utils';
import type { TableIdentityCellProps } from '@/types';

export function TableIdentityCell({
  icon,
  title,
  badge,
  subtitle,
  subtitleClassName,
}: TableIdentityCellProps) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-lg bg-[rgba(13,148,136,0.06)] flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div>
        <div className="flex items-center gap-2">
          <p className="font-medium text-slate-900 text-sm">{title}</p>
          {badge}
        </div>
        {subtitle && (
          <p className={cn('text-[11px] text-slate-400 mt-0.5', subtitleClassName)}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
