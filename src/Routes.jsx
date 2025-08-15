import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import Login from './pages/login';
import Dashboard from './pages/dashboard';
import UserProfileSettings from './pages/user-profile-settings';
import NewScanSetup from './pages/new-scan-setup';
import ScanResultsReports from './pages/scan-results-reports';
import ScanHistory from './pages/scan-history';
import SignupPage from './pages/signup';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <RouterRoutes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/user-profile-settings" element={<UserProfileSettings />} />
          <Route path="/new-scan-setup" element={<NewScanSetup />} />
          <Route path="/scan-results-reports" element={<ScanResultsReports />} />
          <Route path="/scan-history" element={<ScanHistory />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="*" element={<NotFound />} />
        </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;