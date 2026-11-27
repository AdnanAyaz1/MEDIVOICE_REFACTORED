import type { Variants } from 'framer-motion';
import type {
  CallOutcome,
  CallSentiment,
  CallOutcomeConfigItem,
  CallSentimentConfigItem,
} from '@/types';

export const CALLS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const CALLS_PAGE_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: CALLS_EASE },
  },
};

export const CALL_OUTCOME_OPTIONS = [
  { label: 'All Outcomes', value: 'all' },
  { label: 'Completed', value: 'completed' },
  { label: 'Transferred', value: 'transferred' },
  { label: 'Missed', value: 'missed' },
  { label: 'Failed', value: 'failed' },
] as const;

export const CALL_SENTIMENT_OPTIONS = [
  { label: 'All Sentiments', value: 'all' },
  { label: 'Positive', value: 'positive' },
  { label: 'Neutral', value: 'neutral' },
  { label: 'Negative', value: 'negative' },
] as const;

export const CALL_OUTCOME_CONFIG: Record<CallOutcome, CallOutcomeConfigItem> = {
  completed: {
    label: 'Completed',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClass: 'bg-emerald-400',
  },
  transferred: {
    label: 'Transferred',
    className: 'bg-blue-50 text-blue-600 border-blue-200',
    dotClass: 'bg-blue-400',
  },
  missed: {
    label: 'Missed',
    className: 'bg-rose-50 text-rose-600 border-rose-200',
    dotClass: 'bg-rose-400',
  },
  failed: {
    label: 'Failed',
    className: 'bg-slate-100 text-slate-500 border-slate-200',
    dotClass: 'bg-slate-400',
  },
};

export const CALL_SENTIMENT_CONFIG: Record<CallSentiment, CallSentimentConfigItem> = {
  positive: { label: 'Positive', className: 'text-emerald-600', dotClass: 'bg-emerald-400' },
  neutral: { label: 'Neutral', className: 'text-slate-500', dotClass: 'bg-slate-300' },
  negative: { label: 'Negative', className: 'text-rose-500', dotClass: 'bg-rose-400' },
};

export const CALL_COLUMN_FILTERS = [
  {
    columnId: 'outcome',
    label: 'Outcome',
    options: CALL_OUTCOME_OPTIONS.map((o) => ({
      label: o.label,
      value: o.value,
    })),
  },
  {
    columnId: 'sentiment',
    label: 'Sentiment',
    options: CALL_SENTIMENT_OPTIONS.map((s) => ({
      label: s.label,
      value: s.value,
    })),
  },
];

const alignOptions = {
  left: 'text-left',
  right: 'text-right',
  center: 'text-center',
};

export const CALLS_TABLE_COLUMNS = [
  { key: 'caller', label: 'Caller', align: alignOptions.left, sortKey: 'patientName' },
  { key: 'summary', label: 'Summary', align: alignOptions.left, sortKey: 'summary' },
  { key: 'outcome', label: 'Outcome', align: alignOptions.left },
  { key: 'duration', label: 'Duration', align: alignOptions.left, sortKey: 'duration' },
  { key: 'date', label: 'Date', align: alignOptions.left, sortKey: 'createdAt' },
  { key: 'actions', label: 'Actions', align: alignOptions.right },
] as const;

export const CALLS_SEARCH_FIELDS = [
  'patientName',
  'patientPhone',
  'outcome',
  'sentiment',
  'summary',
] as const;
