export interface SummaryCard {
  id: string;
  title: string;
  value: number;
  icon: string;
  trend?: {
    direction: 'up' | 'down';
    percentage: number;
  };
}

export interface AppointmentTrend {
  month: string;
  appointments: number;
}

export interface PatientGrowth {
  month: string;
  patients: number;
}
