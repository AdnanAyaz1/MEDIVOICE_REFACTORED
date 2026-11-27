'use client';

import Link from 'next/link';
import { BookOpen, Calendar, CalendarDays, Phone, Zap } from 'lucide-react';

const QUICK_ACTIONS = [
  {
    title: 'View Calls',
    subtitle: 'Review recent call logs',
    href: '/dashboard/calls',
    icon: Phone,
  },
  {
    title: 'Appointments',
    subtitle: 'Manage clinic bookings',
    href: '/dashboard/appointments',
    icon: Calendar,
  },
  {
    title: 'Calendar',
    subtitle: 'Month, week & day schedule',
    href: '/dashboard/calendar',
    icon: CalendarDays,
  },
  {
    title: 'Knowledge Base',
    subtitle: 'Update AI receptionist docs',
    href: '/dashboard/knowledge',
    icon: BookOpen,
  },
] as const;

export function QuickActionsCard() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Zap className="w-4 h-4 text-[#0d9488]" />
        <h3 className="text-sm font-semibold text-slate-900">Quick Actions</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.href}
              href={action.href}
              className="group bg-white rounded-2xl border border-slate-200/60 shadow-[0_1px_3px_-1px_rgba(0,0,0,0.03)] p-4 flex flex-col items-center text-center gap-2.5 hover:border-[#0d9488]/40 hover:shadow-[0_4px_12px_-2px_rgba(13,148,136,0.08)] transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-xl bg-[rgba(13,148,136,0.06)] flex items-center justify-center text-[#0d9488] group-hover:bg-[rgba(13,148,136,0.12)] transition-colors">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{action.title}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{action.subtitle}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
