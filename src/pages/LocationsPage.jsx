import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { FALLBACK_LOCATIONS } from '../data/fallbackData';
import SEO from '../components/SEO';

export default function LocationsPage() {
  const [locations] = useState(FALLBACK_LOCATIONS);

  return (
    <div className="min-h-screen pt-28 pb-20 bg-ivory text-charcoal-800 font-sans">
      <SEO
        title="Property Locations in Dharuhera | Sector 3, 19 & 24 | Vedik Realty"
        description="Explore top property locations in Dharuhera Haryana including Sector 19, Sector 24, Sector 3, NH-48 corridor, Bhiwadi–Alwar Highway and KMP Expressway."
        keywords="Property in Sector 19 Dharuhera, Residential Plots in Sector 24, Property in Sector 3 Dharuhera, Property Near NH-48 Dharuhera, Plots on Bhiwadi Alwar Highway, Property Near KMP Expressway"
        url="https://vedikrealty.com/locations"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cream border border-borderlight text-xs font-bold text-gold-700 tracking-widest uppercase mb-3">
            <MapPin className="w-3.5 h-3.5" /> Growth Corridors in Dharuhera
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-800">
            Prime Property Locations in <span className="gold-gradient-text font-serif">Dharuhera</span>
          </h1>
          <p className="mt-2 text-sm text-slate-600 font-medium max-w-2xl">
            Explore residential plot sectors and highway corridors across Sector 19, Sector 24, Sector 3, NH-48, Bhiwadi–Alwar Highway, KMP Expressway, and nearby hubs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {locations.map((loc, idx) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group glass-card rounded-2xl overflow-hidden border border-borderlight bg-white hover:border-gold-500/80 transition-all duration-300 shadow-md hover:shadow-[0_15px_35px_rgba(197,155,39,0.18)] grid grid-cols-1 sm:grid-cols-2"
            >
              <div className="relative aspect-[4/3] sm:aspect-auto overflow-hidden bg-cream">
                <img
                  src={loc.image}
                  alt={`${loc.focusKeyword || loc.name} - ${loc.name}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gold-500 text-charcoal-950 shadow-md">
                  {loc.badge || 'Residential Plots'}
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between">
                <div>
                  <h2 className="font-serif text-xl font-bold text-charcoal-800 mb-2">
                    {loc.name}
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium mb-4">
                    {loc.description}
                  </p>
                </div>

                <Link
                  to={`/locations/${loc.slug}`}
                  className="gold-button py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md"
                >
                  <span>Explore Location</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
