'use client';

import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal/Modal';
import type { ConfirmDeleteModalProps } from '@/types';
import { AlertTriangle } from 'lucide-react';

export function ConfirmDeleteModal({
  open,
  onClose,
  onConfirm,
  title,
  description,
  itemName,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  isLoading = false,
}: ConfirmDeleteModalProps) {
  return (
    <Modal open={open} onClose={isLoading ? () => {} : onClose} size="sm">
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200/70 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
          </div>
          <div className="min-w-0">
            <h3 className="text-base font-bold text-slate-900">{title}</h3>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed">{description}</p>
            {itemName && (
              <p className="mt-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700 truncate">
                {itemName}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={() => void onConfirm()}
            isLoading={isLoading}
            loadingText={`${confirmLabel}...`}
            className="bg-rose-600 text-white hover:bg-rose-700 border-none shadow-sm"
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
