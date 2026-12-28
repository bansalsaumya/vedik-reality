import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Cookie, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import { getStoredConsent, openConsentBanner } from '../utils/analytics';

export default function PrivacyPolicyPage() {
  const [consentState, setConsentState] = useState('denied');

  useEffect(() => {
    setConsentState(getStoredConsent() || 'Not set (default denied)');
    const onUpdate = () => setConsentState(getStoredConsent() || 'Not set (default denied)');
    window.addEventListener('vedik:consent-updated', onUpdate);
    return () => window.removeEventListener('vedik:consent-updated', onUpdate);
  }, []);

  return (
    <div className="min-h-screen pt-28 pb-20 bg-ivory text-charcoal-800 font-sans">
      <SEO
        title="Privacy Policy | Vedik Realty"
        description="Read the Privacy Policy of Vedik Realty covering enquiry data collection, Google Analytics 4 usage, cookies, and your privacy preferences."
        keywords="Vedik Realty Privacy Policy, Cookie Preferences, Dharuhera Real Estate Privacy"
        url="https://vedikrealty.com/privacy-policy"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cream border border-borderlight text-xs font-bold text-gold-700 tracking-widest uppercase">
            <ShieldCheck className="w-3.5 h-3.5" /> Privacy &amp; Cookie Notice
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-800">
            Privacy Policy – Vedik Realty
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Last Updated: 28 December 2026
          </p>
          <p className="text-sm text-slate-700 leading-relaxed font-medium">
            Vedik Realty values your privacy. This Privacy Policy explains what information is collected when you visit{' '}
            <strong className="text-charcoal-900">https://vedikrealty.com/</strong> or submit a property enquiry, how that information is used, and how you can manage your analytics cookie preferences.
          </p>
        </div>

        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-borderlight bg-white shadow-sm space-y-8 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-charcoal-800">1. Business Contact Information</h2>
            <p>This website is operated by <strong className="text-charcoal-900">Vedik Realty</strong>, a real estate consultancy based in Dharuhera, Haryana:</p>
            <ul className="space-y-1.5 text-xs sm:text-sm pt-1">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                <span>First Floor, Anandam Awaas, SCO-02, Sector 19, Dharuhera, Haryana – 123106</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold-600 shrink-0" />
                <span>+91 90538 48222 | +91 97282 95353</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold-600 shrink-0" />
                <span>contact@vedikrealty.com / Vedikrealty@gmail.com</span>
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-charcoal-800">2. Information You Voluntarily Provide</h2>
            <p>
              When you submit an enquiry, callback request, or site visit form on our website, we collect the contact and requirement details you enter—such as your name, phone number, preferred project or location, and any optional message.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-charcoal-800">3. How Enquiry Data Is Used</h2>
            <p>We use the details you submit solely to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Respond to your residential plot or land enquiries.</li>
              <li>Share requested project details, plot sizes, and indicative pricing.</li>
              <li>Coordinate property site visits and follow-up calls via phone or WhatsApp.</li>
            </ul>
            <p>
              We do not sell your personal contact information to third parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-charcoal-800">4. Google Analytics 4 (GA4) &amp; Cookies</h2>
            <p>
              This website uses Google Analytics 4 (<code className="px-1.5 py-0.5 rounded bg-cream text-xs">G-HDQWN6SQQK</code>) to understand aggregate website traffic and user interactions (such as pages viewed, plot price explorer usage, and non-personal enquiry button clicks).
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong className="text-charcoal-900">Consent Default:</strong> Analytics cookie storage defaults to <strong className="text-charcoal-900">denied</strong> until you click Accept on the consent banner.</li>
              <li><strong className="text-charcoal-900">No Personal Data in Analytics:</strong> Customer names, phone numbers, email addresses, and enquiry messages are never transmitted to Google Analytics.</li>
              <li><strong className="text-charcoal-900">Preference Storage:</strong> Your consent choice (<code className="px-1.5 py-0.5 rounded bg-cream text-xs">granted</code> or <code className="px-1.5 py-0.5 rounded bg-cream text-xs">denied</code>) is stored locally in your browser via <code className="px-1.5 py-0.5 rounded bg-cream text-xs">localStorage</code>.</li>
            </ul>

            <div className="p-4 rounded-2xl bg-cream border border-borderlight flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Cookie className="w-5 h-5 text-gold-700 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-charcoal-800 uppercase tracking-wider">Your Current Analytics Preference</p>
                  <p className="text-xs text-slate-600 font-semibold mt-0.5 capitalize">
                    Status: <span className="text-charcoal-900 font-bold">{consentState}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={openConsentBanner}
                className="px-5 py-2.5 rounded-xl bg-charcoal-800 hover:bg-gold-500 text-white hover:text-charcoal-950 text-xs font-bold uppercase tracking-wider transition cursor-pointer"
              >
                Change Cookie Consent
              </button>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-charcoal-800">5. Your Privacy Rights</h2>
            <p>
              You may decline or withdraw analytics cookie consent at any time using the button above or the Cookie Preferences link in our footer. You may also contact us at{' '}
              <a href="mailto:contact@vedikrealty.com" className="font-bold text-gold-700 hover:underline">
                contact@vedikrealty.com
              </a>{' '}
              or{' '}
              <a href="tel:+919053848222" className="font-bold text-gold-700 hover:underline">
                +91 90538 48222
              </a>{' '}
              to request access to, correction of, or deletion of enquiry details you previously submitted.
            </p>
          </section>

          <div className="pt-4 border-t border-borderlight flex flex-wrap items-center justify-between gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
              <CheckCircle2 className="w-4 h-4" /> Transparent Data Practices
            </span>
            <Link to="/contact" className="font-bold text-gold-700 hover:underline">
              Contact Vedik Realty &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
