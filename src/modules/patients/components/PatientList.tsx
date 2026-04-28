import { memo } from 'react';
import type { Patient } from '@/types';
import { formatDate } from '@/utils/format';
import styles from '../styles/Patients.module.css';

interface PatientListProps {
  patients: Patient[];
}

export const PatientList = memo(function PatientList({
  patients,
}: PatientListProps) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Condition</th>
            <th>Last Visit</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id}>
              <td>{patient.id}</td>
              <td>{patient.name}</td>
              <td>{patient.age}</td>
              <td>
                <span className={styles.conditionBadge}>
                  {patient.condition}
                </span>
              </td>
              <td>{formatDate(patient.lastVisit)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
