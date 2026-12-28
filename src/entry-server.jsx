import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SettingsProvider } from './context/SettingsContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StickyMobileBar from './components/StickyMobileBar';
import FloatingContactWidget from './components/FloatingContactWidget';

import HomePage from './pages/HomePage';
import InvestorGuidePage from './pages/InvestorGuidePage';
import PropertiesPage from './pages/PropertiesPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import LocationsPage from './pages/LocationsPage';
import LocationDetailPage from './pages/LocationDetailPage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import BlogListPage from './pages/BlogListPage';
import BlogDetailPage from './pages/BlogDetailPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <AuthProvider>
        <SettingsProvider>
          <ThemeProvider>
            <div className="min-h-screen flex flex-col justify-between bg-ivory text-charcoal-800 font-sans selection:bg-gold-500 selection:text-white">
              <Navbar />
              <main className="flex-grow">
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
                </Routes>
              </main>
              <Footer />
              <StickyMobileBar onEnquireClick={() => {}} />
              <FloatingContactWidget onEnquireClick={() => {}} />
            </div>
          </ThemeProvider>
        </SettingsProvider>
      </AuthProvider>
    </StaticRouter>
  );
}
