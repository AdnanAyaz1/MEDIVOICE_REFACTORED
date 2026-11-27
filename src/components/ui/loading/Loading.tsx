'use client';

import { cn } from '@/lib/utils';

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  fullScreen?: boolean;
  className?: string;
}

const sizeMap = {
  sm: 'w-5 h-5',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
};

export function Loading({ size = 'md', text, fullScreen, className }: LoadingProps) {
  const spinner = (
    <div className={cn('relative', sizeMap[size])}>
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border-2 border-[rgba(13,148,136,0.15)]" />
      {/* Spinning arc */}
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#0d9488] animate-spin" />
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm">
        {spinner}
        {text && <p className="mt-3 text-sm text-slate-500 font-medium">{text}</p>}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col items-center justify-center py-12', className)}>
      {spinner}
      {text && <p className="mt-3 text-sm text-slate-500 font-medium">{text}</p>}
    </div>
  );
}
