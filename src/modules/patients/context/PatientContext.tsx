import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react';
import type { Patient, ViewMode } from '@/types';
import { fetchPatients } from '@/services/api';

interface PatientContextValue {
  patients: Patient[];
  loading: boolean;
  error: string | null;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  refresh: () => void;
}

const PatientContext = createContext<PatientContextValue | null>(null);

export function PatientProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>(
    () => (localStorage.getItem('patientViewMode') as ViewMode) || 'grid',
  );

  const persistViewMode = useCallback((mode: ViewMode) => {
    setViewMode(mode);
    localStorage.setItem('patientViewMode', mode);
  }, []);

  const loadPatients = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPatients();
      setPatients(data);
    } catch {
      setError('Failed to load patients. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPatients();
  }, [loadPatients]);

  const value = useMemo(
    () => ({
      patients,
      loading,
      error,
      viewMode,
      setViewMode: persistViewMode,
      refresh: loadPatients,
    }),
    [patients, loading, error, viewMode, persistViewMode, loadPatients],
  );

  return (
    <PatientContext.Provider value={value}>{children}</PatientContext.Provider>
  );
}

export function usePatients(): PatientContextValue {
  const context = useContext(PatientContext);
  if (!context) {
    throw new Error('usePatients must be used within a PatientProvider');
  }
  return context;
}
