'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Sidebar, SidebarNav } from '@/components/dashboard/sidebar';
import { TopNavbar } from '@/components/dashboard/navbar';
import { NAV_ITEMS } from '@/constants';
import type { DashboardShellProps } from '@/types';

export function DashboardShell({ children }: DashboardShellProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 bg-[radial-gradient(circle,rgba(13,148,136,0.04)_1px,transparent_1px)] bg-[length:24px_24px]">
      <Sidebar collapsed={collapsed}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 h-16 border-b border-[rgba(13,148,136,0.06)]">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0d9488] to-[#0f766e] flex items-center justify-center flex-shrink-0 shadow-[0_2px_8px_-2px_rgba(13,148,136,0.4)]">
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
              />
            </svg>
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-sm font-bold text-slate-900 tracking-tight">MediVoice</h1>
              <p className="text-[10px] text-slate-400 font-medium">AI Phone Agent</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex-1 py-4 overflow-y-auto">
          <SidebarNav items={NAV_ITEMS} collapsed={collapsed} />
        </div>

        {/* Collapse toggle */}
        <div className="px-3 pb-4">
          <button
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs text-slate-400 hover:text-slate-600 hover:bg-[rgba(13,148,136,0.04)] transition-all duration-200 border border-transparent hover:border-[rgba(13,148,136,0.08)]"
          >
            <svg
              className={cn('w-4 h-4 transition-transform duration-300', collapsed && 'rotate-180')}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M18.75 19.5l-7.5-7.5 7.5-7.5m-6 15L5.25 12l7.5-7.5"
              />
            </svg>
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </Sidebar>

      {/* Main content area */}
      <div
        className="transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ marginLeft: collapsed ? 72 : 260 }}
      >
        <TopNavbar />
        <main className="p-6 lg:p-8 max-w-[1400px]">{children}</main>
      </div>
    </div>
  );
}
