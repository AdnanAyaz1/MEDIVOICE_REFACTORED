'use client';

import { Loader2, Plus } from 'lucide-react';
import type { PatientFormActionsProps } from '@/types/patients';

export function PatientFormActions({ onClose, isSubmitting }: PatientFormActionsProps) {
  return (
    <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
      <button
        type="button"
        onClick={onClose}
        disabled={isSubmitting}
        className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#0d9488] to-[#0f766e] hover:from-[#0f766e] hover:to-[#115e59] shadow-[0_2px_8px_-2px_rgba(13,148,136,0.4)] transition-all disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>Creating...</span>
          </>
        ) : (
          <>
            <Plus className="w-3.5 h-3.5" />
            <span>Add Patient</span>
          </>
        )}
      </button>
    </div>
  );
}
