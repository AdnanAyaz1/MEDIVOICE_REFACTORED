# Table & SDK Patterns Reference

## 1. Table SDK Architecture
Tables must not repeat TanStack Table boilerplate or raw HTML tables. Use the unified `TableSDK` abstraction.

### Separation:
- **`src/components/dashboard/table/tableSDK.tsx`**: Contains exclusively the `TableSDK` UI wrapper component (~20 lines).
- **`src/constants/tableColumn.tsx`**: Contains the `tableColumn` builder with factory methods:
  - `tableColumn.select(options)`
  - `tableColumn.text(options)`
  - `tableColumn.badge(options)`
  - `tableColumn.date(options)`
  - `tableColumn.duration(options)`
  - `tableColumn.custom(options)`
  - `tableColumn.actions(options)`

## 2. Defining Columns in Feature Modules
Every feature table defines its columns in a dedicated `src/components/dashboard/<feature>/<feature>Columns.tsx` file using the `tableColumn` factory:

```typescript
import { tableColumn } from '@/constants/tableColumn';
import type { ColumnDef } from '@tanstack/react-table';
import type { Patient, GetPatientColumnsOptions } from '@/types/patients';

export function getPatientColumns({
  onView,
  onDelete,
}: GetPatientColumnsOptions): ColumnDef<Patient, unknown>[] {
  return [
    tableColumn.select(),
    tableColumn.text<Patient>({
      key: 'name',
      subKey: 'patientId',
      header: 'Patient',
      sortable: true,
    }),
    tableColumn.text<Patient>({
      key: 'phone',
      header: 'Phone',
      sortable: true,
    }),
    tableColumn.date<Patient>({
      key: 'createdAt',
      header: 'Registered',
    }),
    tableColumn.actions<Patient>({
      actions: (row) => [
        { label: 'View Details', onClick: () => onView(row) },
        { label: 'Delete Patient', onClick: () => onDelete(row), danger: true },
      ],
    }),
  ];
}
```

## 3. Custom SDK Pattern (e.g. Calendar SDK)
When replacing or wrapping complex third-party libraries (e.g., FullCalendar):
1. Wrap the widget inside a clean `<CalendarSDK />` with unified props (`events`, `onEventClick`, `view`, `onViewChange`).
2. Hide library-specific configuration inside internal SDK sub-components.
3. Expose clean, strongly typed callback interfaces.
