import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminRoute, ProtectedRoute } from './ProtectedRoute';
import { AppLayout } from '../components/layout/AppLayout';

// Pages
import { LandingPage } from '../features/landing/LandingPage';
import { FeaturesPage } from '../features/landing/FeaturesPage';
import { ModelsPage } from '../features/landing/ModelsPage';
import { HowItWorksPage } from '../features/landing/HowItWorksPage';
import { AboutPage } from '../features/landing/AboutPage';
import { NotFoundPage } from '../features/landing/NotFoundPage';
import { Login } from '../features/auth/Login';
import { Register } from '../features/auth/Register';
import { ForgotPassword } from '../features/auth/ForgotPassword';
import { OnboardingFlow } from '../features/onboarding/OnboardingFlow';
import { ChatScreen } from '../features/chat/ChatScreen';
import { MemoryPage } from '../features/memory/MemoryPage';
import { FilesPage } from '../features/files/FilesPage';
import { StoragePage } from '../features/storage/StoragePage';
import { UsagePage } from '../features/usage/UsagePage';
import { SettingsPage } from '../features/settings/SettingsPage';
import { ProfilePage } from '../features/settings/ProfilePage';
import { AdminDashboard } from '../features/admin/AdminDashboard';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Information Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/features" element={<FeaturesPage />} />
      <Route path="/models" element={<ModelsPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/about" element={<AboutPage />} />

      {/* Authentication Pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/onboarding" element={<OnboardingFlow />} />

      {/* Guest-Accessible Chat Route */}
      <Route element={<ProtectedRoute allowGuest={true} />}>
        <Route element={<AppLayout />}>
          <Route path="/chat" element={<ChatScreen />} />
        </Route>
      </Route>

      {/* Authenticated Only Workspace Pages */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/memory" element={<MemoryPage />} />
          <Route path="/storage" element={<StoragePage />} />
          <Route path="/files" element={<FilesPage />} />
          <Route path="/usage" element={<UsagePage />} />
          <Route path="/pricing" element={<Navigate to="/features" replace />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>
        </Route>
      </Route>

      {/* 404 Fallback */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
