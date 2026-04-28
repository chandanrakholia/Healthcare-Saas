import { useCallback } from 'react';

export type NotifyResult =
  | { sent: true }
  | { sent: false; reason: 'unsupported' | 'denied' | 'failed' };

async function getSwRegistration(
  timeoutMs = 2000,
): Promise<ServiceWorkerRegistration | null> {
  if (!('serviceWorker' in navigator)) return null;

  try {
    return await Promise.race([
      navigator.serviceWorker.ready,
      new Promise<null>((resolve) => setTimeout(() => resolve(null), timeoutMs)),
    ]);
  } catch {
    return null;
  }
}

export function useNotification() {
  const sendNotification = useCallback(
    async (title: string, body?: string): Promise<NotifyResult> => {
      if (typeof Notification === 'undefined') {
        return { sent: false, reason: 'unsupported' };
      }

      let perm = Notification.permission;
      if (perm === 'default') {
        perm = await Notification.requestPermission();
      }
      if (perm !== 'granted') {
        return { sent: false, reason: 'denied' };
      }

      try {
        const swReg = await getSwRegistration();
        if (swReg) {
          await swReg.showNotification(title, {
            body,
            icon: '/vite.svg',
            badge: '/vite.svg',
            tag: `medboard-${Date.now()}`,
          });
        } else {
          new Notification(title, { body, icon: '/vite.svg' });
        }
        return { sent: true };
      } catch {
        return { sent: false, reason: 'failed' };
      }
    },
    [],
  );

  return { sendNotification };
}
