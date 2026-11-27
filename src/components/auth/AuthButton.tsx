'use client';

import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { AuthButtonProps } from '@/types';

export function AuthButton({
  children,
  isLoading = false,
  loadingText,
  icon = true,
  className,
  disabled,
  type = 'submit',
  ...props
}: AuthButtonProps) {
  return (
    <Button
      type={type}
      variant="teal"
      isLoading={isLoading}
      loadingText={loadingText || 'Please wait...'}
      disabled={disabled}
      className={cn('w-full h-10 text-xs shadow-lg shadow-teal-600/20', className)}
      rightIcon={
        icon ? (
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/button:translate-x-0.5" />
        ) : undefined
      }
      {...props}
    >
      {children}
    </Button>
  );
}
