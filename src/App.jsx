import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './layouts/AppShell';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Dashboard from './pages/Dashboard';
import SpeedTestPage from './pages/SpeedTestPage';
import TestResultPage from './pages/TestResultPage';
import MyNetworkPage from './pages/MyNetworkPage';
import IspComparePage from './pages/IspComparePage';
import HomeAnalysisPage from './pages/HomeAnalysisPage';
import AreaAnalysisPage from './pages/AreaAnalysisPage';
import HistoryPage from './pages/HistoryPage';
import AnalyticsPage from './pages/AnalyticsPage';
import RecommendationsPage from './pages/RecommendationsPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Marketing & Auth Pages */}
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected SaaS App Shell Routes */}
        <Route element={<AppShell connected={true} />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/speed-test" element={<SpeedTestPage />} />
          <Route path="/test-result/:id" element={<TestResultPage />} />
          <Route path="/my-network" element={<MyNetworkPage />} />
          <Route path="/isp-compare" element={<IspComparePage />} />
          <Route path="/home-analysis" element={<HomeAnalysisPage />} />
          <Route path="/area-analysis" element={<AreaAnalysisPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/recommendations" element={<RecommendationsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
