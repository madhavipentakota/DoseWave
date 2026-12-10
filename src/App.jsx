import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import ToastNotification from './components/ToastNotification';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';

import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import OnboardingPage from './pages/OnboardingPage';
import DashboardOverview from './pages/DashboardOverview';
import MyMedicationsPage from './pages/MyMedicationsPage';
import MedicationDetailPage from './pages/MedicationDetailPage';
import AddMedicationPage from './pages/AddMedicationPage';
import MedicationVerificationPage from './pages/MedicationVerificationPage';
import InteractionCheckerPage from './pages/InteractionCheckerPage';
import MedicationSchedulePage from './pages/MedicationSchedulePage';
import SafetyAlertsPage from './pages/SafetyAlertsPage';
import AIAssistantPage from './pages/AIAssistantPage';
import NearbyHealthcarePage from './pages/NearbyHealthcarePage';
import ProfileSettingsPage from './pages/ProfileSettingsPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter>
          <AnimatePresence mode="wait">
            <Routes>
              {/* Public Experience */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<LandingPage />} />
              </Route>

              {/* Auth & Onboarding */}
              <Route path="/login" element={<AuthPage key="login" defaultMode="login" />} />
              <Route path="/signup" element={<AuthPage key="signup" defaultMode="signup" />} />
              <Route path="/onboarding" element={<OnboardingPage />} />

              {/* Authenticated Patient Dashboard */}
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<DashboardOverview />} />
                <Route path="medications" element={<MyMedicationsPage />} />
                <Route path="medications/:id" element={<MedicationDetailPage />} />
                <Route path="add-medication" element={<AddMedicationPage />} />
                <Route path="verification" element={<MedicationVerificationPage />} />
                <Route path="interactions" element={<InteractionCheckerPage />} />
                <Route path="schedule" element={<MedicationSchedulePage />} />
                <Route path="alerts" element={<SafetyAlertsPage />} />
                <Route path="assistant" element={<AIAssistantPage />} />
                <Route path="nearby" element={<NearbyHealthcarePage />} />
                <Route
                  path="profile"
                  element={<ProfileSettingsPage key="profile" defaultSection="profile" />}
                />
                <Route
                  path="settings"
                  element={<ProfileSettingsPage key="settings" defaultSection="notifications" />}
                />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
          <ToastNotification />
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  );
}
