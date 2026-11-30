import type { ReactNode } from 'react';

export interface TableEmptyStateProps {
  colSpan: number;
  message?: string;
  icon?: ReactNode;
}

export interface TableFilterOption {
  label: string;
  value: string;
}

export interface TableFilterProps {
  label: string;
  options: readonly TableFilterOption[];
  paramKey?: string;
  initialValue?: string;
  align?: 'left' | 'right';
  className?: string;
}

export interface SearchBarProps {
  placeholder?: string;
  className?: string;
}

export interface TableColumnHeader {
  key: string;
  label: string;
  align: string;
  sortKey?: string;
}

export interface TableHeadProps {
  columns: readonly TableColumnHeader[];
}

export interface StatusBadgeProps {
  label: string;
  className: string;
  dotClass: string;
}

export interface TableBodyProps<T> {
  items: T[];
  colSpan: number;
  isLoading?: boolean;
  skeletonRows?: number;
  emptyMessage?: string;
  emptyIcon?: ReactNode;
  getKey: (item: T, index: number) => string;
  renderRow: (item: T, index: number) => ReactNode;
}

export interface TableCellProps {
  children: ReactNode;
  align?: 'left' | 'right' | 'center';
  className?: string;
}

export interface TableContainerProps {
  children: ReactNode;
  className?: string;
}

export interface TableRowActionsProps {
  onView?: () => void;
  onDelete?: () => void;
}

export interface TableFilterConfig {
  columnId: string;
  label: string;
  options: readonly TableFilterOption[];
}

export interface TableToolbarProps {
  searchPlaceholder?: string;
  filters?: readonly TableFilterConfig[];
  className?: string;
}

export interface TableIdentityCellProps {
  icon: ReactNode;
  title: string;
  badge?: ReactNode;
  subtitle?: string;
  subtitleClassName?: string;
}

export interface TableDateCellProps {
  date: string;
  showTime?: boolean;
}
