import { useRouteError, isRouteErrorResponse, Link } from 'react-router-dom';
import { Button } from '@/components/Button';
import styles from './ErrorBoundary.module.css';

export function RootErrorBoundary() {
  const error = useRouteError();

  let status = '';
  let title = 'Something went wrong';
  let message = 'An unexpected error occurred. Please try again later.';

  if (isRouteErrorResponse(error)) {
    status = String(error.status);
    if (error.status === 404) {
      title = 'Page not found';
      message =
        'The page you are looking for does not exist or has been moved.';
    } else {
      title = `Error ${error.status}`;
      message = error.statusText || message;
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.visual}>
          <div className={styles.statusCode}>{status || '!'}</div>
          <div className={styles.pulse} />
          <div className={styles.pulseOuter} />
        </div>

        <h1 className={styles.title}>{title}</h1>
        <p className={styles.message}>{message}</p>

        <div className={styles.divider} />

        <div className={styles.actions}>
          <Link to="/dashboard">
            <Button variant="primary" size="lg">
              Go to Dashboard
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary" size="lg">
              Back to Login
            </Button>
          </Link>
        </div>

        <p className={styles.hint}>
          If the problem persists, contact your system administrator.
        </p>
      </div>
    </div>
  );
}
