# FullCalendar Engineering Handbook — MediVoice Integration Reference

- **Application:** MediVoice (`medivoice` v0.1.0)
- **Framework:** Next.js `^15.5.20` (App Router) & React `^19.0.0`
- **Database / ORM:** PostgreSQL with Prisma `6.4.1`
- **Validation:** Zod `^4.4.3`
- **Calendar Packages:**
  - `@fullcalendar/core` (`^6.1.22`)
  - `@fullcalendar/react` (`^6.1.22`)
  - `@fullcalendar/daygrid` (`^6.1.22`)
  - `@fullcalendar/timegrid` (`^6.1.22`)
  - `@fullcalendar/interaction` (`^6.1.22`)

---

## Table of Contents

1. [Introduction — Understanding FullCalendar](#1-introduction--understanding-fullcalendar)
2. [Core Capabilities and Available Methods](#2-core-capabilities-and-available-methods)
3. [Installation and Environment Setup](#3-installation-and-environment-setup)
4. [Basic Package Configuration](#4-basic-package-configuration)
5. [First Working Implementation & Runtime Data Flow](#5-first-working-implementation--runtime-data-flow)
6. [Database and Data Management](#6-database-and-data-management)
7. [Advanced Workflows](#7-advanced-workflows)
8. [Common Errors and Troubleshooting](#8-common-errors-and-troubleshooting)
9. [Security and Production Considerations](#9-security-and-production-considerations)
10. [Implementation Checklist](#10-implementation-checklist)
11. [CODE-CENTRED REPOSITORY IMPLEMENTATION REFERENCE (ACTUAL SOURCE CODE)](#11-code-centred-repository-implementation-reference-actual-source-code)
12. [Official Documentation References](#12-official-documentation-references)

---

## 1. Introduction — Understanding FullCalendar

### What FullCalendar Is
FullCalendar is a modular, plugin-driven JavaScript scheduling and calendar UI library. Its React adapter (`@fullcalendar/react`) wraps `@fullcalendar/core` so React components can declaratively pass `plugins`, `events`, view configuration, and event callbacks while still allowing imperative access to the underlying `CalendarApi` via a React `ref`.

### What Problem It Solves
Building a production clinic schedule requires:
- Accurate month, week, and day grid math (leap years, week boundaries, overflow `+more` popovers).
- Time-slot vertical grids (`slotMinTime` to `slotMaxTime`) with proportional event heights based on appointment duration.
- Interactive event click handling, date selection, and responsive toolbar navigation (`prev`, `today`, `next`).

### Division of Responsibilities

| Responsibility | Handled By |
|---|---|
| Grid layout, date math, view switching (`dayGridMonth`, `timeGridWeek`, `timeGridDay`), `+more` day-cell overflow, slot rendering | **FullCalendar (`@fullcalendar/*`)** |
| Authentication, clinic tenant isolation (`clinicId`), appointment querying, URL `?status=` filtering, status color tokens, event click modal (`AppointmentDetailsModal`) | **MediVoice Application** |

---

## 2. Core Capabilities and Available Methods

### 2.1 View Plugins (`dayGridPlugin`, `timeGridPlugin`)

#### What
Provides the three calendar views configured in `FullCalendarView`:
- `dayGridMonth` — Month matrix showing up to `dayMaxEvents={3}` per cell.
- `timeGridWeek` — 7-day hourly/slot schedule from `00:00:00` to `24:00:00` (scrolling to `08:00:00`).
- `timeGridDay` — Single-day hourly/slot schedule.

#### Why
Clinic admins need both a high-level monthly booking overview and an intraday time-slot view to spot gaps or overlaps.

#### How
Plugins are imported and passed to the `plugins` array prop on `<FullCalendar />`, and exposed in `headerToolbar.right`.

#### Example
```tsx
<FullCalendar
  plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
  initialView="dayGridMonth"
  headerToolbar={{
    left: 'prev,today,next',
    center: 'title',
    right: 'dayGridMonth,timeGridWeek,timeGridDay',
  }}
/>
```

#### Expected Behavior
FullCalendar mounts the `dayGridMonth` view by default and switches views client-side without page reloads when the toolbar buttons are clicked.

---

### 2.2 Custom Event Rendering (`eventContent`)

#### What
Replaces FullCalendar's default event pill with custom React JSX per event.

#### Why
MediVoice appointments carry domain metadata (`status`, `patientName`, `reason`, `timeText`) that must render with MediVoice's status badges and typography.

#### How
`eventContent` receives an `EventContentArg` object containing `eventInfo.event.extendedProps` and `eventInfo.timeText` and returns JSX.

#### Example
```tsx
const renderEventContent = useCallback((eventInfo: EventContentArg) => {
  const props = eventInfo.event.extendedProps;
  const status = props?.status || 'scheduled';
  const style = STATUS_EVENT_STYLES[status] || STATUS_EVENT_STYLES.scheduled;

  return (
    <div style={{ backgroundColor: style.bg, borderColor: style.border, color: style.text }}>
      <span>{style.label}</span>
      <span>{props?.patientName || eventInfo.event.title}</span>
    </div>
  );
}, []);
```

---

### 2.3 Event Interaction (`eventClick` & `interactionPlugin`)

#### What
Captures clicks on rendered appointment events and opens `AppointmentDetailsModal`.

#### Why
Users need to inspect full patient phone numbers, appointment notes, and status from the calendar without leaving `/dashboard/calendar`.

#### How
`interactionPlugin` enables pointer/selection interactions (`selectable={true}`), and `eventClick` receives `EventClickArg` where `arg.event.extendedProps?.appointment` holds the original `Appointment` record.

---

### 2.4 Imperative `CalendarApi` (`calendarRef`)

#### What
`useRef<FullCalendar | null>(null)` exposes `calendarRef.current?.getApi()` for programmatic navigation (`prev()`, `next()`, `today()`, `changeView()`, `gotoDate()`).

#### Practical Application
Currently `FullCalendarView` attaches `ref={calendarRef}` and delegates navigation to FullCalendar's built-in `headerToolbar`. The ref is ready if external jump-to-date controls are added later.

---

## 3. Installation and Environment Setup

All required FullCalendar packages are already declared in `package.json`:

```bash
npm install @fullcalendar/core @fullcalendar/react @fullcalendar/daygrid @fullcalendar/timegrid @fullcalendar/interaction
```

| Package | Installed Range | Purpose |
|---|---|---|
| `@fullcalendar/core` | `^6.1.22` | Core engine, TypeScript types (`EventClickArg`, `EventContentArg`) |
| `@fullcalendar/react` | `^6.1.22` | React 19 wrapper (`<FullCalendar />`) |
| `@fullcalendar/daygrid` | `^6.1.22` | Month grid (`dayGridMonth`) |
| `@fullcalendar/timegrid` | `^6.1.22` | Week/day time-slot grids (`timeGridWeek`, `timeGridDay`) |
| `@fullcalendar/interaction` | `^6.1.22` | Click, drag, and date-selection support |

**Environment Variables:** FullCalendar itself requires **no** environment variables. Backend appointment loading depends on the application's database and auth configuration (`DATABASE_URL`, Better Auth session config).

---

## 4. Basic Package Configuration

MediVoice configures FullCalendar in `src/components/dashboard/calendar/FullCalendarView.tsx`:

- **Client-only boundary (`'use client'`)**: Required because FullCalendar manipulates DOM measurements and browser events.
- **Timezone (`timeZone="UTC"`)**: Ensures ISO timestamps returned from Prisma/PostgreSQL render consistently in UTC without browser-local offset drift.
- **Time-grid bounds (`slotMinTime="00:00:00"`, `slotMaxTime="24:00:00"`, `scrollTime="08:00:00"`, `nowIndicator={true}`, `allDaySlot={false}`)**: Displays the full 24-hour day so no UTC appointments are clipped, scrolls to 8 AM by default, highlights the current time, and hides the all-day row.
- **Read-only scheduling (`editable={false}`, `dayMaxEvents={3}`)**: Prevents accidental drag-and-drop rescheduling until a reschedule API mutation is wired.
- **Scoped CSS (`<style jsx global>` inside `.fullcalendar-medivoice`)**: Overrides FullCalendar CSS variables (`--fc-border-color`, `--fc-today-bg-color`) and `.fc-*` classes to match MediVoice's `#0d9488` teal palette.

---

## 5. First Working Implementation & Runtime Data Flow

```
User visits /dashboard/calendar (or selects Status in <TableFilter>)
  │
  ▼
URL updates (?status=confirmed)
  │
  ▼
CalendarPage (src/app/dashboard/calendar/page.tsx)
  │ calls useCalendarView()
  ▼
useCalendarView (src/hooks/useCalendarView.ts)
  │ buildTableQueryString({ skip: 0, take: 200, filters: { status } })
  │ api.get<AppointmentsListResponse>('/api/appointments?...')
  ▼
GET /api/appointments (src/app/api/appointments/route.ts)
  │ 1. getClinicAdmin() → authenticates session & resolves clinic.id
  │ 2. appointmentsQuerySchema.parse(...) → validates query params
  │ 3. listClinicAppointments({ clinicId, ...query }) → Prisma query
  ▼
PostgreSQL (Appointment table)
  │ returns { appointments, total, stats }
  ▼
useCalendarView (useMemo)
  │ maps Appointment[] → CalendarEventProps[]
  │ computes end = start + (duration || 30) * 60_000
  ▼
FullCalendarView (src/components/dashboard/calendar/FullCalendarView.tsx)
  │ renders <FullCalendar /> with custom renderEventContent
  │ on eventClick → onSelectAppointment(apt)
  ▼
AppointmentDetailsModal
  └─ displays selected appointment details
```

---

## 6. Database and Data Management

Appointments are stored in PostgreSQL via Prisma (`prisma/schema.prisma`):

```prisma
model Appointment {
  id           String            @id @default(cuid())
  patientName  String
  patientPhone String
  date         DateTime
  duration     Int               @default(30)
  status       AppointmentStatus @default(scheduled)
  reason       String?
  notes        String?

  patientId String?
  patient   Patient? @relation(fields: [patientId], references: [id], onDelete: SetNull)

  clinicId String
  clinic   Clinic @relation(fields: [clinicId], references: [id], onDelete: Cascade)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### How MediVoice Maps `Appointment` to FullCalendar Events
- **Database `date` (`DateTime`)** → FullCalendar `start` (ISO string).
- **Database `duration` (`Int`, minutes, default `30`)** → FullCalendar `end` (`new Date(startMs + (apt.duration || 30) * 60_000).toISOString()`).
- **Database `status` (`AppointmentStatus`)** → Drives `STATUS_EVENT_STYLES[apt.status]` colors (`bg`, `border`, `text`, `label`).
- **Full `Appointment` object** → Stored in `extendedProps.appointment` so `eventClick` can open `AppointmentDetailsModal` without an extra API fetch.

---

## 7. Advanced Workflows

1. **URL-Driven Status Filtering**: `CalendarPage` renders `<TableFilter label="Status" paramKey="status" options={APPOINTMENT_COLUMN_FILTERS[0].options} align="right" />` in `PageHeader`. Changing the filter updates `?status=...` in the URL, which triggers `useCalendarView`'s `useEffect` to re-fetch `/api/appointments` with a `requestIdRef` stale-response guard.
2. **Custom Event Cards**: `renderEventContent` renders status pill, formatted `timeText`, `patientName`, and truncated `reason` (hidden on `xs` screens via `hidden sm:block`).
3. **Modal Inspection**: Clicking any event extracts `arg.event.extendedProps?.appointment` and sets `selectedAppointment` in `useCalendarView`, opening `AppointmentDetailsModal`.

---

## 8. Common Errors and Troubleshooting

| Symptom | Cause | Resolution |
|---|---|---|
| `window is not defined` during Next.js build/SSR | Missing `'use client'` directive on a component importing `@fullcalendar/react` | Keep `'use client'` at line 1 of `FullCalendarView.tsx` and `page.tsx`. |
| Appointments appear shifted by several hours | `timeZone="UTC"` displays UTC timestamps while user expects local clinic time | Either store/convert to clinic timezone or configure `timeZone="local"` / clinic IANA timezone. |
| Missing older/future appointments when clinic has >200 bookings | `useCalendarView` fetches a fixed `take: 200` window | Implement FullCalendar's `datesSet` callback to fetch by visible `[start, end]` date range. |
| FullCalendar default blue styles override MediVoice teal theme | CSS specificity or missing `.fullcalendar-medivoice` wrapper | Ensure `.fullcalendar-medivoice` wraps `<FullCalendar />` and `.fc-*` overrides remain loaded. |

---

## 9. Security and Production Considerations

- **Tenant Isolation**: `/api/appointments` calls `getClinicAdmin()` first and scopes `listClinicAppointments` strictly by `clinic.id`.
- **Input Validation**: All query parameters (`skip`, `take`, `search`, `status`, `sortBy`, `sortOrder`) are validated by `appointmentsQuerySchema` (Zod) before hitting Prisma.
- **XSS Prevention**: `renderEventContent` renders `patientName` and `reason` through React JSX text nodes (never `dangerouslySetInnerHTML`).
- **Mutation Safety**: `editable={false}` prevents unintended client-side drag/resize mutations without backend authorization.

---

## 10. Implementation Checklist

- [x] Install `@fullcalendar/core`, `@fullcalendar/react`, `@fullcalendar/daygrid`, `@fullcalendar/timegrid`, `@fullcalendar/interaction`.
- [x] Mark calendar view and page as `'use client'`.
- [x] Fetch clinic-scoped appointments via `@/lib/api-client` (`api.get`) in `useCalendarView`.
- [x] Map `Appointment` records to `CalendarEventProps` with `start`, `end`, and `extendedProps`.
- [x] Render custom `eventContent` and wire `eventClick` to `AppointmentDetailsModal`.
- [x] Filter appointments via URL `?status=` param using `<TableFilter>`.
- [ ] Replace `SettingsSkeleton` in `CalendarPage` with `CalendarSkeleton` and extract `CalendarView` out of `src/app/dashboard/calendar/page.tsx` (see Section 11 improvements).
- [ ] Add `datesSet` range-based fetching and `AbortController` cancellation in `useCalendarView`.

---

## 11. CODE-CENTRED REPOSITORY IMPLEMENTATION REFERENCE (ACTUAL SOURCE CODE)

### File 1: `src/app/dashboard/calendar/page.tsx`

#### Concept and Purpose
Next.js App Router entrypoint for `/dashboard/calendar`. Connects `useCalendarView`, `PageHeader` with `TableFilter`, loading state, `FullCalendarView`, and `AppointmentDetailsModal`.

#### Package-Side Expectations
None directly—delegates FullCalendar rendering to `FullCalendarView`.

#### Your Implementation (Verbatim)
```tsx
'use client';

import { motion } from 'framer-motion';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { AppointmentDetailsModal } from '@/components/dashboard/appointments';
import { FullCalendarView } from '@/components/dashboard/calendar';
import { SettingsSkeleton } from '@/components/skeletons';
import { TableFilter } from '@/components/ui/filter';
import { APPOINTMENT_COLUMN_FILTERS, APPOINTMENT_PAGE_VARIANTS } from '@/constants';
import { useCalendarView } from '@/hooks';

export default function CalendarPage() {
  const {
    events,
    isLoading,
    selectedAppointment,
    handleSelectAppointment,
    closeAppointmentModal,
  } = useCalendarView();

  return (
    <motion.div
      className="space-y-6"
      variants={APPOINTMENT_PAGE_VARIANTS}
      initial="hidden"
      animate="visible"
    >
      <PageHeader
        title="Calendar"
        description="View and manage clinic appointments across month, week, and day views."
        actions={
          <TableFilter
            label="Status"
            paramKey="status"
            options={APPOINTMENT_COLUMN_FILTERS[0].options}
            align="right"
          />
        }
      />

      {isLoading ? (
        <SettingsSkeleton />
      ) : (
        <FullCalendarView
          events={events}
          onSelectAppointment={handleSelectAppointment}
        />
      )}

      <AppointmentDetailsModal
        appointment={selectedAppointment}
        open={Boolean(selectedAppointment)}
        onClose={closeAppointmentModal}
      />
    </motion.div>
  );
}
```

#### Potential Improvements
1. **Wrong Skeleton Component**:
   - **Current implementation:** Renders `<SettingsSkeleton />` while `isLoading` is `true`, even though `CalendarSkeleton` already exists in `src/components/skeletons/CalendarSkeleton.tsx`.
   - **Why it matters:** Users see a settings form skeleton before the calendar grid appears.
   - **Recommended implementation:** Replace `<SettingsSkeleton />` with `<CalendarSkeleton />`.
2. **Route Isolation**:
   - **Current implementation:** `CalendarPage` calls `useCalendarView()` directly inside `src/app/dashboard/calendar/page.tsx`.
   - **Why it matters:** Violates MediVoice's Strict Route Isolation rule (all hooks and view composition belong in `src/components/dashboard/calendar/CalendarView.tsx`).

---

### File 2: `src/components/dashboard/calendar/FullCalendarView.tsx`

#### Concept and Purpose
Pure presentation wrapper around `@fullcalendar/react` that configures plugins, toolbar, time-slot bounds, custom event rendering, and MediVoice's scoped `.fc-*` theme styles.

#### Package-Side Expectations
- Expects `events` conforming to FullCalendar's `EventInput[]` (`id`, `title`, `start`, `end`, `extendedProps`).
- Expects `plugins` array (`dayGridPlugin`, `timeGridPlugin`, `interactionPlugin`).

#### Your Implementation (Verbatim)
```tsx
'use client';

import { useRef, useCallback } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import type { EventClickArg, EventContentArg } from '@fullcalendar/core';
import { Clock, User } from 'lucide-react';
import { STATUS_EVENT_STYLES } from '@/constants';
import type { Appointment, FullCalendarViewProps } from '@/types';

export function FullCalendarView({
  events,
  onSelectAppointment,
  initialView = 'dayGridMonth',
}: FullCalendarViewProps) {
  const calendarRef = useRef<FullCalendar | null>(null);

  const handleEventClick = useCallback(
    (arg: EventClickArg) => {
      const apt = arg.event.extendedProps?.appointment as Appointment | undefined;
      if (apt) {
        onSelectAppointment(apt);
      }
    },
    [onSelectAppointment]
  );

  const renderEventContent = useCallback((eventInfo: EventContentArg) => {
    const props = eventInfo.event.extendedProps;
    const status = props?.status || 'scheduled';
    const style = STATUS_EVENT_STYLES[status] || STATUS_EVENT_STYLES.scheduled;
    const timeText = eventInfo.timeText;

    return (
      <div
        className="w-full h-full p-1 sm:p-1.5 rounded-lg border text-left transition-all duration-150 hover:shadow-md cursor-pointer flex flex-col justify-between overflow-hidden"
        style={{
          backgroundColor: style.bg,
          borderColor: style.border,
          color: style.text,
        }}
      >
        <div className="flex items-center justify-between gap-1 mb-0.5">
          <span
            className="text-[9px] font-bold uppercase tracking-wider px-1 py-0.2 rounded"
            style={{
              backgroundColor: style.border,
              color: '#ffffff',
            }}
          >
            {style.label}
          </span>
          {timeText && (
            <span className="text-[10px] font-semibold opacity-90 flex items-center gap-0.5">
              <Clock className="w-2.5 h-2.5 inline" />
              {timeText}
            </span>
          )}
        </div>
        <div className="font-semibold text-xs truncate flex items-center gap-1">
          <User className="w-3 h-3 flex-shrink-0 opacity-75" />
          <span className="truncate">{props?.patientName || eventInfo.event.title}</span>
        </div>
        {props?.reason && (
          <div className="text-[10px] opacity-80 truncate hidden sm:block">
            {props.reason}
          </div>
        )}
      </div>
    );
  }, []);

  return (
    <div className="rounded-2xl bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.12)] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-4 sm:p-6 overflow-hidden fullcalendar-medivoice">
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        timeZone="UTC"
        initialView={initialView}
        headerToolbar={{
          left: 'prev,today,next',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay',
        }}
        events={events}
        eventClick={handleEventClick}
        eventContent={renderEventContent}
        editable={false}
        selectable={true}
        dayMaxEvents={3}
        weekends={true}
        height="auto"
        aspectRatio={1.6}
        slotMinTime="00:00:00"
        slotMaxTime="24:00:00"
        scrollTime="08:00:00"
        nowIndicator={true}
        allDaySlot={false}
        buttonText={{
          today: 'Today',
          month: 'Month',
          week: 'Week',
          day: 'Day',
        }}
      />

      <style jsx global>{`
        .fullcalendar-medivoice .fc {
          --fc-border-color: rgba(13, 148, 136, 0.08);
          --fc-page-bg-color: transparent;
          --fc-today-bg-color: rgba(13, 148, 136, 0.04);
          font-family: inherit;
        }
        /* ... (lines 115–227: toolbar, buttons, column headers, day cells, event & timegrid styles) */
      `}</style>
    </div>
  );
}
```
*(Note: Lines 115–227 contain the remaining `.fullcalendar-medivoice` CSS rules for toolbar, buttons, headers, day cells, and timegrid slots.)*

#### How It Works
- `handleEventClick` reads `arg.event.extendedProps?.appointment` and forwards it to `onSelectAppointment`.
- `renderEventContent` looks up `STATUS_EVENT_STYLES[status]` and renders a compact card with status badge, `timeText`, `patientName`, and optional `reason`.

---

### File 3: `src/hooks/useCalendarView.ts`

#### Concept and Purpose
Custom hook managing calendar data fetching, URL `?status=` filtering, `Appointment` → `CalendarEventProps` transformation, and selected appointment modal state.

#### Your Implementation (Verbatim)
```ts
'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { STATUS_EVENT_STYLES } from '@/constants';
import { api } from '@/lib/api-client';
import { buildTableQueryString } from '@/lib/table-query';
import type {
  Appointment,
  AppointmentsListResponse,
  CalendarEventProps,
} from '@/types';

export function useCalendarView() {
  const searchParams = useSearchParams();
  const statusFilter = searchParams.get('status') ?? 'all';

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const requestIdRef = useRef(0);

  const fetchAppointments = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setIsLoading(true);
    const query = buildTableQueryString({
      skip: 0,
      take: 200,
      filters: { status: statusFilter },
    });

    const data = await api.get<AppointmentsListResponse>(
      `/api/appointments?${query}`,
      {
        errorMessage: 'Failed to load calendar appointments.',
      }
    );

    if (requestId !== requestIdRef.current) return;

    if (data?.appointments) {
      setAppointments(data.appointments);
    }
    setIsLoading(false);
  }, [statusFilter]);

  useEffect(() => {
    void fetchAppointments();
  }, [fetchAppointments]);

  const events: CalendarEventProps[] = useMemo(() => {
    return appointments.map((apt) => {
      const style = STATUS_EVENT_STYLES[apt.status] || STATUS_EVENT_STYLES.scheduled;
      const startMs = new Date(apt.date).getTime();
      const endIso = new Date(startMs + (apt.duration || 30) * 60_000).toISOString();

      return {
        id: apt.id,
        title: apt.patientName,
        start: apt.date,
        end: endIso,
        backgroundColor: style.bg,
        borderColor: style.border,
        textColor: style.text,
        extendedProps: {
          appointment: apt,
          patientName: apt.patientName,
          patientPhone: apt.patientPhone,
          status: apt.status,
          duration: apt.duration,
          reason: apt.reason,
        },
      };
    });
  }, [appointments]);

  const handleSelectAppointment = useCallback((apt: Appointment) => {
    setSelectedAppointment(apt);
  }, []);

  const closeAppointmentModal = useCallback(() => {
    setSelectedAppointment(null);
  }, []);

  return {
    appointments,
    events,
    isLoading,
    statusFilter,
    selectedAppointment,
    handleSelectAppointment,
    closeAppointmentModal,
    refetchCalendar: fetchAppointments,
  };
}
```

#### Potential Improvements
- **Network Cancellation**: Uses `requestIdRef` to ignore stale responses, but does not pass an `AbortController` `signal` to `api.get` to cancel in-flight HTTP requests on rapid filter changes or unmount.
- **Fixed `take: 200` Window**: Clinics with >200 appointments will truncate results. Passing FullCalendar's `datesSet` `[start, end]` range to `/api/appointments` would scale cleanly.

---

### File 4: `src/constants/calendar.ts`

#### Concept and Purpose
Centralizes Framer Motion variants, filter options, and `STATUS_EVENT_STYLES` color tokens for FullCalendar events.

#### Your Implementation (Verbatim)
```ts
import type { Variants } from 'framer-motion';
import type { CalendarFilterOption } from '@/types';

export const CALENDAR_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const CALENDAR_PAGE_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: CALENDAR_EASE },
  },
};

export const CALENDAR_FILTER_OPTIONS: CalendarFilterOption[] = [
  { label: 'All Statuses', value: 'all' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Scheduled', value: 'scheduled' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' },
];

export const STATUS_EVENT_STYLES: Record<
  string,
  {
    bg: string;
    border: string;
    text: string;
    badgeBg: string;
    badgeText: string;
    label: string;
  }
> = {
  confirmed: {
    bg: 'rgba(16, 185, 129, 0.12)',
    border: '#10b981',
    text: '#065f46',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    badgeText: 'text-emerald-700',
    label: 'Confirmed',
  },
  scheduled: {
    bg: 'rgba(13, 148, 136, 0.12)',
    border: '#0d9488',
    text: '#115e59',
    badgeBg: 'bg-teal-50 text-teal-700 border-teal-200',
    badgeText: 'text-teal-700',
    label: 'Scheduled',
  },
  completed: {
    bg: 'rgba(100, 116, 139, 0.1)',
    border: '#94a3b8',
    text: '#334155',
    badgeBg: 'bg-slate-100 text-slate-600 border-slate-200',
    badgeText: 'text-slate-600',
    label: 'Completed',
  },
  cancelled: {
    bg: 'rgba(244, 63, 94, 0.1)',
    border: '#f43f5e',
    text: '#9f1239',
    badgeBg: 'bg-rose-50 text-rose-600 border-rose-200',
    badgeText: 'text-rose-600',
    label: 'Cancelled',
  },
};
```

---

### File 5: `src/types/calendar.ts`

#### Concept and Purpose
Defines TypeScript interfaces for FullCalendar events and view props (`CalendarEventProps`, `FullCalendarViewProps`, `CalendarFilterOption`, `CalendarViewType`).

*(Note: Lines 35–139 in `src/types/calendar.ts` also retain legacy custom-calendar interfaces such as `CalendarDayCell`, `CalendarWeekStripItem`, `CalendarToolbarProps`, `CalendarMonthGridProps`, and `UseCalendarViewReturn` that are no longer used by `FullCalendarView` and can be pruned.)*

---

### File 6: `src/app/api/appointments/route.ts`

#### Concept and Purpose
Authenticated `GET /api/appointments` route consumed by `useCalendarView`.

#### Your Implementation (Verbatim)
```ts
import { NextResponse } from 'next/server';
import { listClinicAppointments } from '@/lib/appointments/appointments';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { appointmentsQuerySchema } from '@/lib/validations/appointments';

export async function GET(req: Request) {
  try {
    // 1. Authentication & Authorization
    const { clinic } = await getClinicAdmin();

    // 2. Input Validation (Zod)
    const { searchParams } = new URL(req.url);
    const query = appointmentsQuerySchema.parse({
      skip: searchParams.get('skip') ?? undefined,
      take: searchParams.get('take') ?? undefined,
      search: searchParams.get('search') ?? undefined,
      status: searchParams.get('status') ?? undefined,
      sortBy: searchParams.get('sortBy') ?? undefined,
      sortOrder: searchParams.get('sortOrder') ?? undefined,
    });

    // 3. Business Logic / Database Operations
    const { appointments, total, stats } = await listClinicAppointments({
      clinicId: clinic.id,
      ...query,
    });

    // 4. Return Uniform Success
    return NextResponse.json({
      success: true,
      appointments,
      total,
      stats,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
```

---

## 12. Official Documentation References

- FullCalendar Documentation: https://fullcalendar.io/docs
- FullCalendar React Component (`@fullcalendar/react`): https://fullcalendar.io/docs/react
- FullCalendar Event Rendering (`eventContent`): https://fullcalendar.io/docs/event-render-hooks
- FullCalendar TimeGrid View: https://fullcalendar.io/docs/timegrid-view
- FullCalendar DayGrid View: https://fullcalendar.io/docs/daygrid-view
