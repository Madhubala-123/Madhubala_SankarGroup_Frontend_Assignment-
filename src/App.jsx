import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppStateProvider } from './context/AppStateContext';
import ScrollManager from './components/ScrollManager';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/ToastContainer';
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import LiveDashboardPage from './pages/LiveDashboardPage';
import PricingPage from './pages/PricingPage';
import GetStartedPage from './pages/GetStartedPage';
import ContactPage from './pages/ContactPage';

/**
 * Multi-page application shell with React Router DOM, shared plan/toast state,
 * scroll restoration, and reduced-motion accessibility configuration.
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppStateProvider>
        <BrowserRouter>
          <ScrollManager />
          <div className="flex min-h-screen flex-col bg-[#F8F7F2] text-[#18231D]">
            <Navbar />

            <main id="main-content" className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/features" element={<FeaturesPage />} />
                <Route path="/dashboard" element={<LiveDashboardPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/get-started" element={<GetStartedPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            <Footer />
            <ToastContainer />
          </div>
        </BrowserRouter>
      </AppStateProvider>
    </MotionConfig>
  );
}
