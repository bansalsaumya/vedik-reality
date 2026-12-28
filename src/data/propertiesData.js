/**
 * Authoritative Property Data for Vedik Realty
 * Source: Business owner confirmed data dated 28 December 2026.
 * All plot sizes are in square yards (gaj). All rates are INR per square yard.
 */

export const PRICE_UPDATE_DATE = '2026-12-28';
export const PRICE_UPDATE_LABEL = '28 December 2026';

export const PRICE_DISCLAIMER =
  'Prices are indicative base plot values based on information provided on 28 December 2026. Final pricing, availability, registration charges, taxes and other applicable charges are subject to confirmation.';

export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export function formatShortINR(amount) {
  const num = Number(amount);
  if (num >= 10000000) {
    return `₹${(num / 10000000).toFixed(2)} Cr`;
  }
  if (num >= 100000) {
    return `₹${(num / 100000).toFixed(2)} Lakh`;
  }
  return formatINR(num);
}

function buildPlotRows(entries) {
  return entries.map(([sizeSqYd, ratePerSqYd]) => ({
    sizeSqYd,
    ratePerSqYd,
    baseValue: sizeSqYd * ratePerSqYd
  }));
}

export const AUTHORITATIVE_PROJECTS = [
  {
    id: 1,
    name: 'Anandam Awaas',
    title: 'Anandam Awaas, Dharuhera',
    slug: 'anandam-awaas-dharuhera',
    alternate_slug: 'anandam-awaas-anandam-estate-dharuhera',
    location: 'Sector 19, Dharuhera, Haryana',
    shortLocation: 'Sector 19, Dharuhera',
    address: 'Anandam Awaas, Sector 19, Dharuhera, Haryana – 123106',
    state: 'Haryana',
    type: 'Plot',
    category: 'Sale',
    scheme: 'DDJAY (Deen Dayal Jan Awas Yojna)',
    developer: 'MGH Group',
    reraReference: 'Verify official registration status with advisor',
    priceUpdateDate: PRICE_UPDATE_DATE,
    availabilityStatus: 'Subject to confirmation',
    is_featured: 1,
    plotSizes: buildPlotRows([
      [102, 65000],
      [110, 65000],
      [116, 65000],
      [145, 65000],
      [164, 65000],
      [177, 65000]
    ]),
    subtitle:
      'Anandam Awaas is a DDJAY residential plotted development in Sector 19, Dharuhera, Haryana offering 102 to 177 sq. yard residential plots.',
    description: `Anandam Awaas is a residential plotted development under the DDJAY scheme in Sector 19, Dharuhera, Haryana.

Plot Size Options (102 to 177 Sq. Yards):
• 102 Sq. Yards — ₹65,000 / Sq.Yd (Indicative Base Value: ₹66,30,000)
• 110 Sq. Yards — ₹65,000 / Sq.Yd (Indicative Base Value: ₹71,50,000)
• 116 Sq. Yards — ₹65,000 / Sq.Yd (Indicative Base Value: ₹75,40,000)
• 145 Sq. Yards — ₹65,000 / Sq.Yd (Indicative Base Value: ₹94,25,000)
• 164 Sq. Yards — ₹65,000 / Sq.Yd (Indicative Base Value: ₹1,06,60,000)
• 177 Sq. Yards — ₹65,000 / Sq.Yd (Indicative Base Value: ₹1,15,05,000)

Location & Connectivity:
• Situated in Sector 19, Dharuhera, Haryana
• Road connectivity towards NH-48 (Delhi–Jaipur Highway) and KMP Expressway
• Contact Vedik Realty for current plot availability, site visits, and document verification.`,
    amenities: [
      'Gated Residential Township',
      'Wide Internal Roads',
      'Parks & Green Spaces',
      'DDJAY Plotted Scheme'
    ],
    images: [
      '/anandam/housing.jpg',
      '/anandam/gate.jpg',
      '/anandam/logo.png',
      '/anandam/temple.jpg',
      '/anandam/park.jpg'
    ],
    video_url: '',
    meta_title: 'Anandam Awaas Plots in Sector 19 Dharuhera | Vedik Realty',
    meta_description:
      'Explore Anandam Awaas DDJAY residential plots in Sector 19 Dharuhera (102 to 177 sq. yards at ₹65,000/sq. yd indicative). Contact Vedik Realty for site visits.',
    meta_keywords:
      'Anandam Awaas plots in Sector 19 Dharuhera, Anandam Awaas Dharuhera, DDJAY plots in Dharuhera, Residential plots in Sector 19 Dharuhera, Vedik Realty',
    cta_heading: 'Interested in Anandam Awaas?',
    cta_subheading: 'Confirm current plot availability and schedule a site visit with Vedik Realty.',
    views: 650
  },
  {
    id: 3,
    name: 'Anandam Estate',
    title: 'Anandam Estate, Dharuhera',
    slug: 'anandam-estate-dharuhera',
    location: 'Sector 24, Dharuhera, Haryana',
    shortLocation: 'Sector 24, Dharuhera',
    address: 'Anandam Estate, Sector 24, Dharuhera, Haryana – 123106',
    state: 'Haryana',
    type: 'Plot',
    category: 'Sale',
    scheme: 'Residential Plotted Development',
    developer: 'MGH Group',
    reraReference: 'Verify official registration status with advisor',
    priceUpdateDate: PRICE_UPDATE_DATE,
    availabilityStatus: 'Subject to confirmation',
    is_featured: 1,
    plotSizes: buildPlotRows([
      [150, 70000],
      [194, 70000],
      [250, 55000],
      [302, 55000],
      [317, 55000],
      [347, 55000],
      [400, 55000],
      [519, 55000]
    ]),
    subtitle:
      'Anandam Estate offers spacious 150 to 519 sq. yard residential plots in Sector 24, Dharuhera, Haryana with size-specific indicative pricing.',
    description: `Anandam Estate is a residential plotted development in Sector 24, Dharuhera, Haryana offering spacious plot options from 150 to 519 sq. yards.

Plot Size Options & Indicative Rates:
• 150 Sq. Yards — ₹70,000 / Sq.Yd (Indicative Base Value: ₹1,05,00,000)
• 194 Sq. Yards — ₹70,000 / Sq.Yd (Indicative Base Value: ₹1,35,80,000)
• 250 Sq. Yards — ₹55,000 / Sq.Yd (Indicative Base Value: ₹1,37,50,000)
• 302 Sq. Yards — ₹55,000 / Sq.Yd (Indicative Base Value: ₹1,66,10,000)
• 317 Sq. Yards — ₹55,000 / Sq.Yd (Indicative Base Value: ₹1,74,35,000)
• 347 Sq. Yards — ₹55,000 / Sq.Yd (Indicative Base Value: ₹1,90,85,000)
• 400 Sq. Yards — ₹55,000 / Sq.Yd (Indicative Base Value: ₹2,20,00,000)
• 519 Sq. Yards — ₹55,000 / Sq.Yd (Indicative Base Value: ₹2,85,45,000)

Note: 150 and 194 sq. yard plots carry an indicative rate of ₹70,000/sq. yd., while 250 to 519 sq. yard plots carry an indicative rate of ₹55,000/sq. yd. Contact Vedik Realty to confirm availability and final cost.`,
    amenities: [
      'Gated Residential Township',
      'Wide Internal Roads',
      'Parks & Open Spaces',
      'Spacious Plot Dimensions'
    ],
    images: [
      '/anandam/anandam-estate-logo.jpg',
      '/anandam/gate.jpg',
      '/anandam/housing.jpg',
      '/anandam/temple.jpg',
      '/anandam/park.jpg'
    ],
    video_url: '',
    meta_title: 'Anandam Estate Plots in Sector 24 Dharuhera | Vedik Realty',
    meta_description:
      'Explore Anandam Estate residential plots in Sector 24 Dharuhera from 150 to 519 sq. yards. Compare plot-size rates and book a site visit with Vedik Realty.',
    meta_keywords:
      'Anandam Estate plots in Sector 24 Dharuhera, Anandam Estate Dharuhera, Residential plots in Sector 24 Dharuhera, Plots in Dharuhera, Vedik Realty',
    cta_heading: 'Interested in Anandam Estate?',
    cta_subheading: 'Confirm current plot availability and schedule a site visit with Vedik Realty.',
    views: 520
  },
  {
    id: 2,
    name: 'Tulip City',
    title: 'Tulip City, Dharuhera',
    slug: 'tulip-city-sector-3-dharuhera',
    location: 'Sector 3, Dharuhera, Haryana',
    shortLocation: 'Sector 3, Dharuhera',
    address: 'Tulip City, Sector 3, Dharuhera, Haryana – 123106',
    state: 'Haryana',
    type: 'Plot',
    category: 'Sale',
    scheme: 'DDJAY (Confirmed by owner & project brochure)',
    developer: 'Lord Venkateshwara Buildcon Pvt. Ltd.',
    projectArea: '14.3826 acres (mentioned in project brochure)',
    reraReference: 'HRERA-PKL-RWR-304-2022 (brochure reference; verify current status officially)',
    priceUpdateDate: PRICE_UPDATE_DATE,
    availabilityStatus: 'Subject to confirmation',
    is_featured: 1,
    plotSizes: buildPlotRows([
      [125, 75000],
      [141, 75000]
    ]),
    subtitle:
      'Tulip City by Lord Venkateshwara Buildcon Pvt. Ltd. is a DDJAY residential plotted project in Sector 3, Dharuhera offering 125 and 141 sq. yard plots.',
    description: `Tulip City is a DDJAY residential plotted development in Sector 3, Dharuhera, Haryana, developed by Lord Venkateshwara Buildcon Pvt. Ltd. (14.3826 acres total project area mentioned in the project brochure).

Plot Size Options & Indicative Rates:
• 125 Sq. Yards — ₹75,000 / Sq.Yd (Indicative Base Value: ₹93,75,000)
• 141 Sq. Yards — ₹75,000 / Sq.Yd (Indicative Base Value: ₹1,05,75,000)

Brochure Reference:
• RERA reference mentioned in brochure: HRERA-PKL-RWR-304-2022 (buyers should verify current active registration status on the official HRERA portal).
• Contact Vedik Realty for current plot availability, site visits, and document verification.`,
    amenities: [
      'DDJAY Plotted Development',
      'Wide Internal Roads',
      'Parks & Green Areas',
      'NH-48 Road Connectivity'
    ],
    images: [
      '/tulip-1.jpg',
      '/tulip-2.jpg',
      '/tulip-3.jpg',
      '/tulip-4.jpg',
      '/tulip-5.jpg'
    ],
    video_url: '',
    meta_title: 'Tulip City Residential Plots in Dharuhera | Sector 3 | Vedik Realty',
    meta_description:
      'Explore Tulip City residential plots in Sector 3 Dharuhera (125 & 141 sq. yards at ₹75,000/sq. yd indicative) by Lord Venkateshwara Buildcon. Book a site visit.',
    meta_keywords:
      'Tulip City residential plots in Dharuhera, Tulip City Sector 3 Dharuhera, DDJAY plots in Dharuhera, 125 sq yard plot Dharuhera, Vedik Realty',
    cta_heading: 'Interested in Tulip City?',
    cta_subheading: 'Confirm current plot availability and schedule a site visit with Vedik Realty.',
    views: 420
  },
  {
    id: 4,
    name: 'Ekta Enclave',
    title: 'Ekta Enclave, Bhiwadi',
    slug: 'ekta-enclave-bhiwadi-alwar-highway',
    location: 'Bhiwadi, Rajasthan',
    shortLocation: 'Bhiwadi, Rajasthan',
    address: 'Ekta Enclave, Bhiwadi–Alwar Highway, Bhiwadi, Rajasthan',
    state: 'Rajasthan',
    type: 'Plot',
    category: 'Sale',
    scheme: 'Residential Plotted Development',
    developer: 'Project Developer (Confirm with Advisor)',
    reraReference: 'Verify applicable Rajasthan RERA / local approvals with advisor',
    priceUpdateDate: PRICE_UPDATE_DATE,
    availabilityStatus: 'Subject to confirmation',
    is_featured: 1,
    plotSizes: buildPlotRows([
      [70, 30000],
      [100, 30000],
      [135, 30000]
    ]),
    subtitle:
      'Ekta Enclave offers 70, 100 and 135 sq. yard residential plots in Bhiwadi, Rajasthan along the Bhiwadi–Alwar Highway.',
    description: `Ekta Enclave is a residential plotted development located in Bhiwadi, Rajasthan along the Bhiwadi–Alwar Highway.

Plot Size Options & Indicative Rates:
• 70 Sq. Yards — ₹30,000 / Sq.Yd (Indicative Base Value: ₹21,00,000)
• 100 Sq. Yards — ₹30,000 / Sq.Yd (Indicative Base Value: ₹30,00,000)
• 135 Sq. Yards — ₹30,000 / Sq.Yd (Indicative Base Value: ₹40,50,000)

Location Highlights:
• Situated in Bhiwadi, Rajasthan along the Bhiwadi–Alwar Highway
• Accessible from Dharuhera and nearby residential & industrial corridors
• Contact Vedik Realty for current plot availability, site visits, and document verification.`,
    amenities: [
      'Gated Plotted Community',
      'Wide Internal Roads',
      'Parks & Open Spaces',
      'Bhiwadi–Alwar Highway Access'
    ],
    images: ['/ekta-enclave-gate.jpg', '/ekta-enclave-full.jpg'],
    video_url: '',
    meta_title: 'Ekta Enclave Residential Plots in Bhiwadi | Vedik Realty',
    meta_description:
      'Explore Ekta Enclave residential plots in Bhiwadi, Rajasthan (70, 100 & 135 sq. yards at ₹30,000/sq. yd indicative). Contact Vedik Realty for site visits.',
    meta_keywords:
      'Ekta Enclave residential plots in Bhiwadi, Residential plots in Bhiwadi, Ekta Enclave Bhiwadi Alwar Highway, 100 gaj plot in Bhiwadi, Vedik Realty',
    cta_heading: 'Interested in Ekta Enclave?',
    cta_subheading: 'Confirm current plot availability in Bhiwadi and schedule a site visit with Vedik Realty.',
    views: 180
  }
];

/**
 * Pending-verification record (owner-mentioned MGH 100 sq. yd. plot).
 * Kept separate until exact project association is confirmed.
 * NOT merged into Anandam Awaas inventory or published as a confirmed listing.
 */
export const PENDING_VERIFICATION_PLOTS = [
  {
    reference: 'MGH (Exact project association pending confirmation)',
    sizeSqYd: 100,
    ratePerSqYd: 60000,
    baseValue: 6000000,
    reportedDate: PRICE_UPDATE_DATE,
    status: 'Pending project association verification'
  }
];

export function getStartingBaseValue(project) {
  if (!project?.plotSizes?.length) return 0;
  return Math.min(...project.plotSizes.map((p) => p.baseValue));
}

export function getMinRate(project) {
  if (!project?.plotSizes?.length) return 0;
  return Math.min(...project.plotSizes.map((p) => p.ratePerSqYd));
}

export function getMaxRate(project) {
  if (!project?.plotSizes?.length) return 0;
  return Math.max(...project.plotSizes.map((p) => p.ratePerSqYd));
}

export function getSizeRangeLabel(project) {
  if (!project?.plotSizes?.length) return '';
  const sizes = project.plotSizes.map((p) => p.sizeSqYd);
  const min = Math.min(...sizes);
  const max = Math.max(...sizes);
  return min === max ? `${min} Sq.Yards` : `${min} – ${max} Sq.Yards`;
}

export function getAuthoritativePropertyBySlug(slugOrId) {
  return AUTHORITATIVE_PROJECTS.find(
    (p) =>
      p.slug === slugOrId ||
      p.alternate_slug === slugOrId ||
      String(p.id) === String(slugOrId)
  );
}
