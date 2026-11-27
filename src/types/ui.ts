import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface RippleOptions {
  color?: string;
  duration?: number;
}

export interface AnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'default' | 'teal' | 'ghost' | 'outline' | 'destructive';
  size?: 'sm' | 'default' | 'lg';
}

