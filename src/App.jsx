import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { trackPageView } from './utils/analytics';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StickyMobileBar from './components/StickyMobileBar';
import EnquiryModal from './components/EnquiryModal';
import FloatingContactWidget from './components/FloatingContactWidget';
import ConsentBanner from './components/ConsentBanner';

import ScrollToTop from './components/ScrollToTop';

import HomePage from './pages/HomePage';

// Route Code Splitting for Faster Initial Page Load
const PropertiesPage = lazy(() => import('./pages/PropertiesPage'));
const PropertyDetailPage = lazy(() => import('./pages/PropertyDetailPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const LocationsPage = lazy(() => import('./pages/LocationsPage'));
const LocationDetailPage = lazy(() => import('./pages/LocationDetailPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const InvestorGuidePage = lazy(() => import('./pages/InvestorGuidePage'));
const BlogListPage = lazy(() => import('./pages/BlogListPage'));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));

const PageLoader = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
    <div className="w-10 h-10 border-4 border-gold-200 border-t-gold-600 rounded-full animate-spin"></div>
    <span className="text-xs font-semibold uppercase tracking-widest text-charcoal-700">Loading Vedik Realty...</span>
  </div>
);

function AnalyticsTracker() {
  const location = useLocation();
  useEffect(() => {
    const timer = setTimeout(() => {
      trackPageView(location.pathname, location.search, document.title);
    }, 0);
    return () => clearTimeout(timer);
  }, [location.pathname, location.search]);
  return null;
}

export default function App() {
  const [globalModalOpen, setGlobalModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-ivory text-charcoal-800 font-sans selection:bg-gold-500 selection:text-white">
      <ScrollToTop />
      <AnalyticsTracker />

      <Navbar />

      <main className="flex-grow">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/invest-in-dharuhera" element={<InvestorGuidePage />} />
            <Route path="/investor-guide" element={<InvestorGuidePage />} />
            <Route path="/properties" element={<PropertiesPage />} />
            <Route path="/properties/:slugOrId" element={<PropertyDetailPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/locations/:slug" element={<LocationDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blogs" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/blogs/:slug" element={<BlogDetailPage />} />
            <Route path="/property-in-dharuhera-buyers-guide-2026" element={<BlogDetailPage />} />
            <Route path="/residential-plots-in-dharuhera-buyers-checklist" element={<BlogDetailPage />} />
            <Route path="/residential-plots-in-dharuhera" element={<BlogDetailPage />} />
            <Route path="/property-investment-in-dharuhera" element={<BlogDetailPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
            <Route
              path="*"
              element={
                <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16">
                  <h1 className="font-serif text-4xl font-bold text-charcoal-900 mb-3">404 – Page Not Found</h1>
                  <p className="text-charcoal-600 mb-6 max-w-md">
                    The page you are looking for does not exist or may have moved.
                  </p>
                  <a
                    href="/"
                    className="px-6 py-3 bg-charcoal-900 text-white text-sm font-semibold rounded-lg hover:bg-gold-600 transition-colors"
                  >
                    Return to Homepage
                  </a>
                </div>
              }
            />
          </Routes>
        </Suspense>
      </main>

      <Footer />

      {/* Mobile Sticky CTA Bar */}
      <StickyMobileBar onEnquireClick={() => setGlobalModalOpen(true)} />

      {/* Floating Quick WhatsApp & Call Widget */}
      <FloatingContactWidget onEnquireClick={() => setGlobalModalOpen(true)} />

      {/* Analytics Cookie Consent Banner */}
      <ConsentBanner />

      {/* Global Quick Enquiry Modal */}
      {globalModalOpen && (
        <EnquiryModal
          isOpen={globalModalOpen}
          onClose={() => setGlobalModalOpen(false)}
          source="Global Action Bar / Floating Contact Widget"
        />
      )}
    </div>
  );
}
