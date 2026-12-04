import type { FormEventHandler, ReactNode } from 'react';
import type { UseSessionReturn } from '@livekit/components-react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import type { CallChatInput } from '@/lib/validations/calls';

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
  onSummarize?: (call: Call) => void;
  isSummarizing?: boolean;
}

export interface GetCallColumnsOptions {
  onView: (call: Call) => void;
  onDelete: (call: Call) => void;
}

export interface CallsTableProps {
  calls: Call[];
  isLoading?: boolean;
  onView?: (call: Call) => void;
  onDelete?: (call: Call) => void;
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

export interface CallTranscriptMessage {
  id: string;
  sender: 'agent' | 'caller';
  text: string;
  timestamp: number;
}

export interface CallTranscriptPanelProps {
  messages: CallTranscriptMessage[];
  register: UseFormRegister<CallChatInput>;
  errors: FieldErrors<CallChatInput>;
  onSubmit: FormEventHandler<HTMLFormElement>;
  isSending: boolean;
}

export interface CallAgentModalProps {
  open: boolean;
  onClose: () => void;
  session: UseSessionReturn;
  clinicName: string;
  isConnecting: boolean;
  error: string | null;
  messages: CallTranscriptMessage[];
  register: UseFormRegister<CallChatInput>;
  chatErrors: FieldErrors<CallChatInput>;
  onSubmitChat: FormEventHandler<HTMLFormElement>;
  isSending: boolean;
}
