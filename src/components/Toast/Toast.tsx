import { memo, useEffect, useState } from 'react';
import { cn } from '@/utils/cn';
import styles from './Toast.module.css';

export type ToastVariant = 'success' | 'info' | 'warning' | 'error';

export interface ToastData {
  id: string;
  title: string;
  message?: string;
  variant?: ToastVariant;
  duration?: number;
}

const VARIANT_ICONS: Record<ToastVariant, string> = {
  success: '✅',
  info: '🔔',
  warning: '⚠️',
  error: '❌',
};

interface ToastItemProps {
  toast: ToastData;
  onDismiss: (id: string) => void;
}

const ToastItem = memo(function ToastItem({ toast, onDismiss }: ToastItemProps) {
  const [exiting, setExiting] = useState(false);
  const variant = toast.variant ?? 'info';
  const duration = toast.duration ?? 4000;

  useEffect(() => {
    const timer = setTimeout(() => setExiting(true), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  useEffect(() => {
    if (!exiting) return;
    const timer = setTimeout(() => onDismiss(toast.id), 200);
    return () => clearTimeout(timer);
  }, [exiting, onDismiss, toast.id]);

  return (
    <div
      className={cn(styles.toast, styles[variant], exiting && styles.exiting)}
      role="alert"
    >
      <span className={styles.icon}>{VARIANT_ICONS[variant]}</span>
      <div className={styles.body}>
        <span className={styles.title}>{toast.title}</span>
        {toast.message && <span className={styles.message}>{toast.message}</span>}
      </div>
      <button
        className={styles.closeBtn}
        onClick={() => setExiting(true)}
        aria-label="Dismiss"
      >
        ×
      </button>
    </div>
  );
});

interface ToastContainerProps {
  toasts: ToastData[];
  onDismiss: (id: string) => void;
}

export const ToastContainer = memo(function ToastContainer({
  toasts,
  onDismiss,
}: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className={styles.container}>
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onDismiss={onDismiss} />
      ))}
    </div>
  );
});
