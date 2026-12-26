import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { BLOG_POSTS } from '../src/data/blogData.js';
import { FALLBACK_PROPERTIES, FALLBACK_LOCATIONS } from '../src/data/fallbackData.js';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrEntryPath = pathToFileURL(path.join(rootDir, 'dist-ssr', 'entry-server.js')).href;

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const { render } = await import(ssrEntryPath);

// 1. Pre-render full Homepage HTML into dist/index.html
const homeHtml = render('/');
const homeDoc = template
  .replace('<div id="root"></div>', `<div id="root">${homeHtml}</div>`)
  .replace(
    '</head>',
    '    <link rel="canonical" href="https://vedikrealty.com/" />\n  </head>'
  );
fs.writeFileSync(path.join(distDir, 'index.html'), homeDoc, 'utf8');
console.log('✅ Pre-rendered / -> dist/index.html');

// 2. Build route metadata map for all inner sitemap routes
const routeMeta = {
  '/properties': {
    title: 'Plots & Property for Sale in Dharuhera | Residential Land | Vedik Realty',
    description: 'Explore verified residential plots, freehold land, and commercial property for sale in Dharuhera, Haryana with Vedik Realty. Enquire directly for site visits.'
  },
  '/projects': {
    title: 'Anandam Awaas & Anandam Estate | Residential Plots in Dharuhera',
    description: 'Explore Anandam Awaas and Anandam Estate by MGH in Sector 19 & 24, Dharuhera. Residential plots from 72–519 sq. yards across a 71-acre project.'
  },
  '/locations': {
    title: 'Property Locations in Dharuhera | Sector 3, 19 & 24 | Vedik Realty',
    description: 'Explore top property locations in Dharuhera Haryana including Sector 19, Sector 24, Sector 3, NH-48 corridor, Bhiwadi–Alwar Highway and KMP Expressway.'
  },
  '/invest-in-dharuhera': {
    title: 'Plots for Sale in Dharuhera for Investors | Property Investment near Delhi NCR & Gurugram',
    description: 'Explore verified residential & commercial plots in Dharuhera, Haryana near NH-48, Bhiwadi & Gurugram. Consultation for Delhi NCR buyers.'
  },
  '/services': {
    title: 'Real Estate Services in Dharuhera | Vedik Realty',
    description: 'Explore real estate services in Dharuhera with Vedik Realty. Get assistance with residential plots, residential properties and commercial enquiries.'
  },
  '/about': {
    title: 'About Vedik Realty | Real Estate in Dharuhera',
    description: 'Learn about Vedik Realty, a real estate and property consultancy in Dharuhera, Haryana, helping buyers explore residential and commercial properties.'
  },
  '/contact': {
    title: 'Contact Vedik Realty | Property Consultant in Dharuhera',
    description: 'Contact Vedik Realty for property enquiries in Dharuhera, Haryana. Explore residential plots, residential and commercial properties.'
  },
  '/blog': {
    title: 'Dharuhera Real Estate Blog & Buyer Guides | Vedik Realty',
    description: 'Read insightful real estate guides, property investment advice, and plot buying tips in Dharuhera, Haryana by Vedik Realty.'
  }
};

for (const prop of FALLBACK_PROPERTIES) {
  routeMeta[`/properties/${prop.slug}`] = {
    title: prop.meta_title || `${prop.title} | Residential Plots | Vedik Realty`,
    description: prop.meta_description || prop.subtitle
  };
  if (prop.alternate_slug) {
    routeMeta[`/properties/${prop.alternate_slug}`] = {
      title: prop.meta_title || `${prop.title} | Residential Plots | Vedik Realty`,
      description: prop.meta_description || prop.subtitle,
      canonical: `https://vedikrealty.com/properties/${prop.slug}`
    };
  }
}

for (const loc of FALLBACK_LOCATIONS) {
  routeMeta[`/locations/${loc.slug}`] = {
    title: loc.seoTitle,
    description: loc.metaDescription
  };
}

for (const post of BLOG_POSTS) {
  routeMeta[`/blog/${post.slug}`] = {
    title: post.metaTitle,
    description: post.metaDescription,
    canonical: post.canonicalUrl
  };
}

function escapeAttr(str) {
  return String(str || '').replace(/"/g, '&quot;');
}

// 3. Pre-render full body HTML + accurate <title>, <meta name="description">, and <link rel="canonical">
for (const [routePath, meta] of Object.entries(routeMeta)) {
  const canonical = meta.canonical || `https://vedikrealty.com${routePath}`;
  const pageBodyHtml = render(routePath);
  let html = template.replace('<div id="root"></div>', `<div id="root">${pageBodyHtml}</div>`);
  html = html.replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`);
  html = html.replace(
    /<meta name="description" content=".*?" \/>/,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta property="og:title" content=".*?" \/>/,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content=".*?" \/>/,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content=".*?" \/>/,
    `<meta property="og:url" content="${canonical}" />`
  );
  html = html.replace(
    '</head>',
    `    <link rel="canonical" href="${canonical}" />\n  </head>`
  );

  const outDir = path.join(distDir, routePath.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

console.log(`✅ Fully pre-rendered ${Object.keys(routeMeta).length} static route HTML files with H1, content, canonicals, and metadata.`);

// Clean up temporary SSR bundle
fs.rmSync(path.join(rootDir, 'dist-ssr'), { recursive: true, force: true });
