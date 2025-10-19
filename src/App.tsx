import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import LoginPage from './components/auth/LoginPage';
import Layout from './components/layout/Layout';
import DashboardHome from './pages/DashboardHome';
import './App.css';

// Lazy load heavy components
const WeighingOperations = React.lazy(() => import('./pages/WeighingOperations'));
const VehicleManagement = React.lazy(() => import('./pages/VehicleManagement'));
const Reports = React.lazy(() => import('./pages/Reports'));
const UserManagement = React.lazy(() => import('./pages/UserManagement'));
const TransactionHistory = React.lazy(() => import('./pages/TransactionHistory'));
const Documents = React.lazy(() => import('./pages/Documents'));

// Loading component
const LoadingSpinner: React.FC = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '50vh',
    flexDirection: 'column',
    gap: '1rem'
  }}>
    <div style={{
      width: '40px',
      height: '40px',
      border: '4px solid #f3f4f6',
      borderTop: '4px solid #3b82f6',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }}></div>
    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Loading...</p>
  </div>
);

const ProtectedRoute: React.FC<{ children: React.ReactNode; adminOnly?: boolean }> = ({ 
  children, 
  adminOnly = false 
}) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user?.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const { isAuthenticated, login, isLoading, error } = useAuth();

  return (
    <Routes>
      <Route 
        path="/login" 
        element={
          !isAuthenticated ? (
            <LoginPage 
              onLogin={login}
              isLoading={isLoading}
              error={error}
            />
          ) : (
            <Navigate to="/dashboard" replace />
          )
        } 
      />
      <Route 
        path="/" 
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardHome />} />
        <Route 
          path="weighing" 
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <WeighingOperations />
            </Suspense>
          } 
        />
        <Route 
          path="vehicles" 
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <VehicleManagement />
            </Suspense>
          } 
        />
        <Route 
          path="reports" 
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <Reports />
            </Suspense>
          } 
        />
        <Route 
          path="history" 
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <TransactionHistory />
            </Suspense>
          } 
        />
        <Route 
          path="documents" 
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <Documents />
            </Suspense>
          } 
        />
        <Route 
          path="users" 
          element={
            <ProtectedRoute adminOnly>
              <Suspense fallback={<LoadingSpinner />}>
                <UserManagement />
              </Suspense>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="settings" 
          element={
            <ProtectedRoute adminOnly>
              <div>Settings Page (Admin Only)</div>
            </ProtectedRoute>
          } 
        />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
};

export default App;
