'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MEmptyProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function MEmpty({ icon, title, description, action, className }: MEmptyProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-16 px-6',
        'bg-gradient-to-br from-[rgba(255,255,255,0.6)] to-[rgba(255,255,255,0.4)]',
        'backdrop-blur-xl',
        'border border-dashed border-[rgba(13,148,136,0.15)]',
        'rounded-2xl',
        className
      )}
    >
      {icon && (
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[rgba(13,148,136,0.1)] to-[rgba(13,148,136,0.05)] border border-[rgba(13,148,136,0.1)] flex items-center justify-center text-[#0d9488] mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-sm font-semibold text-slate-900 mb-1">{title}</h3>
      {description && <p className="text-xs text-slate-500 text-center max-w-xs">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
