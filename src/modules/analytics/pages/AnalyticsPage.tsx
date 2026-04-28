import { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { PatientGrowth, AppointmentTrend } from '@/types';
import { fetchPatientGrowth, fetchAppointmentTrends } from '@/services/api';
import { Card } from '@/components/Card';
import { Skeleton } from '@/components/Loader';
import styles from '../styles/Analytics.module.css';

export default function AnalyticsPage() {
  const [patientGrowth, setPatientGrowth] = useState<PatientGrowth[]>([]);
  const [appointmentTrends, setAppointmentTrends] = useState<
    AppointmentTrend[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchPatientGrowth(), fetchAppointmentTrends()]).then(
      ([growth, trends]) => {
        if (!cancelled) {
          setPatientGrowth(growth);
          setAppointmentTrends(trends);
          setLoading(false);
        }
      },
    );
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.statsRow}>
        {[
          { value: '2,847', label: 'Total Patients' },
          { value: '94%', label: 'Recovery Rate' },
          { value: '4.8', label: 'Avg. Rating' },
        ].map((stat) => (
          <Card key={stat.label}>
            <div className={styles.statItem}>
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className={styles.chartsGrid}>
        <Card>
          <div className={styles.chartWrapper}>
            <h3 className={styles.chartTitle}>Patient Growth</h3>
            {loading ? (
              <Skeleton variant="card" height="240px" />
            ) : (
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={patientGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="patients"
                    stroke="#2563eb"
                    strokeWidth={2}
                    dot={{ fill: '#2563eb', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>

        <Card>
          <div className={styles.chartWrapper}>
            <h3 className={styles.chartTitle}>Appointment Trends</h3>
            {loading ? (
              <Skeleton variant="card" height="240px" />
            ) : (
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={appointmentTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar
                    dataKey="appointments"
                    fill="#10b981"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
