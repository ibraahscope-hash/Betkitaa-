import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FollowProvider } from './context/FollowContext';
import { AdminProvider, useAdmin } from './context/AdminContext';
import { TipsterProvider, useTipster } from './context/TipsterContext';
import { PaymentProvider } from './context/PaymentContext';
import { AdminDashboard } from './pages/Admin/Dashboard';
import { AdminTipsters } from './pages/Admin/Tipsters';
import { AdminTipsterDetail } from './pages/Admin/TipsterDetail';
import { AdminBetslips } from './pages/Admin/Betslips';
import { AdminBetslipForm } from './pages/Admin/BetslipForm';
import { AdminUsers } from './pages/Admin/Users';
import { AdminSettings } from './pages/Admin/Settings';
import { AdminLogin } from './pages/Admin/Login';
import { AdminGate } from './pages/AdminGate';
import { TipsterLogin } from './pages/TipsterAdmin/Login';
import { AppShell } from './components/Layout/AppShell';
// Pages
import { Splash } from './pages/Splash';
import { SignIn } from './pages/SignIn';
import { SignUp } from './pages/SignUp';
import { Home } from './pages/Home';
import { Tipsters } from './pages/Tipsters';
import { Profile } from './pages/Profile';
import { Betslips } from './pages/Betslips';
import { BetslipDetail } from './pages/BetslipDetail';
import { TipsterDetail } from './pages/TipsterDetail';
// Lazy load Tipster Admin pages to avoid massive imports, or just import them if they exist (we will create them)
import { TipsterAdminDashboard } from './pages/TipsterAdmin/Dashboard';
import { TipsterAdminSlips } from './pages/TipsterAdmin/Slips';
import { TipsterAdminSlipForm } from './pages/TipsterAdmin/SlipForm';
import { TipsterAdminResults } from './pages/TipsterAdmin/Results';
import { TipsterAdminFollowers } from './pages/TipsterAdmin/Followers';
import { TipsterAdminProfile } from './pages/TipsterAdmin/Profile';
import { AdminAdmins } from './pages/Admin/Admins';
function ProtectedRoute({ children }: {children: React.ReactNode;}) {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;
  // Send unauthenticated users through splash first, then to sign up (with sign in link at bottom)
  if (!user) {
    const seenSplash = sessionStorage.getItem('betkitaa_splash_seen');
    if (!seenSplash) return <Navigate to="/splash" replace />;
    return <Navigate to="/signup" replace />;
  }
  return <>{children}</>;
}
function OwnerRoute({ children }: {children: React.ReactNode;}) {
  const { isAdminLoggedIn } = useAdmin();
  if (!isAdminLoggedIn) {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
}

function TipsterAdminRoute({ children }: {children: React.ReactNode;}) {
  const { isTipsterLoggedIn } = useTipster();
  if (!isTipsterLoggedIn) {
    return <Navigate to="/tipster-admin/login" replace />;
  }
  return <>{children}</>;
}
function AppRoutes() {
  return (
    <AppShell>
      <Routes>
        <Route path="/splash" element={<Splash />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* User Routes */}
        <Route
          path="/"
          element={
          <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } />
        
        <Route
          path="/betslips"
          element={
          <ProtectedRoute>
              <Betslips />
            </ProtectedRoute>
          } />
        
        <Route
          path="/betslips/:id"
          element={
          <ProtectedRoute>
              <BetslipDetail />
            </ProtectedRoute>
          } />
        
        <Route
          path="/tipsters"
          element={
          <ProtectedRoute>
              <Tipsters />
            </ProtectedRoute>
          } />
        
        <Route
          path="/tipsters/:id"
          element={
          <ProtectedRoute>
              <TipsterDetail />
            </ProtectedRoute>
          } />
        
        <Route
          path="/profile"
          element={
          <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
        

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/tipster-admin/login" element={<TipsterLogin />} />

        {/* Admin Owner Routes */}
        <Route
          path="/admin-gate"
          element={
          <ProtectedRoute>
              <AdminGate />
            </ProtectedRoute>
          } />
        
        <Route
          path="/admin"
          element={
          <OwnerRoute>
              <AdminDashboard />
            </OwnerRoute>
          } />
        
        <Route
          path="/admin/admins"
          element={
          <OwnerRoute>
              <AdminAdmins />
            </OwnerRoute>
          } />
        
        <Route
          path="/admin/tipsters"
          element={
          <OwnerRoute>
              <AdminTipsters />
            </OwnerRoute>
          } />
        
        <Route
          path="/admin/tipsters/:id"
          element={
          <OwnerRoute>
              <AdminTipsterDetail />
            </OwnerRoute>
          } />
        
        <Route
          path="/admin/betslips"
          element={
          <OwnerRoute>
              <AdminBetslips />
            </OwnerRoute>
          } />
        
        <Route
          path="/admin/betslips/new"
          element={
          <OwnerRoute>
              <AdminBetslipForm />
            </OwnerRoute>
          } />
        
        <Route
          path="/admin/betslips/:id/edit"
          element={
          <OwnerRoute>
              <AdminBetslipForm />
            </OwnerRoute>
          } />
        
        <Route
          path="/admin/users"
          element={
          <OwnerRoute>
              <AdminUsers />
            </OwnerRoute>
          } />
        
        <Route
          path="/admin/settings"
          element={
          <OwnerRoute>
              <AdminSettings />
            </OwnerRoute>
          } />
        

        {/* Tipster Admin Routes */}
        <Route
          path="/tipster-admin"
          element={
          <TipsterAdminRoute>
              <TipsterAdminDashboard />
            </TipsterAdminRoute>
          } />
        
        <Route
          path="/tipster-admin/slips"
          element={
          <TipsterAdminRoute>
              <TipsterAdminSlips />
            </TipsterAdminRoute>
          } />
        
        <Route
          path="/tipster-admin/slips/new"
          element={
          <TipsterAdminRoute>
              <TipsterAdminSlipForm />
            </TipsterAdminRoute>
          } />
        
        <Route
          path="/tipster-admin/slips/:id/edit"
          element={
          <TipsterAdminRoute>
              <TipsterAdminSlipForm />
            </TipsterAdminRoute>
          } />
        
        <Route
          path="/tipster-admin/results"
          element={
          <TipsterAdminRoute>
              <TipsterAdminResults />
            </TipsterAdminRoute>
          } />
        
        <Route
          path="/tipster-admin/followers"
          element={
          <TipsterAdminRoute>
              <TipsterAdminFollowers />
            </TipsterAdminRoute>
          } />
        
        <Route
          path="/tipster-admin/profile"
          element={
          <TipsterAdminRoute>
              <TipsterAdminProfile />
            </TipsterAdminRoute>
          } />
        

        <Route path="*" element={<Navigate to="/splash" replace />} />
      </Routes>
    </AppShell>);

}
export function App() {
  return (
    <AuthProvider>
      <AdminProvider>
        <TipsterProvider>
          <FollowProvider>
            <PaymentProvider>
              <BrowserRouter>
                <AppRoutes />
                <Toaster position="top-center" theme="dark" richColors />
              </BrowserRouter>
            </PaymentProvider>
          </FollowProvider>
        </TipsterProvider>
      </AdminProvider>
    </AuthProvider>
  );
}
