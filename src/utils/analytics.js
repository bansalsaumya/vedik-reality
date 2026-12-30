/**
 * Google Analytics 4 (GA4) analytics dispatcher for Vedik Realty.
 * - Uses official Measurement ID: G-HDQWN6SQQK
 * - Respects Consent Mode v2 (analytics_storage defaults to 'denied')
 * - Excludes all /admin routes from tracking
 * - Strips any PII keys so names, phones, emails, or messages are never sent
 * - Deduplicates React Router page_view events
 */

export const GA4_MEASUREMENT_ID = 'G-HDQWN6SQQK';
export const CONSENT_STORAGE_KEY = 'vedik_analytics_consent';

const PII_KEYS = new Set([
  'name',
  'full_name',
  'fullname',
  'phone',
  'mobile',
  'telephone',
  'email',
  'message',
  'note',
  'notes',
  'address',
  'customer_name',
  'customer_phone',
  'customer_email',
]);

let lastTrackedPath = '';

export function isStagingHost() {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname || '';
  return (
    host.endsWith('.netlify.app') ||
    host.endsWith('.vercel.app') ||
    host === 'localhost' ||
    host === '127.0.0.1'
  );
}

export function isAdminRoute(pathname) {
  const path =
    typeof pathname === 'string'
      ? pathname
      : typeof window !== 'undefined'
        ? window.location.pathname
        : '';
  return path.startsWith('/admin');
}

export function getStoredConsent() {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return val === 'granted' || val === 'denied' ? val : null;
  } catch {
    return null;
  }
}

export function updateAnalyticsConsent(choice) {
  if (typeof window === 'undefined') return;
  const status = choice === 'granted' ? 'granted' : 'denied';
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignore storage errors in private browsing
  }

  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: status,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }

  window.dispatchEvent(new CustomEvent('vedik:consent-updated', { detail: status }));
}

export function openConsentBanner() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('vedik:open-consent'));
}

function sanitizeParams(params = {}) {
  const clean = {};
  for (const [key, value] of Object.entries(params)) {
    if (PII_KEYS.has(key.toLowerCase())) continue;
    if (value !== undefined && value !== null && value !== '') {
      clean[key] = value;
    }
  }
  return clean;
}

export function trackPageView(pathname, search = '', title) {
  if (typeof window === 'undefined') return;
  if (isAdminRoute(pathname) || isStagingHost()) return;

  const fullPath = `${pathname || '/'}${search || ''}`;
  if (lastTrackedPath === fullPath) return;
  lastTrackedPath = fullPath;

  const pageParams = {
    page_path: fullPath,
    page_location: `${window.location.origin}${fullPath}`,
    page_title: title || (typeof document !== 'undefined' ? document.title : ''),
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', pageParams);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: 'page_view', ...pageParams });
  }
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  if (isAdminRoute() || isStagingHost()) return;

  const safeParams = sanitizeParams(params);

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, safeParams);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...safeParams });
  }
}
