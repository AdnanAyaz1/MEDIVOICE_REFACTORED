import { DOCUMENT_FILE_TYPE_CONFIG, type DocumentFileTypeConfigItem } from '@/constants';
import type { TabularData } from '@/types';

/**
 * Counts words in a string.
 */
export function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

/**
 * Calculates human-readable reading time.
 */
export function readingTime(words: number): string {
  const mins = Math.ceil(words / 200);
  return mins < 1 ? 'Less than 1 min read' : `${mins} min read`;
}

/**
 * Formats file size in bytes to B, KB, or MB.
 */
export function formatFileSize(bytes?: number): string {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Retrieves configuration for a given document file type.
 */
export function getFileTypeConfig(fileType?: string): DocumentFileTypeConfigItem {
  if (!fileType) {
    return {
      label: 'DOC',
      fullLabel: 'Document',
      className: 'bg-slate-50 text-slate-600 border-slate-200',
      iconColor: 'text-slate-500',
    };
  }
  return (
    DOCUMENT_FILE_TYPE_CONFIG[fileType.toLowerCase()] ?? {
      label: fileType.toUpperCase(),
      fullLabel: `${fileType.toUpperCase()} File`,
      className: 'bg-slate-50 text-slate-600 border-slate-200',
      iconColor: 'text-slate-500',
    }
  );
}

/**
 * Cleans markdown markup to produce plain text preview for tables and cards.
 */
export function cleanDocumentPreview(rawText: string, maxLength: number = 140): string {
  const cleaned = rawText
    .replace(/^#+\s+/gm, '')
    .replace(/[*_~`#]/g, '')
    .replace(/>\s+/g, '')
    .trim();
  if (cleaned.length <= maxLength) return cleaned;
  return cleaned.slice(0, maxLength) + '...';
}

/**
 * Parses key-value lines or CSV rows into tabular headers and rows.
 */
export function parseTabularData(text: string): TabularData | null {
  if (!text) return null;
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#') && !l.startsWith('**'));
  if (lines.length === 0) return null;

  // 1. Key-Value pairs ("Key: Value, Key: Value...")
  const isKeyValue = lines.length > 0 && lines.every((l) => l.includes(': ') && l.includes(', '));
  if (isKeyValue) {
    const firstLinePairs = lines[0].split(', ').map((p) => p.split(': '));
    const headers = firstLinePairs.map(
      (p) => p[0]?.replace(/^-\s*/, '').replace(/_/g, ' ').trim() || ''
    );
    const rows = lines.map((line) => {
      const pairs = line.split(', ');
      return pairs.map((p) => {
        const colonIdx = p.indexOf(': ');
        return colonIdx >= 0 ? p.slice(colonIdx + 2).trim() : p.replace(/^-\s*/, '').trim();
      });
    });
    return { headers, rows };
  }

  // 2. Standard CSV comma-separated lines
  const commaRows = lines.map((l) => l.split(',').map((c) => c.trim()));
  if (commaRows.length >= 2 && commaRows[0].length >= 2) {
    return { headers: commaRows[0], rows: commaRows.slice(1) };
  }

  return null;
}
