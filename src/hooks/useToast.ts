import { useState, useCallback } from 'react';
import type { ToastData, ToastVariant } from '@/components/Toast';

let counter = 0;

export function useToast() {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const addToast = useCallback(
    (
      title: string,
      options?: { message?: string; variant?: ToastVariant; duration?: number },
    ) => {
      const id = `toast-${++counter}`;
      setToasts((prev) => [...prev, { id, title, ...options }]);
    },
    [],
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, addToast, dismissToast };
}
