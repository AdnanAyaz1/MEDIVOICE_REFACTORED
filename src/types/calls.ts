import type { ReactNode } from 'react';

export type CallOutcome = 'completed' | 'transferred' | 'missed' | 'failed';
export type CallSentiment = 'positive' | 'neutral' | 'negative';

export interface Call {
  id: string;
  patientPhone: string;
  patientName?: string;
  duration: number;
  outcome: CallOutcome;
  summary?: string;
  transcript?: string;
  sentiment?: CallSentiment;
  createdAt: string;
}

export interface CallsListResponse {
  calls: Call[];
  total: number;
}

export interface CallFilters {
  search: string;
  outcome: string;
  dateRange: string;
}

export interface CallOutcomeConfigItem {
  label: string;
  className: string;
  dotClass: string;
}

export interface CallSentimentConfigItem {
  label: string;
  className: string;
  dotClass: string;
}

export interface CallInfoCardProps {
  label: string;
  value: string;
  icon?: ReactNode;
}

export interface CallDetailsModalProps {
  call: Call | null;
  open: boolean;
  onClose: () => void;
}

export interface GetCallColumnsOptions {
  onView: (call: Call) => void;
  onDelete: (call: Call) => void;
}

export interface CallsTableProps {
  calls: Call[];
  onSort?: (sortBy: string | null, sortOrder: 'asc' | 'desc' | null) => void;
  isLoading?: boolean;
  onView: (call: Call) => void;
  onDelete: (call: Call) => void;
}

export interface UseCallsPageReturn {
  calls: Call[];
  isLoading: boolean;
  selectedCall: Call | null;
  setSelectedCall: (call: Call | null) => void;
  deleteId: string | null;
  handleDelete: (call: Call) => Promise<void>;
  refetch: () => Promise<any> | void;
}
