import { useState, useCallback } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/modules/auth/context/AuthContext';
import { useNotification } from '@/hooks/useNotification';
import { useToast } from '@/hooks/useToast';
import { Button } from '@/components/Button';
import { ToastContainer } from '@/components/Toast';
import { cn } from '@/utils/cn';
import styles from './Layout.module.css';

const NAV_ITEMS = [
  { to: '/dashboard', icon: '📊', label: 'Dashboard' },
  { to: '/analytics', icon: '📈', label: 'Analytics' },
  { to: '/patients', icon: '🧑‍⚕️', label: 'Patients' },
] as const;

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/analytics': 'Analytics',
  '/patients': 'Patients',
};

const NOTIFICATION_MESSAGES = [
  { title: 'New Appointment', message: 'Sarah Johnson scheduled for 3:00 PM today.' },
  { title: 'Lab Results Ready', message: 'Michael Chen — blood work results available.' },
  { title: 'Patient Reminder', message: 'Emily Rodriguez follow-up due tomorrow.' },
  { title: 'New Referral', message: 'Incoming referral from Dr. Patel received.' },
  { title: 'Prescription Alert', message: 'James Thompson — refill request pending.' },
];

export default function Layout() {
  const { logout } = useAuth();
  const { sendNotification } = useNotification();
  const { toasts, addToast, dismissToast } = useToast();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  const pageTitle = PAGE_TITLES[location.pathname] ?? 'MedBoard';

  const handleNotify = useCallback(async () => {
    const msg =
      NOTIFICATION_MESSAGES[
        Math.floor(Math.random() * NOTIFICATION_MESSAGES.length)
      ]!;

    const result = await sendNotification(msg.title, msg.message);

    if (result.sent) return;

    if (result.reason === 'denied') {
      addToast('Notifications blocked', {
        message:
          'Please allow notifications for this site in your browser settings. ' +
          'On macOS, also check System Settings > Notifications > Chrome.',
        variant: 'warning',
        duration: 8000,
      });
    } else if (result.reason === 'unsupported') {
      addToast('Notifications unavailable', {
        message: 'Your browser does not support notifications.',
        variant: 'error',
        duration: 5000,
      });
    } else {
      addToast('Notification failed', {
        message:
          'Could not send the notification. Please refresh the page and try again.',
        variant: 'error',
        duration: 5000,
      });
    }
  }, [addToast, sendNotification]);

  return (
    <div className={styles.layout}>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {sidebarOpen && (
        <div className={styles.overlay} onClick={closeSidebar} />
      )}

      <aside
        className={cn(
          styles.sidebar,
          sidebarOpen ? styles.sidebarOpen : undefined,
        )}
      >
        <div className={styles.brand}>
          <span className={styles.brandIcon}>🏥</span>
          <span className={styles.brandName}>MedBoard</span>
        </div>

        <nav className={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeSidebar}
              className={({ isActive }) =>
                cn(styles.navLink, isActive && styles.navLinkActive)
              }
            >
              <span className={styles.navIcon}>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <Button variant="ghost" fullWidth onClick={logout}>
            Sign Out
          </Button>
        </div>
      </aside>

      <div className={styles.main}>
        <header className={styles.topbar}>
          <div className={styles.topbarLeft}>
            <button
              className={styles.menuBtn}
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              ☰
            </button>
            <h1 className={styles.pageTitle}>{pageTitle}</h1>
          </div>
          <div className={styles.topbarRight}>
            <Button variant="secondary" size="sm" onClick={handleNotify}>
              🔔 Notify
            </Button>
          </div>
        </header>

        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
