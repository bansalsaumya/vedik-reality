import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building, MapPin, Sparkles, ShieldCheck, ArrowRight, PhoneCall,
  TrendingUp, Award, ChevronRight, Star, ChevronDown, HelpCircle,
  MessageSquare
} from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import SearchFilterBar from '../components/SearchFilterBar';
import PropertyCard from '../components/PropertyCard';
import EnquiryModal from '../components/EnquiryModal';
import PlotPriceExplorer from '../components/PlotPriceExplorer';
import SEO from '../components/SEO';
import { trackEvent } from '../utils/analytics';
import { useSettings } from '../context/SettingsContext';

import {
  FALLBACK_PROPERTIES, FALLBACK_PROJECTS, FALLBACK_LOCATIONS,
  FALLBACK_SERVICES, FALLBACK_TESTIMONIALS
} from '../data/fallbackData';

export default function HomePage() {
  const { settings } = useSettings();
  const [featuredProperties, setFeaturedProperties] = useState(FALLBACK_PROPERTIES.slice(0, 3));
  const [latestProperties, setLatestProperties] = useState(FALLBACK_PROPERTIES);
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [locations, setLocations] = useState(FALLBACK_LOCATIONS);
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [propsRes, projRes, locRes, testRes] = await Promise.all([
          fetch('/api/properties?limit=10'),
          fetch('/api/projects?is_featured=1'),
          fetch('/api/locations'),
          fetch('/api/testimonials')
        ]);

        const propsData = await propsRes.json();
        const projData = await projRes.json();
        const locData = await locRes.json();
        const testData = await testRes.json();

        if (testData.testimonials && testData.testimonials.length >= FALLBACK_TESTIMONIALS.length) setTestimonials(testData.testimonials);
      } catch (err) {
        console.error('API load error, using fallbacks:', err);
      }
    };

    loadHomeData();
  }, []);

  const whyChooseUsPillars = [
    {
      title: 'Real Estate Agent in Dharuhera',
      desc: 'Transparent valuation, legal title verification, and structured guidance near Anandam Awaas & Sector 19.',
      icon: ShieldCheck
    },
    {
      title: 'Prime Dharuhera & Bhiwadi Locations',
      desc: 'Residential plots in Sector 3, Sector 19 & Sector 24 Dharuhera, plus Ekta Enclave in Bhiwadi.',
      icon: MapPin
    },
    {
      title: 'Hassle-Free Closing & Registry',
      desc: 'Complete documentation support, developer negotiation, and home loan assistance in Rewari District.',
      icon: TrendingUp
    }
  ];

  const faqs = [
    {
      q: "Where can I explore residential plots in Dharuhera, Haryana?",
      a: "Popular residential plotted developments in Dharuhera include Sector 19 & Sector 24 (Anandam Awaas & Anandam Estate), Sector 3 (Tulip City), and Bhiwadi–Alwar Highway (Ekta Enclave). Vedik Realty assists buyers with site visits, plot comparisons, and documentation guidance."
    },
    {
      q: "What plot sizes are available in Dharuhera through Vedik Realty?",
      a: "Available residential plot options vary by project—from 72 to 177 Sq. Yards in Anandam Awaas (Sector 19) and 88 to 141 Sq. Yards in Tulip City (Sector 3) to 150 to 519 Sq. Yards in Anandam Estate (Sector 24). Contact Vedik Realty at +91 90538 48222 for current availability and indicative pricing."
    },
    {
      q: "Why do Delhi NCR and Gurugram buyers consider Dharuhera for residential plots?",
      a: "Dharuhera is situated along NH-48 (Delhi–Jaipur Highway) with connectivity towards Gurugram, IMT Manesar, Bhiwadi, and Rewari, as well as access towards the KMP Expressway. Buyers explore it for planned plotted townships and long-term residential ownership."
    },
    {
      q: "What services does Vedik Realty provide in Dharuhera?",
      a: "Vedik Realty is a real estate consultancy located at First Floor, Anandam Awaas, SCO-02, Sector 19, Dharuhera, Haryana. Led by Deepak Lamba and Manish, we assist buyers with residential plots, site visits, price information, and registry documentation coordination."
    },
    {
      q: "What should buyers verify before purchasing a residential plot in Dharuhera?",
      a: "Buyers should independently verify property ownership and title deeds, applicable RERA/DTCP project approvals, approved township layout, plot dimensions and facing, registry eligibility, and total purchase cost before making any booking."
    }
  ];

  return (
    <div className="space-y-0 bg-ivory text-charcoal-800 font-sans">
      <SEO
        title="Plots & Land for Sale in Dharuhera | Vedik Realty"
        description="Explore verified residential plots and land for sale in Dharuhera, Haryana with Vedik Realty. Sector 3, 19 & 24 plots near NH-48. Call for site visits."
        keywords="Plots for Sale in Dharuhera, Land for Sale in Dharuhera, Residential Plots in Dharuhera, Property in Dharuhera, Property Dealer in Dharuhera, Real Estate Agent in Dharuhera, Freehold Plots Dharuhera, DDJAY Plots Dharuhera, MGH Anandam Sector 19, Tulip City Sector 3, Anandam Estate Sector 24"
        url="https://vedikrealty.com/"
      />

      {/* Homepage-only FAQPage Schema matching visible FAQs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map((faq) => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
              }
            }))
          })
        }}
      />
      
      {/* 1. HERO SLIDER */}
      <HeroSlider />

      {/* 2. FLOATING SEARCH FILTER BAR */}
      <section className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 mb-20">
        <SearchFilterBar />
      </section>

      {/* OUT-OF-STATE & DELHI NCR INVESTOR HUB BANNER */}
      <section className="py-12 bg-gradient-to-r from-charcoal-950 via-charcoal-900 to-charcoal-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-500/40 text-gold-400 text-xs font-bold uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5 text-gold-400" />
              <span>Out-of-State & Delhi NCR Investor Zone</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              Exploring Residential Plots in Dharuhera Near Gurugram & Delhi NCR?
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-300 leading-relaxed font-light">
              Explore residential plots and land options in Dharuhera along NH-48 with site visit support and documentation guidance.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              to="/invest-in-dharuhera"
              className="px-6 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-charcoal-950 font-bold rounded-xl shadow-lg transition duration-300 flex items-center space-x-2 text-xs uppercase tracking-wider"
            >
              <span>Explore Investor Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. PROPERTIES IN DHARUHERA SECTION */}
      <section className="py-16 sm:py-24 bg-ivory relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cream border border-borderlight text-xs font-bold text-gold-700 tracking-widest uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Curated Collection
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-800 tracking-tight">
                Properties in <span className="gold-gradient-text font-serif">Dharuhera</span>
              </h2>
              <p className="mt-3 text-sm text-slate-600 max-w-2xl font-medium leading-relaxed">
                Explore residential plots and residential land opportunities in Dharuhera, Haryana and Bhiwadi. Vedik Realty helps buyers compare plot sizes, indicative pricing, and schedule site visits.
              </p>
            </div>

            <Link
              to="/properties"
              className="mt-6 md:mt-0 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-700 hover:text-charcoal-800 transition-colors"
            >
              <span>View Properties &rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>

        </div>
      </section>

      {/* 4. WHY CHOOSE VEDIK REALITY */}
      <section className="py-20 bg-cream border-y border-borderlight relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-borderlight text-xs font-bold text-gold-700 tracking-widest uppercase mb-3 shadow-sm">
              <Award className="w-3.5 h-3.5" /> The Vedik Advantage
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-800 tracking-tight">
              Why Discerning Buyers Choose <br />
              <span className="gold-gradient-text font-serif">Vedik Reality</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUsPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="glass-card p-8 rounded-3xl border border-borderlight bg-white hover:border-gold-500 transition-all duration-300 shadow-md hover:shadow-xl space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-cream border border-borderlight flex items-center justify-center text-gold-700">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-charcoal-800">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. TOP DEVELOPER PROJECTS */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cream border border-borderlight text-xs font-bold text-gold-700 tracking-widest uppercase mb-3">
                <Building className="w-3.5 h-3.5" /> Flagship Developments
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-800">
                Exclusive <span className="gold-gradient-text font-serif">Developer Projects</span>
              </h2>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-4">
              <Link
                to="/properties"
                className="text-xs font-bold uppercase tracking-wider text-gold-700 hover:text-charcoal-800 transition-colors flex items-center gap-1"
              >
                <span>Property in Dharuhera</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-borderlight">|</span>
              <Link
                to="/projects"
                className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-charcoal-800 transition-colors flex items-center gap-1"
              >
                <span>All Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((proj) => (
              <div
                key={proj.id}
                className="group glass-card rounded-2xl overflow-hidden border border-borderlight bg-white hover:border-gold-500 transition-all duration-300 shadow-md"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-cream">
                  <img
                    src={proj.image || (proj.images && (typeof proj.images === 'string' ? JSON.parse(proj.images)[0] : proj.images[0])) || '/anandam/anandam-estate-logo.jpg'}
                    alt={proj.title || proj.name}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full ${proj.image?.includes('logo') || (proj.images && proj.images.includes('logo')) ? 'object-contain bg-white p-2' : 'object-cover group-hover:scale-105'} transition-transform duration-500`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gold-500 text-charcoal-950 shadow-md">
                    {proj.developer}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-xs text-gold-400 font-semibold block">{proj.price_starting}</span>
                    <h3 className="font-serif text-lg font-bold line-clamp-1">{proj.title}</h3>
                  </div>
                </div>

                <div className="p-5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{proj.location}</span>
                  </div>

                  <button
                    onClick={() => setEnquiryModalOpen(true)}
                    className="text-xs font-bold text-gold-700 hover:text-charcoal-800 uppercase tracking-wider flex items-center gap-1"
                  >
                    <span>Enquire</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4B. INTERACTIVE PLOT PRICE EXPLORER */}
      <PlotPriceExplorer />

      {/* 6. PRIME LOCATION CORRIDORS & PROJECTS */}
      <section className="py-20 bg-cream border-t border-borderlight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-borderlight text-xs font-bold text-gold-700 tracking-widest uppercase mb-3 shadow-sm">
              <MapPin className="w-3.5 h-3.5" /> Dharuhera, Haryana
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-800">
              Explore Prime Properties in <span className="gold-gradient-text font-serif">Dharuhera, Haryana</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 font-medium">
              Residential plots across Sector 19, Sector 24 &amp; Sector 3 in Dharuhera, and Ekta Enclave in Bhiwadi.
            </p>
            {/* Direct Project Links */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <Link
                to="/properties/anandam-awaas-dharuhera"
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-charcoal-800 border border-borderlight hover:border-gold-500 hover:text-gold-700 transition shadow-xs"
              >
                Anandam Awaas &rarr;
              </Link>
              <Link
                to="/properties/anandam-estate-dharuhera"
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-charcoal-800 border border-borderlight hover:border-gold-500 hover:text-gold-700 transition shadow-xs"
              >
                Anandam Estate &rarr;
              </Link>
              <Link
                to="/properties/tulip-city-sector-3-dharuhera"
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-charcoal-800 border border-borderlight hover:border-gold-500 hover:text-gold-700 transition shadow-xs"
              >
                Tulip City &rarr;
              </Link>
              <Link
                to="/properties/ekta-enclave-bhiwadi-alwar-highway"
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-charcoal-800 border border-borderlight hover:border-gold-500 hover:text-gold-700 transition shadow-xs"
              >
                Ekta Enclave &rarr;
              </Link>
              <Link
                to="/properties"
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-gold-500/10 text-gold-800 border border-gold-500/30 hover:bg-gold-500 hover:text-white transition shadow-xs"
              >
                View All Properties &rarr;
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {locations.map((loc) => (
              <Link
                key={loc.id}
                to={`/locations/${loc.slug}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] border border-borderlight shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={loc.image}
                  alt={`${loc.name} - Dharuhera, Haryana Real Estate`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[11px] text-gold-400 font-bold uppercase tracking-wider block mb-1">
                    {loc.badge || 'Residential Plots'}
                  </span>
                  <h3 className="font-serif text-xl font-bold group-hover:text-gold-400 transition-colors">
                    {loc.name}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-1 mt-1 font-normal">
                    {loc.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cream border border-borderlight text-xs font-bold text-gold-700 tracking-widest uppercase mb-3">
              <Star className="w-3.5 h-3.5" /> Client Experience
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-800">
              Trusted by <span className="gold-gradient-text font-serif">HNIs & NRIs</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="glass-card p-6 rounded-2xl border border-borderlight bg-white shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-gold-500 mb-4">
                    {[...Array(test.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-500" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed italic font-medium">
                    "{test.content}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-borderlight flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-sm font-bold text-charcoal-800">{test.client_name || test.name}</h3>
                    <p className="text-[11px] text-gold-700 font-semibold">{test.property_purchased || test.role}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">{test.location}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. DHARUHERA REAL ESTATE GUIDE & FAQ (SEO RANKING HUB) */}
      <section className="py-20 bg-white border-t border-borderlight relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cream border border-borderlight text-xs font-bold text-gold-700 tracking-widest uppercase mb-3 shadow-sm">
              <HelpCircle className="w-3.5 h-3.5" /> Buyer & Investor FAQ
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-800 tracking-tight">
              Dharuhera Property & Plot <span className="gold-gradient-text font-serif">Investment Guide</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 font-medium">
              Everything you need to know about buying freehold residential plots, commercial properties, and townships in Dharuhera, Haryana.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-borderlight bg-ivory/60 overflow-hidden transition-all duration-300 shadow-sm hover:border-gold-500/60"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <span className="font-serif text-sm sm:text-base font-bold text-charcoal-800 flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-cream border border-borderlight text-gold-700 text-xs flex items-center justify-center shrink-0 font-sans font-bold">
                        {idx + 1}
                      </span>
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-gold-700 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium border-t border-borderlight/60 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Top Search Corridors & Quick Links */}
          <div className="mt-14 pt-8 border-t border-borderlight text-center">
            <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">
              Explore Popular Search Corridors in Dharuhera (Haryana)
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                { label: 'Property in Dharuhera', link: '/properties' },
                { label: 'Plots in Sector 19 Dharuhera', link: '/locations/sector-19-dharuhera' },
                { label: 'Anandam Awaas Plots (72-177 Sq.Yd)', link: '/properties/anandam-awaas-dharuhera' },
                { label: 'Tulip City Plots Sector 3 (88-141 Sq.Yd)', link: '/properties/tulip-city-sector-3-dharuhera' },
                { label: 'Ekta Enclave Plots (Bhiwadi–Alwar Hwy)', link: '/properties/ekta-enclave-bhiwadi-alwar-highway' },
                { label: 'Anandam Estate Sector 24 Plots', link: '/properties/anandam-estate-dharuhera' },
                { label: 'NH-48 Dharuhera Corridor', link: '/locations/nh48-dharuhera' },
                { label: 'Delhi NCR Investor Guide', link: '/invest-in-dharuhera' },
                { label: 'Property Dealer in Dharuhera', link: '/contact' }
              ].map((corridor, i) => (
                <Link
                  key={i}
                  to={corridor.link}
                  className="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-cream border border-borderlight text-charcoal-800 hover:border-gold-500 hover:text-gold-700 transition-colors shadow-2xs"
                >
                  {corridor.label}
                </Link>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 9. BOTTOM CTA */}
      <section className="py-20 bg-cream border-t border-borderlight relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-800">
            Looking for a Property in <span className="gold-gradient-text font-serif">Dharuhera?</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-700 max-w-2xl mx-auto font-medium">
            Talk to Vedik Realty for genuine property enquiries.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/919053848222?text=Hi%20Vedik%20Realty,%20I%20am%20looking%20for%20property%20in%20Dharuhera.%20Please%20guide%20me."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'HomePage Bottom CTA' })}
              className="px-8 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg transition-all duration-300"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href="tel:+919053848222"
              onClick={() => trackEvent('call_click', { source: 'HomePage Bottom CTA' })}
              className="gold-button px-8 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </section>

      {/* Global Enquiry Modal */}
      {enquiryModalOpen && (
        <EnquiryModal
          isOpen={enquiryModalOpen}
          onClose={() => setEnquiryModalOpen(false)}
          source="Homepage Hero & CTA"
        />
      )}

    </div>
  );
}
