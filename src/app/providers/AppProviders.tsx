import type { ReactNode } from 'react';
import { AuthProvider } from '@/modules/auth/context/AuthContext';
import { PatientProvider } from '@/modules/patients/context/PatientContext';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <AuthProvider>
      <PatientProvider>{children}</PatientProvider>
    </AuthProvider>
  );
}
