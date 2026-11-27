'use client';

import { Upload, FileText } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal/Modal';
import { ACCEPTED_FILE_EXTENSIONS } from '@/constants/knowledge';
import { useUploadDocumentForm } from '@/hooks/useUploadDocumentForm';
import { formatFileSize } from '@/lib/knowledge';
import { cn } from '@/lib/utils';
import type { UploadDocumentModalProps } from '@/types/knowledge';

export function UploadDocumentModal({
  open,
  onClose,
  onUpload,
}: UploadDocumentModalProps) {
  const {
    register,
    errors,
    isSubmitting,
    file,
    isDragging,
    serverError,
    inputRef,
    handleClose,
    handleFileChange,
    handleDrop,
    handleDragOver,
    handleDragLeave,
    onSubmit,
  } = useUploadDocumentForm({ onUpload, onClose });

  return (
    <Modal open={open} onClose={handleClose} title="Upload Document" size="md">
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {serverError && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700">
            {serverError}
          </div>
        )}

        {/* Drop zone */}
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => inputRef.current?.click()}
          className={cn(
            'relative flex flex-col items-center justify-center gap-3 p-8 rounded-xl border-2 border-dashed cursor-pointer transition-all duration-200',
            isDragging
              ? 'border-[#0d9488] bg-[rgba(13,148,136,0.04)]'
              : file
              ? 'border-[rgba(13,148,136,0.2)] bg-[rgba(13,148,136,0.02)]'
              : 'border-slate-200 hover:border-[rgba(13,148,136,0.3)] hover:bg-slate-50/50'
          )}
        >
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED_FILE_EXTENSIONS}
            onChange={(e) => {
              handleFileChange(e.target.files?.[0] ?? null);
              e.target.value = '';
            }}
            className="hidden"
          />

          {file ? (
            <>
              <div className="w-10 h-10 rounded-xl bg-[rgba(13,148,136,0.08)] flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#0d9488]" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-slate-700">{file.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">{formatFileSize(file.size)}</p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleFileChange(null);
                }}
                className="text-xs text-slate-400 hover:text-rose-500 transition-colors"
              >
                Remove
              </button>
            </>
          ) : (
            <>
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                <Upload className="w-5 h-5 text-slate-400" />
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-600">
                  <span className="font-semibold text-[#0d9488]">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-slate-400 mt-1">PDF, CSV, TXT, or DOCX (max 10MB)</p>
              </div>
            </>
          )}
        </div>

        {/* Title input */}
        <Input
          label="Document Title"
          type="text"
          placeholder="e.g., Office Hours, Insurance Policy"
          error={errors.title?.message}
          {...register('title')}
        />

        {/* Actions */}
        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            className="h-9 px-4 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!file || isSubmitting}
            className={cn(
              'h-9 px-5 rounded-xl text-xs font-semibold transition-all duration-200',
              file && !isSubmitting
                ? 'bg-[#0d9488] text-white hover:bg-[#0f766e] shadow-[0_2px_8px_-2px_rgba(13,148,136,0.4)]'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            )}
          >
            {isSubmitting ? 'Uploading...' : 'Upload'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
