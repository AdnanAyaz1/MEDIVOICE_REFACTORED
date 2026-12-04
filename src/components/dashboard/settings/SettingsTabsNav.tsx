'use client';

import { SETTINGS_TABS } from '@/constants';
import type { SettingsTabsNavProps } from '@/types';

export function SettingsTabsNav({ activeTab, onTabChange }: SettingsTabsNavProps) {
  return (
    <div className="flex flex-wrap sm:flex-nowrap gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 overflow-x-auto">
      {SETTINGS_TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onTabChange(tab.id)}
          className={`flex items-center gap-2 rounded-lg px-3 sm:px-4 py-2 sm:py-2.5 text-sm font-medium whitespace-nowrap transition-all ${
            activeTab === tab.id
              ? 'bg-white text-[#0d9488] shadow-sm'
              : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
          }`}
        >
          <tab.icon className="h-4 w-4" />
          {tab.label}
        </button>
      ))}
    </div>
  );
}
