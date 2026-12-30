import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Calendar, Clock, User, Share2, CheckCircle2,
  MapPin, PhoneCall, MessageCircle, ExternalLink, ChevronRight,
  BookOpen, Sparkles, Building2, ShieldCheck, FileCheck, Award
} from 'lucide-react';
import SEO from '../components/SEO';
import EnquiryModal from '../components/EnquiryModal';
import { BLOG_POSTS } from '../data/blogData';
import { useSettings } from '../context/SettingsContext';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const { settings } = useSettings();
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Match blog by slug, alternate_slugs or default to matching
  const post = BLOG_POSTS.find(
    (p) => p.slug === slug || (p.alternate_slugs && p.alternate_slugs.includes(slug))
  ) || (slug?.includes('investment') ? BLOG_POSTS[2] : (slug?.includes('plot') ? BLOG_POSTS[1] : BLOG_POSTS[0]));

  const shareUrl = typeof window !== 'undefined' ? window.location.href : post.canonicalUrl;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: shareUrl
      }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="bg-ivory text-charcoal-800 font-sans min-h-screen pt-24 sm:pt-28 pb-20">
      <SEO
        title={post.metaTitle}
        description={post.metaDescription}
        keywords={post.secondaryKeywords ? `${post.primaryKeyword}, ${post.secondaryKeywords.join(', ')}` : post.primaryKeyword}
        url={post.canonicalUrl}
        image={post.coverImage}
      />

      {/* JSON-LD Article Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": post.title,
            "description": post.metaDescription,
            "image": [`https://vedikrealty.com${post.coverImage}`],
            "datePublished": post.publishedDate,
            "dateModified": post.publishedDate,
            "author": {
              "@type": "Organization",
              "name": post.author,
              "url": "https://vedikrealty.com"
            },
            "publisher": {
              "@type": "Organization",
              "name": "Vedik Realty",
              "logo": {
                "@type": "ImageObject",
                "url": "https://vedikrealty.com/logo.png"
              }
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": post.canonicalUrl
            },
            "keywords": post.secondaryKeywords ? post.secondaryKeywords.join(', ') : post.primaryKeyword
          })
        }}
      />

      {/* Breadcrumb Navigation */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-6">
        <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500">
          <Link to="/" className="hover:text-gold-700 transition">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link to="/blog" className="hover:text-gold-700 transition">Blog</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-charcoal-800 line-clamp-1">{post.title}</span>
        </nav>
      </div>

      {/* Article Container */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Section */}
        <header className="space-y-4 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream border border-borderlight text-xs font-bold text-gold-700 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{post.category}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-800 leading-tight">
            {post.id === 6 ? (
              <>
                Best Areas to Buy Residential Plots in Dharuhera:{' '}
                <span className="gold-gradient-text font-serif">Sector 3, 19 &amp; 24</span>
              </>
            ) : post.id === 5 ? (
              <>
                Tulip City Sector 3 Dharuhera:{' '}
                <span className="gold-gradient-text font-serif">Residential Plots, Price, Location &amp; Complete Project Guide</span>
              </>
            ) : post.id === 4 ? (
              <>
                MGH Anandam Sector 19 Dharuhera:{' '}
                <span className="gold-gradient-text font-serif">Residential Plots, Price, Location &amp; Project Guide</span>
              </>
            ) : post.id === 3 ? (
              <>
                Property Investment in Dharuhera:{' '}
                <span className="gold-gradient-text font-serif">Why Location Matters for Buyers</span>
              </>
            ) : post.id === 2 ? (
              <>
                Residential Plots in Dharuhera: <span className="gold-gradient-text font-serif">What Buyers Should Check Before Buying</span>
              </>
            ) : (
              <>
                Property in Dharuhera: <span className="gold-gradient-text font-serif">A Complete Guide for Buyers in 2026</span>
              </>
            )}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 pb-6 border-b border-borderlight text-xs text-slate-600 font-medium">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-gold-700" />
                <span className="font-bold text-charcoal-800">{post.author}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-gold-700" />
                <span>
                  {new Date(`${post.publishedDate}T00:00:00`).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-gold-700" />
                <span>{post.readTime}</span>
              </div>
            </div>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-borderlight bg-white hover:border-gold-500 text-charcoal-800 transition text-xs font-semibold shadow-xs"
            >
              <Share2 className="w-3.5 h-3.5 text-gold-700" />
              <span>{copied ? 'Link Copied!' : 'Share'}</span>
            </button>
          </div>
        </header>

        {/* Featured Image */}
        <div className="relative rounded-2xl overflow-hidden border border-borderlight shadow-md mb-10 aspect-[16/9] sm:aspect-[21/9] bg-cream">
          <img
            src={post.coverImage}
            alt={
              post.id === 6
                ? 'Residential plots in Sector 3, Sector 19 and Sector 24 Dharuhera Haryana – Vedik Realty'
                : post.id === 5
                ? 'Tulip City Sector 3 Dharuhera residential plots near NH-48'
                : post.id === 3
                ? 'Property investment in Dharuhera Haryana'
                : post.title
            }
            title={post.id === 5 ? 'Tulip City Dharuhera Residential Plot Guide' : post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="text-[11px] font-bold tracking-wider uppercase text-gold-400 block">
              {post.id === 6
                ? 'Dharuhera Location Guide'
                : post.id === 5
                ? 'Tulip City Project Guide'
                : post.id === 4
                ? 'MGH Anandam Project Guide'
                : post.id === 3
                ? 'Property Investment Guide'
                : post.id === 2
                ? 'Residential Plots Checklist'
                : 'Dharuhera Real Estate Guide'}
            </span>
            <p className="text-xs sm:text-sm font-medium text-slate-200">
              {post.excerpt}
            </p>
          </div>
        </div>

        {/* Table of Contents Box */}
        <div className="p-6 rounded-2xl bg-cream border border-borderlight mb-10 shadow-xs">
          <div className="flex items-center gap-2 font-serif text-base font-bold text-charcoal-800 mb-3">
            <BookOpen className="w-4 h-4 text-gold-700" />
            <span>Table of Contents</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold">
            {post.tableOfContents.map((item, idx) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="flex items-center gap-2 text-slate-700 hover:text-gold-700 transition py-1"
                >
                  <span className="w-5 h-5 rounded-full bg-white border border-borderlight text-gold-700 text-[10px] flex items-center justify-center font-bold shrink-0">
                    {idx + 1}
                  </span>
                  <span className="line-clamp-1">{item.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* POST 2 CONTENT: Residential Plots in Dharuhera */}
        {post.id === 2 ? (
          <div className="prose prose-slate max-w-none space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
            
            {/* Intro Lead */}
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-charcoal-800 font-medium leading-relaxed bg-white p-5 rounded-2xl border-l-4 border-gold-500 shadow-xs">
                If you are searching for <strong>residential plots in Dharuhera</strong>, choosing the right plot requires careful consideration. Location, connectivity, documentation, project details and your future requirements should all be checked before making a decision.
              </p>

              <p>
                Dharuhera, Haryana offers different residential plotted developments and property opportunities for buyers looking to purchase land for residential purposes.
              </p>

              <p>
                At <strong>Vedik Realty</strong>, we help buyers explore{' '}
                <Link to="/properties?type=Residential%20Plot" className="font-semibold text-gold-700 hover:underline">
                  residential plots
                </Link>{' '}
                and other property opportunities in Dharuhera based on their requirements.
              </p>
            </div>

            {/* Section 1: Why Consider Residential Plots */}
            <section id="why-consider-plots" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                Why Consider Residential Plots in Dharuhera?
              </h2>
              <p>
                Residential plots can give buyers flexibility to plan and construct a property according to their requirements, subject to applicable rules and approvals.
              </p>
              <p>
                When exploring{' '}
                <Link to="/properties" className="font-semibold text-gold-700 hover:underline">
                  plots for sale in Dharuhera
                </Link>
                , buyers should consider the location, surrounding development, road connectivity and available infrastructure before selecting a property.
              </p>
            </section>

            {/* Section 2: 6 Things to Check Before Buying a Residential Plot */}
            <section id="6-things-to-check" className="space-y-6 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                6 Things to Check Before Buying a Residential Plot
              </h2>

              <div className="space-y-4 pt-2">
                
                {/* 1. Check Location */}
                <div className="bg-white p-6 rounded-2xl border border-borderlight shadow-xs space-y-3">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-charcoal-800 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-cream text-gold-700 text-xs font-bold flex items-center justify-center border border-borderlight shrink-0">
                      1
                    </span>
                    Check the Location
                  </h3>
                  <p>
                    Location is one of the most important factors when buying a plot.
                  </p>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-charcoal-800 block mb-2">
                      Key factors to consider:
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                      {[
                        'Road connectivity',
                        'Nearby schools and daily facilities',
                        'Accessibility to major roads',
                        'Surrounding development',
                        'Future requirements'
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-xs text-slate-600 pt-1">
                    A suitable location should match your personal or investment objective.
                  </p>
                </div>

                {/* 2. Verify Property Documents */}
                <div className="bg-white p-6 rounded-2xl border border-borderlight shadow-xs space-y-3">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-charcoal-800 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-cream text-gold-700 text-xs font-bold flex items-center justify-center border border-borderlight shrink-0">
                      2
                    </span>
                    Verify Property Documents
                  </h3>
                  <p>
                    Before purchasing a residential plot, carefully review the relevant property documents.
                  </p>
                  <p>
                    Depending on the project and transaction, buyers should verify applicable ownership documents, approvals, title-related documents and other legal records.
                  </p>
                  <div className="p-3.5 rounded-xl bg-cream border border-borderlight text-xs text-slate-700 font-medium">
                    ⚠️ <strong>Professional Guidance:</strong> Always verify the documents with the appropriate professional before making a final decision.
                  </div>
                </div>

                {/* 3. Check RERA Registration Details */}
                <div id="rera-details" className="bg-white p-6 rounded-2xl border-2 border-gold-500/40 shadow-sm space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-charcoal-800 flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-gold-500 text-charcoal-950 text-xs font-bold flex items-center justify-center shrink-0">
                        3
                      </span>
                      Check RERA Registration Details
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold shrink-0">
                      Verified Agent
                    </span>
                  </div>

                  <p>
                    Vedik Realty is registered as a Real Estate Agent under the <strong>Rajasthan Real Estate Regulatory Authority (RERA)</strong>.
                  </p>

                  <div className="p-4 rounded-xl bg-cream border border-borderlight space-y-2 text-xs sm:text-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-borderlight/60 pb-2">
                      <span className="text-slate-600 font-medium">RERA Registration No.:</span>
                      <span className="font-mono font-bold text-charcoal-900 text-sm">RAJ/A/2026/23972</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-borderlight/60 pb-2">
                      <span className="text-slate-600 font-medium">Registration Validity:</span>
                      <span className="font-semibold text-charcoal-800">25 August 2026 to 24 August 2031</span>
                    </div>
                    <div className="pt-1 text-slate-600 text-xs leading-relaxed">
                      The registration authorizes Vedik Realty to facilitate the sale or purchase of plots, apartments or buildings in real estate projects registered in Rajasthan, subject to the applicable Act, rules and regulations.
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 italic">
                    For any specific property project, buyers should separately verify the project's applicable RERA registration details before proceeding.
                  </p>
                </div>

                {/* 4. Understand the Plot Details */}
                <div className="bg-white p-6 rounded-2xl border border-borderlight shadow-xs space-y-3">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-charcoal-800 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-cream text-gold-700 text-xs font-bold flex items-center justify-center border border-borderlight shrink-0">
                      4
                    </span>
                    Understand the Plot Details
                  </h3>
                  <p>
                    Before making a decision, understand the actual property details, including:
                  </p>
                  <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs sm:text-sm">
                    {['Plot size', 'Dimensions', 'Facing', 'Road access', 'Location within project', 'Development details'].map((detail, idx) => (
                      <li key={idx} className="p-2.5 rounded-lg bg-cream border border-borderlight text-center font-medium text-charcoal-800">
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-slate-600 pt-1">
                    Make sure the information provided matches the relevant property and project documents.
                  </p>
                </div>

                {/* 5. Consider Connectivity & Surroundings */}
                <div className="bg-white p-6 rounded-2xl border border-borderlight shadow-xs space-y-3">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-charcoal-800 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-cream text-gold-700 text-xs font-bold flex items-center justify-center border border-borderlight shrink-0">
                      5
                    </span>
                    Consider Connectivity & Surroundings
                  </h3>
                  <p>
                    A plot's surroundings can be important for both personal use and long-term suitability.
                  </p>
                  <p>
                    Look at nearby roads, residential development, schools, markets and other facilities that are relevant to your requirement.
                  </p>
                </div>

                {/* 6. Know Your Budget & Requirement */}
                <div className="bg-white p-6 rounded-2xl border border-borderlight shadow-xs space-y-3">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-charcoal-800 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-cream text-gold-700 text-xs font-bold flex items-center justify-center border border-borderlight shrink-0">
                      6
                    </span>
                    Know Your Budget & Requirement
                  </h3>
                  <p>
                    Don't consider only the advertised plot price. Understand your overall budget and account for applicable costs associated with the purchase and future construction, wherever relevant.
                  </p>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-charcoal-800 block mb-2">
                      Also decide whether the plot is intended for:
                    </span>
                    <ul className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
                      {['Personal residence', 'Future construction', 'Long-term holding', 'Investment purpose'].map((purpose, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0" />
                          <span>{purpose}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </section>

            {/* Section 3: Residential Plot vs Ready Property */}
            <section id="plots-vs-ready" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                Residential Plot vs Ready Property
              </h2>
              <p>
                A residential plot and a ready residential property serve different requirements.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-white border border-borderlight shadow-xs space-y-2">
                  <h4 className="font-serif text-base font-bold text-charcoal-800">Residential Plot</h4>
                  <p className="text-xs sm:text-sm text-slate-600">
                    A plot may provide flexibility for future construction, custom floor designs, and boundary demarcation according to your schedule.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-white border border-borderlight shadow-xs space-y-2">
                  <h4 className="font-serif text-base font-bold text-charcoal-800">Ready Residential Property</h4>
                  <p className="text-xs sm:text-sm text-slate-600">
                    A ready property may be more suitable for buyers who want an existing structure for immediate family living or immediate rental yield.
                  </p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
                The right choice depends on your budget, purpose, timeline and long-term requirement.
              </p>
            </section>

            {/* Section 4: How to Choose */}
            <section id="how-to-choose-plot" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                How to Choose the Right Residential Plot in Dharuhera?
              </h2>
              <p>
                Before purchasing a residential plot, don't rush the decision.
              </p>
              <p>
                Compare different locations, verify the relevant documents, understand project details and make sure the property matches your requirement.
              </p>

              {/* Step Pipeline */}
              <div className="p-5 rounded-2xl bg-cream border border-borderlight my-4">
                <span className="text-[11px] font-bold text-gold-700 uppercase tracking-wider block mb-3 text-center sm:text-left">
                  Simple Step-by-Step Decision Framework:
                </span>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-bold text-charcoal-800">
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-borderlight shadow-2xs">Requirement</span>
                  <span className="text-gold-700">&rarr;</span>
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-borderlight shadow-2xs">Location</span>
                  <span className="text-gold-700">&rarr;</span>
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-borderlight shadow-2xs">Budget</span>
                  <span className="text-gold-700">&rarr;</span>
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-borderlight shadow-2xs">Property Details</span>
                  <span className="text-gold-700">&rarr;</span>
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-borderlight shadow-2xs">Document Verification</span>
                  <span className="text-gold-700">&rarr;</span>
                  <span className="px-3 py-1.5 rounded-lg bg-gold-500 text-charcoal-950 shadow-xs">Decision</span>
                </div>
              </div>

              <p>
                Taking these steps can help buyers make a more informed property decision.
              </p>
            </section>

            {/* Section 5: Flagship Plotted Projects in Dharuhera (Internal Links) */}
            <section id="featured-projects" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                Flagship Plotted Developments in Dharuhera
              </h2>
              <p>
                Buyers exploring residential plots in Dharuhera often consider key residential developments across prime sectors:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                <Link
                  to="/properties/anandam-awaas-dharuhera"
                  className="p-5 rounded-2xl border border-borderlight bg-white hover:border-gold-500 hover:shadow-md transition text-center space-y-1.5 block group"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 block">Sector 19 Dharuhera</span>
                  <h4 className="font-serif text-base font-bold text-charcoal-800 group-hover:text-gold-700 transition">Anandam Awaas</h4>
                  <p className="text-xs text-slate-500">Residential plots (72 – 177 Sq.Yd)</p>
                  <span className="inline-block text-xs font-bold text-gold-700 pt-1">Explore Project &rarr;</span>
                </Link>

                <Link
                  to="/properties/anandam-estate-dharuhera"
                  className="p-5 rounded-2xl border border-borderlight bg-white hover:border-gold-500 hover:shadow-md transition text-center space-y-1.5 block group"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 block">Sector 24 Dharuhera</span>
                  <h4 className="font-serif text-base font-bold text-charcoal-800 group-hover:text-gold-700 transition">Anandam Estate</h4>
                  <p className="text-xs text-slate-500">Residential plots (150 – 519 Sq.Yd)</p>
                  <span className="inline-block text-xs font-bold text-gold-700 pt-1">Explore Project &rarr;</span>
                </Link>

                <Link
                  to="/properties/tulip-city-sector-3-dharuhera"
                  className="p-5 rounded-2xl border border-borderlight bg-white hover:border-gold-500 hover:shadow-md transition text-center space-y-1.5 block group"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 block">Sector 3 Dharuhera</span>
                  <h4 className="font-serif text-base font-bold text-charcoal-800 group-hover:text-gold-700 transition">Tulip City</h4>
                  <p className="text-xs text-slate-500">Residential plots (88 – 141 Sq.Yd)</p>
                  <span className="inline-block text-xs font-bold text-gold-700 pt-1">Explore Project &rarr;</span>
                </Link>

                <Link
                  to="/properties/ekta-enclave-bhiwadi-alwar-highway"
                  className="p-5 rounded-2xl border border-borderlight bg-white hover:border-gold-500 hover:shadow-md transition text-center space-y-1.5 block group"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 block">Bhiwadi–Alwar Hwy</span>
                  <h4 className="font-serif text-base font-bold text-charcoal-800 group-hover:text-gold-700 transition">Ekta Enclave</h4>
                  <p className="text-xs text-slate-500">Residential plots (Reg. Open)</p>
                  <span className="inline-block text-xs font-bold text-gold-700 pt-1">Explore Project &rarr;</span>
                </Link>
              </div>

              {/* Also link back to Blog 1 */}
              <div className="mt-4 p-4 rounded-xl bg-cream border border-borderlight text-xs flex items-center justify-between">
                <span>Also read our comprehensive overview:</span>
                <Link
                  to="/blog/property-in-dharuhera-buyers-guide-2026"
                  className="font-bold text-gold-700 hover:underline"
                >
                  Property in Dharuhera (2026 Buyer's Guide) &rarr;
                </Link>
              </div>
            </section>

            {/* Section 6: Explore with Vedik Realty */}
            <section id="explore-with-vedik" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                Explore Residential Plots with Vedik Realty
              </h2>
              <p>
                <strong>Vedik Realty</strong> is a real estate and property consultancy in Dharuhera, Haryana.
              </p>
              <div className="pt-1">
                <span className="text-xs font-bold uppercase tracking-wider text-charcoal-800 block mb-2">
                  We help buyers explore:
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                  {[
                    'Residential Plots',
                    'DDJAY Plotted Townships',
                    'Residential Land Consultation',
                    'Site Visit Assistance',
                    'Property Buying Assistance'
                  ].map((service, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="pt-2">
                If you are searching for residential plots in Dharuhera, explore available property opportunities and connect with Vedik Realty for further information.
              </p>

              {/* Exact Line: Explore Properties in Dharuhera with Vedik Realty */}
              <p className="text-base font-semibold text-charcoal-800 bg-white p-4 rounded-xl border border-borderlight">
                Explore{' '}
                <Link
                  to="/properties"
                  className="font-bold text-gold-700 hover:text-charcoal-900 underline decoration-gold-500 decoration-2 underline-offset-4"
                >
                  Properties in Dharuhera
                </Link>{' '}
                with Vedik Realty.
              </p>

              {/* Internal Link to /properties */}
              <div className="p-6 rounded-2xl bg-white border-2 border-gold-500/40 shadow-sm text-center my-6 space-y-3">
                <h3 className="font-serif text-lg font-bold text-charcoal-800">
                  Explore Properties in Dharuhera
                </h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  View residential plots and plotted township opportunities in Dharuhera and Bhiwadi.
                </p>
                <div>
                  <Link
                    to="/properties"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-charcoal-800 hover:bg-gold-500 text-white hover:text-charcoal-900 font-bold text-xs uppercase tracking-wider transition shadow-md"
                  >
                    <span>Explore Properties in Dharuhera</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Contact Information Desk */}
              <div className="bg-cream p-6 rounded-2xl border border-borderlight space-y-3 text-xs sm:text-sm">
                <p className="font-bold text-charcoal-800">
                  Looking for residential plots in Dharuhera? Connect with Vedik Realty for property enquiries and project details.
                </p>
                <div className="space-y-1.5 text-slate-700">
                  <div className="font-serif font-bold text-charcoal-800 text-sm">Vedik Realty</div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                    <span>First Floor, Anandam Awaas, SCO-02, Sector 19, Dharuhera, Haryana 123106</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <PhoneCall className="w-4 h-4 text-gold-700 shrink-0" />
                    <a href="tel:+919053848222" className="hover:text-gold-700 font-semibold">90538 48222</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gold-700">🌐</span>
                    <a href="https://vedikrealty.com" className="hover:text-gold-700 font-semibold">www.vedikrealty.com</a>
                  </div>
                </div>
                <p className="pt-2 italic text-slate-500 font-serif text-xs">
                  Finding Spaces, Building Futures.
                </p>
              </div>
            </section>

          </div>
        ) : post.id === 3 ? (
          /* POST 3 CONTENT: Property Investment in Dharuhera: Why Location Matters for Buyers */
          <div className="prose prose-slate max-w-none space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
            
            {/* Introduction */}
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-charcoal-800 font-medium leading-relaxed bg-white p-5 rounded-2xl border-l-4 border-gold-500 shadow-xs">
                When evaluating <strong>property investment in Dharuhera</strong>, choosing the right property is not merely a question of comparing price tags or looking at a layout brochure. Location, regional connectivity, surrounding development, property type, and the buyer's genuine requirements all play a decisive role in determining whether an investment proves suitable over time.
              </p>

              <p>
                In any real estate market, two properties with identical square yardage can deliver fundamentally different living experiences and utility simply because of where they sit. A property located along a well-connected arterial road with established civic amenities offers convenience and ongoing demand that an isolated parcel may take years to match. Understanding the interplay between location, accessibility, and legal documentation is essential for anyone exploring{' '}
                <Link to="/properties" className="font-semibold text-gold-700 hover:underline">
                  property in Dharuhera
                </Link>.
              </p>

              <p>
                At <Link to="/about" className="font-semibold text-gold-700 hover:underline">Vedik Realty</Link>, we work closely with prospective buyers and families to explore residential plots and residential land opportunities across Dharuhera, Haryana, helping them assess each location with practical, on-ground clarity.
              </p>
            </div>

            {/* Section 1: Why Dharuhera Is Considered by Property Buyers */}
            <section id="why-dharuhera-considered" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                1. Why Dharuhera Is Considered by Property Buyers
              </h2>
              <p>
                Dharuhera is situated in the southern sub-region of Haryana along the Delhi–Jaipur National Highway (NH-48), positioned between Gurgaon, Manesar, and Rewari. Over recent years, buyers from Delhi NCR and neighbouring Haryana districts have increasingly explored the town for diverse property requirements.
              </p>
              <p>
                Several practical factors explain why buyers explore <strong className="text-charcoal-900 font-semibold">Dharuhera real estate</strong>:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-charcoal-900 font-semibold">Strategic Geographic Position:</strong> Direct frontage along NH-48 provides uninterrupted vehicular movement towards Gurugram, IGI Airport, and industrial centres such as Manesar, Bawal, and Bhiwadi.
                </li>
                <li>
                  <strong className="text-charcoal-900 font-semibold">Variety of Residential Plot Sizes:</strong> The town features plotted options ranging from compact <Link to="/properties" className="font-semibold text-gold-700 hover:underline">102–177 sq. yard DDJAY plots</Link> to larger 150–519 sq. yard residential plots across planned sectors.
                </li>
                <li>
                  <strong className="text-charcoal-900 font-semibold">Evolving Plotted Developments:</strong> Planned residential sectors—such as Sector 19, Sector 24, and Sector 3—provide organized layouts with demarcated boundary walls, wide internal roads, and underground utility conduits.
                </li>
                <li>
                  <strong className="text-charcoal-900 font-semibold">Proximity to Established Industrial Corridors:</strong> Because Dharuhera is surrounded by major manufacturing and logistics hubs, it naturally generates demand for steady local housing from professionals, managers, and business operators.
                </li>
              </ul>
              <p className="text-xs sm:text-sm text-slate-500 italic bg-cream p-4 rounded-xl border border-borderlight">
                Note: Real estate decisions should always be grounded in verified on-ground realities rather than speculative claims of future returns. Market conditions vary across sectors and property categories.
              </p>
            </section>

            {/* Section 2: Why Location Matters in Property Investment */}
            <section id="why-location-matters" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                2. Why Location Matters in Property Investment
              </h2>
              <p>
                The age-old real estate adage — "location, location, location" — holds true for a very practical reason: you can alter a home's interior, change fixtures, or rebuild a structure, but you can never alter its geographic coordinates. When evaluating <strong className="text-charcoal-900 font-semibold">real estate investment in Dharuhera</strong>, the location dictates almost every facet of long-term satisfaction and utility.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="bg-white p-5 rounded-2xl border border-borderlight shadow-xs space-y-2">
                  <h3 className="font-serif text-base font-bold text-charcoal-800 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-cream text-gold-700 text-xs font-bold flex items-center justify-center border border-borderlight">A</span>
                    Road Connectivity & Accessibility
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    How easily can you access the main highway or sector dividing road? Wide approach roads that remain accessible in all seasons ensure hassle-free daily commutes and emergency vehicle access.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-borderlight shadow-xs space-y-2">
                  <h3 className="font-serif text-base font-bold text-charcoal-800 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-cream text-gold-700 text-xs font-bold flex items-center justify-center border border-borderlight">B</span>
                    Proximity to Daily Facilities
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    A prime residential location should sit within reasonable driving or walking distance of schools, healthcare centres, retail grocery markets, and pharmacies, saving significant daily commute time.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-borderlight shadow-xs space-y-2">
                  <h3 className="font-serif text-base font-bold text-charcoal-800 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-cream text-gold-700 text-xs font-bold flex items-center justify-center border border-borderlight">C</span>
                    Surrounding Neighborhood Character
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Is the surrounding area predominantly residential, or is it flanked by heavy industrial traffic or unplanned encroachments? Gated layouts surrounded by green spaces offer superior long-term living quality.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-borderlight shadow-xs space-y-2">
                  <h3 className="font-serif text-base font-bold text-charcoal-800 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-cream text-gold-700 text-xs font-bold flex items-center justify-center border border-borderlight">D</span>
                    Future Usability & Tenant Appeal
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Properties situated in organized sectors retain continuous desirability. Whether you intend to construct a self-use family home or lease it to quality tenants, location remains the primary differentiator.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3: Residential Plots vs Residential Property */}
            <section id="plots-vs-residential-property" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                3. Residential Plots vs Residential Property
              </h2>
              <p>
                Buyers in Dharuhera often deliberate between purchasing a vacant plot of land versus buying an existing residential property (such as a built floor or flat). Both formats have legitimate merits; neither is universally superior, and the ideal choice depends squarely on your timeline and preferences.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="p-6 rounded-2xl bg-white border border-borderlight shadow-xs space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-700 block">Option A</span>
                  <h3 className="font-serif text-xl font-bold text-charcoal-800">Residential Plots</h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Land ownership gives buyers complete freedom over structural layout, architectural style, room dimensions, and future construction timing (subject to local building bylaws and sanction plans).
                  </p>
                  <ul className="text-xs space-y-1.5 text-slate-700 font-medium">
                    <li>&bull; Complete land title and boundary demarcation</li>
                    <li>&bull; Construction timeline flexible to family finances</li>
                    <li>&bull; Requires verifying development sanctions & zoning</li>
                    <li>&bull; Location and road width are paramount</li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-borderlight shadow-xs space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-700 block">Option B</span>
                  <h3 className="font-serif text-xl font-bold text-charcoal-800">Residential Built Properties</h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Built homes, apartments, or floors allow immediate occupancy or swift rental leasing without the management overhead and construction effort required for raw land.
                  </p>
                  <ul className="text-xs space-y-1.5 text-slate-700 font-medium">
                    <li>&bull; Ready for immediate move-in or rental yield</li>
                    <li>&bull; Fixed architectural design and room layout</li>
                    <li>&bull; Requires checking structural quality & maintenance</li>
                    <li>&bull; Immediate utility connection and society services</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 4: What Should Buyers Check Before Investing? */}
            <section id="what-buyers-should-check" className="space-y-6 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                4. What Should Buyers Check Before Investing?
              </h2>
              <p>
                A systematic due-diligence checklist protects buyers from unexpected complications. Before committing token payments or signing agreements for <strong className="text-charcoal-900 font-semibold">property investment opportunities in Dharuhera</strong>, evaluate these ten critical checkpoints:
              </p>

              <div className="space-y-3 pt-2">
                {[
                  { title: '1. Location & Sector Accessibility', desc: 'Confirm that the project has clear right-of-way and connects smoothly to main municipal or highway roads.' },
                  { title: '2. Road Connectivity & Width', desc: 'Verify internal sector road dimensions (e.g., 24ft, 30ft, or 60ft) and ensure ingress and egress are unhindered.' },
                  { title: '3. Legal Property Documents', desc: 'Inspect title chain documents, sale deed drafts, encumbrance certificates, and past revenue records (Jamabandi/Mutation).' },
                  { title: '4. Statutory Approvals & Sanctions', desc: 'Verify applicable development permissions, DTCP licences, or RERA certificates as applicable to the project scheme.' },
                  { title: '5. Property Type & Land-Use Zoning', desc: 'Ensure the parcel is clearly demarcated for residential use and not zoned for agricultural or industrial restrictions.' },
                  { title: '6. All-Inclusive Budget Calculations', desc: 'Factor in registry stamp duties, municipal transfer fees, development charges, and electrification expenses beyond basic land cost.' },
                  { title: '7. Surrounding Civic Infrastructure', desc: 'Examine functional water supply, storm-water drainage networks, sewer connectivity, and street lighting.' },
                  { title: '8. In-Person Physical Site Visit', desc: 'Never finalize a property solely from online photos or layout drawings. Inspect physical soil condition, sunlight, and neighborhood atmosphere.' },
                  { title: '9. Seller / Developer Credentials', desc: 'Review the developer’s track record in Dharuhera, delivery timeliness, and legal standing in prior phases.' },
                  { title: '10. Alignment with Personal Requirements', desc: 'Confirm that plot size, frontage, facing direction, and possession timeline match your family’s real living plan.' }
                ].map((item, i) => (
                  <div key={i} className="bg-white p-4 rounded-xl border border-borderlight shadow-2xs">
                    <h3 className="text-sm font-bold text-charcoal-900">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-600 font-medium bg-cream p-4 rounded-xl border border-borderlight">
                <ShieldCheck className="w-4 h-4 text-emerald-700 inline mr-1" />
                <strong className="text-charcoal-900">Professional Advice Reminder:</strong> Buyers should always verify title papers and statutory approvals independently or with qualified legal counsel before executing financial transactions.
              </p>
            </section>

            {/* Section 5: Residential Plots in Dharuhera: What Buyers Should Consider */}
            <section id="residential-plots-considerations" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                5. Residential Plots in Dharuhera: What Buyers Should Consider
              </h2>
              <p>
                If your search focuses specifically on <strong className="text-charcoal-900 font-semibold">residential plots in Dharuhera</strong> or verified <Link to="/properties" className="font-semibold text-gold-700 hover:underline">plots for sale in Dharuhera</Link>, plotted townships present specific attributes worth examining closely.
              </p>
              <p>
                In premier developments such as <Link to="/properties/anandam-awaas-dharuhera" className="font-semibold text-gold-700 hover:underline">Anandam Awaas</Link> (Sector 19), <Link to="/properties/anandam-estate-dharuhera" className="font-semibold text-gold-700 hover:underline">Anandam Estate</Link> (Sector 24), <Link to="/properties/tulip-city-sector-3-dharuhera" className="font-semibold text-gold-700 hover:underline">Tulip City</Link> (Sector 3), and plotted enclaves along the <Link to="/properties/ekta-enclave-bhiwadi-alwar-highway" className="font-semibold text-gold-700 hover:underline">Bhiwadi–Alwar Highway (Ekta Enclave)</Link>, plot buyers typically evaluate:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white border border-borderlight shadow-2xs space-y-1.5">
                  <h4 className="font-serif text-sm font-bold text-charcoal-800">Gated Township Infrastructure</h4>
                  <p className="text-xs text-slate-600">
                    Demarcated boundaries, security guard posts, internal parks, community temples, and well-paved road networks.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-borderlight shadow-2xs space-y-1.5">
                  <h4 className="font-serif text-sm font-bold text-charcoal-800">Clear Demarcation & Immediate Registry</h4>
                  <p className="text-xs text-slate-600">
                    Individual corner stones, defined plot numbering matching the master plan, and direct registry capability.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-borderlight shadow-2xs space-y-1.5">
                  <h4 className="font-serif text-sm font-bold text-charcoal-800">Plot Dimensions & Frontage</h4>
                  <p className="text-xs text-slate-600">
                    Wide frontages facilitate superior home ventilation, ample natural sunlight, and comfortable on-plot car parking.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-borderlight shadow-2xs space-y-1.5">
                  <h4 className="font-serif text-sm font-bold text-charcoal-800">Essential Utility Connectivity</h4>
                  <p className="text-xs text-slate-600">
                    Underground conduits for electricity, planned water lines, and functional stormwater drainage discharge routes.
                  </p>
                </div>
              </div>

              {/* Verified Project Cards Showcase */}
              <div className="pt-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-3">
                  Verified Flagship Plotted Developments in Dharuhera Region:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Link
                    to="/properties/anandam-awaas-dharuhera"
                    className="p-4 rounded-2xl border border-borderlight bg-cream hover:border-gold-500 hover:shadow-md transition text-center space-y-1 block group"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 block">Sector 19</span>
                    <h4 className="font-serif text-sm font-bold text-charcoal-800 group-hover:text-gold-700 transition">Anandam Awaas</h4>
                    <p className="text-[11px] text-slate-500">Residential plots (72–177 Sq.Yd)</p>
                    <span className="inline-block text-[11px] font-bold text-gold-700 pt-1">Explore Project &rarr;</span>
                  </Link>

                  <Link
                    to="/properties/anandam-estate-dharuhera"
                    className="p-4 rounded-2xl border border-borderlight bg-cream hover:border-gold-500 hover:shadow-md transition text-center space-y-1 block group"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 block">Sector 24</span>
                    <h4 className="font-serif text-sm font-bold text-charcoal-800 group-hover:text-gold-700 transition">Anandam Estate</h4>
                    <p className="text-[11px] text-slate-500">Residential plots (150–519 Sq.Yd)</p>
                    <span className="inline-block text-[11px] font-bold text-gold-700 pt-1">Explore Project &rarr;</span>
                  </Link>

                  <Link
                    to="/properties/tulip-city-sector-3-dharuhera"
                    className="p-4 rounded-2xl border border-borderlight bg-cream hover:border-gold-500 hover:shadow-md transition text-center space-y-1 block group"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 block">Sector 3</span>
                    <h4 className="font-serif text-sm font-bold text-charcoal-800 group-hover:text-gold-700 transition">Tulip City</h4>
                    <p className="text-[11px] text-slate-500">Residential plots (88–141 Sq.Yd)</p>
                    <span className="inline-block text-[11px] font-bold text-gold-700 pt-1">Explore Project &rarr;</span>
                  </Link>

                  <Link
                    to="/properties/ekta-enclave-bhiwadi-alwar-highway"
                    className="p-4 rounded-2xl border border-borderlight bg-cream hover:border-gold-500 hover:shadow-md transition text-center space-y-1 block group"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 block">Bhiwadi–Alwar Hwy</span>
                    <h4 className="font-serif text-sm font-bold text-charcoal-800 group-hover:text-gold-700 transition">Ekta Enclave</h4>
                    <p className="text-[11px] text-slate-500">Plotted Development</p>
                    <span className="inline-block text-[11px] font-bold text-gold-700 pt-1">Explore Project &rarr;</span>
                  </Link>
                </div>
              </div>
            </section>

            {/* Section 6: How to Evaluate a Property Location (Framework) */}
            <section id="how-to-evaluate-location" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                6. How to Evaluate a Property Location (Step-by-Step Framework)
              </h2>
              <p>
                To avoid confusion when visiting multiple locations, follow this sequential 8-stage evaluation pipeline:
              </p>

              {/* Visual Pipeline Bar */}
              <div className="p-5 rounded-2xl bg-charcoal-900 text-white space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-400 block">
                  The 8-Step Property Location Evaluation Pipeline:
                </span>
                <div className="text-xs sm:text-sm font-semibold flex flex-wrap items-center gap-2 text-slate-200">
                  <span className="bg-charcoal-800 px-3 py-1.5 rounded-lg border border-slate-700 text-gold-400">Location</span>
                  <span>&rarr;</span>
                  <span className="bg-charcoal-800 px-3 py-1.5 rounded-lg border border-slate-700">Connectivity</span>
                  <span>&rarr;</span>
                  <span className="bg-charcoal-800 px-3 py-1.5 rounded-lg border border-slate-700">Surroundings</span>
                  <span>&rarr;</span>
                  <span className="bg-charcoal-800 px-3 py-1.5 rounded-lg border border-slate-700">Documents</span>
                  <span>&rarr;</span>
                  <span className="bg-charcoal-800 px-3 py-1.5 rounded-lg border border-slate-700">Property Details</span>
                  <span>&rarr;</span>
                  <span className="bg-charcoal-800 px-3 py-1.5 rounded-lg border border-slate-700">Budget</span>
                  <span>&rarr;</span>
                  <span className="bg-charcoal-800 px-3 py-1.5 rounded-lg border border-slate-700 text-emerald-400">Site Visit</span>
                  <span>&rarr;</span>
                  <span className="bg-gold-500 text-charcoal-950 px-3 py-1.5 rounded-lg font-bold">Decision</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600">
                By sticking to this structured workflow, buyers prevent emotional decisions and ensure that every parameter — from highway access to title verification — is verified before reaching the decision stage.
              </p>
            </section>

            {/* Section 7: Common Mistakes Property Buyers Should Avoid */}
            <section id="common-mistakes-to-avoid" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                7. Common Mistakes Property Buyers Should Avoid
              </h2>
              <p>
                Every year, property buyers encounter unexpected hurdles by overlooking fundamental guidelines. Being aware of common pitfalls helps you navigate the Dharuhera property market with clarity:
              </p>

              <div className="space-y-3 pt-1">
                {[
                  {
                    err: 'Deciding solely on the cheapest price per square yard',
                    fix: 'A low-priced plot in a water-logged, inaccessible location often costs substantially more in future land filling, road building, and civic delays.'
                  },
                  {
                    err: 'Overlooking approach road width and legal right-of-way',
                    fix: 'Ensure that the approach road leading to your sector or plot is a designated public road rather than private agricultural land.'
                  },
                  {
                    err: 'Skipping independent document and title search',
                    fix: 'Always review registry copies, ownership deeds, non-encumbrance status, and mutation records before paying earnest money.'
                  },
                  {
                    err: 'Failing to conduct an on-ground physical site inspection',
                    fix: 'Satellite images cannot convey high-tension wire positions, physical drainage levels, or neighbourhood traffic sounds.'
                  },
                  {
                    err: 'Relying solely on speculative promotional claims',
                    fix: 'Base investment decisions on verified existing infrastructure rather than unconfirmed verbal timelines.'
                  },
                  {
                    err: 'Misunderstanding long-term family requirements',
                    fix: 'Match plot dimensions and location to your actual plans — whether constructing immediately or holding for long-term family use.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white border border-red-100 shadow-2xs space-y-1">
                    <span className="text-xs font-bold text-red-700 flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-red-100 text-red-700 text-[10px] flex items-center justify-center font-bold">✕</span>
                      Mistake: {item.err}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 pl-5.5">
                      <strong className="text-charcoal-800">Remedy:</strong> {item.fix}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 8: Why Local Property Guidance Can Help */}
            <section id="why-local-guidance-matters" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                8. Why Local Property Guidance Can Help
              </h2>
              <p>
                Navigating an unfamiliar regional property market can feel overwhelming. Working with an experienced <strong className="text-charcoal-900 font-semibold">property consultant in Dharuhera</strong> provides practical clarity that remote listing aggregators cannot match.
              </p>
              <p>
                Local advisors offer on-the-ground value across several dimensions:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-700">
                <li>
                  <strong className="text-charcoal-900 font-semibold">Objective Market Comparison:</strong> Comparing available options across Sector 19, Sector 24, Sector 3, and highway corridors without bias toward a single developer.
                </li>
                <li>
                  <strong className="text-charcoal-900 font-semibold">Transparent Document Verification:</strong> Reviewing registry papers, demarcation stones, and municipal approvals before initiating transactions.
                </li>
                <li>
                  <strong className="text-charcoal-900 font-semibold">Structured Site Visits:</strong> Coordinating physical inspections to examine approach roads, electricity poles, and boundary markers in person.
                </li>
                <li>
                  <strong className="text-charcoal-900 font-semibold">Direct Advisory Support:</strong> Guiding buyers through pricing comparisons, negotiation norms, and local registry procedures.
                </li>
              </ul>
              <p>
                You can explore our complete suite of <Link to="/services" className="font-semibold text-gold-700 hover:underline">real estate services in Dharuhera</Link> or learn more <Link to="/about" className="font-semibold text-gold-700 hover:underline">About Vedik Realty</Link> and our advisory philosophy.
              </p>
            </section>

            {/* Section 9: Final Takeaway */}
            <section id="final-takeaway" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                9. Final Takeaway
              </h2>
              <p>
                A sound decision in <strong className="text-charcoal-900 font-semibold">property investment in Dharuhera</strong> is never built on price alone. It requires balanced evaluation of location, accessibility, legal documentation, civic infrastructure, and personal requirement.
              </p>
              <p>
                By prioritising established sector connectivity, inspecting physical site boundaries, and confirming statutory papers, buyers can approach the Dharuhera property market with genuine confidence.
              </p>

              {/* CTA Box inside post */}
              <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-cream border border-borderlight space-y-4 text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-700 block">
                  Looking for Property in Dharuhera?
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-charcoal-800">
                  Connect with Vedik Realty for Genuine Property Guidance
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
                  Explore residential plots and plotted township developments across Dharuhera and Bhiwadi.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    to="/properties"
                    className="px-6 py-2.5 rounded-xl bg-charcoal-900 text-white hover:bg-gold-500 hover:text-charcoal-950 text-xs font-bold uppercase tracking-wider transition shadow-sm"
                  >
                    View Properties
                  </Link>
                  <Link
                    to="/contact"
                    className="px-6 py-2.5 rounded-xl bg-white border border-borderlight text-charcoal-800 hover:border-gold-500 hover:text-gold-700 text-xs font-bold uppercase tracking-wider transition shadow-sm"
                  >
                    Contact Vedik Realty
                  </Link>
                  <a
                    href="https://wa.me/919053848222?text=Hi%20Vedik%20Realty,%20I%20am%20interested%20in%20property%20investment%20in%20Dharuhera.%20Please%20guide%20me."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider transition shadow-sm flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
                <div className="pt-2 text-xs text-slate-500 space-y-1">
                  <p><strong>Office:</strong> SCO-02, First Floor, Anandam Awaas, Sector 19, Dharuhera, Haryana</p>
                  <p><strong>Phone:</strong> <a href="tel:+919053848222" className="text-gold-700 font-bold hover:underline">+91 90538 48222</a> &bull; <strong>Website:</strong> <a href="https://www.vedikrealty.com" className="text-gold-700 font-bold hover:underline">www.vedikrealty.com</a></p>
                </div>
              </div>
            </section>

          </div>
        ) : post.id === 6 ? (
          /* POST 6 CONTENT: Best Areas to Buy Residential Plots in Dharuhera */
          <div className="prose prose-slate max-w-none space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">

            {/* Intro Lead */}
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-charcoal-800 font-medium leading-relaxed bg-white p-5 rounded-2xl border-l-4 border-gold-500 shadow-xs">
                <strong>Dharuhera</strong>, located in the Rewari district of Haryana, is a residential and industrial destination for property buyers exploring opportunities in the Delhi NCR region. Its proximity to NH-48, Bhiwadi, Rewari and Manesar makes it an interesting location for families, working professionals and property investors.
              </p>
              <p>
                If you are planning to buy{' '}
                <Link to="/properties" className="font-semibold text-gold-700 hover:underline">
                  property in Dharuhera
                </Link>
                , choosing the right sector is an important part of your property journey.
              </p>
            </div>

            {/* Section 1: Sector 19 */}
            <section id="sector-19" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                1. Sector 19 – MGH Anandam Awaas
              </h2>
              <p>
                Sector 19 is one of the locations to explore for buyers interested in residential plotted developments in Dharuhera.{' '}
                <Link to="/properties/anandam-awaas-dharuhera" className="font-semibold text-gold-700 hover:underline">
                  MGH Anandam Awaas
                </Link>{' '}
                offers residential plot options for buyers planning to build their own homes.
              </p>
              <div className="p-5 rounded-2xl bg-white border border-borderlight shadow-xs space-y-3">
                <h3 className="font-serif text-lg font-bold text-charcoal-800 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-gold-700" />
                  <span>Project Highlights</span>
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                  {[
                    'Residential plotted township',
                    'Plot options of 102, 110, 116, 145, 164 and 177 square yards',
                    'Wide internal roads',
                    'Parks and green spaces',
                    'Connectivity to NH-48 and KMP Expressway',
                    'Gated township'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p>
                Buyers looking for residential plots in Sector 19 Dharuhera can explore{' '}
                <Link to="/properties/anandam-awaas-dharuhera" className="font-semibold text-gold-700 hover:underline">
                  MGH Anandam Awaas
                </Link>{' '}
                through Vedik Realty.
              </p>
            </section>

            {/* Section 2: Sector 3 */}
            <section id="sector-3" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                2. Sector 3 – Tulip City
              </h2>
              <p>
                <Link to="/properties/tulip-city-sector-3-dharuhera" className="font-semibold text-gold-700 hover:underline">
                  Tulip City
                </Link>{' '}
                in Sector 3, Dharuhera, is another residential plotted development worth exploring. Its location near NH-48 makes it relevant for buyers who consider highway connectivity an important factor when purchasing property.
              </p>
              <div className="p-5 rounded-2xl bg-white border border-borderlight shadow-xs space-y-3">
                <h3 className="font-serif text-lg font-bold text-charcoal-800 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-gold-700" />
                  <span>Project Highlights</span>
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                  {[
                    'Residential plot options',
                    '125 and 141 square yard plot options',
                    'DDJAY residential plotted development',
                    'Parks and green areas',
                    'Wide roads',
                    'Connectivity to NH-48'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p>
                <Link to="/properties/tulip-city-sector-3-dharuhera" className="font-semibold text-gold-700 hover:underline">
                  Tulip City
                </Link>{' '}
                can be considered by buyers looking for residential property in Dharuhera for personal use or long-term ownership.
              </p>
            </section>

            {/* Section 3: Sector 24 */}
            <section id="sector-24" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                3. Sector 24 – Anandam Estate
              </h2>
              <p>
                <Link to="/properties/anandam-estate-dharuhera" className="font-semibold text-gold-700 hover:underline">
                  Anandam Estate
                </Link>{' '}
                in Sector 24, Dharuhera, is a residential plotted development by MGH. Buyers interested in purchasing residential land can explore the project based on their budget, location preferences and construction requirements.
              </p>
              <div className="p-5 rounded-2xl bg-cream border border-borderlight space-y-3">
                <h3 className="font-serif text-lg font-bold text-charcoal-800">Factors to Consider</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                  {[
                    'Residential plot availability',
                    'Surrounding infrastructure',
                    'Road connectivity',
                    'Project development status',
                    'Long-term residential requirements'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Section 4: Comparing Locations */}
            <section id="comparing-locations" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Comparing Residential Plot Locations in Dharuhera
              </h2>

              <div className="overflow-x-auto rounded-2xl border border-borderlight bg-white shadow-xs">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-cream border-b border-borderlight text-charcoal-800 font-bold">
                      <th className="py-3.5 px-4">Sector</th>
                      <th className="py-3.5 px-4">Project</th>
                      <th className="py-3.5 px-4">Plot Sizes &amp; Starting Base Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-borderlight">
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">
                        <Link to="/locations/sector-19-dharuhera" className="text-gold-700 hover:underline">Sector 19</Link>
                      </td>
                      <td className="py-3 px-4">
                        <Link to="/properties/anandam-awaas-dharuhera" className="font-semibold text-gold-700 hover:underline">
                          MGH Anandam Awaas (DDJAY)
                        </Link>
                      </td>
                      <td className="py-3 px-4">102–177 Sq. Yards • ₹65,000/Sq.Yd (From ₹66.30 Lakh)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">
                        <Link to="/locations/sector-3-dharuhera" className="text-gold-700 hover:underline">Sector 3</Link>
                      </td>
                      <td className="py-3 px-4">
                        <Link to="/properties/tulip-city-sector-3-dharuhera" className="font-semibold text-gold-700 hover:underline">
                          Tulip City (DDJAY)
                        </Link>
                      </td>
                      <td className="py-3 px-4">125 &amp; 141 Sq. Yards • ₹75,000/Sq.Yd (From ₹93.75 Lakh)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">
                        <Link to="/locations/sector-24-dharuhera" className="text-gold-700 hover:underline">Sector 24</Link>
                      </td>
                      <td className="py-3 px-4">
                        <Link to="/properties/anandam-estate-dharuhera" className="font-semibold text-gold-700 hover:underline">
                          Anandam Estate
                        </Link>
                      </td>
                      <td className="py-3 px-4">150–519 Sq. Yards • ₹55,000–₹70,000/Sq.Yd (From ₹1.05 Cr)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                The right location depends on your budget, preferred plot size, connectivity requirements and purpose of purchase.
              </p>
            </section>

            {/* Section 5: Why Dharuhera */}
            <section id="why-dharuhera" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Why Consider Buying Property in Dharuhera?
              </h2>
              <p>Dharuhera offers several factors that property buyers may find attractive:</p>
              <ul className="space-y-2 text-sm">
                {[
                  'Connectivity through NH-48',
                  'Proximity to industrial and employment hubs',
                  'Residential development opportunities',
                  'Multiple plotted township options',
                  'Access to nearby cities and markets',
                  'Potential for future infrastructure development'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-600">
                However, buyers should independently evaluate current development, property prices and market conditions before making a purchase.
              </p>
            </section>

            {/* Section 6: Important Things to Check */}
            <section id="things-to-check" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Important Things to Check Before Buying a Plot
              </h2>
              <p>Before finalising any residential plot in Dharuhera, make sure to check:</p>
              <div className="p-5 rounded-2xl bg-white border border-borderlight shadow-xs space-y-2.5">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                  {[
                    'Property ownership and title documents',
                    'Applicable RERA registration and project approvals',
                    'Plot dimensions and facing direction',
                    'Road width and accessibility',
                    'Electricity, water and drainage facilities',
                    'Total purchase cost and additional charges',
                    'Current availability and development status'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <FileCheck className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p>
                A physical site visit can help you understand the location and surrounding infrastructure more clearly.
              </p>
            </section>

            {/* Section 7: FAQ */}
            <section id="faq" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {[
                  {
                    q: 'Which sector is suitable for buying residential plots in Dharuhera?',
                    a: 'Sector 3, Sector 19 and Sector 24 are locations buyers can explore. The most suitable sector depends on individual requirements and budget.'
                  },
                  {
                    q: 'Are residential plots available near NH-48 in Dharuhera?',
                    a: 'Residential plotted developments are located in areas with access to NH-48. Contact Vedik Realty for current property options and availability.'
                  },
                  {
                    q: 'Can I buy a plot in Dharuhera to build my own house?',
                    a: 'Yes, subject to applicable land-use permissions, building regulations and project conditions.'
                  },
                  {
                    q: 'How can I arrange a property site visit in Dharuhera?',
                    a: 'You can contact Vedik Realty to discuss your requirements, explore available properties and arrange a site visit.'
                  }
                ].map((faq) => (
                  <div key={faq.q} className="p-4 rounded-2xl bg-white border border-borderlight shadow-xs space-y-1">
                    <h3 className="font-serif text-base font-bold text-charcoal-800">{faq.q}</h3>
                    <p className="text-sm text-slate-600">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Closing & Internal Links */}
            <section className="space-y-4 pt-4">
              <div className="p-5 rounded-2xl bg-white border border-borderlight shadow-xs space-y-3">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-charcoal-800">
                  Find the Right Property with Vedik Realty
                </h2>
                <p className="text-sm">
                  Whether you are searching for residential plots or residential land in Dharuhera, Vedik Realty helps you explore suitable options based on your requirements.
                </p>
                <p className="text-sm">
                  Explore{' '}
                  <Link to="/properties/anandam-awaas-dharuhera" className="font-semibold text-gold-700 hover:underline">
                    MGH Anandam Awaas
                  </Link>
                  ,{' '}
                  <Link to="/properties/tulip-city-sector-3-dharuhera" className="font-semibold text-gold-700 hover:underline">
                    Tulip City
                  </Link>
                  ,{' '}
                  <Link to="/properties/anandam-estate-dharuhera" className="font-semibold text-gold-700 hover:underline">
                    Anandam Estate
                  </Link>{' '}
                  and other property opportunities in Dharuhera.
                </p>
              </div>

              <div className="bg-cream p-6 rounded-2xl border border-borderlight space-y-3 text-xs sm:text-sm">
                <p className="font-bold text-charcoal-800">Contact Vedik Realty</p>
                <ul className="space-y-1.5 text-slate-700">
                  <li className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gold-700 shrink-0" />
                    <span>Sector 19, Dharuhera, Haryana</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <PhoneCall className="w-4 h-4 text-gold-700 shrink-0" />
                    <span>
                      <a href="tel:+919053848222" className="hover:text-gold-700 font-semibold">+91 90538 48222</a>
                      {' | '}
                      <a href="tel:+919728295353" className="hover:text-gold-700 font-semibold">+91 97282 95353</a>
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ExternalLink className="w-4 h-4 text-gold-700 shrink-0" />
                    <a href="https://www.vedikrealty.com/" className="hover:text-gold-700 font-semibold">www.vedikrealty.com</a>
                  </li>
                </ul>
                <p className="pt-2 italic text-slate-500 font-serif text-xs">
                  Vedik Realty – Finding Spaces, Building Futures.
                </p>
              </div>
              <p className="text-xs text-slate-500 italic">
                Property availability, pricing, amenities and project details are subject to change and should be verified before purchase.
              </p>
            </section>

          </div>
        ) : post.id === 5 ? (
          /* POST 5 CONTENT: Tulip City Sector 3 Dharuhera */
          <div className="prose prose-slate max-w-none space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">

            {/* Intro Lead */}
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-charcoal-800 font-medium leading-relaxed bg-white p-5 rounded-2xl border-l-4 border-gold-500 shadow-xs">
                Are you looking for <strong>residential plots in Dharuhera, Haryana</strong>, with convenient highway connectivity and planned residential surroundings? <strong>Tulip City</strong>, located in Sector 3, Dharuhera, is a residential plotted development offering property opportunities for buyers planning to build their dream home or explore long-term property ownership.
              </p>
              <p>
                With its connectivity towards NH-48, wide roads and green surroundings, Tulip City is a project worth exploring for buyers searching for{' '}
                <Link to="/properties" className="font-semibold text-gold-700 hover:underline">
                  property in Dharuhera
                </Link>.
              </p>
              <p>
                Vedik Realty provides property consultation, project information and site visit assistance to help buyers make informed decisions.
              </p>
            </div>

            {/* Section 1: Project Overview */}
            <section id="project-overview" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Tulip City Dharuhera – Project Overview
              </h2>
              <p>
                <Link to="/properties/tulip-city-sector-3-dharuhera" className="font-semibold text-gold-700 hover:underline">
                  Tulip City Sector 3 Dharuhera
                </Link>{' '}
                is a residential plotted development offering residential land options within a planned township environment.
              </p>
              <div className="p-5 rounded-2xl bg-white border border-borderlight shadow-xs space-y-3">
                <h3 className="font-serif text-lg font-bold text-charcoal-800 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-gold-700" />
                  <span>Featured Property Details</span>
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                  {[
                    'Project Name: Tulip City',
                    'Location: Sector 3, Dharuhera, Haryana',
                    'Property Type: Residential Plot',
                    'Plot Sizes: 125 and 141 Square Yards',
                    'Scheme: DDJAY (Lord Venkateshwara Buildcon Pvt. Ltd.)',
                    'Indicative Price: ₹75,000 Per Gaj',
                    'Connectivity: NH-48',
                    'Wide Internal Roads',
                    'Parks and Green Spaces',
                    'Planned Residential Infrastructure'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm text-slate-600">
                Current plot availability and project details should be confirmed before booking.
              </p>
            </section>

            {/* Section 2: Plot Price */}
            <section id="plot-price" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Tulip City Dharuhera Plot Price
              </h2>
              <p>
                If you are searching for 125 or 141 gaj residential plots in Dharuhera, Tulip City offers DDJAY plotted options worth evaluating.
              </p>

              <div className="overflow-x-auto rounded-2xl border border-borderlight bg-white shadow-xs">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-cream border-b border-borderlight text-charcoal-800 font-bold">
                      <th className="py-3.5 px-4">Plot Size</th>
                      <th className="py-3.5 px-4">Indicative Rate</th>
                      <th className="py-3.5 px-4">Estimated Base Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-borderlight">
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">125 Sq. Yards</td>
                      <td className="py-3 px-4">₹75,000 Per Gaj</td>
                      <td className="py-3 px-4 font-bold text-gold-700">₹93,75,000 (₹93.75 Lakh)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">141 Sq. Yards</td>
                      <td className="py-3 px-4">₹75,000 Per Gaj</td>
                      <td className="py-3 px-4 font-bold text-gold-700">₹1,05,75,000 (₹1.06 Cr)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 italic">
                Prices are indicative base plot values based on information provided on 28 December 2026 (₹75,000 per sq. yard). Registration charges, applicable taxes, development charges and other expenses may be additional. Buyers should confirm the final property cost and payment terms with Vedik Realty.
              </p>
            </section>

            {/* Section 3: Location Advantages */}
            <section id="location-advantages" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Location Advantages of Tulip City Sector 3 Dharuhera
              </h2>
              <p>
                Location plays an important role when purchasing residential property. Tulip City is situated in Sector 3, Dharuhera, with road connectivity towards NH-48 and nearby residential and industrial areas.
              </p>
              <div className="p-5 rounded-2xl bg-cream border border-borderlight space-y-2.5">
                <h3 className="font-serif text-lg font-bold text-charcoal-800 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-gold-700" />
                  <span>Key Location Advantages</span>
                </h3>
                <ul className="space-y-2 text-sm">
                  {[
                    'Connectivity towards Delhi–Jaipur Highway (NH-48)',
                    'Road access towards Gurugram and Manesar',
                    'Connectivity to Bhiwadi and Rewari',
                    'Proximity to nearby industrial and employment areas',
                    'Access to residential neighbourhoods and local facilities'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p>
                Buyers should evaluate actual travel distances and surrounding infrastructure during a personal site visit.
              </p>
            </section>

            {/* Section 4: Township Features */}
            <section id="township-features" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Township Features and Residential Amenities
              </h2>
              <p>
                Tulip City promotional information highlights several features designed to support residential living.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Wide Internal Roads',
                    desc: 'Planned internal roads provide access to residential plots and support movement within the township.'
                  },
                  {
                    title: 'Parks and Green Areas',
                    desc: 'Green spaces and parks contribute to the residential environment and offer opportunities for outdoor activities.'
                  },
                  {
                    title: 'Planned Residential Development',
                    desc: 'The township offers residential plot options for buyers who wish to construct a home according to their requirements, subject to applicable building regulations.'
                  },
                  {
                    title: 'East-Facing Residential Plot',
                    desc: 'The featured 125 square yard plot is advertised as east-facing. Buyers who prefer a particular orientation can explore this option and verify its actual facing and dimensions during a site visit.'
                  }
                ].map((feature) => (
                  <div key={feature.title} className="p-5 rounded-2xl bg-white border border-borderlight shadow-xs space-y-1.5">
                    <h3 className="font-serif text-lg font-bold text-charcoal-800">{feature.title}</h3>
                    <p className="text-sm text-slate-600">{feature.desc}</p>
                  </div>
                ))}
              </div>
              <div className="p-5 rounded-2xl bg-white border border-borderlight shadow-xs space-y-1.5">
                <h3 className="font-serif text-lg font-bold text-charcoal-800">Essential Infrastructure</h3>
                <p className="text-sm text-slate-600">
                  Buyers should check the current availability and operational status of electricity, water supply, drainage and other essential facilities before purchasing.
                </p>
              </div>
            </section>

            {/* Section 5: Why Consider */}
            <section id="why-consider" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Why Consider Property in Tulip City Dharuhera?
              </h2>
              <p>
                For individuals exploring residential plots near NH-48, Tulip City offers several factors worth considering:
              </p>
              <ul className="space-y-2 text-sm">
                {[
                  'Residential plot options in Sector 3',
                  'Connectivity towards major highways',
                  'Planned residential surroundings',
                  'Parks and open green spaces',
                  'Opportunity to construct a customised home',
                  'Proximity to nearby employment areas'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-600">
                Property appreciation is influenced by market conditions, infrastructure development, demand and project progress. Buyers should conduct independent research before making an investment decision.
              </p>
            </section>

            {/* Section 6: Tulip City vs MGH Anandam */}
            <section id="tulip-vs-anandam" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Tulip City vs MGH Anandam Dharuhera
              </h2>
              <p>
                Buyers searching for residential plots in Dharuhera can also explore{' '}
                <Link to="/blog/mgh-anandam-sector-19-dharuhera-plots-price" className="font-semibold text-gold-700 hover:underline">
                  MGH Anandam in Sector 19
                </Link>.
              </p>

              <div className="overflow-x-auto rounded-2xl border border-borderlight bg-white shadow-xs">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-cream border-b border-borderlight text-charcoal-800 font-bold">
                      <th className="py-3.5 px-4">Feature</th>
                      <th className="py-3.5 px-4">Tulip City</th>
                      <th className="py-3.5 px-4">MGH Anandam</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-borderlight">
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">Location</td>
                      <td className="py-3 px-4">Sector 3</td>
                      <td className="py-3 px-4">Sector 19</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">Advertised Plot Sizes</td>
                      <td className="py-3 px-4">125 and 141 Sq. Yards</td>
                      <td className="py-3 px-4">102, 110, 116, 145, 164 and 177 Sq. Yards</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">Indicative Rate</td>
                      <td className="py-3 px-4 font-bold text-gold-700">₹75,000 Per Gaj</td>
                      <td className="py-3 px-4 font-bold text-gold-700">₹65,000 Per Gaj</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">Property Type</td>
                      <td className="py-3 px-4">Residential Plots</td>
                      <td className="py-3 px-4">Residential Plots</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">Connectivity</td>
                      <td className="py-3 px-4">NH-48</td>
                      <td className="py-3 px-4">NH-48 and KMP Expressway</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Both projects offer different property options. Buyers should compare location, plot dimensions, documentation, development status, infrastructure and total purchase cost before selecting a property. Explore our{' '}
                <Link to="/blog/mgh-anandam-sector-19-dharuhera-plots-price" className="font-semibold text-gold-700 hover:underline">
                  MGH Anandam Sector 19 Dharuhera project guide
                </Link>{' '}
                or visit our{' '}
                <Link to="/locations/sector-3-dharuhera" className="font-semibold text-gold-700 hover:underline">
                  Sector 3 Dharuhera Location Guide
                </Link>{' '}
                and{' '}
                <Link to="/properties/tulip-city-sector-3-dharuhera" className="font-semibold text-gold-700 hover:underline">
                  Tulip City Project Page
                </Link>
                .
              </p>
            </section>

            {/* Section 7: Things to Verify */}
            <section id="things-to-verify" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Things to Verify Before Buying a Plot in Tulip City
              </h2>
              <p>Before booking a residential plot, buyers should carefully review the following:</p>
              <div className="p-5 rounded-2xl bg-white border border-borderlight shadow-xs space-y-2.5">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                  {[
                    'Property ownership and title documents',
                    'Applicable RERA registration and project approvals',
                    'Approved township layout',
                    'Actual plot size and facing direction',
                    'Registry eligibility',
                    'Development and possession status',
                    'Loan eligibility and payment terms',
                    'Total property cost, including additional charges'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <FileCheck className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p>
                A personal site visit and independent legal document verification are recommended before making any payment.
              </p>
            </section>

            {/* Section 8: How Vedik Realty Can Help */}
            <section id="how-vedik-helps" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                How Vedik Realty Can Help You
              </h2>
              <p>
                Vedik Realty is a real estate and property consultancy based in Dharuhera, Haryana. We assist buyers in exploring suitable residential plots and residential land opportunities according to their requirements.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                {[
                  'Residential plot enquiries',
                  'Property buying and selling assistance',
                  'Project information',
                  'Property price and availability assistance',
                  'Site visit coordination',
                  'Real estate consultation'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/properties/tulip-city-sector-3-dharuhera"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-charcoal-800 hover:bg-gold-500 text-white hover:text-charcoal-900 font-bold text-xs uppercase tracking-wider transition shadow-sm"
                >
                  <span>View Tulip City Property</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/properties"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-borderlight bg-white hover:border-gold-500 text-charcoal-800 font-bold text-xs uppercase tracking-wider transition shadow-xs"
                >
                  <span>All Properties</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-borderlight bg-cream hover:border-gold-500 text-charcoal-800 font-bold text-xs uppercase tracking-wider transition shadow-xs"
                >
                  <span>Contact Vedik Realty</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </section>

            {/* Section 9: FAQ */}
            <section id="faq" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Frequently Asked Questions About Tulip City Dharuhera
              </h2>
              <div className="space-y-3">
                {[
                  {
                    q: 'Where is Tulip City located?',
                    a: 'Tulip City is located in Sector 3, Dharuhera, Haryana, with connectivity towards NH-48.'
                  },
                  {
                    q: 'What is the plot price in Tulip City Dharuhera?',
                    a: 'Residential plots in Tulip City are indicatively priced at ₹75,000 per gaj (based on 28 December 2026 information). Current pricing and availability should be confirmed with Vedik Realty.'
                  },
                  {
                    q: 'What is the estimated cost of 125 and 141 gaj plots in Tulip City?',
                    a: 'At the indicative rate of ₹75,000 per gaj, the estimated base value is ₹93,75,000 (₹93.75 lakh) for 125 sq. yards and ₹1,05,75,000 (₹1.06 crore) for 141 sq. yards, excluding additional applicable charges.'
                  },
                  {
                    q: 'Is an east-facing plot available in Tulip City?',
                    a: 'The featured 125 square yard plot is advertised as east-facing. Buyers should confirm its current availability and actual orientation.'
                  },
                  {
                    q: 'Is Tulip City RERA approved?',
                    a: 'Project promotional information mentions RERA approval. Buyers should independently verify the applicable RERA registration number, project details and approval documents through the official authority before purchasing.'
                  },
                  {
                    q: 'Is Tulip City suitable for residential construction?',
                    a: 'Tulip City is promoted as a residential plotted development. Construction is subject to applicable building regulations, approved plans and township guidelines.'
                  },
                  {
                    q: 'How can I arrange a site visit?',
                    a: 'Contact Vedik Realty to enquire about current property availability and schedule a site visit.'
                  }
                ].map((faq) => (
                  <div key={faq.q} className="p-4 rounded-2xl bg-white border border-borderlight shadow-xs space-y-1">
                    <h3 className="font-serif text-base font-bold text-charcoal-800">{faq.q}</h3>
                    <p className="text-sm text-slate-600">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Office Contact & Disclaimer */}
            <section className="space-y-4 pt-4">
              <div className="bg-cream p-6 rounded-2xl border border-borderlight space-y-3 text-xs sm:text-sm">
                <p className="font-bold text-charcoal-800">
                  Looking for an east-facing residential plot in Tulip City Sector 3 Dharuhera? Book Your Site Visit Today!
                </p>
                <ul className="space-y-1.5 text-slate-700">
                  <li className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gold-700 shrink-0" />
                    <span>First Floor, Anandam Awaas, SCO-02, Sector 19, Dharuhera, Haryana – 123106</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <PhoneCall className="w-4 h-4 text-gold-700 shrink-0" />
                    <span>
                      <a href="tel:+919053848222" className="hover:text-gold-700 font-semibold">+91 90538 48222</a>
                      {' | '}
                      <a href="tel:+919728295353" className="hover:text-gold-700 font-semibold">+91 97282 95353</a>
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ExternalLink className="w-4 h-4 text-gold-700 shrink-0" />
                    <a href="https://www.vedikrealty.com/" className="hover:text-gold-700 font-semibold">www.vedikrealty.com</a>
                  </li>
                </ul>
                <p className="pt-2 italic text-slate-500 font-serif text-xs">
                  VEDIK REALTY — Finding Spaces, Building Futures.
                </p>
              </div>
              <p className="text-xs text-slate-500 italic">
                Disclaimer: Property prices, availability, amenities, approvals, payment offers and project details are subject to confirmation and change. Buyers should independently verify relevant legal documents and project approvals before purchasing. Future property returns are not guaranteed.
              </p>
            </section>

          </div>
        ) : post.id === 4 ? (
          /* POST 4 CONTENT: MGH Anandam Sector 19 Dharuhera */
          <div className="prose prose-slate max-w-none space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">

            {/* Intro Lead */}
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-charcoal-800 font-medium leading-relaxed bg-white p-5 rounded-2xl border-l-4 border-gold-500 shadow-xs">
                Are you searching for premium <strong>residential plots in Dharuhera, Haryana</strong>? <strong>MGH Anandam</strong>, located in Sector 19, Dharuhera, is a residential plotted township offering property options for homebuyers and individuals exploring long-term real estate opportunities.
              </p>
              <p>
                With its location, planned infrastructure, green spaces and connectivity towards NH-48 and KMP Expressway, MGH Anandam is a project worth exploring for buyers looking to purchase land and build their dream home.
              </p>
              <p>
                Vedik Realty helps buyers explore available residential plots, understand project details and arrange property site visits in Dharuhera.
              </p>
            </div>

            {/* Section 1: Project Overview */}
            <section id="project-overview" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                MGH Anandam Dharuhera – Project Overview
              </h2>
              <p>
                MGH Anandam is a residential plotted development located in Sector 19, Dharuhera, Rewari, Haryana. The township is designed to offer residential plots within a planned environment with essential infrastructure and green surroundings.
              </p>
              <div className="p-5 rounded-2xl bg-white border border-borderlight shadow-xs space-y-3">
                <h3 className="font-serif text-lg font-bold text-charcoal-800 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-gold-700" />
                  <span>Project Highlights</span>
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                  {[
                    'Project Name: MGH Anandam',
                    'Location: Sector 19, Dharuhera, Haryana',
                    'Property Type: Residential Plots',
                    'Plot Sizes: 102, 110, 116, 145, 164 and 177 square yards',
                    'Indicative Price: ₹65,000 per gaj (DDJAY Scheme)',
                    'Gated Township',
                    'Wide Internal Roads',
                    'Parks and Green Spaces',
                    'Water and Electricity Facilities',
                    'Registry and Loan Facility Options'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Section 2: Plot Sizes and Prices */}
            <section id="plot-sizes-prices" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                MGH Anandam Sector 19 Dharuhera – Plot Sizes and Prices
              </h2>
              <p>
                Buyers looking for residential plots in Sector 19 Dharuhera can explore different plot sizes according to their budget, construction requirements and preferences.
              </p>

              <div className="overflow-x-auto rounded-2xl border border-borderlight bg-white shadow-xs">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-cream border-b border-borderlight text-charcoal-800 font-bold">
                      <th className="py-3.5 px-4">Plot Size</th>
                      <th className="py-3.5 px-4">Price Per Gaj</th>
                      <th className="py-3.5 px-4">Estimated Base Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-borderlight">
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">102 Sq. Yards</td>
                      <td className="py-3 px-4">₹65,000</td>
                      <td className="py-3 px-4 font-bold text-gold-700">₹66,30,000 (₹66.30 Lakh)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">110 Sq. Yards</td>
                      <td className="py-3 px-4">₹65,000</td>
                      <td className="py-3 px-4 font-bold text-gold-700">₹71,50,000 (₹71.50 Lakh)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">116 Sq. Yards</td>
                      <td className="py-3 px-4">₹65,000</td>
                      <td className="py-3 px-4 font-bold text-gold-700">₹75,40,000 (₹75.40 Lakh)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">145 Sq. Yards</td>
                      <td className="py-3 px-4">₹65,000</td>
                      <td className="py-3 px-4 font-bold text-gold-700">₹94,25,000 (₹94.25 Lakh)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">164 Sq. Yards</td>
                      <td className="py-3 px-4">₹65,000</td>
                      <td className="py-3 px-4 font-bold text-gold-700">₹1,06,60,000 (₹1.07 Cr)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-charcoal-800">177 Sq. Yards</td>
                      <td className="py-3 px-4">₹65,000</td>
                      <td className="py-3 px-4 font-bold text-gold-700">₹1,15,05,000 (₹1.15 Cr)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 italic">
                The above prices are indicative calculations based on the advertised rate. Registration charges, applicable taxes, additional charges and other expenses may not be included.
              </p>
              <p>
                Contact Vedik Realty for the latest plot availability, final pricing and payment details.
              </p>
            </section>

            {/* Section 3: Location and Connectivity */}
            <section id="location-connectivity" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Location and Connectivity of MGH Anandam
              </h2>
              <p>
                Location is an important factor when purchasing residential property in Dharuhera. MGH Anandam is situated in Sector 19, with connectivity towards major road networks and nearby residential and industrial areas.
              </p>
              <div className="p-5 rounded-2xl bg-cream border border-borderlight space-y-2.5">
                <h3 className="font-serif text-lg font-bold text-charcoal-800 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-gold-700" />
                  <span>Location Advantages</span>
                </h3>
                <ul className="space-y-2 text-sm">
                  {[
                    'Connectivity towards NH-48',
                    'Access towards KMP Expressway',
                    'Connectivity to Bhiwadi and Rewari',
                    'Road connectivity towards Gurugram and Manesar',
                    'Proximity to residential and industrial areas'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p>
                Buyers should visit the project personally to evaluate actual travel distances, road access and surrounding infrastructure.
              </p>
            </section>

            {/* Section 4: Township Features and Amenities */}
            <section id="township-features" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Township Features and Amenities
              </h2>
              <p>
                MGH Anandam offers a planned residential environment for buyers looking to construct their own homes.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Gated Residential Township',
                    desc: 'A gated township layout provides a defined residential environment with designated entry and exit points.'
                  },
                  {
                    title: 'Wide Internal Roads',
                    desc: 'The project promotional information highlights internal roads of 30 feet, 40 feet and 60 feet, supporting movement within the township.'
                  },
                  {
                    title: 'Parks and Green Spaces',
                    desc: 'Planned parks and open green spaces contribute to the residential surroundings and provide areas for outdoor activities.'
                  },
                  {
                    title: 'Essential Infrastructure',
                    desc: 'The project information includes provisions for water supply, electricity and sewerage infrastructure. Buyers should confirm the current operational status of these facilities during their site visit.'
                  }
                ].map((feature) => (
                  <div key={feature.title} className="p-5 rounded-2xl bg-white border border-borderlight shadow-xs space-y-1.5">
                    <h3 className="font-serif text-lg font-bold text-charcoal-800">{feature.title}</h3>
                    <p className="text-sm text-slate-600">{feature.desc}</p>
                  </div>
                ))}
              </div>
              <div className="p-5 rounded-2xl bg-white border border-borderlight shadow-xs space-y-1.5">
                <h3 className="font-serif text-lg font-bold text-charcoal-800">Flexible Home Construction</h3>
                <p className="text-sm text-slate-600">
                  Purchasing a residential plot allows buyers to plan their future home according to their requirements, subject to applicable building regulations and township guidelines.
                </p>
              </div>
            </section>

            {/* Section 5: Why Consider */}
            <section id="why-consider" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Why Consider Residential Plots in MGH Anandam?
              </h2>
              <p>
                For buyers exploring property in Dharuhera, MGH Anandam offers several factors worth considering:
              </p>
              <ul className="space-y-2 text-sm">
                {[
                  'Residential plot options in different sizes',
                  'Planned township surroundings',
                  'Connectivity towards major highways',
                  'Opportunity to construct a customised home',
                  'Proximity to established residential and industrial areas',
                  'Potential for long-term property ownership'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-600">
                Future property appreciation depends on market demand, infrastructure development, project progress and other economic factors. Buyers should evaluate these factors independently before purchasing.
              </p>
            </section>

            {/* Section 6: Who Can Consider */}
            <section id="who-can-consider" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Who Can Consider Buying a Plot in MGH Anandam?
              </h2>
              <p>MGH Anandam may be suitable for:</p>
              <ul className="space-y-2 text-sm">
                {[
                  'Families planning to build their dream home',
                  'First-time residential plot buyers',
                  'Working professionals in nearby industrial areas',
                  'Buyers looking for property near NH-48',
                  'Individuals exploring long-term real estate opportunities in Dharuhera'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 7: Important Things to Verify */}
            <section id="things-to-verify" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Important Things to Verify Before Booking a Plot
              </h2>
              <p>Before purchasing any residential plot in Dharuhera, buyers should verify:</p>
              <div className="p-5 rounded-2xl bg-white border border-borderlight shadow-xs space-y-2.5">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                  {[
                    'Property ownership and title documents',
                    'Applicable RERA registration and project approvals',
                    'Approved township layout',
                    'Actual plot dimensions and facing',
                    'Registry eligibility',
                    'Loan eligibility and financing terms',
                    'Development status and possession details',
                    'Total property cost and additional charges'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <FileCheck className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p>
                A personal site visit and independent document verification are recommended before making any booking or payment.
              </p>
            </section>

            {/* Section 8: Why Choose Vedik Realty */}
            <section id="why-vedik-realty" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Why Choose Vedik Realty for MGH Anandam Property Enquiries?
              </h2>
              <p>
                Vedik Realty is a real estate and property consultancy based in Sector 19, Dharuhera, Haryana. We help buyers explore residential plots, understand available property options and make informed property decisions.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                {[
                  'Residential plot enquiries',
                  'Project information and property consultation',
                  'Property price and availability assistance',
                  'Site visit coordination',
                  'Property buying and selling assistance',
                  'Residential plot and land enquiries'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/properties/anandam-awaas-dharuhera"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-charcoal-800 hover:bg-gold-500 text-white hover:text-charcoal-900 font-bold text-xs uppercase tracking-wider transition shadow-sm"
                >
                  <span>View Anandam Awaas Plots</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/locations/sector-19-dharuhera"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-borderlight hover:border-gold-500 text-charcoal-800 font-bold text-xs uppercase tracking-wider transition shadow-xs"
                >
                  <span>Sector 19 Location Guide</span>
                </Link>
                <Link
                  to="/properties"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cream border border-borderlight hover:border-gold-500 text-charcoal-800 font-bold text-xs uppercase tracking-wider transition shadow-xs"
                >
                  <span>All Plots in Dharuhera</span>
                </Link>
              </div>
            </section>

            {/* Section 9: FAQ */}
            <section id="faq" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800 border-b border-borderlight pb-2">
                Frequently Asked Questions About MGH Anandam Dharuhera
              </h2>
              <div className="space-y-3">
                {[
                  {
                    q: 'Where is MGH Anandam located?',
                    a: 'MGH Anandam is located in Sector 19, Dharuhera, Rewari, Haryana.'
                  },
                  {
                    q: 'What plot sizes are available in MGH Anandam?',
                    a: 'Confirmed plot size options include 102, 110, 116, 145, 164 and 177 square yards. Current inventory is subject to availability.'
                  },
                  {
                    q: 'What is the plot price in MGH Anandam Dharuhera?',
                    a: 'The indicative rate is ₹65,000 per gaj (based on 28 December 2026 information). Buyers should contact Vedik Realty for the latest price and complete cost details.'
                  },
                  {
                    q: 'What is the estimated price of a 116 gaj plot?',
                    a: 'At the indicative rate of ₹65,000 per gaj, the estimated base price of a 116 square yard plot is ₹75,40,000 (₹75.40 lakh), excluding additional applicable charges.'
                  },
                  {
                    q: 'Is MGH Anandam connected to NH-48?',
                    a: 'The project is located in Sector 19, Dharuhera, with connectivity towards NH-48 and KMP Expressway.'
                  },
                  {
                    q: 'Is a home loan facility available?',
                    a: 'Loan facility options are mentioned in the project promotional information. Actual eligibility, approval and financing terms depend on the lender and property documentation.'
                  },
                  {
                    q: 'How can I book a site visit for MGH Anandam?',
                    a: 'You can contact Vedik Realty directly to enquire about available residential plots and schedule a site visit.'
                  }
                ].map((faq) => (
                  <div key={faq.q} className="p-4 rounded-2xl bg-white border border-borderlight shadow-xs space-y-1">
                    <h3 className="font-serif text-base font-bold text-charcoal-800">{faq.q}</h3>
                    <p className="text-sm text-slate-600">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Office Contact & Disclaimer */}
            <section className="space-y-4 pt-4">
              <div className="bg-cream p-6 rounded-2xl border border-borderlight space-y-3 text-xs sm:text-sm">
                <p className="font-bold text-charcoal-800">
                  Looking for residential plots in MGH Anandam Sector 19 Dharuhera? Book Your Site Visit Today!
                </p>
                <ul className="space-y-1.5 text-slate-700">
                  <li className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gold-700 shrink-0" />
                    <span>First Floor, Anandam Awaas, SCO-02, Sector 19, Dharuhera, Haryana – 123106</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <PhoneCall className="w-4 h-4 text-gold-700 shrink-0" />
                    <span>
                      <a href="tel:+919053848222" className="hover:text-gold-700 font-semibold">+91 90538 48222</a>
                      {' | '}
                      <a href="tel:+919728295353" className="hover:text-gold-700 font-semibold">+91 97282 95353</a>
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ExternalLink className="w-4 h-4 text-gold-700 shrink-0" />
                    <a href="https://www.vedikrealty.com/" className="hover:text-gold-700 font-semibold">www.vedikrealty.com</a>
                  </li>
                </ul>
                <p className="pt-2 italic text-slate-500 font-serif text-xs">
                  VEDIK REALTY — Finding Spaces, Building Futures.
                </p>
              </div>
              <p className="text-xs text-slate-500 italic">
                Disclaimer: Prices, plot availability, amenities, approvals, financing facilities and project details are subject to confirmation and change. Buyers should independently verify all legal documents and applicable approvals before making a purchase. Future property returns are not guaranteed.
              </p>
            </section>

          </div>
        ) : (
          /* POST 1 CONTENT: Property in Dharuhera (2026 Guide) */
          <div className="prose prose-slate max-w-none space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
            
            {/* Introduction */}
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-charcoal-800 font-medium leading-relaxed bg-white p-5 rounded-2xl border-l-4 border-gold-500 shadow-xs">
                If you are looking for <strong>property in Dharuhera</strong>, choosing the right property requires more than simply comparing prices. Location, connectivity, property type, documentation and your long-term requirement are all important factors to consider before making a decision.
              </p>

              <p>
                Dharuhera has an active residential plotted market, with options including{' '}
                <Link to="/properties" className="font-semibold text-gold-700 hover:underline">
                  residential plots
                </Link>
                {' '}and residential land opportunities across different sectors and developing areas.{' '}
                <a
                  href="https://housing.com/in/buy/dharuhera/plots-fid/"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-gold-700 hover:underline"
                >
                  <span>Housing</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </p>

              <p>
                At <strong>Vedik Realty</strong>, we help buyers explore suitable property opportunities in Dharuhera, Haryana and understand their options before making a property decision.
              </p>
            </div>

            {/* Section 1: Why Consider Property in Dharuhera */}
            <section id="overview" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                Why Consider Property in Dharuhera?
              </h2>
              <p>
                Dharuhera is an important location in Haryana with connectivity towards the Delhi-NCR region and nearby cities. The area includes multiple residential sectors as well as developing property locations.
              </p>
              <p>
                For buyers, this means there are different types of property opportunities depending on their budget, purpose and future plans.
              </p>
              <p>
                Some buyers may be looking for a home, while others may be interested in residential plots or property for investment.
              </p>
            </section>

            {/* Section 2: Types of Property Available in Dharuhera */}
            <section id="types-of-property" className="space-y-6 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                Types of Property Available in Dharuhera
              </h2>

              {/* Type 1 */}
              <div className="bg-white p-6 rounded-2xl border border-borderlight shadow-xs space-y-3">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-charcoal-800 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-cream text-gold-700 text-xs font-bold flex items-center justify-center border border-borderlight">
                    1
                  </span>
                  Residential Property in Dharuhera
                </h3>
                <p>
                  Residential properties can be suitable for buyers looking for a home for personal use or for a long-term property investment.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-charcoal-800 block mb-2">
                    Before selecting a residential property, buyers should consider:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                    {[
                      'Location and connectivity',
                      'Nearby schools and daily facilities',
                      'Development of the surrounding area',
                      'Property condition',
                      'Documentation',
                      'Overall budget'
                    ].map((factor, i) => (
                      <li key={i} className="flex items-center gap-2 text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0" />
                        <span>{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Type 2 */}
              <div className="bg-white p-6 rounded-2xl border border-borderlight shadow-xs space-y-3">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-charcoal-800 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-cream text-gold-700 text-xs font-bold flex items-center justify-center border border-borderlight">
                    2
                  </span>
                  Residential Plots in Dharuhera
                </h3>
                <p>
                  Residential plots in Dharuhera are another option for buyers who want to construct a property according to their requirements.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 bg-cream p-4 rounded-xl border border-borderlight">
                  <strong>Important note:</strong> Plot buyers should carefully check ownership, approvals, location, dimensions, road access and other relevant documents before proceeding.
                </p>
                <div className="pt-2">
                  <Link
                    to="/blog/residential-plots-in-dharuhera-buyers-checklist"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-700 hover:text-charcoal-800 uppercase tracking-wider"
                  >
                    <span>Read our Plot Buyer's Checklist &rarr;</span>
                  </Link>
                </div>
              </div>

              {/* Type 3 */}
              <div className="bg-white p-6 rounded-2xl border border-borderlight shadow-xs space-y-3">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-charcoal-800 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-cream text-gold-700 text-xs font-bold flex items-center justify-center border border-borderlight">
                    3
                  </span>
                  Residential Land &amp; DDJAY Plots in Dharuhera
                </h3>
                <p>
                  DDJAY and freehold residential plots allow families to plan and construct independent homes in planned sectors with wide roads and green spaces.
                </p>
                <p>
                  Buyers can compare plot sizes across Sector 19, Sector 24, and Sector 3 in Dharuhera based on budget and connectivity.
                </p>
                <div className="pt-2">
                  <Link
                    to="/properties?type=Residential%20Plot"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-700 hover:text-charcoal-800 uppercase tracking-wider"
                  >
                    <span>View Residential Plots &rarr;</span>
                  </Link>
                </div>
              </div>
            </section>

            {/* Section 3: Important Areas to Explore */}
            <section id="important-areas" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                Important Areas to Explore in Dharuhera
              </h2>
              <p>
                Dharuhera has several sectors and developing locations where residential and property opportunities can be found.
              </p>
              <p>
                Depending on the property requirement, buyers may explore areas such as <strong>Sector 3</strong>, <strong>Sector 19</strong>, <strong>Sector 24</strong> and other suitable locations.
              </p>
              <p>
                For example,{' '}
                <Link
                  to="/properties/anandam-estate-dharuhera"
                  className="font-semibold text-gold-700 hover:underline"
                >
                  Anandam Estate
                </Link>{' '}
                is a plotted township associated with Sectors 19 and 24, while Dharuhera also has residential plot opportunities in other sectors.{' '}
                <a
                  href="https://www.mghousing.com/pdfs/anandam-estate.pdf"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-gold-700 hover:underline"
                >
                  <span>MG Housing</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </p>
              <p>
                The right location ultimately depends on the buyer's purpose, budget and preferred connectivity.
              </p>

              {/* Quick Project Showcase Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
                <Link
                  to="/properties/anandam-awaas-dharuhera"
                  className="p-4 rounded-xl border border-borderlight bg-white hover:border-gold-500 hover:shadow-md transition text-center space-y-1 block"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 block">Sector 19</span>
                  <h4 className="font-serif text-sm font-bold text-charcoal-800">Anandam Awaas</h4>
                  <p className="text-[11px] text-slate-500">View project details &rarr;</p>
                </Link>

                <Link
                  to="/properties/anandam-estate-dharuhera"
                  className="p-4 rounded-xl border border-borderlight bg-white hover:border-gold-500 hover:shadow-md transition text-center space-y-1 block"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 block">Sector 24</span>
                  <h4 className="font-serif text-sm font-bold text-charcoal-800">Anandam Estate</h4>
                  <p className="text-[11px] text-slate-500">View project details &rarr;</p>
                </Link>

                <Link
                  to="/properties/tulip-city-sector-3-dharuhera"
                  className="p-4 rounded-xl border border-borderlight bg-white hover:border-gold-500 hover:shadow-md transition text-center space-y-1 block"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 block">Sector 3</span>
                  <h4 className="font-serif text-sm font-bold text-charcoal-800">Tulip City</h4>
                  <p className="text-[11px] text-slate-500">View project details &rarr;</p>
                </Link>

                <Link
                  to="/properties/ekta-enclave-bhiwadi-alwar-highway"
                  className="p-4 rounded-xl border border-borderlight bg-white hover:border-gold-500 hover:shadow-md transition text-center space-y-1 block"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 block">Bhiwadi Hwy</span>
                  <h4 className="font-serif text-sm font-bold text-charcoal-800">Ekta Enclave</h4>
                  <p className="text-[11px] text-slate-500">View project details &rarr;</p>
                </Link>
              </div>
            </section>

            {/* Section 4: 5 Things to Check Before Buying */}
            <section id="5-things-to-check" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                5 Things to Check Before Buying Property in Dharuhera
              </h2>

              <div className="space-y-3 pt-2">
                {[
                  {
                    step: '1',
                    title: 'Location',
                    desc: "Check the property's connectivity, surrounding development, roads and nearby facilities."
                  },
                  {
                    step: '2',
                    title: 'Property Documents',
                    desc: 'Ownership, approvals and other relevant documents should be reviewed carefully before proceeding.'
                  },
                  {
                    step: '3',
                    title: 'Property Details',
                    desc: 'Understand the property type, size, location, facing, access and other applicable details.'
                  },
                  {
                    step: '4',
                    title: 'Future Requirement',
                    desc: 'Think about whether the property is suitable for your personal use, construction plans, business requirement or investment objective.'
                  },
                  {
                    step: '5',
                    title: 'Your Budget',
                    desc: "Don't look only at the property price. Consider other applicable costs and make sure the property fits within your overall budget."
                  }
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white border border-borderlight shadow-2xs"
                  >
                    <span className="w-8 h-8 rounded-full bg-cream text-gold-700 font-bold text-sm flex items-center justify-center shrink-0 border border-borderlight">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-serif text-base font-bold text-charcoal-800">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5: How to Choose */}
            <section id="how-to-choose" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                How to Choose the Right Property in Dharuhera?
              </h2>
              <p>
                There is no single property that is right for every buyer.
              </p>
              <p>
                The best approach is to first define your requirement:
              </p>

              {/* Workflow Pipeline */}
              <div className="p-5 rounded-2xl bg-cream border border-borderlight my-4">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-bold text-charcoal-800">
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-borderlight shadow-2xs">Purpose</span>
                  <span className="text-gold-700">&rarr;</span>
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-borderlight shadow-2xs">Location</span>
                  <span className="text-gold-700">&rarr;</span>
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-borderlight shadow-2xs">Property Type</span>
                  <span className="text-gold-700">&rarr;</span>
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-borderlight shadow-2xs">Budget</span>
                  <span className="text-gold-700">&rarr;</span>
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-borderlight shadow-2xs">Verification</span>
                  <span className="text-gold-700">&rarr;</span>
                  <span className="px-3 py-1.5 rounded-lg bg-gold-500 text-charcoal-950 shadow-xs">Decision</span>
                </div>
              </div>

              <p>
                Once these factors are clear, it becomes easier to compare available property options and shortlist suitable opportunities.
              </p>
            </section>

            {/* Section 6: Explore Property Opportunities with Vedik Realty */}
            <section id="vedik-realty" className="space-y-4 pt-6 border-t border-borderlight">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
                Explore Property Opportunities with Vedik Realty
              </h2>
              <p>
                If you are searching for property in Dharuhera, <strong>Vedik Realty</strong> can help you explore residential plots and residential land opportunities based on your requirement.
              </p>
              <p>
                You can explore available properties and projects on our website and connect with our team for further information.
              </p>

              {/* Exact Line: Explore Properties in Dharuhera with Vedik Realty */}
              <p className="text-base font-semibold text-charcoal-800 bg-white p-4 rounded-xl border border-borderlight">
                Explore{' '}
                <Link
                  to="/properties"
                  className="font-bold text-gold-700 hover:text-charcoal-900 underline decoration-gold-500 decoration-2 underline-offset-4"
                >
                  Properties in Dharuhera
                </Link>{' '}
                with Vedik Realty.
              </p>

              {/* Internal Link to /properties */}
              <div className="p-6 rounded-2xl bg-white border-2 border-gold-500/40 shadow-sm text-center my-6 space-y-3">
                <h3 className="font-serif text-lg font-bold text-charcoal-800">
                  Explore Properties in Dharuhera
                </h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Browse our curated catalogue of residential plots and land opportunities in Dharuhera and Bhiwadi.
                </p>
                <div>
                  <Link
                    to="/properties"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-charcoal-800 hover:bg-gold-500 text-white hover:text-charcoal-900 font-bold text-xs uppercase tracking-wider transition shadow-md"
                  >
                    <span>Explore Properties in Dharuhera</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="bg-cream p-6 rounded-2xl border border-borderlight space-y-3 text-xs sm:text-sm">
                <p className="font-bold text-charcoal-800">
                  Looking for property in Dharuhera? Connect with Vedik Realty for genuine property enquiries.
                </p>
                <ul className="space-y-1.5 text-slate-700">
                  <li className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gold-700 shrink-0" />
                    <span>Dharuhera, Haryana</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <PhoneCall className="w-4 h-4 text-gold-700 shrink-0" />
                    <a href="tel:+919053848222" className="hover:text-gold-700 font-semibold">90538 48222</a>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="font-bold text-gold-700">🌐</span>
                    <a href="https://vedikrealty.com" className="hover:text-gold-700 font-semibold">www.vedikrealty.com</a>
                  </li>
                </ul>
                <p className="pt-2 italic text-slate-500 font-serif text-xs">
                  Vedik Realty — Finding Spaces, Building Futures.
                </p>
              </div>
            </section>

          </div>
        )}

        {/* BOTTOM CTA: Always present on all articles */}
        <section className="mt-14 py-12 px-6 rounded-3xl bg-cream border border-borderlight text-center relative overflow-hidden shadow-sm">
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-800">
              Looking for a Property in <span className="gold-gradient-text font-serif">Dharuhera?</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-700 font-medium">
              Talk to Vedik Realty for genuine property enquiries.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://wa.me/919053848222?text=Hi%20Vedik%20Realty,%20I%20am%20looking%20for%20property%20in%20Dharuhera.%20Please%20guide%20me."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href="tel:+919053848222"
                className="gold-button px-6 py-3 rounded-xl text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-md"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </section>

      </article>

      {/* Global Quick Enquiry Modal */}
      {modalOpen && (
        <EnquiryModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          source={`Blog Post: ${post.title}`}
        />
      )}
    </div>
  );
}
