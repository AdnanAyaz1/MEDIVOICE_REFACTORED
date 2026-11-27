export const AUTH_FEATURE_PILLS = [
  { label: 'Smart Calendar Sync', icon: 'CalendarCheck', color: 'teal' },
  { label: 'HIPAA Compliant', icon: 'ShieldCheck', color: 'emerald' },
  { label: '400ms Voice Latency', icon: 'Zap', color: 'cyan' },
  { label: '0% Missed Calls', icon: 'PhoneCall', color: 'teal' },
] as const;

export const AUTH_TESTIMONIAL = {
  quote:
    'MediVoice answered over 400 calls during our weekend surge and booked 68 new patients without our receptionists lifting a finger.',
  author: 'Dr. Sarah Chen, MD',
  clinic: 'Valley Health Partners',
  initials: 'SC',
} as const;

export const SOCIAL_AUTH_CALLBACKS = {
  callbackURL: '/dashboard/settings',
  newUserCallbackURL: '/onboarding',
  defaultErrorCallbackURL: '/login',
} as const;

export const AUTH_ERROR_MESSAGES: Record<string, string> = {
  account_not_linked:
    'An account with this email already exists. Please sign in with your email and password instead.',
  access_denied: 'Google sign-in was cancelled. Please try again.',
  oauth_user_already_exists:
    'An account with this email already exists. Please sign in with your existing method.',
  unable_to_create_user: 'Unable to create your account with Google. Please try again.',
  email_not_verified: 'Your Google email address is not verified.',
  state_mismatch: 'Your sign-in session expired. Please try again.',
  invalid_code: 'Invalid authorization code from Google. Please try again.',
  unable_to_link_account: 'Could not link your Google account. Please try again.',
};
