import { MAX_PAGINATION_DISPLAY_PAGES } from '@/constants';

/**
 * Calculates a window of page numbers to display in table pagination.
 */
export function getPaginationPageIndices(
  currentPage: number,
  pageCount: number,
  maxPages: number = MAX_PAGINATION_DISPLAY_PAGES
): number[] {
  if (pageCount <= maxPages) {
    return Array.from({ length: pageCount }, (_, i) => i);
  }

  const start = Math.max(0, Math.min(currentPage - 2, pageCount - maxPages));
  return Array.from({ length: maxPages }, (_, i) => start + i);
}

/**
 * Downloads the current table dataset as a CSV file.
 */
export function exportTableToCsv(
  headers: string[],
  rows: (string | number | boolean | null | undefined)[][],
  filename: string = 'export.csv'
): void {
  const csvRows = rows.map((row) =>
    row.map((val) => {
      if (val === null || val === undefined) return '';
      const str = String(val);
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    }).join(',')
  );

  const csv = [headers.join(','), ...csvRows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
