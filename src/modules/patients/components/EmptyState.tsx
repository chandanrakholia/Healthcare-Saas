import styles from '../styles/Patients.module.css';

export function EmptyState() {
  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon}>🔍</div>
      <h3 className={styles.emptyTitle}>No patients found</h3>
      <p className={styles.emptyText}>
        Patient records will appear here once they are added to the system.
      </p>
    </div>
  );
}
