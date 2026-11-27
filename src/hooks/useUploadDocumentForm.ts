'use client';

import { useState, useRef, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { uploadDocumentSchema, type UploadDocumentInput } from '@/lib/validations/knowledge';

interface UseUploadDocumentFormProps {
  onUpload: (file: File, title?: string) => Promise<void>;
  onClose: () => void;
}

export function useUploadDocumentForm({ onUpload, onClose }: UseUploadDocumentFormProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UploadDocumentInput>({
    resolver: zodResolver(uploadDocumentSchema),
    defaultValues: {
      title: '',
    },
  });

  const handleClose = useCallback(() => {
    setFile(null);
    setIsDragging(false);
    setServerError(null);
    reset();
    onClose();
  }, [reset, onClose]);

  const handleFileChange = useCallback((selected: File | null) => {
    setFile(selected);
    setServerError(null);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) {
      setFile(dropped);
      setServerError(null);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const onSubmit = handleSubmit(async (data) => {
    if (!file) {
      setServerError('Please select a file to upload.');
      return;
    }

    setServerError(null);
    try {
      await onUpload(file, data.title?.trim() || undefined);
      handleClose();
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Failed to upload document.');
    }
  });

  return {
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
  };
}
