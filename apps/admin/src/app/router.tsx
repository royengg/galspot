import { Navigate, Outlet, Route, Routes } from 'react-router-dom';

import { AppShell } from '../components/app-shell';
import { AuthGate } from '../components/auth-gate';
import { DashboardPage } from '../pages/dashboard-page';
import { ModerationPage } from '../pages/moderation-page';
import { UsersPage } from '../pages/users-page';
import { VerificationPage } from '../pages/verification-page';

function ProtectedLayout() {
  return (
    <AuthGate>
      <AppShell>
        <Outlet />
      </AppShell>
    </AuthGate>
  );
}

export function AppRouter() {
  return (
    <Routes>
      <Route element={<ProtectedLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/verification" element={<VerificationPage />} />
        <Route path="/moderation" element={<ModerationPage />} />
        <Route path="/users" element={<UsersPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
