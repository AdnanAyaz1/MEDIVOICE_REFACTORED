'use client';

import Link from 'next/link';
import { Dropdown } from '@/components/ui/dropdown';
import { TOP_NAV_NOTIFICATIONS, TOP_NAV_PROFILE_ITEMS } from '@/constants/ui';
import { useTopNavbar } from '@/hooks';
import type { TopNavbarProps } from '@/types';
import { Bell, ChevronDown, LogOut, Menu } from 'lucide-react';

export function TopNavbar({ onMenuClick }: TopNavbarProps) {
  const {
    profileOpen,
    setProfileOpen,
    notificationsOpen,
    setNotificationsOpen,
    handleSignOut,
  } = useTopNavbar();

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/70 backdrop-blur-xl border-b border-[rgba(13,148,136,0.06)] flex items-center justify-between lg:justify-end px-4 sm:px-6 lg:px-8">
      {/* Left — Mobile Menu Trigger */}
      <div className="flex items-center gap-2.5 lg:hidden">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="text-sm font-bold text-slate-900 tracking-tight">MediVoice</span>
      </div>

      {/* Right — Actions */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => {
              setNotificationsOpen(!notificationsOpen);
              setProfileOpen(false);
            }}
            className="relative w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all duration-200 cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#0d9488] ring-2 ring-white" />
          </button>

          <Dropdown
            open={notificationsOpen}
            onClose={() => setNotificationsOpen(false)}
            align="right"
            className="w-[calc(100vw-2rem)] sm:w-80 rounded-2xl py-0 overflow-hidden"
          >
            <div className="p-4 border-b border-[rgba(13,148,136,0.06)]">
              <h3 className="text-sm font-bold text-slate-900">Notifications</h3>
            </div>
            <div className="p-2 max-h-64 overflow-y-auto">
              {TOP_NAV_NOTIFICATIONS.map((n, i) => (
                <Link
                  key={i}
                  href={n.href}
                  onClick={() => setNotificationsOpen(false)}
                  className="flex gap-3 p-2.5 rounded-xl hover:bg-[rgba(13,148,136,0.04)] transition-colors cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[rgba(13,148,136,0.1)] to-[rgba(13,148,136,0.05)] flex items-center justify-center flex-shrink-0">
                    <Bell className="w-3.5 h-3.5 text-[#0d9488]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-900">{n.title}</p>
                    <p className="text-[11px] text-slate-400 truncate">{n.desc}</p>
                  </div>
                  <span className="text-[10px] text-slate-300 whitespace-nowrap">{n.time}</span>
                </Link>
              ))}
            </div>
            <div className="p-3 border-t border-[rgba(13,148,136,0.06)]">
              <Link
                href="/dashboard/calls"
                onClick={() => setNotificationsOpen(false)}
                className="block w-full text-center text-xs font-semibold text-[#0d9488] hover:text-[#0f766e] transition-colors cursor-pointer"
              >
                View all notifications
              </Link>
            </div>
          </Dropdown>
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-slate-200 mx-1" />

        {/* Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen(!profileOpen);
              setNotificationsOpen(false);
            }}
            className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-slate-50 transition-all duration-200 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0d9488] to-[#0f766e] flex items-center justify-center text-white text-xs font-bold shadow-[0_2px_8px_-2px_rgba(13,148,136,0.4)]">
              M
            </div>
            <div className="hidden lg:block text-left">
              <p className="text-xs font-semibold text-slate-900 leading-none">MediVoice</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Admin</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          <Dropdown
            open={profileOpen}
            onClose={() => setProfileOpen(false)}
            align="right"
            className="w-56 rounded-2xl p-1.5"
          >
            {TOP_NAV_PROFILE_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-[rgba(13,148,136,0.06)] hover:text-[#0d9488] transition-all duration-150"
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </a>
            ))}
            <div className="h-px bg-[rgba(13,148,136,0.06)] my-1" />
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-rose-500 hover:bg-rose-50 transition-all duration-150 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign out
            </button>
          </Dropdown>
        </div>
      </div>
    </header>
  );
}
