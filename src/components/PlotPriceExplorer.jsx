import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Calendar, ArrowRight, Calculator, Info } from 'lucide-react';
import {
  AUTHORITATIVE_PROJECTS,
  PRICE_DISCLAIMER,
  formatINR,
  formatShortINR
} from '../data/propertiesData';
import { useSettings } from '../context/SettingsContext';
import { trackEvent } from '../utils/analytics';
import EnquiryModal from './EnquiryModal';

export default function PlotPriceExplorer({ initialProjectSlug = '' }) {
  const { settings } = useSettings();
  const initialProject =
    AUTHORITATIVE_PROJECTS.find((p) => p.slug === initialProjectSlug) ||
    AUTHORITATIVE_PROJECTS[0];

  const [selectedSlug, setSelectedSlug] = useState(initialProject.slug);
  const [selectedSize, setSelectedSize] = useState(initialProject.plotSizes[0].sizeSqYd);
  const [modalOpen, setModalOpen] = useState(false);

  const selectedProject = useMemo(
    () =>
      AUTHORITATIVE_PROJECTS.find((p) => p.slug === selectedSlug) ||
      AUTHORITATIVE_PROJECTS[0],
    [selectedSlug]
  );

  const activePlot = useMemo(
    () =>
      selectedProject.plotSizes.find((p) => p.sizeSqYd === Number(selectedSize)) ||
      selectedProject.plotSizes[0],
    [selectedProject, selectedSize]
  );

  const calculatedBaseValue = activePlot.sizeSqYd * activePlot.ratePerSqYd;

  const handleProjectChange = (e) => {
    const newSlug = e.target.value;
    const nextProj =
      AUTHORITATIVE_PROJECTS.find((p) => p.slug === newSlug) ||
      AUTHORITATIVE_PROJECTS[0];
    const nextPlot = nextProj.plotSizes[0];

    setSelectedSlug(nextProj.slug);
    setSelectedSize(nextPlot.sizeSqYd);

    trackEvent('project_selected', {
      project_id: nextProj.id,
      project_name: nextProj.name,
      location: nextProj.location
    });
    trackEvent('price_calculated', {
      project_name: nextProj.name,
      plot_size_sq_yd: nextPlot.sizeSqYd,
      rate_per_sq_yd: nextPlot.ratePerSqYd,
      base_plot_value: nextPlot.sizeSqYd * nextPlot.ratePerSqYd
    });
  };

  const handleSizeChange = (e) => {
    const newSize = Number(e.target.value);
    const nextPlot =
      selectedProject.plotSizes.find((p) => p.sizeSqYd === newSize) ||
      selectedProject.plotSizes[0];

    setSelectedSize(nextPlot.sizeSqYd);

    trackEvent('plot_size_selected', {
      project_name: selectedProject.name,
      plot_size_sq_yd: nextPlot.sizeSqYd
    });
    trackEvent('price_calculated', {
      project_name: selectedProject.name,
      plot_size_sq_yd: nextPlot.sizeSqYd,
      rate_per_sq_yd: nextPlot.ratePerSqYd,
      base_plot_value: nextPlot.sizeSqYd * nextPlot.ratePerSqYd
    });
  };

  const handleRowSelect = (plot) => {
    setSelectedSize(plot.sizeSqYd);
    trackEvent('plot_size_selected', {
      project_name: selectedProject.name,
      plot_size_sq_yd: plot.sizeSqYd
    });
    trackEvent('price_calculated', {
      project_name: selectedProject.name,
      plot_size_sq_yd: plot.sizeSqYd,
      rate_per_sq_yd: plot.ratePerSqYd,
      base_plot_value: plot.sizeSqYd * plot.ratePerSqYd
    });
  };

  const whatsappNumber = settings?.whatsapp || '919053848222';
  const whatsappMessage = encodeURIComponent(
    `Hello Vedik Realty, I am interested in ${selectedProject.name} (${selectedProject.location}). Plot Size: ${activePlot.sizeSqYd} Sq. Yards | Indicative Rate: ${formatINR(activePlot.ratePerSqYd)}/Sq.Yd | Estimated Base Plot Value: ${formatINR(calculatedBaseValue)} (${formatShortINR(calculatedBaseValue)}). Please share availability and site visit details.`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section
      id="plot-price-explorer"
      className="py-16 sm:py-20 bg-cream border-y border-borderlight"
      aria-labelledby="plot-explorer-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-borderlight text-xs font-bold text-gold-700 tracking-widest uppercase shadow-2xs">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Price Calculator</span>
          </div>
          <h2
            id="plot-explorer-heading"
            className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-800"
          >
            Explore Plot Sizes &amp; <span className="gold-gradient-text font-serif">Prices</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            Compare residential plots across our projects and find the right property for your budget.
          </p>
        </div>

        {/* Main Card */}
        <div className="rounded-3xl bg-white border border-borderlight shadow-md overflow-hidden">
          {/* Controls Bar */}
          <div className="p-6 sm:p-8 bg-charcoal-950 text-white grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            {/* Project Dropdown */}
            <div className="md:col-span-4 space-y-1.5">
              <label
                htmlFor="explorer-project-select"
                className="block text-[11px] font-bold uppercase tracking-widest text-gold-400"
              >
                Select Project
              </label>
              <select
                id="explorer-project-select"
                value={selectedSlug}
                onChange={handleProjectChange}
                className="w-full bg-charcoal-900 border border-gold-500/40 rounded-xl px-4 py-3 text-sm text-white font-semibold focus:border-gold-400 focus:outline-none"
              >
                {AUTHORITATIVE_PROJECTS.map((proj) => (
                  <option key={proj.id} value={proj.slug}>
                    {proj.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Plot Size Dropdown */}
            <div className="md:col-span-4 space-y-1.5">
              <label
                htmlFor="explorer-size-select"
                className="block text-[11px] font-bold uppercase tracking-widest text-gold-400"
              >
                Select Plot Size (Sq. Yards)
              </label>
              <select
                id="explorer-size-select"
                value={activePlot.sizeSqYd}
                onChange={handleSizeChange}
                className="w-full bg-charcoal-900 border border-gold-500/40 rounded-xl px-4 py-3 text-sm text-white font-semibold focus:border-gold-400 focus:outline-none"
              >
                {selectedProject.plotSizes.map((plot) => (
                  <option key={plot.sizeSqYd} value={plot.sizeSqYd}>
                    {plot.sizeSqYd} Sq. Yards ({formatINR(plot.ratePerSqYd)}/Sq.Yd)
                  </option>
                ))}
              </select>
            </div>

            {/* Highlighted Calculated Value */}
            <div className="md:col-span-4 p-4 rounded-2xl bg-gradient-to-br from-gold-500/20 to-gold-600/10 border border-gold-500/50">
              <span className="text-[11px] font-bold uppercase tracking-widest text-gold-300 block">
                Estimated Base Plot Value
              </span>
              <div className="mt-1 flex flex-wrap items-baseline gap-2">
                <span
                  data-testid="calculated-base-value"
                  className="font-serif text-2xl sm:text-3xl font-bold text-white"
                >
                  {formatINR(calculatedBaseValue)}
                </span>
                <span className="text-xs font-bold text-gold-400">
                  ({formatShortINR(calculatedBaseValue)})
                </span>
              </div>
              <span className="text-[11px] text-slate-300 block mt-0.5">
                {activePlot.sizeSqYd} Sq.Yd &times; {formatINR(activePlot.ratePerSqYd)} / Sq.Yd
              </span>
            </div>
          </div>

          {/* Selected Project Info Strip */}
          <div className="px-6 sm:px-8 py-4 bg-ivory border-b border-borderlight flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5 font-bold text-charcoal-800">
                <MapPin className="w-4 h-4 text-gold-700 shrink-0" />
                <span data-testid="explorer-project-location">{selectedProject.location}</span>
              </span>
              {selectedProject.scheme && (
                <span className="px-2.5 py-1 rounded-full bg-white border border-borderlight font-semibold text-charcoal-700">
                  {selectedProject.scheme}
                </span>
              )}
              {selectedProject.developer && (
                <span className="text-slate-600 font-medium">
                  Developer: <strong className="text-charcoal-800">{selectedProject.developer}</strong>
                </span>
              )}
            </div>
            <span className="text-[11px] text-slate-500 font-semibold">
              Availability: {selectedProject.availabilityStatus}
            </span>
          </div>

          {/* Dynamic Price Table */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="overflow-x-auto rounded-2xl border border-borderlight">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-cream border-b border-borderlight text-charcoal-800 font-bold">
                    <th className="py-3.5 px-4">Plot Size (Sq. Yards)</th>
                    <th className="py-3.5 px-4">Rate per Sq. Yard</th>
                    <th className="py-3.5 px-4">Estimated Base Plot Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderlight">
                  {selectedProject.plotSizes.map((plot) => {
                    const isSelected = plot.sizeSqYd === activePlot.sizeSqYd;
                    return (
                      <tr
                        key={plot.sizeSqYd}
                        onClick={() => handleRowSelect(plot)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-gold-50/70 font-semibold' : 'hover:bg-ivory'
                        }`}
                      >
                        <td className="py-3 px-4 text-charcoal-800">
                          {plot.sizeSqYd} Sq. Yards
                        </td>
                        <td className="py-3 px-4 text-slate-700">
                          {formatINR(plot.ratePerSqYd)}
                        </td>
                        <td className="py-3 px-4 font-bold text-gold-700">
                          {formatINR(plot.baseValue)}{' '}
                          <span className="text-xs font-medium text-slate-500">
                            ({formatShortINR(plot.baseValue)})
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Project-Specific CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', {
                    source: 'PlotPriceExplorer',
                    project_name: selectedProject.name,
                    plot_size_sq_yd: activePlot.sizeSqYd
                  })
                }
                className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="gold-button px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule a Site Visit</span>
              </button>

              <Link
                to={`/properties/${selectedProject.slug}`}
                className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider border border-borderlight bg-ivory hover:border-gold-500 text-charcoal-800 flex items-center justify-center gap-2 transition"
              >
                <span>View Project Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Disclaimer */}
            <p className="text-[11px] sm:text-xs text-slate-500 flex items-start gap-2 pt-2 border-t border-borderlight">
              <Info className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
              <span>{PRICE_DISCLAIMER}</span>
            </p>
          </div>
        </div>
      </div>

      {modalOpen && (
        <EnquiryModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          propertyTitle={`${selectedProject.name} — ${activePlot.sizeSqYd} Sq. Yards`}
          propertyId={selectedProject.id}
          source="PlotPriceExplorer - Schedule Site Visit"
        />
      )}
    </section>
  );
}
