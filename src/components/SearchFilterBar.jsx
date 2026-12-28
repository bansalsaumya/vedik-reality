import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Building, DollarSign, Maximize2 } from 'lucide-react';
import { AUTHORITATIVE_PROJECTS } from '../data/propertiesData';

export default function SearchFilterBar({ className = "" }) {
  const navigate = useNavigate();
  const [project, setProject] = useState('');
  const [location, setLocation] = useState('');
  const [plotSize, setPlotSize] = useState('');
  const [budget, setBudget] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (project) params.append('project', project);
    if (location) params.append('location', location);
    if (plotSize) params.append('plotSize', plotSize);
    if (budget) params.append('budget', budget);

    navigate(`/properties?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className={`glass-panel p-4 md:p-6 rounded-2xl border border-borderlight shadow-xl bg-white/95 ${className}`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4 items-end">

        {/* Project Filter */}
        <div>
          <label htmlFor="filter-project" className="block text-[11px] font-bold text-gold-700 uppercase tracking-widest mb-1.5 flex items-center gap-1">
            <Building className="w-3.5 h-3.5 text-gold-600" /> Project
          </label>
          <select
            id="filter-project"
            aria-label="Project"
            value={project}
            onChange={(e) => setProject(e.target.value)}
            className="w-full bg-white border border-borderlight rounded-xl px-4 py-3 text-xs text-charcoal-800 font-medium focus:border-gold-500 focus:outline-none transition-all custom-select shadow-sm"
          >
            <option value="">All Projects</option>
            {AUTHORITATIVE_PROJECTS.map((proj) => (
              <option key={proj.id} value={proj.slug}>
                {proj.name} ({proj.shortLocation})
              </option>
            ))}
          </select>
        </div>

        {/* Location Filter */}
        <div>
          <label htmlFor="filter-location" className="block text-[11px] font-bold text-gold-700 uppercase tracking-widest mb-1.5 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-gold-600" /> Location
          </label>
          <select
            id="filter-location"
            aria-label="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-white border border-borderlight rounded-xl px-4 py-3 text-xs text-charcoal-800 font-medium focus:border-gold-500 focus:outline-none transition-all custom-select shadow-sm"
          >
            <option value="">All Locations</option>
            <option value="Sector 19">Sector 19, Dharuhera</option>
            <option value="Sector 24">Sector 24, Dharuhera</option>
            <option value="Sector 3">Sector 3, Dharuhera</option>
            <option value="Bhiwadi">Bhiwadi, Rajasthan</option>
          </select>
        </div>

        {/* Plot Size Filter */}
        <div>
          <label htmlFor="filter-plot-size" className="block text-[11px] font-bold text-gold-700 uppercase tracking-widest mb-1.5 flex items-center gap-1">
            <Maximize2 className="w-3.5 h-3.5 text-gold-600" /> Plot Size (Sq.Yd)
          </label>
          <select
            id="filter-plot-size"
            aria-label="Plot Size"
            value={plotSize}
            onChange={(e) => setPlotSize(e.target.value)}
            className="w-full bg-white border border-borderlight rounded-xl px-4 py-3 text-xs text-charcoal-800 font-medium focus:border-gold-500 focus:outline-none transition-all custom-select shadow-sm"
          >
            <option value="">Any Plot Size</option>
            <option value="70-120">70 – 120 Sq. Yards</option>
            <option value="121-200">121 – 200 Sq. Yards</option>
            <option value="201-519">201 – 519 Sq. Yards</option>
          </select>
        </div>

        {/* Budget Filter (Total Base Plot Value) */}
        <div>
          <label htmlFor="filter-budget" className="block text-[11px] font-bold text-gold-700 uppercase tracking-widest mb-1.5 flex items-center gap-1">
            <DollarSign className="w-3.5 h-3.5 text-gold-600" /> Budget Range
          </label>
          <select
            id="filter-budget"
            aria-label="Budget Range"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full bg-white border border-borderlight rounded-xl px-4 py-3 text-xs text-charcoal-800 font-medium focus:border-gold-500 focus:outline-none transition-all custom-select shadow-sm"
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

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            className="w-full gold-button py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-transform active:scale-[0.98] cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Search Plots</span>
          </button>
        </div>

      </div>
    </form>
  );
}
