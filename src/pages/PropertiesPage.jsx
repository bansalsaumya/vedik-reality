import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, X, Calculator, ArrowRight, MapPin, CheckCircle2, ChevronDown, PhoneCall, MessageCircle, ShieldCheck } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { FALLBACK_PROPERTIES } from '../data/fallbackData';
import { AUTHORITATIVE_PROJECTS, PRICE_DISCLAIMER, formatINR, formatShortINR, getStartingBaseValue, getSizeRangeLabel } from '../data/propertiesData';
import SEO from '../components/SEO';
import { trackEvent } from '../utils/analytics';

function matchesPlotSizeFilter(prop, plotSizeParam) {
  if (!plotSizeParam) return true;
  const sizes = prop.plotSizes?.map((s) => s.sizeSqYd) || [];
  if (plotSizeParam.includes('-')) {
    const [minStr, maxStr] = plotSizeParam.split('-');
    const min = Number(minStr);
    const max = Number(maxStr);
    return sizes.some((sz) => sz >= min && sz <= max);
  }
  const exact = Number(plotSizeParam);
  if (!Number.isNaN(exact) && exact > 0) {
    return sizes.includes(exact);
  }
  return prop.bhk?.toLowerCase().includes(plotSizeParam.toLowerCase());
}

function matchesBudgetFilter(prop, budgetParam) {
  if (!budgetParam) return true;
  if (budgetParam.includes('-')) {
    const [minStr, maxStr] = budgetParam.split('-');
    const min = Number(minStr);
    const max = Number(maxStr);
    if (Number.isNaN(min) || Number.isNaN(max)) return true;
    if (Array.isArray(prop.plotSizes) && prop.plotSizes.length > 0) {
      return prop.plotSizes.some((s) => s.baseValue >= min && s.baseValue <= max);
    }
    const val = prop.price_numeric || 0;
    return val >= min && val <= max;
  }
  const cap = Number(budgetParam);
  if (Number.isNaN(cap) || cap <= 0) return true;
  if (Array.isArray(prop.plotSizes) && prop.plotSizes.length > 0) {
    return prop.plotSizes.some((s) => s.baseValue <= cap);
  }
  return (prop.price_numeric || 0) <= cap;
}

export default function PropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [apiExtras, setApiExtras] = useState([]);

  // Filters State
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [project, setProject] = useState(searchParams.get('project') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [type, setType] = useState(searchParams.get('type') || '');
  const [plotSize, setPlotSize] = useState(
    searchParams.get('plotSize') || searchParams.get('bhk') || ''
  );
  const [maxPrice, setMaxPrice] = useState(
    searchParams.get('budget') || searchParams.get('maxPrice') || ''
  );
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setProject(searchParams.get('project') || '');
    setLocation(searchParams.get('location') || '');
    setType(searchParams.get('type') || '');
    setPlotSize(searchParams.get('plotSize') || searchParams.get('bhk') || '');
    setMaxPrice(searchParams.get('budget') || searchParams.get('maxPrice') || '');
  }, [searchParams]);

  // Fetch any non-authoritative custom listings from API without overriding authoritative 4 projects
  useEffect(() => {
    const authSlugs = new Set(AUTHORITATIVE_PROJECTS.map((p) => p.slug));
    fetch('/api/properties?limit=50')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.properties)) {
          const extras = data.properties.filter(
            (p) => p.slug && !authSlugs.has(p.slug) && p.slug !== 'anandam-awaas-anandam-estate-dharuhera'
          );
          setApiExtras(extras);
        }
      })
      .catch(() => {});
  }, []);

  const allProperties = useMemo(
    () => [...FALLBACK_PROPERTIES, ...apiExtras],
    [apiExtras]
  );

  const filteredProperties = useMemo(() => {
    const qProject = searchParams.get('project') || '';
    const qLocation = searchParams.get('location') || '';
    const qType = searchParams.get('type') || '';
    const qPlotSize = searchParams.get('plotSize') || searchParams.get('bhk') || '';
    const qMaxPrice = searchParams.get('budget') || searchParams.get('maxPrice') || '';
    const qSearch = searchParams.get('search') || '';

    const list = allProperties.filter((p) => {
      if (qProject && p.slug !== qProject && p.name?.toLowerCase() !== qProject.toLowerCase()) {
        return false;
      }
      if (qLocation && !p.location?.toLowerCase().includes(qLocation.toLowerCase())) {
        return false;
      }
      if (qType && p.type?.toLowerCase() !== qType.toLowerCase()) {
        return false;
      }
      if (!matchesPlotSizeFilter(p, qPlotSize)) {
        return false;
      }
      if (!matchesBudgetFilter(p, qMaxPrice)) {
        return false;
      }
      if (qSearch) {
        const s = qSearch.toLowerCase();
        const match =
          p.title?.toLowerCase().includes(s) ||
          p.name?.toLowerCase().includes(s) ||
          p.description?.toLowerCase().includes(s) ||
          p.location?.toLowerCase().includes(s) ||
          p.address?.toLowerCase().includes(s);
        if (!match) return false;
      }
      return true;
    });

    if (sort === 'price_low') {
      return [...list].sort((a, b) => (a.price_numeric || 0) - (b.price_numeric || 0));
    }
    if (sort === 'price_high') {
      return [...list].sort((a, b) => (b.price_numeric || 0) - (a.price_numeric || 0));
    }
    return list;
  }, [allProperties, searchParams, sort]);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (project) params.append('project', project);
    if (location) params.append('location', location);
    if (type) params.append('type', type);
    if (plotSize) params.append('plotSize', plotSize);
    if (maxPrice) params.append('budget', maxPrice);

    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearch('');
    setProject('');
    setLocation('');
    setType('');
    setPlotSize('');
    setMaxPrice('');
    setSearchParams({});
  };

  const [openFaq, setOpenFaq] = useState(0);

  const dharuheraProjects = AUTHORITATIVE_PROJECTS.filter((p) => p.state === 'Haryana');
  const bhiwadiProjects = AUTHORITATIVE_PROJECTS.filter((p) => p.state === 'Rajasthan');

  const propertyFaqs = [
    {
      q: 'What residential plot sizes are available for sale in Dharuhera?',
      a: 'Confirmed residential plot sizes in Dharuhera range from 102 to 177 sq. yards in Anandam Awas (Sector 19), 125 and 141 sq. yards in Tulip City (Sector 3), and 150 to 519 sq. yards in Anandam Estate (Sector 24).'
    },
    {
      q: 'What are the indicative plot prices in Dharuhera?',
      a: 'Based on 28 December 2026 pricing, Anandam Awas (Sector 19) starts at ₹65,000 per sq. yd. (₹66.30 lakh base value for 102 sq. yd.), Tulip City (Sector 3) is ₹75,000 per sq. yd. (₹93.75 lakh for 125 sq. yd.), and Anandam Estate (Sector 24) ranges from ₹55,000 to ₹70,000 per sq. yd. (starting ₹1.05 crore for 150 sq. yd.). Final pricing, availability, and applicable charges are subject to confirmation.'
    },
    {
      q: 'Are DDJAY residential plots available in Dharuhera?',
      a: 'Yes, both Anandam Awas in Sector 19 and Tulip City in Sector 3 are DDJAY (Deen Dayal Jan Awas Yojna) residential plotted developments. Buyers should verify all project documents and current availability before booking.'
    },
    {
      q: 'Is Ekta Enclave located in Dharuhera or Bhiwadi?',
      a: 'Ekta Enclave is located in Bhiwadi, Rajasthan—not Dharuhera. It offers 70, 100, and 135 sq. yard residential plots at an indicative rate of ₹30,000 per sq. yd. (starting base price ₹21 lakh).'
    },
    {
      q: 'How can I compare plot budgets and schedule a site visit?',
      a: 'You can use the budget and plot-size filters above or the interactive Plot Price Explorer on our homepage to estimate base plot values, then contact Vedik Realty at +91 90538 48222 to arrange a guided site visit.'
    }
  ];

  return (
    <div className="min-h-screen pt-28 pb-20 bg-ivory text-charcoal-800 font-sans">
      <SEO
        title="Residential Plots for Sale in Dharuhera | Vedik Realty"
        description="Explore residential plots for sale in Dharuhera (Sector 3, 19 & 24) and Ekta Enclave in Bhiwadi. Compare DDJAY plot sizes, indicative prices and book site visits."
        keywords="Plots in Dharuhera, Residential plots in Dharuhera, Plots for sale in Dharuhera, Property dealer in Dharuhera, Property for sale in Dharuhera, DDJAY plots in Dharuhera, Plot prices in Dharuhera, Residential plots in Bhiwadi"
        url="https://vedikrealty.com/properties"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: propertyFaqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a
              }
            }))
          })
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-700 block mb-1">
              Residential Plot Portfolio &bull; Dharuhera &amp; Bhiwadi
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-800">
              Residential Plots for Sale in <span className="gold-gradient-text font-serif">Dharuhera</span>
            </h1>
            <p className="mt-1 text-base text-slate-600 font-semibold">
              DDJAY &amp; Plotted Townships in Sector 3, Sector 19 &amp; Sector 24 Dharuhera (Plus Ekta Enclave, Bhiwadi)
            </p>
            <p className="mt-3 text-sm text-slate-700 font-medium max-w-3xl leading-relaxed">
              Explore residential plots for sale in Dharuhera, Haryana—alongside Ekta Enclave in Bhiwadi, Rajasthan. Filter by project, sector, plot size, or total base budget, or compare size-wise rates below.
            </p>
          </div>

          <Link
            to="/#plot-price-explorer"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-charcoal-900 hover:bg-gold-500 text-white hover:text-charcoal-950 font-bold text-xs uppercase tracking-wider transition shadow-md"
          >
            <Calculator className="w-4 h-4" />
            <span>Compare Plot Prices</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Filter Toolbar & Controls */}
        <form onSubmit={handleFilterSubmit} className="glass-panel p-6 rounded-2xl border border-borderlight bg-white mb-10 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">

            {/* Keyword Search */}
            <div>
              <label htmlFor="prop-search" className="block text-[11px] font-bold text-gold-700 uppercase tracking-widest mb-1">Search Keywords</label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  id="prop-search"
                  type="text"
                  placeholder="Project, sector, plot..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-white border border-borderlight rounded-xl pl-10 pr-4 py-2.5 text-xs text-charcoal-800 focus:border-gold-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Project */}
            <div>
              <label htmlFor="prop-project" className="block text-[11px] font-bold text-gold-700 uppercase tracking-widest mb-1">Project</label>
              <select
                id="prop-project"
                aria-label="Project"
                value={project}
                onChange={(e) => setProject(e.target.value)}
                className="w-full bg-white border border-borderlight rounded-xl px-4 py-2.5 text-xs text-charcoal-800 focus:border-gold-500 focus:outline-none custom-select"
              >
                <option value="">All Projects</option>
                {AUTHORITATIVE_PROJECTS.map((proj) => (
                  <option key={proj.id} value={proj.slug}>
                    {proj.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div>
              <label htmlFor="prop-location" className="block text-[11px] font-bold text-gold-700 uppercase tracking-widest mb-1">Location</label>
              <select
                id="prop-location"
                aria-label="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-white border border-borderlight rounded-xl px-4 py-2.5 text-xs text-charcoal-800 focus:border-gold-500 focus:outline-none custom-select"
              >
                <option value="">All Locations</option>
                <option value="Sector 19">Sector 19, Dharuhera</option>
                <option value="Sector 24">Sector 24, Dharuhera</option>
                <option value="Sector 3">Sector 3, Dharuhera</option>
                <option value="Bhiwadi">Bhiwadi, Rajasthan</option>
              </select>
            </div>

            {/* Plot Size */}
            <div>
              <label htmlFor="prop-plot-size" className="block text-[11px] font-bold text-gold-700 uppercase tracking-widest mb-1">Plot Size (Sq.Yd)</label>
              <select
                id="prop-plot-size"
                aria-label="Plot Size"
                value={plotSize}
                onChange={(e) => setPlotSize(e.target.value)}
                className="w-full bg-white border border-borderlight rounded-xl px-4 py-2.5 text-xs text-charcoal-800 focus:border-gold-500 focus:outline-none custom-select"
              >
                <option value="">Any Plot Size</option>
                <option value="70-120">70 – 120 Sq. Yards</option>
                <option value="121-200">121 – 200 Sq. Yards</option>
                <option value="201-519">201 – 519 Sq. Yards</option>
              </select>
            </div>

            {/* Budget */}
            <div>
              <label htmlFor="prop-budget" className="block text-[11px] font-bold text-gold-700 uppercase tracking-widest mb-1">Budget Range</label>
              <select
                id="prop-budget"
                aria-label="Budget Range"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full bg-white border border-borderlight rounded-xl px-4 py-2.5 text-xs text-charcoal-800 focus:border-gold-500 focus:outline-none custom-select"
              >
                <option value="">Any Budget</option>
                <option value="2000000-3000000">₹20 – 30 Lakh</option>
                <option value="3000000-5000000">₹30 – 50 Lakh</option>
                <option value="5000000-7500000">₹50 – 75 Lakh</option>
                <option value="7500000-10000000">₹75 Lakh – ₹1 Crore</option>
                <option value="10000000-20000000">₹1 – 2 Crore</option>
                <option value="20000000-30000000">₹2 – 3 Crore</option>
              </select>
            </div>

          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-borderlight">
            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="gold-button px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer"
              >
                Apply Filters
              </button>
              {(search || project || location || type || plotSize || maxPrice) && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-cream hover:bg-sand border border-borderlight flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" /> Reset
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <label htmlFor="prop-sort" className="text-xs text-slate-500 font-semibold uppercase">Sort By:</label>
              <select
                id="prop-sort"
                aria-label="Sort Properties"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-white border border-borderlight rounded-xl px-3 py-1.5 text-xs text-charcoal-800 focus:border-gold-500 focus:outline-none custom-select"
              >
                <option value="newest">Featured Order</option>
                <option value="price_low">Base Value: Low to High</option>
                <option value="price_high">Base Value: High to Low</option>
              </select>
            </div>
          </div>
        </form>

        {/* Results Counter */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-xs text-slate-600 font-semibold uppercase tracking-wider">
            Showing <span className="text-gold-700 font-bold">{filteredProperties.length}</span> of {allProperties.length} Residential Plot Projects
          </p>
        </div>

        {/* Property Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-borderlight p-8 space-y-4">
            <h2 className="font-serif text-xl font-bold text-charcoal-800">No Matching Properties Found</h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
              No listed plots match your current filter selection. Reset filters to view all available Dharuhera and Bhiwadi residential plots, or contact Vedik Realty directly for current plot availability.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={clearFilters}
                className="gold-button px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Reset Filters
              </button>
              <Link
                to="/contact"
                className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-borderlight bg-cream hover:border-gold-500 text-charcoal-800 transition-colors"
              >
                Enquire for Plot Options
              </Link>
            </div>
          </div>
        )}

        {/* Structured SEO & Buyer Guide Content */}
        <div className="mt-16 space-y-12">

          {/* 1. Sector-Wise Comparison in Dharuhera */}
          <section className="glass-card p-6 sm:p-8 rounded-3xl border border-borderlight bg-white shadow-sm space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-700">Sector-Wise Overview</span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                Residential Plot Options Across Dharuhera Sectors
              </h2>
              <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
                Dharuhera offers planned residential plotted developments across Sector 19, Sector 24, and Sector 3 along the NH-48 corridor. Compare each sector below before shortlisting a site visit.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-borderlight">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-cream border-b border-borderlight text-charcoal-800 font-bold">
                    <th className="py-3.5 px-4">Sector / Location</th>
                    <th className="py-3.5 px-4">Project</th>
                    <th className="py-3.5 px-4">Plot Sizes (Sq. Yd.)</th>
                    <th className="py-3.5 px-4">Indicative Rate / Sq. Yd.</th>
                    <th className="py-3.5 px-4">Starting Base Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderlight">
                  {dharuheraProjects.map((proj) => {
                    const sectorSlug =
                      proj.slug === 'anandam-awaas-dharuhera'
                        ? '/locations/sector-19-dharuhera'
                        : proj.slug === 'anandam-estate-dharuhera'
                          ? '/locations/sector-24-dharuhera'
                          : '/locations/sector-3-dharuhera';
                    const startVal = getStartingBaseValue(proj);
                    const rateLabel =
                      proj.slug === 'anandam-estate-dharuhera'
                        ? '₹70,000 (150–194) / ₹55,000 (250–519)'
                        : formatINR(proj.plotSizes[0].ratePerSqYd);
                    return (
                      <tr key={proj.id} className="hover:bg-ivory/60 transition-colors">
                        <td className="py-3.5 px-4 font-semibold">
                          <Link to={sectorSlug} className="text-gold-700 hover:underline">
                            {proj.shortLocation}
                          </Link>
                        </td>
                        <td className="py-3.5 px-4 font-bold">
                          <Link to={`/properties/${proj.slug}`} className="text-charcoal-800 hover:text-gold-700">
                            {proj.name}
                          </Link>
                          {proj.scheme && <span className="ml-1.5 text-[11px] font-semibold text-gold-700">({proj.scheme})</span>}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">
                          {proj.plotSizes.map((s) => s.sizeSqYd).join(', ')}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-charcoal-800">{rateLabel}</td>
                        <td className="py-3.5 px-4 font-bold text-gold-700">
                          {formatINR(startVal)} ({formatShortINR(startVal)})
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Separate Bhiwadi Section */}
            {bhiwadiProjects.map((proj) => {
              const startVal = getStartingBaseValue(proj);
              return (
                <div key={proj.id} className="p-4 sm:p-5 rounded-2xl bg-cream border border-borderlight flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold-700">
                      Nearby Market • Bhiwadi, Rajasthan (Separate from Dharuhera)
                    </span>
                    <h3 className="font-serif text-lg font-bold text-charcoal-800">
                      <Link to={`/properties/${proj.slug}`} className="hover:text-gold-700 transition-colors">
                        {proj.name} — {proj.location}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-600">
                      Plot sizes: {getSizeRangeLabel(proj)} ({proj.plotSizes.map((s) => s.sizeSqYd).join(', ')} sq. yd.) at {formatINR(proj.plotSizes[0].ratePerSqYd)}/sq. yd. • Starting base price: <strong>{formatINR(startVal)} ({formatShortINR(startVal)})</strong>.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <Link to="/locations/bhiwadi" className="px-4 py-2 rounded-xl bg-white border border-borderlight text-xs font-bold text-charcoal-800 hover:border-gold-500">
                      Bhiwadi Location Guide
                    </Link>
                    <Link to={`/properties/${proj.slug}`} className="px-4 py-2 rounded-xl bg-charcoal-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-charcoal-950 transition">
                      View Ekta Enclave
                    </Link>
                  </div>
                </div>
              );
            })}

            <p className="text-xs text-slate-500 italic">{PRICE_DISCLAIMER}</p>
          </section>

          {/* 2. Budget-Wise Quick Filters & Connectivity */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-borderlight bg-white shadow-sm space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-700">Browse by Budget</span>
              <h2 className="font-serif text-2xl font-bold text-charcoal-800">
                Budget-Wise Residential Plot Options
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Select a total base plot value bracket to filter matching residential plots across Dharuhera and Bhiwadi:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                {[
                  { label: '₹20 – 30 Lakh', value: '2000000-3000000' },
                  { label: '₹30 – 50 Lakh', value: '3000000-5000000' },
                  { label: '₹50 – 75 Lakh', value: '5000000-7500000' },
                  { label: '₹75L – ₹1 Cr', value: '7500000-10000000' },
                  { label: '₹1 – 2 Crore', value: '10000000-20000000' },
                  { label: '₹2 – 3 Crore', value: '20000000-30000000' },
                ].map((b) => (
                  <Link
                    key={b.value}
                    to={`/properties?budget=${b.value}`}
                    className="px-3 py-2.5 rounded-xl bg-cream hover:bg-gold-500 hover:text-charcoal-950 border border-borderlight text-xs font-bold text-charcoal-800 text-center transition"
                  >
                    {b.label}
                  </Link>
                ))}
              </div>
              <div className="pt-2">
                <Link to="/#plot-price-explorer" className="text-xs font-bold text-gold-700 hover:underline inline-flex items-center gap-1">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Calculate exact plot value in Plot Price Explorer &rarr;</span>
                </Link>
              </div>
            </div>

            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-borderlight bg-white shadow-sm space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-700">Location &amp; Connectivity</span>
              <h2 className="font-serif text-2xl font-bold text-charcoal-800">
                Why Buyers Explore Plots in Dharuhera
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                {[
                  'Direct road connectivity via NH-48 (Delhi–Jaipur Highway) towards Gurugram and IMT Manesar',
                  'Access towards KMP (Western Peripheral) Expressway connecting wider Delhi NCR corridors',
                  'Proximity to Bhiwadi, Rewari, and Bawal industrial & employment hubs',
                  'Planned DDJAY and gated plotted townships in Sector 3, Sector 19, and Sector 24'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold">
                <Link to="/locations/nh48-dharuhera" className="text-gold-700 hover:underline">NH-48 Corridor Guide &rarr;</Link>
                <Link to="/blog/best-areas-to-buy-plots-in-dharuhera" className="text-gold-700 hover:underline">Best Sectors in Dharuhera &rarr;</Link>
              </div>
            </div>
          </section>

          {/* 3. Plot Buying Process & Consultation CTA */}
          <section className="glass-card p-6 sm:p-8 rounded-3xl border border-borderlight bg-white shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gold-700">Step-by-Step Guide</span>
                <h2 className="font-serif text-2xl font-bold text-charcoal-800">
                  Plot Buying Process &amp; Site Visit Assistance
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+919053848222"
                  onClick={() => trackEvent('call_click', { source: 'PropertiesPage Guide' })}
                  className="px-4 py-2.5 rounded-xl bg-charcoal-900 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 hover:bg-gold-500 hover:text-charcoal-950 transition"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call +91 90538 48222</span>
                </a>
                <a
                  href="https://wa.me/919053848222?text=Hi%20Vedik%20Realty%2C%20I%20would%20like%20to%20schedule%20a%20site%20visit%20for%20residential%20plots%20in%20Dharuhera."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'PropertiesPage Guide' })}
                  className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Book Site Visit</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { step: '01', title: 'Shortlist Sector & Size', desc: 'Compare Sector 19, Sector 24, Sector 3, or Bhiwadi plots based on your budget and size needs.' },
                { step: '02', title: 'Guided Site Visit', desc: 'Inspect road width, boundary demarcation, surroundings, and NH-48 travel time in person.' },
                { step: '03', title: 'Document Verification', desc: 'Review title deeds, approved layout, registry eligibility, and any applicable RERA records.' },
                { step: '04', title: 'Final Cost & Registry', desc: 'Confirm final price, stamp duty, applicable charges, and proceed with registry documentation.' }
              ].map((s) => (
                <div key={s.step} className="p-4 rounded-2xl bg-cream border border-borderlight space-y-1.5">
                  <span className="text-xs font-bold text-gold-700">STEP {s.step}</span>
                  <h3 className="font-serif text-base font-bold text-charcoal-800">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Expandable Buyer FAQs */}
          <section className="glass-card p-6 sm:p-8 rounded-3xl border border-borderlight bg-white shadow-sm space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-700">Buyer FAQs</span>
              <h2 className="font-serif text-2xl font-bold text-charcoal-800">
                Frequently Asked Questions About Plots in Dharuhera
              </h2>
            </div>

            <div className="space-y-3">
              {propertyFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="rounded-2xl border border-borderlight bg-ivory overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-serif text-sm sm:text-base font-bold text-charcoal-800">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-gold-700 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-borderlight/60 pt-3 bg-white">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

        </div>

      </div>
    </div>
  );
}
