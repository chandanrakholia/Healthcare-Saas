import { memo } from 'react';
import type { Patient } from '@/types';
import { Card } from '@/components/Card';
import { formatDate } from '@/utils/format';
import styles from '../styles/Patients.module.css';

interface PatientGridProps {
  patients: Patient[];
}

export const PatientGrid = memo(function PatientGrid({
  patients,
}: PatientGridProps) {
  return (
    <div className={styles.grid}>
      {patients.map((patient) => (
        <Card key={patient.id} hoverable>
          <div className={styles.patientCard}>
            <div>
              <div className={styles.patientName}>{patient.name}</div>
              <div className={styles.patientId}>{patient.id}</div>
            </div>
            <div className={styles.patientDetails}>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Age</span>
                <span className={styles.detailValue}>{patient.age}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Last Visit</span>
                <span className={styles.detailValue}>
                  {formatDate(patient.lastVisit)}
                </span>
              </div>
            </div>
            <span className={styles.conditionBadge}>{patient.condition}</span>
          </div>
        </Card>
      ))}
    </div>
  );
});
