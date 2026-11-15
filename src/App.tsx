import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { CmsProvider, useCms } from './context/CmsContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { JourneyOverviewPage } from './pages/JourneyOverviewPage';
import { JourneyDayPage } from './pages/JourneyDayPage';
import { GalleryPage } from './pages/GalleryPage';
import { ProjectPage } from './pages/ProjectPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  const { loading, error, data } = useCms();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F5ED] flex items-center justify-center p-6">
        <div className="text-center space-y-2">
          <p className="font-serif text-2xl text-[#173D32]">
            People&apos;s Peace Foundation
          </p>
          <p className="text-xs uppercase tracking-widest text-[#344B37]/75">
            Loading Field Journal...
          </p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#F7F5ED] flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl border border-[#173D32]/15 max-w-md text-center space-y-3">
          <p className="font-serif text-2xl text-[#173D32]">
            Unable to Load Documentary
          </p>
          <p className="text-sm text-[#292D29]/75">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5ED]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CmsProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route
              path="/"
              element={
                <PublicLayout>
                  <HomePage />
                </PublicLayout>
              }
            />
            <Route
              path="/about"
              element={
                <PublicLayout>
                  <AboutPage />
                </PublicLayout>
              }
            />
            <Route
              path="/journey"
              element={
                <PublicLayout>
                  <JourneyOverviewPage />
                </PublicLayout>
              }
            />
            <Route
              path="/journey/:slug"
              element={
                <PublicLayout>
                  <JourneyDayPage />
                </PublicLayout>
              }
            />
            <Route
              path="/gallery"
              element={
                <PublicLayout>
                  <GalleryPage />
                </PublicLayout>
              }
            />
            <Route
              path="/project"
              element={
                <PublicLayout>
                  <ProjectPage />
                </PublicLayout>
              }
            />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </CmsProvider>
    </MotionConfig>
  );
}
