import { AUTH_ERROR_MESSAGES } from '@/constants/auth';

export function formatAuthError(
  errorCode: string,
  errorDescription?: string | null
): string {
  const normalized = errorCode.toLowerCase();
  if (AUTH_ERROR_MESSAGES[normalized]) {
    return AUTH_ERROR_MESSAGES[normalized];
  }
  if (errorDescription) {
    return errorDescription;
  }
  return `Authentication failed (${errorCode.replace(/_/g, ' ')}). Please try again.`;
}
