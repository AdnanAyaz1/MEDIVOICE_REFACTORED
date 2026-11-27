'use client';

import { motion, type Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedTableProps {
  children: React.ReactNode;
  className?: string;
}

export function AnimatedTable({ children, className }: AnimatedTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'w-full overflow-hidden rounded-xl border border-slate-200 bg-white',
        className
      )}
    >
      {children}
    </motion.div>
  );
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.05,
    },
  },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, x: -4 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  },
};

function Table({ children, className, ...props }: React.HTMLAttributes<HTMLTableElement>) {
  return (
    <table className={cn('w-full caption-bottom text-sm', className)} {...props}>
      {children}
    </table>
  );
}

function TableHeader({ children, className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={cn(
        'border-b border-slate-100 bg-slate-50/50',
        className
      )}
      {...props}
    >
      {children}
    </thead>
  );
}

function TableBody({ children, className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <motion.tbody
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={cn('[&_tr:last-child]:border-0', className)}
      {...(props as any)}
    >
      {children}
    </motion.tbody>
  );
}

function AnimatedTableRow({
  children,
  className,
  onClick,
  ...props
}: React.HTMLAttributes<HTMLTableRowElement> & { onClick?: () => void }) {
  return (
    <motion.tr
      variants={rowVariants}
      onClick={onClick}
      className={cn(
        'border-b border-slate-100 transition-colors duration-100',
        onClick && 'cursor-pointer hover:bg-slate-50',
        className
      )}
      {...(props as any)}
    >
      {children}
    </motion.tr>
  );
}

function TableHead({ children, className, ...props }: React.HTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={cn(
        'h-10 px-3 text-left align-middle font-medium text-slate-500 text-xs uppercase tracking-wider',
        className
      )}
      {...props}
    >
      {children}
    </th>
  );
}

function TableCell({ children, className, ...props }: React.HTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className={cn('p-3 align-middle', className)} {...props}>
      {children}
    </td>
  );
}

export {
  Table,
  TableHeader,
  TableBody,
  AnimatedTableRow as TableRow,
  TableHead,
  TableCell,
};
