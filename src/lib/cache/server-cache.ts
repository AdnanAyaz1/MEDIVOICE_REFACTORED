interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const MAX_CACHE_ENTRIES = 500;

const globalForCache = globalThis as unknown as {
  __medivoiceServerCache?: Map<string, CacheEntry<unknown>>;
};

function getStore(): Map<string, CacheEntry<unknown>> {
  if (!globalForCache.__medivoiceServerCache) {
    globalForCache.__medivoiceServerCache = new Map();
  }
  return globalForCache.__medivoiceServerCache;
}

export async function getOrSetCache<T>(
  key: string,
  ttlMs: number,
  fetcher: () => Promise<T>
): Promise<T> {
  const store = getStore();
  const now = Date.now();
  const existing = store.get(key);

  if (existing && existing.expiresAt > now) {
    return existing.value as T;
  }

  if (existing) {
    store.delete(key);
  }

  const value = await fetcher();

  if (store.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = store.keys().next().value;
    if (oldestKey !== undefined) {
      store.delete(oldestKey);
    }
  }

  store.set(key, {
    value,
    expiresAt: now + ttlMs,
  });

  return value;
}

export function invalidateCacheByPrefix(prefix: string): void {
  const store = getStore();
  for (const key of store.keys()) {
    if (key.startsWith(prefix)) {
      store.delete(key);
    }
  }
}

export function invalidateCacheKey(key: string): void {
  getStore().delete(key);
}
