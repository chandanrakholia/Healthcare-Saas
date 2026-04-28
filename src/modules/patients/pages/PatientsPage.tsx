import { usePatients } from '../context/PatientContext';
import { Toggle } from '@/components/Toggle';
import { PatientGrid } from '../components/PatientGrid';
import { PatientList } from '../components/PatientList';
import { PatientSkeleton } from '../components/PatientSkeleton';
import { EmptyState } from '../components/EmptyState';
import styles from '../styles/Patients.module.css';

export default function PatientsPage() {
  const { patients, loading, viewMode, setViewMode } = usePatients();

  const isGridMode = viewMode === 'grid';

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <span className={styles.count}>
            {loading ? '...' : `${patients.length} patients`}
          </span>
        </div>
        <div className={styles.viewToggle}>
          <span className={styles.viewLabel}>List</span>
          <Toggle
            checked={isGridMode}
            onChange={(checked) => setViewMode(checked ? 'grid' : 'list')}
            ariaLabel="Toggle between grid and list view"
          />
          <span className={styles.viewLabel}>Grid</span>
        </div>
      </div>

      {loading ? (
        <PatientSkeleton />
      ) : patients.length === 0 ? (
        <EmptyState />
      ) : isGridMode ? (
        <PatientGrid patients={patients} />
      ) : (
        <PatientList patients={patients} />
      )}
    </div>
  );
}
