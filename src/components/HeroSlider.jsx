import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight, PhoneCall, ShieldCheck } from 'lucide-react';
import EnquiryModal from './EnquiryModal';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1280&q=75&fm=webp',
    title: 'Real Estate Agent & Property Dealer in Dharuhera',
    location: 'Sector 19, Dharuhera',
    alt: 'Real Estate Agent in Dharuhera Haryana Sector 19'
  },
  {
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1280&q=75&fm=webp',
    title: 'Plots & Land for Sale in Dharuhera',
    location: 'Anandam Awaas, Dharuhera',
    alt: 'Plots for Sale in Dharuhera near Anandam Awaas'
  },
  {
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1280&q=75&fm=webp',
    title: 'Anandam Awaas Residential Plots',
    location: 'Sector 19, Dharuhera',
    alt: 'Anandam Awaas residential plots in Sector 19 Dharuhera'
  },
  {
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1280&q=75&fm=webp',
    title: 'Anandam Estate Residential Plots',
    location: 'Sector 24, Dharuhera',
    alt: 'Anandam Estate residential plots in Sector 24 Dharuhera'
  },
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1280&q=75&fm=webp',
    title: 'Tulip City Residential Plots',
    location: 'Sector 3, Dharuhera',
    alt: 'Tulip City residential plots in Sector 3 Dharuhera'
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState(() => new Set([0]));
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);

  // Automatic slideshow transition every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = (prev + 1) % HERO_SLIDES.length;
        setLoadedSlides((s) => {
          if (s.has(next)) return s;
          const updated = new Set(s);
          updated.add(next);
          return updated;
        });
        return next;
      });
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-[85vh] flex flex-col justify-between pt-28 pb-16 overflow-hidden bg-charcoal-950">
      
      {/* Background Images with Automatic Crossfade & Ken Burns Zoom */}
      {HERO_SLIDES.map((slide, index) => {
        if (!loadedSlides.has(index)) return null;
        const isActive = index === currentSlide;
        return (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              srcSet={`${slide.image.replace('w=1280', 'w=640')} 640w, ${slide.image} 1280w`}
              sizes="100vw"
              alt={slide.alt || slide.title}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'low'}
              decoding="async"
              className={`w-full h-full object-cover filter brightness-[0.7] contrast-[1.05] ${
                isActive ? 'animate-kenburns' : ''
              }`}
            />
            {/* Dark Vignette Overlay for Text Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/70" />
          </div>
        );
      })}

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 my-auto text-left w-full">
        
        {/* Subtle Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/70 border border-gold-500/50 backdrop-blur-md mb-6 shadow-xl">
          <ShieldCheck className="w-4 h-4 text-gold-500" />
          <span className="text-xs font-semibold tracking-widest text-gold-400 uppercase">
            {HERO_SLIDES[currentSlide].location}
          </span>
        </div>

        {/* Main Hero Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white tracking-tight leading-[1.15] max-w-4xl drop-shadow-lg">
          Real Estate & Property in <br />
          <span className="gold-gradient-text font-serif">Dharuhera, Haryana</span>
        </h1>

        {/* Subheading / H1 ke immediately neeche intro */}
        <p className="mt-6 text-base sm:text-lg text-slate-200 font-normal max-w-2xl leading-relaxed drop-shadow">
          Vedik Realty is a real estate and property consultancy in Dharuhera, Haryana, helping buyers explore residential plots and land opportunities across Dharuhera and Bhiwadi.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-start">
          <Link
            to="/properties"
            className="w-full sm:w-auto gold-button px-8 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-2xl hover:scale-105 transition-all"
          >
            <span>View Properties</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href="https://wa.me/919053848222?text=Hello%20Vedik%20Realty,%20I%20want%20to%20inquire%20about%20properties%20and%20plots%20in%20Dharuhera."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-xs font-semibold tracking-wider text-white bg-emerald-600/90 hover:bg-emerald-600 border border-emerald-500/50 backdrop-blur-md flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
          >
            <span>WhatsApp Us</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Slide Indicator Dots */}
        <div className="mt-10 sm:mt-12 flex items-center gap-2.5">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                currentSlide === idx ? 'w-8 bg-gold-400 shadow-md' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Enquiry Modal */}
      {enquiryModalOpen && (
        <EnquiryModal
          isOpen={enquiryModalOpen}
          onClose={() => setEnquiryModalOpen(false)}
          source="Hero Section - Talk To Us CTA"
        />
      )}
    </div>
  );
}
