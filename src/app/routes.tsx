import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { RootErrorBoundary } from './ErrorBoundary';
import { Loader } from '@/components/Loader';

const RootLayout = lazy(() => import('./RootLayout'));
const LoginPage = lazy(() => import('@/modules/auth/pages/LoginPage'));
const AppLayout = lazy(() => import('./Layout'));
const DashboardPage = lazy(
  () => import('@/modules/dashboard/pages/DashboardPage'),
);
const AnalyticsPage = lazy(
  () => import('@/modules/analytics/pages/AnalyticsPage'),
);
const PatientsPage = lazy(
  () => import('@/modules/patients/pages/PatientsPage'),
);

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<Loader size="lg" centered />}>{children}</Suspense>
  );
}

export const router = createBrowserRouter([
  {
    element: (
      <SuspenseWrapper>
        <RootLayout />
      </SuspenseWrapper>
    ),
    errorElement: <RootErrorBoundary />,
    children: [
      {
        path: '/login',
        element: (
          <SuspenseWrapper>
            <LoginPage />
          </SuspenseWrapper>
        ),
      },
      {
        path: '/',
        element: (
          <SuspenseWrapper>
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          </SuspenseWrapper>
        ),
        children: [
          { index: true, element: <Navigate to="/dashboard" replace /> },
          {
            path: 'dashboard',
            element: (
              <SuspenseWrapper>
                <DashboardPage />
              </SuspenseWrapper>
            ),
          },
          {
            path: 'analytics',
            element: (
              <SuspenseWrapper>
                <AnalyticsPage />
              </SuspenseWrapper>
            ),
          },
          {
            path: 'patients',
            element: (
              <SuspenseWrapper>
                <PatientsPage />
              </SuspenseWrapper>
            ),
          },
        ],
      },
      {
        path: '*',
        element: <Navigate to="/dashboard" replace />,
      },
    ],
  },
]);
