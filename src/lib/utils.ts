import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function formatDurationMinutes(minutes: number, verbose: boolean = false): string {
  if (minutes < 60) return verbose ? `${minutes} minutes` : `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (verbose) {
    return m ? `${h}h ${m}m` : `${h} hours`;
  }
  return m ? `${h}h ${m}m` : `${h}h`;
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date));
}

export function formatTime(date: Date | string): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  }).format(new Date(date));
}

/**
 * Converts a Unix timestamp (in seconds) to a Date object, or null if absent.
 */
export function fromUnixTimestamp(timestamp: number | null | undefined): Date | null {
  return timestamp != null ? new Date(timestamp * 1000) : null;
}

export const format = {
  date: formatDate,
  time: formatTime,
  duration: formatDuration,
};

export function getOutcomeVariant(outcome: string): 'success' | 'error' | 'warning' | 'info' {
  switch (outcome) {
    case 'completed':
      return 'success';
    case 'missed':
      return 'error';
    case 'in_progress':
      return 'info';
    default:
      return 'warning';
  }
}

export function getStatusVariant(status: string): 'success' | 'error' | 'warning' | 'info' {
  switch (status) {
    case 'confirmed':
      return 'success';
    case 'cancelled':
      return 'error';
    case 'pending':
      return 'warning';
    default:
      return 'info';
  }
}

