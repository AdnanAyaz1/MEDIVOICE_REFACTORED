'use client';
import { toast } from 'react-hot-toast';

export type RequestBody = BodyInit | object | null;

export type ApiOptions = Omit<RequestInit, 'body'> & {
  body?: RequestBody;
  successMessage?: string;
  errorMessage?: string;
  showSuccess?: boolean;
  showError?: boolean;
};

export async function apiRequest<T>(url: string, options: ApiOptions = {}): Promise<T | null> {
  const {
    body,
    headers,
    successMessage,
    errorMessage,
    showSuccess = false,
    showError = true,
    ...config
  } = options;

  try {
    const isJson = body !== null && typeof body === 'object' && !(body instanceof FormData);

    const response = await fetch(url, {
      ...config,
      headers: {
        ...(isJson ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: isJson ? JSON.stringify(body) : (body as BodyInit | null | undefined),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok || data?.success === false) {
      throw new Error(data?.error || data?.message || 'Something went wrong');
    }

    if (showSuccess && successMessage) {
      toast.success(successMessage);
    }

    return data as T;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'An unexpected error occurred';

    if (showError) {
      toast.error(errorMessage || message);
    }

    return null;
  }
}

export const api = {
  get: <T>(url: string, options?: ApiOptions) => apiRequest<T>(url, { ...options, method: 'GET' }),

  post: <T>(url: string, body?: RequestBody, options?: ApiOptions) =>
    apiRequest<T>(url, { ...options, method: 'POST', body }),

  put: <T>(url: string, body?: RequestBody, options?: ApiOptions) =>
    apiRequest<T>(url, { ...options, method: 'PUT', body }),

  patch: <T>(url: string, body?: RequestBody, options?: ApiOptions) =>
    apiRequest<T>(url, { ...options, method: 'PATCH', body }),

  delete: <T>(url: string, options?: ApiOptions) =>
    apiRequest<T>(url, { ...options, method: 'DELETE' }),
};
