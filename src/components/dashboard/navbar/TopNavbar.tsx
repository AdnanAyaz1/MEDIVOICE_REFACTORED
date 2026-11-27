'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Bell, ChevronDown, Settings, LogOut, User, Moon } from 'lucide-react';
import { useTopNavbar } from '@/hooks';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function TopNavbar() {
  const {
    profileOpen,
    setProfileOpen,
    notificationsOpen,
    setNotificationsOpen,
    handleSignOut,
  } = useTopNavbar();

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/70 backdrop-blur-xl border-b border-[rgba(13,148,136,0.06)] flex items-center justify-end px-6 lg:px-8">
      {/* Right — Actions */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setNotificationsOpen(!notificationsOpen);
              setProfileOpen(false);
            }}
            className="relative w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all duration-200"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#0d9488] ring-2 ring-white" />
          </button>

          <AnimatePresence>
            {notificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="absolute right-0 top-full mt-2 w-80 bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.08)] rounded-2xl shadow-[0_8px_32px_-8px_rgba(15,23,42,0.12)] overflow-hidden"
              >
                <div className="p-4 border-b border-[rgba(13,148,136,0.06)]">
                  <h3 className="text-sm font-bold text-slate-900">Notifications</h3>
                </div>
                <div className="p-2 max-h-64 overflow-y-auto">
                  {[
                    {
                      title: 'New call completed',
                      desc: 'Patient call ended successfully',
                      time: '2m ago',
                    },
                    {
                      title: 'Appointment booked',
                      desc: 'Dr. Smith — 3:00 PM today',
                      time: '15m ago',
                    },
                    {
                      title: 'Document uploaded',
                      desc: 'New knowledge base article added',
                      time: '1h ago',
                    },
                  ].map((n, i) => (
                    <div
                      key={i}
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
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-[rgba(13,148,136,0.06)]">
                  <button className="w-full text-center text-xs font-semibold text-[#0d9488] hover:text-[#0f766e] transition-colors">
                    View all notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-slate-200 mx-1" />

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => {
              setProfileOpen(!profileOpen);
              setNotificationsOpen(false);
            }}
            className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-slate-50 transition-all duration-200"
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

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="absolute right-0 top-full mt-2 w-56 bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.08)] rounded-2xl shadow-[0_8px_32px_-8px_rgba(15,23,42,0.12)] overflow-hidden p-1.5"
              >
                {[
                  { label: 'Profile', icon: User, href: '/dashboard/settings' },
                  { label: 'Settings', icon: Settings, href: '/dashboard/settings' },
                  { label: 'Appearance', icon: Moon, href: '/dashboard/settings' },
                ].map((item) => (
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
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-rose-500 hover:bg-rose-50 transition-all duration-150"
                >
                  <LogOut className="w-4 h-4" />
                  Sign out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
