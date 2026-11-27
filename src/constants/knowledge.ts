import type { DocumentStatus } from '@/types';
import type { Variants } from 'framer-motion';

export const KNOWLEDGE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const KNOWLEDGE_PAGE_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: KNOWLEDGE_EASE },
  },
};

export const ACCEPTED_FILE_TYPES = [
  'application/pdf',
  'text/csv',
  'text/plain',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
] as const;

export const ACCEPTED_FILE_EXTENSIONS = '.pdf,.csv,.txt,.docx';

export const MAX_FILE_SIZE_CSV_TXT = 5 * 1024 * 1024; // 5 MB
export const MAX_FILE_SIZE_DEFAULT = 10 * 1024 * 1024; // 10 MB

export const PROCESSING_STEP_LABELS: Record<string, string> = {
  UPLOAD: 'Upload',
  EXTRACT_TEXT: 'Extract Text',
  OCR: 'OCR Processing',
  CHUNK: 'Chunking',
  GENERATE_METADATA: 'Generate Metadata',
  EMBED: 'Generate Embeddings',
  INDEX: 'Index',
};

export interface DocumentStatusConfigItem {
  label: string;
  className: string;
  dotClass: string;
}

export const DOCUMENT_STATUS_CONFIG: Record<DocumentStatus, DocumentStatusConfigItem> = {
  pending: {
    label: 'Pending',
    className: 'bg-amber-50 text-amber-600 border-amber-200',
    dotClass: 'bg-amber-400',
  },
  processing: {
    label: 'Processing',
    className: 'bg-blue-50 text-blue-600 border-blue-200',
    dotClass: 'bg-blue-400',
  },
  ready: {
    label: 'Ready',
    className: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    dotClass: 'bg-emerald-400',
  },
  error: {
    label: 'Error',
    className: 'bg-rose-50 text-rose-600 border-rose-200',
    dotClass: 'bg-rose-400',
  },
};

export interface DocumentFileTypeConfigItem {
  label: string;
  fullLabel: string;
  className: string;
  iconColor: string;
}

export const DOCUMENT_FILE_TYPE_CONFIG: Record<string, DocumentFileTypeConfigItem> = {
  pdf: {
    label: 'PDF',
    fullLabel: 'PDF Document',
    className: 'bg-rose-50 text-rose-600 border-rose-200',
    iconColor: 'text-rose-500',
  },
  csv: {
    label: 'CSV',
    fullLabel: 'CSV Spreadsheet',
    className: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    iconColor: 'text-emerald-500',
  },
  docx: {
    label: 'DOC',
    fullLabel: 'Word Document',
    className: 'bg-blue-50 text-blue-600 border-blue-200',
    iconColor: 'text-blue-500',
  },
  txt: {
    label: 'TXT',
    fullLabel: 'Text File',
    className: 'bg-slate-50 text-slate-600 border-slate-200',
    iconColor: 'text-slate-500',
  },
};

export const DOCUMENT_COLUMN_FILTERS = [
  {
    columnId: 'status',
    label: 'Status',
    options: [
      { label: 'All', value: 'all' },
      { label: 'Ready', value: 'ready' },
      { label: 'Pending', value: 'pending' },
      { label: 'Processing', value: 'processing' },
      { label: 'Error', value: 'error' },
    ],
  },
];

const alignOptions = {
  left: 'text-left',
  right: 'text-right',
  center: 'text-center',
};

export const KNOWLEDGE_TABLE_COLUMNS = [
  { key: 'title', label: 'Title', align: alignOptions.left, sortKey: 'title' },
  { key: 'preview', label: 'Preview', align: alignOptions.left },
  { key: 'status', label: 'Status', align: alignOptions.left },
  { key: 'uploaded', label: 'Uploaded', align: alignOptions.left, sortKey: 'createdAt' },
  { key: 'actions', label: 'Actions', align: alignOptions.right },
] as const;

export const KNOWLEDGE_SEARCH_FIELDS = [
  'title',
  'originalFilename',
  'fileType',
  'status',
  'preview',
] as const;
