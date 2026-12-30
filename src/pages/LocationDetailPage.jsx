import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin, CheckCircle2, ArrowRight, ChevronRight,
  PhoneCall, MessageCircle, BookOpen, Navigation, Building2
} from 'lucide-react';
import SEO from '../components/SEO';
import PropertyCard from '../components/PropertyCard';
import { FALLBACK_LOCATIONS, FALLBACK_PROPERTIES } from '../data/fallbackData';
import { BLOG_POSTS } from '../data/blogData';

export default function LocationDetailPage() {
  const { slug } = useParams();

  const location =
    FALLBACK_LOCATIONS.find((l) => l.slug === slug) || FALLBACK_LOCATIONS[0];

  const relatedProperties = FALLBACK_PROPERTIES.filter((p) =>
    location.featuredPropertySlugs?.includes(p.slug)
  );

  const relatedBlogs = BLOG_POSTS.filter((b) =>
    location.relatedBlogSlugs?.includes(b.slug)
  );

  const otherLocations = FALLBACK_LOCATIONS.filter(
    (l) => l.slug !== location.slug
  );

  const canonicalUrl = `https://vedikrealty.com/locations/${location.slug}`;

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-20 bg-ivory text-charcoal-800 font-sans">
      <SEO
        title={location.seoTitle}
        description={location.metaDescription}
        keywords={location.keywords}
        url={canonicalUrl}
        image={location.image}
      />

      {/* JSON-LD Place & Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Place',
            name: location.name,
            description: location.metaDescription,
            url: canonicalUrl,
            image: `https://vedikrealty.com${location.image}`,
            address: {
              '@type': 'PostalAddress',
              addressLocality: location.name,
              addressRegion: location.slug === 'bhiwadi' ? 'Rajasthan' : 'Haryana',
              addressCountry: 'IN'
            }
          })
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500">
          <Link to="/" className="hover:text-gold-700 transition">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link to="/locations" className="hover:text-gold-700 transition">Locations</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-charcoal-800 line-clamp-1">{location.name}</span>
        </nav>

        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cream border border-borderlight text-xs font-bold text-gold-700 tracking-widest uppercase">
              <MapPin className="w-3.5 h-3.5" />
              <span>{location.badge}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-800 leading-tight">
              {location.focusKeyword} —{' '}
              <span className="gold-gradient-text font-serif">{location.name}</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              {location.description}
            </p>

            {location.serviceStatus === 'enquiry' && (
              <div className="p-4 rounded-xl bg-cream border border-gold-500/40 text-xs sm:text-sm text-charcoal-800">
                <strong>Service Availability Note:</strong> Vedik Realty primarily specializes in Dharuhera (Sector 3, Sector 19, Sector 24 &amp; NH-48). Please contact our team to confirm current property availability in {location.name}.
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/properties"
                className="gold-button px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md"
              >
                <span>View Plots in {location.name}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/#plot-price-explorer"
                className="px-5 py-3 rounded-xl bg-white border border-borderlight hover:border-gold-500 text-charcoal-800 text-xs font-bold uppercase tracking-wider transition"
              >
                Compare Plot Prices
              </Link>
              <Link
                to="/contact"
                className="px-5 py-3 rounded-xl bg-cream border border-borderlight hover:border-gold-500 text-charcoal-800 text-xs font-bold uppercase tracking-wider transition"
              >
                Book Site Visit
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-borderlight shadow-lg aspect-[4/3] bg-cream">
              <img
                src={location.image}
                alt={`${location.focusKeyword} - ${location.name}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold-400 block">
                  {location.badge}
                </span>
                <p className="font-serif text-lg font-bold">{location.name}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights & Connectivity */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-borderlight shadow-xs space-y-4">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-charcoal-800 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-gold-700" />
              <span>Location Highlights</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {location.highlights?.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-cream border border-borderlight shadow-xs space-y-4">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-charcoal-800 flex items-center gap-2">
              <Navigation className="w-5 h-5 text-gold-700" />
              <span>Connectivity &amp; Access</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {location.connectivity?.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Featured Properties in this Location */}
        {relatedProperties.length > 0 && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gold-700 block mb-1">
                  Explore Projects &amp; Plots
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                  Properties Near <span className="gold-gradient-text font-serif">{location.name}</span>
                </h2>
              </div>
              <Link
                to="/properties"
                className="text-xs font-bold uppercase tracking-wider text-gold-700 hover:underline flex items-center gap-1"
              >
                <span>View All Listings</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProperties.map((prop) => (
                <PropertyCard key={prop.id} property={prop} />
              ))}
            </div>
          </section>
        )}

        {/* Related Blog Guides */}
        {relatedBlogs.length > 0 && (
          <section className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold-700 block mb-1">
                Location &amp; Buyer Guides
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                Helpful Guides for <span className="gold-gradient-text font-serif">{location.name}</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedBlogs.map((blog) => (
                <Link
                  key={blog.id}
                  to={`/blog/${blog.slug}`}
                  className="group p-5 rounded-2xl bg-white border border-borderlight hover:border-gold-500 transition shadow-xs flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold-700">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{blog.category}</span>
                    </span>
                    <h3 className="font-serif text-lg font-bold text-charcoal-800 group-hover:text-gold-700 transition">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{blog.excerpt}</p>
                  </div>
                  <span className="text-xs font-bold text-gold-700 flex items-center gap-1">
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Explore Other Locations */}
        <section className="space-y-4">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-charcoal-800">
            Explore Other Property Locations
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {otherLocations.map((loc) => (
              <Link
                key={loc.slug}
                to={`/locations/${loc.slug}`}
                className="px-4 py-2 rounded-xl bg-white border border-borderlight hover:border-gold-500 text-xs font-semibold text-charcoal-800 hover:text-gold-700 transition shadow-xs"
              >
                {loc.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-10 px-6 rounded-3xl bg-cream border border-borderlight text-center shadow-sm space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
            Interested in <span className="gold-gradient-text font-serif">{location.name}?</span>
          </h2>
          <p className="text-sm text-slate-700 max-w-xl mx-auto">
            Connect with Vedik Realty for plot availability, pricing details and guided site visits in Dharuhera.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={`https://wa.me/919053848222?text=${encodeURIComponent(
                `Hi Vedik Realty, I am interested in property options in ${location.name}. Please share details.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl text-xs font-bold tracking-wider uppercase flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href="tel:+919053848222"
              className="gold-button px-6 py-3 rounded-xl text-xs font-bold tracking-wider uppercase flex items-center gap-2 shadow-md"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call Now</span>
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}

