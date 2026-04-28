import { Outlet } from 'react-router-dom';
import { AppProviders } from './providers/AppProviders';

export default function RootLayout() {
  return (
    <AppProviders>
      <Outlet />
    </AppProviders>
  );
}
