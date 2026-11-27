export interface TableQueryParams {
  skip: number;
  take: number;
  search?: string;
  filters?: Record<string, string>;
  sortBy?: string | null;
  sortOrder?: 'asc' | 'desc' | null;
}

export function buildTableQueryString({
  skip,
  take,
  search,
  filters,
  sortBy,
  sortOrder,
}: TableQueryParams): string {
  const params = new URLSearchParams({
    skip: String(skip),
    take: String(take),
  });

  if (search) {
    params.set('search', search);
  }

  if (filters) {
    for (const [key, value] of Object.entries(filters)) {
      if (value && value !== 'all') {
        params.set(key, value);
      }
    }
  }

  if (sortBy && sortOrder) {
    params.set('sortBy', sortBy);
    params.set('sortOrder', sortOrder);
  }

  return params.toString();
}
