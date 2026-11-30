export const TABLE_PAGE_SIZE_OPTIONS = [
  { label: '10 / page', value: '10' },
  { label: '15 / page', value: '15' },
  { label: '25 / page', value: '25' },
  { label: '50 / page', value: '50' },
] as const;

export const DEFAULT_TABLE_SEARCH_PLACEHOLDER = 'Search...';
export const DEFAULT_TABLE_EMPTY_MESSAGE = 'No results found.';
export const MAX_PAGINATION_DISPLAY_PAGES = 5;
export const VISIBLE_PAGES = 8;
export const DEFAULT_PAGE_SIZE = 10;
export const BATCH_SIZE_MULTIPLIER = 4;
export const ALL_FILTER_VALUE = 'all';
export const SEARCH_DEBOUNCE_MS = 300;
export const TABLE_CELL_ALIGN_CLASSES = {
  left: 'text-left',
  right: 'text-right',
  center: 'text-center',
} as const;
