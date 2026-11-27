import type { UseFormRegister, FieldErrors, UseFormWatch, UseFormSetValue } from 'react-hook-form';
import type { CreateDocumentInput, UploadDocumentInput } from '@/lib/validations/knowledge';

export type DocumentStatus = 'pending' | 'processing' | 'ready' | 'error';

export interface Document {
  id: string;
  title: string;
  content: string;
  preview: string;
  storageKey?: string;
  status?: DocumentStatus;
  fileType?: string;
  mimeType?: string;
  fileSize?: number;
  originalFilename?: string;
  pageCount?: number;
  summary?: string;
  category?: string;
  keywords?: string[];
  createdAt: string;
  updatedAt?: string;
  processedAt?: string;
}

export interface ProcessingStep {
  id: string;
  step: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  startedAt?: string;
  completedAt?: string;
  error?: string;
  metadata?: Record<string, unknown>;
}

export interface TabularData {
  headers: string[];
  rows: string[][];
}

export interface ProcessingTimelineProps {
  steps: ProcessingStep[];
}

export interface DocumentContentViewProps {
  content: string;
  loading?: boolean;
  viewMode: 'table' | 'markdown' | 'raw';
  tabularData: TabularData | null;
}

export interface DocumentDetailsModalProps {
  document: Document | null;
  open: boolean;
  onClose: () => void;
}

export interface CreateDocumentModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (title: string, content: string, summary?: string) => Promise<void>;
}

export interface UseCreateDocumentFormProps {
  onCreate: (title: string, content: string, summary?: string) => Promise<void>;
  onClose: () => void;
}

export interface UseCreateDocumentFormReturn {
  register: UseFormRegister<CreateDocumentInput>;
  handleSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  watch: UseFormWatch<CreateDocumentInput>;
  setValue: UseFormSetValue<CreateDocumentInput>;
  errors: FieldErrors<CreateDocumentInput>;
  serverError: string | null;
  isSubmitting: boolean;
  tab: 'write' | 'preview';
  setTab: (tab: 'write' | 'preview') => void;
  summaryTab: 'write' | 'preview';
  setSummaryTab: (tab: 'write' | 'preview') => void;
  wordCount: number;
  handleClose: () => void;
  reset: () => void;
}

export interface UploadDocumentModalProps {
  open: boolean;
  onClose: () => void;
  onUpload: (file: File, title?: string) => Promise<void>;
}

export interface UseUploadDocumentFormProps {
  onUpload: (file: File, title?: string) => Promise<void>;
  onClose: () => void;
}

export interface UseUploadDocumentFormReturn {
  register: UseFormRegister<UploadDocumentInput>;
  handleSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  errors: FieldErrors<UploadDocumentInput>;
  file: File | null;
  setFile: (file: File | null) => void;
  fileError: string | null;
  serverError: string | null;
  isUploading: boolean;
  isDragging: boolean;
  inputRef: React.RefObject<HTMLInputElement | null>;
  handleFileSelect: (f: File) => void;
  handleDrop: (e: React.DragEvent) => void;
  handleDragOver: (e: React.DragEvent) => void;
  handleDragLeave: () => void;
  handleClose: () => void;
  reset: () => void;
}


export interface GetDocumentColumnsOptions {
  onView: (doc: Document) => void;
  onDelete: (doc: Document) => void;
}

export interface DocumentsTableProps {
  documents: Document[];
  onSort?: (sortBy: string | null, sortOrder: 'asc' | 'desc' | null) => void;
  isLoading?: boolean;
  onView: (doc: Document) => void;
  onDelete: (doc: Document) => void;
}

export interface DocumentsListResponse {
  success: boolean;
  documents: Document[];
  total: number;
}

export interface IngestDocumentResponse {
  success: boolean;
  fileName: string;
  documentId: string;
  totalCharacters: number;
  totalChunks: number;
  embeddingDimensions?: number;
  message?: string;
}

export interface UseKnowledgePageReturn {
  documents: Document[];
  isLoading: boolean;
  selectedDocument: Document | null;
  setSelectedDocument: (doc: Document | null) => void;
  showUpload: boolean;
  setShowUpload: (open: boolean) => void;
  showCreate: boolean;
  setShowCreate: (open: boolean) => void;
  handleDelete: (doc: Document) => Promise<void>;
  handleUpload: (file: File, title?: string) => Promise<void>;
  handleCreate: (title: string, content: string, summary?: string) => Promise<void>;
  refetch: () => Promise<any> | void;
}
