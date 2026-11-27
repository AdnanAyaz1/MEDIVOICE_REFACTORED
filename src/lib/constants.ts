// App-wide constants

export const APP_NAME = 'MediVoice';
export const APP_DESCRIPTION = 'AI phone agent for medical clinics';

export const API_ROUTES = {
  health: '/api/health',
  vapiWebhook: '/webhook/vapi',
} as const;

export const CALL_OUTCOMES = {
  completed: { label: 'Completed', color: 'text-emerald-600' },
  transferred: { label: 'Transferred', color: 'text-amber-600' },
  missed: { label: 'Missed', color: 'text-red-600' },
  failed: { label: 'Failed', color: 'text-red-600' },
} as const;

export const APPOINTMENT_STATUSES = {
  scheduled: { label: 'Scheduled', color: 'text-blue-600' },
  confirmed: { label: 'Confirmed', color: 'text-emerald-600' },
  completed: { label: 'Completed', color: 'text-muted-foreground' },
  cancelled: { label: 'Cancelled', color: 'text-red-600' },
} as const;
