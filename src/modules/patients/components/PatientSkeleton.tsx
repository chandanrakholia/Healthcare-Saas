import { Skeleton } from '@/components/Loader';
import styles from '../styles/Patients.module.css';

export function PatientSkeleton() {
  return (
    <div className={styles.skeletonGrid}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className={styles.skeletonCard}>
          <Skeleton width="60%" />
          <Skeleton width="30%" />
          <Skeleton />
          <Skeleton />
          <Skeleton width="40%" />
        </div>
      ))}
    </div>
  );
}
