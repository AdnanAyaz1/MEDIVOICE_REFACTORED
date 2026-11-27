'use client';

import { Users } from 'lucide-react';
import type { TeamRolesSectionProps } from '@/types';

export function TeamRolesSection({ roles }: TeamRolesSectionProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex items-center gap-3 mb-1">
        <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
          <Users className="w-4 h-4 text-[#0d9488]" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Team Roles</h3>
          <p className="text-sm text-slate-500">Manage who can access the dashboard</p>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {roles.map((r) => (
          <div key={r.role} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-slate-900">{r.role}</h4>
              <span className="text-xs text-slate-400 font-medium">{r.count}</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
