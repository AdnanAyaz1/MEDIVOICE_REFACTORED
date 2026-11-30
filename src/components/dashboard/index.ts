// Dashboard UI Library — Barrel Export
// Custom animated components for MediVoice dashboard

// Cards
export { Card, StatCard, ResultCard, CallCard, AppointmentCard, DocumentCard } from '@/components/ui/card';

// Primitives
export { MSkeleton } from '@/components/skeletons';

// Sidebar
export { Sidebar, SidebarNav } from './sidebar';
export { DashboardShell } from './DashboardShell';

// Table
export {
  StatusBadge,
  TableBody,
  TableCell,
  TableContainer,
  TableDateCell,
  TableEmptyState,
  TableHead,
  TableIdentityCell,
  TableRowActions,
  TableToolbar,
} from '@/components/ui/tables';

// Search
export { SearchBar } from '@/components/ui/search';

// Filter
export { TableFilter } from '@/components/ui/filter';

// Modal
export { Modal } from '@/components/ui/modal';

// Loading
export { Loading } from '@/components/ui/loading';

// Dropdown
export { Dropdown } from '@/components/ui/dropdown';

// Page Header
export { PageHeader } from './PageHeader';
export { AgentStatus } from './AgentStatus';
export { PerformanceCard } from './PerformanceCard';

// Navbar
export { TopNavbar } from './navbar';

// Skeletons
export {
  CalendarSkeleton,
  TablePageSkeleton,
  DashboardSkeleton,
  AnalyticsSkeleton,
  AuthSkeleton,
} from '@/components/skeletons';

// Charts
export { DashboardCharts, DashboardBarChart } from './charts';

// Analytics
export * from './calendar/analytics';

// Appointments
export * from './appointments';

// Calendar
export * from './calendar';

// Calls
export * from './calls';

// Knowledge
export * from './knowledge';

// Patients
export * from './patients';

// Settings
export * from './settings';

// Billing
export * from './billing';

// Markdown
export { MarkdownRenderer } from '@/components/ui/markdown';
