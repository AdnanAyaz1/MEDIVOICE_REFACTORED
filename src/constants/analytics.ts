import type { Variants } from 'framer-motion';

export const ANALYTICS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ANALYTICS_PAGE_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: ANALYTICS_EASE },
  },
};

export const ANALYTICS_COLORS = [
  '#0d9488',
  '#14b8a6',
  '#5eead4',
  '#99f6e4',
  '#ccfbf1',
] as const;

export const ANALYTICS_TOOLTIP_STYLE = {
  borderRadius: '12px',
  border: '1px solid #e2e8f0',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
  fontSize: '12px',
} as const;

export const ANALYTICS_PIE_TOOLTIP_STYLE = {
  borderRadius: '12px',
  border: '1px solid #e2e8f0',
  fontSize: '12px',
} as const;

export const ANALYTICS_AXIS_TICK_STYLE = {
  fontSize: 11,
  fill: '#94a3b8',
} as const;

export const ANALYTICS_GRID_STROKE = '#f1f5f9';

export const ANALYTICS_RANGE_OPTIONS = [
  { label: 'Last 7 days', value: '7' },
  { label: 'Last 14 days', value: '14' },
  { label: 'Last 30 days', value: '30' },
] as const;
