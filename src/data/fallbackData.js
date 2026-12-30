import {
  AUTHORITATIVE_PROJECTS,
  formatINR,
  formatShortINR,
  getMinRate,
  getMaxRate,
  getSizeRangeLabel,
  getStartingBaseValue
} from './propertiesData.js';

export const FALLBACK_PROPERTIES = AUTHORITATIVE_PROJECTS.map((proj) => {
  const minRate = getMinRate(proj);
  const maxRate = getMaxRate(proj);
  const rateLabel =
    minRate === maxRate
      ? `${formatINR(minRate)} / Sq.Yd`
      : `${formatINR(minRate)} – ${formatINR(maxRate)} / Sq.Yd`;
  const startingBase = getStartingBaseValue(proj);
  const sizeRange = getSizeRangeLabel(proj);

  return {
    id: proj.id,
    slug: proj.slug,
    alternate_slug: proj.alternate_slug,
    title: proj.title,
    name: proj.name,
    type: proj.type,
    category: proj.category,
    price: `${rateLabel} (From ${formatShortINR(startingBase)})`,
    price_numeric: startingBase,
    rate_per_sqyd_min: minRate,
    rate_per_sqyd_max: maxRate,
    location: proj.location,
    address: proj.address,
    state: proj.state,
    bhk: `${sizeRange} Residential Plots`,
    area: sizeRange,
    status: proj.availabilityStatus,
    is_featured: proj.is_featured,
    subtitle: proj.subtitle,
    description: proj.description,
    amenities: proj.amenities,
    images: proj.images,
    video_url: proj.video_url || '',
    rera_number: proj.reraReference,
    builder_name: proj.developer,
    scheme: proj.scheme,
    projectArea: proj.projectArea,
    plotSizes: proj.plotSizes,
    priceUpdateDate: proj.priceUpdateDate,
    meta_title: proj.meta_title,
    meta_description: proj.meta_description,
    meta_keywords: proj.meta_keywords,
    cta_heading: proj.cta_heading,
    cta_subheading: proj.cta_subheading,
    views: proj.views
  };
});

export const FALLBACK_PROJECTS = AUTHORITATIVE_PROJECTS.map((proj) => {
  const minRate = getMinRate(proj);
  const maxRate = getMaxRate(proj);
  const rateLabel =
    minRate === maxRate
      ? `${formatINR(minRate)} / Sq.Yd`
      : `${formatINR(minRate)} – ${formatINR(maxRate)} / Sq.Yd`;
  const startingBase = getStartingBaseValue(proj);

  return {
    id: proj.id,
    slug: proj.slug,
    title: proj.name,
    name: proj.name,
    location: proj.location,
    type: proj.scheme || 'Residential Plotted Development',
    price_starting: `${rateLabel} • From ${formatShortINR(startingBase)}`,
    price_range: `${getSizeRangeLabel(proj)} Residential Plots`,
    status: proj.availabilityStatus,
    is_featured: proj.is_featured,
    developer: proj.developer,
    builder_name: proj.developer,
    image: proj.images[0],
    description: proj.subtitle,
    amenities: proj.amenities,
    images: proj.images,
    rera_number: proj.reraReference,
    plotSizes: proj.plotSizes,
    possession_date: proj.availabilityStatus
  };
});

export const FALLBACK_LOCATIONS = [
  {
    id: 1,
    name: 'Sector 19, Dharuhera',
    slug: 'sector-19-dharuhera',
    badge: 'DDJAY Residential Plots',
    image: '/anandam/gate.jpg',
    description: 'Home to Anandam Awaas offering 102 to 177 Sq.Yd DDJAY residential plots in Sector 19, Dharuhera, Haryana.',
    seoTitle: 'Property in Sector 19 Dharuhera | Anandam Awas Plots (₹65,000/Sq.Yd) | Vedik Realty',
    metaDescription: 'Explore DDJAY residential plots in Sector 19 Dharuhera at Anandam Awas (102–177 sq. yd. from ₹66.30 lakh). Compare sizes & book a site visit with Vedik Realty.',
    focusKeyword: 'Property in Sector 19 Dharuhera',
    keywords: 'Property in Sector 19 Dharuhera, Anandam Awaas Dharuhera, DDJAY plots in Sector 19 Dharuhera, Residential Plots in Sector 19 Dharuhera, Vedik Realty',
    highlights: [
      'Anandam Awaas DDJAY residential plotted development',
      'Plot sizes: 102, 110, 116, 145, 164 and 177 Sq. Yards',
      'Indicative rate: ₹65,000 per Sq. Yard (as of 28 Dec 2026)',
      'Vedik Realty office located in Sector 19, Dharuhera'
    ],
    connectivity: [
      'Direct road access towards NH-48 (Delhi–Jaipur Highway)',
      'Connectivity towards KMP Expressway',
      'Easy access to Bhiwadi, Rewari, Manesar & Gurugram'
    ],
    featuredPropertySlugs: ['anandam-awaas-dharuhera'],
    relatedBlogSlugs: ['mgh-anandam-sector-19-dharuhera-plots-price', 'best-areas-to-buy-plots-in-dharuhera'],
    serviceStatus: 'active'
  },
  {
    id: 2,
    name: 'Sector 24, Dharuhera',
    slug: 'sector-24-dharuhera',
    badge: 'Prime Location',
    image: '/anandam/gate.jpg',
    description: 'Home to Anandam Estate offering 150 to 519 Sq.Yd residential plots in Sector 24, Dharuhera, Haryana.',
    seoTitle: 'Residential Plots in Sector 24 Dharuhera | Anandam Estate | Vedik Realty',
    metaDescription: 'Explore residential plots in Sector 24 Dharuhera at Anandam Estate (150–519 sq. yd., starting ₹1.05 crore). Compare size-wise indicative rates with Vedik Realty.',
    focusKeyword: 'Residential Plots in Sector 24',
    keywords: 'Residential Plots in Sector 24, Anandam Estate Sector 24, Property in Sector 24 Dharuhera, Plots in Dharuhera, Vedik Realty',
    highlights: [
      'Anandam Estate residential plotted development in Sector 24',
      'Plot sizes: 150, 194, 250, 302, 317, 347, 400 and 519 Sq. Yards',
      'Indicative rates: ₹70,000/Sq.Yd (150–194) & ₹55,000/Sq.Yd (250–519)',
      'Gated residential township surroundings'
    ],
    connectivity: [
      'Quick access to NH-48 and Dharuhera main hubs',
      'Connected to Sector 19 and nearby residential zones',
      'Convenient commute towards Rewari and Manesar'
    ],
    featuredPropertySlugs: ['anandam-estate-dharuhera'],
    relatedBlogSlugs: ['best-areas-to-buy-plots-in-dharuhera', 'residential-plots-in-dharuhera-buyers-checklist'],
    serviceStatus: 'active'
  },
  {
    id: 3,
    name: 'Sector 3, Dharuhera',
    slug: 'sector-3-dharuhera',
    badge: 'DDJAY Residential Plots',
    image: '/tulip-1.jpg',
    description: 'Home to Tulip City by Lord Venkateshwara Buildcon Pvt. Ltd. offering 125 & 141 Sq.Yd DDJAY residential plots.',
    seoTitle: 'Property in Sector 3 Dharuhera | Tulip City DDJAY Plots | Vedik Realty',
    metaDescription: 'Explore DDJAY residential plots in Sector 3 Dharuhera at Tulip City (125 & 141 sq. yd. at ₹75,000/sq.yd). Contact Vedik Realty for site visits.',
    focusKeyword: 'Property in Sector 3 Dharuhera',
    keywords: 'Property in Sector 3 Dharuhera, Tulip City Sector 3 Dharuhera, Residential Plots in Sector 3 Dharuhera, DDJAY plots Dharuhera, Vedik Realty',
    highlights: [
      'Tulip City DDJAY residential plotted development (14.3826 acres brochure area)',
      'Plot sizes: 125 and 141 Sq. Yards at ₹75,000/Sq.Yd indicative',
      'Wide internal roads, parks and green areas',
      'Planned residential surroundings near local markets'
    ],
    connectivity: [
      'Close connectivity to Delhi–Jaipur Highway (NH-48)',
      'Road access towards Gurugram, Manesar and Bhiwadi',
      'Proximity to schools and nearby industrial employment hubs'
    ],
    featuredPropertySlugs: ['tulip-city-sector-3-dharuhera'],
    relatedBlogSlugs: ['tulip-city-sector-3-dharuhera-plots-price', 'best-areas-to-buy-plots-in-dharuhera'],
    serviceStatus: 'active'
  },
  {
    id: 4,
    name: 'NH-48 Dharuhera Corridor',
    slug: 'nh48-dharuhera',
    badge: 'Highway Connectivity',
    image: '/anandam/park.jpg',
    description: 'Strategic Delhi–Jaipur Highway (NH-48) corridor connecting Dharuhera residential plot sectors to Gurugram, Manesar & Rewari.',
    seoTitle: 'Property Near NH-48 Dharuhera | Residential Plots | Vedik Realty',
    metaDescription: 'Find residential plots near NH-48 Dharuhera with road connectivity to Gurugram, Manesar and Rewari. Explore plotted projects with Vedik Realty.',
    focusKeyword: 'Property Near NH-48 Dharuhera',
    keywords: 'Property Near NH-48 Dharuhera, Plots Near NH-48, NH-48 Dharuhera Real Estate, Residential Plots Dharuhera, Vedik Realty',
    highlights: [
      'Direct access along the Delhi–Jaipur Highway (NH-48)',
      'Connects Sector 3, Sector 19 and Sector 24 residential townships',
      'Convenient for working professionals commuting to Manesar and Gurugram',
      'Residential plotted options across multiple size ranges'
    ],
    connectivity: [
      'Direct access to NH-48 (Delhi–Jaipur Expressway)',
      'Smooth drive to IMT Manesar and Gurugram',
      'Quick link to KMP Expressway and Rewari'
    ],
    featuredPropertySlugs: ['anandam-awaas-dharuhera', 'tulip-city-sector-3-dharuhera', 'anandam-estate-dharuhera'],
    relatedBlogSlugs: ['property-investment-in-dharuhera', 'property-in-dharuhera-buyers-guide-2026'],
    serviceStatus: 'active'
  },
  {
    id: 5,
    name: 'Bhiwadi–Alwar Highway',
    slug: 'bhiwadi-alwar-highway',
    badge: 'Residential Plots',
    image: '/ekta-enclave-gate.jpg',
    description: 'Connects Bhiwadi, Rajasthan residential plots (Ekta Enclave: 70, 100 & 135 Sq.Yd) with Dharuhera and NH-48.',
    seoTitle: 'Plots on Bhiwadi Alwar Highway | Ekta Enclave | Vedik Realty',
    metaDescription: 'Explore Ekta Enclave residential plots on Bhiwadi–Alwar Highway in Bhiwadi, Rajasthan (70, 100 & 135 sq. yards). Contact Vedik Realty.',
    focusKeyword: 'Plots on Bhiwadi Alwar Highway',
    keywords: 'Plots on Bhiwadi Alwar Highway, Ekta Enclave Bhiwadi, Residential Plots Bhiwadi, Property on Alwar Highway, Vedik Realty',
    highlights: [
      'Ekta Enclave residential plotted development in Bhiwadi, Rajasthan',
      'Plot sizes: 70, 100 and 135 Sq. Yards at ₹30,000/Sq.Yd indicative',
      'Wide internal roads and open green spaces',
      'Accessible from Dharuhera and Bhiwadi industrial hubs'
    ],
    connectivity: [
      'Situated along the Bhiwadi–Alwar Highway in Bhiwadi, Rajasthan',
      'Easy access to Dharuhera and NH-48',
      'Connected to major local markets and daily essentials'
    ],
    featuredPropertySlugs: ['ekta-enclave-bhiwadi-alwar-highway'],
    relatedBlogSlugs: ['residential-plots-in-dharuhera-buyers-checklist', 'property-in-dharuhera-buyers-guide-2026'],
    serviceStatus: 'active'
  },
  {
    id: 6,
    name: 'KMP Expressway Corridor',
    slug: 'kmp-expressway',
    badge: 'Highway Connectivity',
    image: '/tulip-2.jpg',
    description: 'High-growth NCR connectivity corridor linking Dharuhera to Manesar, Gurugram, Sohna, Palwal & Kundli.',
    seoTitle: 'Property Near KMP Expressway Dharuhera | Residential Plots | Vedik Realty',
    metaDescription: 'Explore residential plots near KMP Expressway around Dharuhera, Haryana. Discover plotted projects in Sector 19 and Sector 24 with Vedik Realty.',
    focusKeyword: 'Property Near KMP Expressway',
    keywords: 'Property Near KMP Expressway, KMP Expressway Dharuhera Property, Plots Near KMP Expressway, Dharuhera Real Estate, Vedik Realty',
    highlights: [
      'Seamless NCR ring-road connectivity via KMP Expressway',
      'Connects Dharuhera to IMT Manesar, Sohna & Gurugram',
      'Supports residential demand from nearby industrial zones',
      'Close to Sector 19 & Sector 24 plotted townships'
    ],
    connectivity: [
      'Quick access to Kundli–Manesar–Palwal (KMP) Expressway',
      'Direct link to NH-48 corridors',
      'Convenient travel across NCR and Haryana industrial hubs'
    ],
    featuredPropertySlugs: ['anandam-awaas-dharuhera', 'anandam-estate-dharuhera'],
    relatedBlogSlugs: ['mgh-anandam-sector-19-dharuhera-plots-price', 'property-investment-in-dharuhera'],
    serviceStatus: 'active'
  },
  {
    id: 7,
    name: 'Bhiwadi, Rajasthan',
    slug: 'bhiwadi',
    badge: 'Confirmed Market',
    image: '/ekta-enclave-full.jpg',
    description: 'Confirmed residential plot market featuring Ekta Enclave (70, 100 & 135 Sq.Yd) along the Bhiwadi–Alwar Highway.',
    seoTitle: 'Residential Plots in Bhiwadi | Ekta Enclave | Vedik Realty',
    metaDescription: 'Explore residential plots in Bhiwadi, Rajasthan including Ekta Enclave (70, 100 & 135 sq. yards at ₹30,000/sq. yd indicative) with Vedik Realty.',
    focusKeyword: 'Residential plots in Bhiwadi',
    keywords: 'Residential plots in Bhiwadi, Ekta Enclave Bhiwadi, Plots in Bhiwadi Rajasthan, 100 gaj plot in Bhiwadi, Vedik Realty',
    highlights: [
      'Confirmed residential plot project: Ekta Enclave, Bhiwadi',
      'Plot sizes: 70, 100 and 135 Sq. Yards at ₹30,000/Sq.Yd indicative',
      'Minutes from Dharuhera and major employment hubs',
      'Contact Vedik Realty for site visits and current availability'
    ],
    connectivity: [
      'Minutes from Dharuhera and NH-48 corridor',
      'Connected via Bhiwadi–Alwar Highway',
      'Access to Manesar, Gurugram and Rewari'
    ],
    featuredPropertySlugs: ['ekta-enclave-bhiwadi-alwar-highway'],
    relatedBlogSlugs: ['property-in-dharuhera-buyers-guide-2026'],
    serviceStatus: 'active'
  },
  {
    id: 8,
    name: 'Rewari, Haryana',
    slug: 'rewari',
    badge: 'Nearby District Hub',
    image: '/tulip-3.jpg',
    description: 'District headquarters near Dharuhera; service availability in Rewari is subject to confirmation upon enquiry.',
    seoTitle: 'Property in Rewari Haryana | Residential Enquiries | Vedik Realty',
    metaDescription: 'Enquire with Vedik Realty regarding residential plot availability in Rewari, Haryana and nearby Dharuhera residential corridors.',
    focusKeyword: 'Property in Rewari',
    keywords: 'Property in Rewari, Real Estate in Rewari Haryana, Plots in Rewari, Dharuhera Rewari Property, Vedik Realty',
    highlights: [
      'Major district hub adjacent to Dharuhera',
      'Strong railway junction and NH-48 / NH-352 connectivity',
      'Service availability in Rewari is subject to confirmation',
      'Enquire with Vedik Realty to confirm current availability'
    ],
    connectivity: [
      'Connected to Dharuhera via NH-48 and state highways',
      'Major rail connectivity to Delhi NCR and Rajasthan',
      'Easy access to Bhiwadi, Manesar and Gurugram'
    ],
    featuredPropertySlugs: ['anandam-awaas-dharuhera', 'tulip-city-sector-3-dharuhera'],
    relatedBlogSlugs: ['property-investment-in-dharuhera'],
    serviceStatus: 'enquiry'
  }
];

export const FALLBACK_SERVICES = [
  {
    id: 1,
    title: 'Residential Plot Sales',
    description: 'Explore residential plots and freehold land options across Dharuhera (Sector 3, 19 & 24) and Bhiwadi (Ekta Enclave).',
    icon: 'Home',
    link: '/properties'
  },
  {
    id: 2,
    title: 'Property Buying Assistance',
    description: 'Structured guidance from initial shortlisting and budget comparison to registry and documentation coordination.',
    icon: 'ShieldCheck',
    link: '/contact'
  },
  {
    id: 3,
    title: 'Residential Land Consultation',
    description: 'Local advisory on plot dimensions, road widths, scheme guidelines (DDJAY), and micro-location connectivity.',
    icon: 'TrendingUp',
    link: '/contact'
  },
  {
    id: 4,
    title: 'Property Selection',
    description: 'Compare plot sizes from 70 to 519 sq. yards across multiple sectors to match your family needs and budget.',
    icon: 'Home',
    link: '/properties'
  },
  {
    id: 5,
    title: 'Project Information',
    description: 'Clear project overviews, indicative per-sq-yard rates, and documentation verification checklists for every project.',
    icon: 'Building',
    link: '/projects'
  },
  {
    id: 6,
    title: 'Site Visit Assistance',
    description: 'On-ground guided site visits in Dharuhera and Bhiwadi so you can inspect roads, surroundings, and demarcation in person.',
    icon: 'ShieldCheck',
    link: '/contact'
  }
];

export const FALLBACK_TESTIMONIALS = [
  {
    id: 1,
    client_name: 'Rajesh Kumar',
    location: 'Sector 19, Dharuhera',
    property_purchased: 'MGH Anandam Awaas',
    content: 'Vedik Realty guided us perfectly in selecting a plot in MGH Anandam Sector 19 Dharuhera. The entire process from site visit to registry was completely transparent and smooth.',
    rating: 5
  },
  {
    id: 2,
    client_name: 'Suresh Sharma',
    location: 'Sector 3, Dharuhera',
    property_purchased: 'Tulip City Residential Plot',
    content: 'Bought a plot in Tulip City Sector 3 Dharuhera through Vedik Realty. Excellent road work, greenery, and seamless connectivity near NH-48. Highly recommended!',
    rating: 5
  },
  {
    id: 3,
    client_name: 'Vikramjit & Ananya Singh',
    location: 'Sector 24, Dharuhera',
    property_purchased: 'Anandam Estate Plot',
    content: 'Vedik Realty demonstrated exceptional professionalism during our residential plot purchase in Sector 24. Their team verified all documents and made our transition completely hassle-free.',
    rating: 5
  },
  {
    id: 4,
    client_name: 'Amit Verma',
    location: 'NH-48 Corridor, Dharuhera',
    property_purchased: 'Residential Plot Near NH-48',
    content: 'Being based in Gurugram, I wanted a reliable local consultant in Dharuhera. Vedik Realty arranged multiple site visits and helped us choose a well-located plot with clear title.',
    rating: 5
  },
  {
    id: 5,
    client_name: 'Dr. Meenakshi Sundaram',
    location: 'Dharuhera (NRI Client)',
    property_purchased: 'MGH Anandam Sector 19',
    content: 'As an NRI buyer, trust and transparency were paramount. The virtual tours, video walk-throughs, and honest guidance from Vedik Realty made our plot purchase stress-free.',
    rating: 5
  },
  {
    id: 6,
    client_name: 'Pradeep Yadav',
    location: 'Bhiwadi, Rajasthan',
    property_purchased: 'Ekta Enclave Plot',
    content: 'Great experience with Vedik Realty while exploring plotted developments in Bhiwadi. Honest pricing guidance and prompt support at every step.',
    rating: 5
  }
];
