import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SphereDotsLoader } from '../components/common/SphereDotsLoader';

export const ProtectedRoute = ({ allowGuest = false }) => {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center nexa-app-bg">
        <SphereDotsLoader size="lg" text="Verifying session..." />
      </div>
    );
  }

  if (!isAuthenticated && !allowGuest) {
    return <Navigate to="/login" replace />;
  }

  // If user has not finished onboarding, route to onboarding flow
  if (user && !user.onboardingCompleted && window.location.pathname !== '/onboarding') {
    return <Navigate to="/onboarding" replace />;
  }

  return <Outlet />;
};

export const AdminRoute = () => {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center nexa-app-bg">
        <SphereDotsLoader size="lg" text="Authenticating admin portal..." />
      </div>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (user?.role !== 'admin') return <Navigate to="/chat" replace />;

  return <Outlet />;
};
