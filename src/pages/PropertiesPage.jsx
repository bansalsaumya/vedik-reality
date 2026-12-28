import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, X, Calculator, ArrowRight } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { FALLBACK_PROPERTIES } from '../data/fallbackData';
import { AUTHORITATIVE_PROJECTS } from '../data/propertiesData';
import SEO from '../components/SEO';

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

  return (
    <div className="min-h-screen pt-28 pb-20 bg-ivory text-charcoal-800 font-sans">
      <SEO
        title="Plots for Sale in Dharuhera | Residential Land & Plots | Vedik Realty"
        description="Explore plots for sale in Dharuhera and Bhiwadi with Vedik Realty. Compare residential plots in Sector 3, Sector 19, Sector 24 and Ekta Enclave."
        keywords="Plots for sale in Dharuhera, Residential plots in Dharuhera, Land for sale in Dharuhera, Plot in Dharuhera, Anandam Awaas Dharuhera, Anandam Estate Sector 24, Tulip City Sector 3, Ekta Enclave Bhiwadi"
        url="https://vedikrealty.com/properties"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-700 block mb-1">
              Residential Plot Portfolio &bull; Dharuhera &amp; Bhiwadi
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-800">
              Plots for Sale in <span className="gold-gradient-text font-serif">Dharuhera</span>
            </h1>
            <p className="mt-1 text-base text-slate-600 font-semibold">
              Residential Plots &amp; Land in Sector 3, Sector 19, Sector 24 &amp; Bhiwadi
            </p>
            <p className="mt-3 text-sm text-slate-700 font-medium max-w-3xl leading-relaxed">
              Explore residential plots and land for sale in Dharuhera, Haryana and Ekta Enclave in Bhiwadi, Rajasthan. Filter by project, sector, plot size, or total base budget.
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

      </div>
    </div>
  );
}
