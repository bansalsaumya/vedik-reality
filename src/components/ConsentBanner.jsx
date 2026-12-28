import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cookie, X } from 'lucide-react';
import { getStoredConsent, isAdminRoute, updateAnalyticsConsent } from '../utils/analytics';

export default function ConsentBanner() {
  const location = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isAdminRoute(location.pathname)) {
      setVisible(false);
      return;
    }
    const stored = getStoredConsent();
    if (!stored) {
      setVisible(true);
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleOpen = () => {
      if (!isAdminRoute()) setVisible(true);
    };
    window.addEventListener('vedik:open-consent', handleOpen);
    return () => window.removeEventListener('vedik:open-consent', handleOpen);
  }, []);

  if (!visible || isAdminRoute(location.pathname)) return null;

  const handleChoice = (choice) => {
    updateAnalyticsConsent(choice);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Analytics Cookie Consent"
      className="fixed bottom-20 lg:bottom-6 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-40 bg-charcoal-950/95 backdrop-blur-md text-white border border-gold-500/40 rounded-2xl p-4 sm:p-5 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider">
          <Cookie className="w-4 h-4 shrink-0" />
          <span>Cookie Preferences</span>
        </div>
        <button
          type="button"
          onClick={() => handleChoice('denied')}
          aria-label="Reject and close cookie banner"
          className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="mt-2 text-xs text-slate-200 leading-relaxed">
        We use Google Analytics 4 cookies only with your permission to understand site traffic. Analytics storage is{' '}
        <strong className="text-white">denied by default</strong>. See our{' '}
        <Link to="/privacy-policy" className="text-gold-400 underline hover:text-gold-300 font-semibold">
          Privacy Policy
        </Link>
        .
      </p>

      <div className="mt-3.5 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleChoice('granted')}
          className="flex-1 py-2 px-3 rounded-xl gold-button text-xs font-bold uppercase tracking-wider cursor-pointer"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => handleChoice('denied')}
          className="flex-1 py-2 px-3 rounded-xl bg-charcoal-800 hover:bg-charcoal-700 text-slate-200 border border-slate-700 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
        >
          Reject
        </button>
      </div>
    </div>
  );
}
