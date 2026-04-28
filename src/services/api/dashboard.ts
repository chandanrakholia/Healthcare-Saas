import type { SummaryCard, AppointmentTrend, PatientGrowth } from '@/types';

const SIMULATED_LATENCY_MS = 600;

export async function fetchSummaryCards(): Promise<SummaryCard[]> {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_LATENCY_MS));
  return [
    {
      id: 'total-patients',
      title: 'Total Patients',
      value: 2847,
      icon: '👥',
      trend: { direction: 'up', percentage: 12.5 },
    },
    {
      id: 'active-cases',
      title: 'Active Cases',
      value: 184,
      icon: '📋',
      trend: { direction: 'up', percentage: 3.2 },
    },
    {
      id: 'appointments',
      title: 'Appointments',
      value: 52,
      icon: '📅',
      trend: { direction: 'down', percentage: 1.8 },
    },
    {
      id: 'recovery-rate',
      title: 'Recovery Rate',
      value: 94,
      icon: '💚',
      trend: { direction: 'up', percentage: 2.1 },
    },
  ];
}

export async function fetchPatientGrowth(): Promise<PatientGrowth[]> {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_LATENCY_MS));
  return [
    { month: 'Nov', patients: 2100 },
    { month: 'Dec', patients: 2280 },
    { month: 'Jan', patients: 2390 },
    { month: 'Feb', patients: 2520 },
    { month: 'Mar', patients: 2680 },
    { month: 'Apr', patients: 2847 },
  ];
}

export async function fetchAppointmentTrends(): Promise<AppointmentTrend[]> {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_LATENCY_MS));
  return [
    { month: 'Nov', appointments: 38 },
    { month: 'Dec', appointments: 42 },
    { month: 'Jan', appointments: 35 },
    { month: 'Feb', appointments: 48 },
    { month: 'Mar', appointments: 55 },
    { month: 'Apr', appointments: 52 },
  ];
}
