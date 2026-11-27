import type { ReactNode } from 'react';

export interface TableEmptyStateProps {
  colSpan: number;
  message?: string;
  icon?: ReactNode;
}
