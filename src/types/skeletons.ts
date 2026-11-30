import type { CSSProperties } from 'react';

export interface MSkeletonProps {
  className?: string;
  style?: CSSProperties;
  count?: number;
}

export interface TablePageSkeletonProps {
  showStats?: boolean;
  statCount?: number;
  rowCount?: number;
}

export interface TableSkeletonRowsProps {
  columns: number;
  rowCount?: number;
}

export interface PaginationSkeletonProps {
  className?: string;
}
