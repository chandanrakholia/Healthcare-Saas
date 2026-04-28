import type { Patient } from '@/types';

const MOCK_PATIENTS: Patient[] = [
  {
    id: 'P-1001',
    name: 'Sarah Johnson',
    age: 34,
    condition: 'Type 2 Diabetes',
    lastVisit: '2026-04-15',
  },
  {
    id: 'P-1002',
    name: 'Michael Chen',
    age: 58,
    condition: 'Hypertension',
    lastVisit: '2026-04-22',
  },
  {
    id: 'P-1003',
    name: 'Emily Rodriguez',
    age: 27,
    condition: 'Asthma',
    lastVisit: '2026-04-10',
  },
  {
    id: 'P-1004',
    name: 'James Thompson',
    age: 45,
    condition: 'Chronic Back Pain',
    lastVisit: '2026-04-18',
  },
  {
    id: 'P-1005',
    name: 'Aisha Patel',
    age: 62,
    condition: 'Osteoarthritis',
    lastVisit: '2026-03-28',
  },
  {
    id: 'P-1006',
    name: 'Robert Kim',
    age: 41,
    condition: 'Migraine',
    lastVisit: '2026-04-25',
  },
  {
    id: 'P-1007',
    name: 'Lisa Anderson',
    age: 53,
    condition: 'Heart Disease',
    lastVisit: '2026-04-20',
  },
  {
    id: 'P-1008',
    name: 'David Martinez',
    age: 36,
    condition: 'Anxiety Disorder',
    lastVisit: '2026-04-12',
  },
  {
    id: 'P-1009',
    name: 'Hannah Williams',
    age: 29,
    condition: 'Iron Deficiency',
    lastVisit: '2026-04-08',
  },
  {
    id: 'P-1010',
    name: 'Thomas Brown',
    age: 71,
    condition: 'COPD',
    lastVisit: '2026-03-30',
  },
  {
    id: 'P-1011',
    name: 'Grace Liu',
    age: 48,
    condition: 'Hypothyroidism',
    lastVisit: '2026-04-14',
  },
  {
    id: 'P-1012',
    name: 'Oliver White',
    age: 55,
    condition: 'Sleep Apnea',
    lastVisit: '2026-04-05',
  },
];

const SIMULATED_LATENCY_MS = 800;

export async function fetchPatients(): Promise<Patient[]> {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_LATENCY_MS));
  return MOCK_PATIENTS;
}

export async function fetchPatientById(
  id: string,
): Promise<Patient | undefined> {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_LATENCY_MS));
  return MOCK_PATIENTS.find((p) => p.id === id);
}
