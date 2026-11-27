'use client';

import { MSkeleton } from './MSkeleton';
import type { TableSkeletonRowsProps } from '@/types';

const CELL_WIDTHS = ['w-36', 'w-28', 'w-20', 'w-24', 'w-16'] as const;

export function TableSkeletonRows({ columns, rowCount = 5 }: TableSkeletonRowsProps) {
  return (
    <>
      {Array.from({ length: rowCount }).map((_, rowIndex) => (
        <tr key={rowIndex} className="animate-in fade-in duration-200">
          {Array.from({ length: columns }).map((__, colIndex) => {
            const widthClass = CELL_WIDTHS[colIndex % CELL_WIDTHS.length];
            const isLast = colIndex === columns - 1;
            return (
              <td key={colIndex} className="px-4 py-3.5">
                <MSkeleton
                  className={`h-4 rounded-md ${widthClass} ${isLast ? 'ml-auto' : ''}`}
                />
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}
