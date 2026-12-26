/**
 * Build-time prerender: renders every route in the sitemap to a static HTML
 * file under dist/, with per-page <head> tags (title, description, OG,
 * canonical, JSON-LD) baked in so crawlers that don't execute JavaScript
 * (Bing, AI search engines) see real content.
 *
 * Fail-safe by design: any error logs a warning and exits 0, leaving the
 * plain SPA build intact.
 */
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, existsSync, renameSync } from "node:fs";
import { resolve, dirname } from "node:path";

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), "..");
const BASE_URL = "https://zenithglobal.io";
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.png`;

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || "https://bvvrmgiqvemyomylbhqo.supabase.co";
const SUPABASE_KEY =
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ2dnJtZ2lxdmVteW9teWxiaHFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY5MzM1NjgsImV4cCI6MjA4MjUwOTU2OH0.VEncMR3iG-lgzBu0AJxLD5ligOngz6UEqDRRmjxKEMI";

// Routes whose canonical should point at a different URL (duplicate content).
const CANONICAL_OVERRIDES = {
  "/industry/life-sciences": "/life-sciences",
};

// Never prerender these.
const EXCLUDE = new Set(["/admin"]);

const ORG_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "Zenith Group",
  alternateName: "Zenith",
  url: BASE_URL,
  logo: `${BASE_URL}/favicon.png`,
  image: DEFAULT_OG_IMAGE,
  description:
    "Zenith is an advisory and investment platform with three pillars: Investment Banking (M&A, credit placement, equity and fund placement, project finance), Office of the CFO (fractional CFO, finance operations, fundraise readiness, embedded operators) and Investment Management (private credit, NAV financing, LP liquidity and GP financing arranged with lending partners).",
  slogan: "Advisory and capital, built to compound.",
  founder: [
    { "@type": "Person", name: "Lavine Hemlani", jobTitle: "Managing Partner and Co-Founder" },
    { "@type": "Person", name: "Shreyas Manchanda", jobTitle: "Co-Founder and Head of Capital Markets" },
  ],
  serviceType: [
    "Acquisition Financing",
    "Private Credit Arranging",
    "Credit Placement",
    "M&A Advisory",
    "Equity and Fund Placement",
    "Project Finance",
    "NAV Financing",
    "GP Financing",
    "Secondaries Advisory",
    "Fractional CFO Services",
  ],
  knowsAbout: [
    "acquisition financing",
    "unitranche loans",
    "senior secured credit",
    "independent sponsor transactions",
    "lower middle market buyouts",
    "warehouse facilities",
    "asset-based credit",
    "NAV financing",
    "LP liquidity",
    "secondaries",
    "trade finance",
    "ship finance",
    "project finance",
    "quality of earnings",
    "fractional CFO",
  ],
});

const WEBSITE_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Zenith",
  url: BASE_URL,
});

// Friendly breadcrumb labels for known slugs; anything else is title-cased.
const CRUMB_LABELS = {
  "credit-readiness-score": "Credit Readiness Score",
  "quality-of-earnings-precheck": "Quality of Earnings Pre-check",
  "fractional-cfo-cost-calculator": "Fractional CFO Cost Calculator",
  "13-week-cash-flow-template": "13-Week Cash Flow Template",
  "valuation-multiples": "Valuation Multiples by Industry",
  "us-private-credit-map": "US Private Credit Map",
  "nav-financing-check": "NAV Financing Eligibility Check",
  "term-sheet-decoder": "Term Sheet Decoder",
  "life-sciences": "Life Sciences",
  healthcare: "Healthcare",
  fintech: "Fintech",
  "deep-tech": "Deep Tech",
  industrials: "Industrials",
  infrastructure: "Infrastructure",
  consumer: "Consumer",
  "energy-power-products": "Energy & Power Products",
  "financial-institutes": "Financial Institutions",
  "construction-projects-assets": "Construction & Projects",
  "transaction-advisory": "M&A",
  "growth-stage-equity": "Growth Stage Equity",
  "ma-advisory": "M&A Advisory",
  "ma-transaction-advisory": "M&A Transaction Advisory",
  "pre-ipo": "Pre-IPO Readiness",
  "capital-ready": "Capital Ready",
  "exit-ready": "Exit Ready",
  "finance-academy": "Finance Academy",
  "financial-intelligence": "Financial Intelligence",
  debt: "Credit Advisory",
  "investment-banking": "Investment Banking",
  "office-of-the-cfo": "Office of the CFO",
  "investment-management": "Investment Management",
  "debt-placement": "Credit Placement",
  "fund-placement": "Equity and Fund Placement",
  "project-finance": "Project and Structured Finance",
  "fractional-cfo": "Fractional CFO",
  "finance-operations-and-bookkeeping": "Finance Operations and Bookkeeping",
  "fundraise-readiness": "Fundraise Readiness",
  "embedded-operators": "Embedded Operators",
  "private-credit": "Private Credit",
  "lp-liquidity-and-nav-financing": "LP Liquidity and NAV Financing",
  "gp-financing": "GP Financing",
  thesis: "Theses",
  commodities: "Commodities and Trade Finance",
  maritime: "Maritime",
  "lp-liquidity": "LP Liquidity",
  secondaries: "Secondaries",
  industries: "Industries",
  "lending-and-fintech": "Lending and Fintech",
  "infrastructure-and-energy": "Infrastructure and Energy",
  "life-sciences-and-medtech": "Life Sciences and Medtech",
  "real-assets-and-shipping": "Real Assets and Shipping",
  "asset-managers-and-funds": "Asset Managers and Funds",
  "industrials-and-materials": "Industrials and Materials",
  "ecommerce-and-dtc": "E-commerce and DTC",
  "consumer-and-cpg": "Consumer and CPG",
  work: "Case Studies",
  insights: "Insights",
  glossary: "Glossary",
  firm: "Firm",
  team: "Team",
  faq: "FAQ",
  blog: "Blog",
  about: "About",
  services: "Services",
  pricing: "Pricing",
  contact: "Contact",
  industry: "Industries",
  investors: "Investors",
  scale: "Scale",
  capital: "Capital",
  "transaction-readiness-score": "Transaction Readiness Score",
  // Programmatic industry pages
  "cfo-for-saas": "Fractional CFO for SaaS",
  "cfo-for-biotech": "Fractional CFO for Biotech",
  "cfo-for-life-sciences": "Fractional CFO for Life Sciences",
  "cfo-for-healthcare": "Fractional CFO for Healthcare",
  "cfo-for-medical-devices": "Fractional CFO for Medical Devices",
  "cfo-for-ecommerce": "Fractional CFO for E-commerce",
  "cfo-for-fintech": "Fractional CFO for Fintech",
  "cfo-for-logistics": "Fractional CFO for Logistics",
  "cfo-for-manufacturing": "Fractional CFO for Manufacturing",
  "cfo-for-professional-services": "Fractional CFO for Professional Services",
  "cfo-for-consumer-brands": "Fractional CFO for Consumer Brands",
  "cfo-for-real-estate": "Fractional CFO for Real Estate",
  "cfo-for-energy": "Fractional CFO for Energy",
  "cfo-for-hospitality": "Fractional CFO for Hospitality",
  "cfo-for-education": "Fractional CFO for Education",
  // Programmatic city pages
  "dubai-transaction-advisory": "Dubai Transaction Advisory",
  "abu-dhabi-transaction-advisory": "Abu Dhabi Transaction Advisory",
  "riyadh-transaction-advisory": "Riyadh Transaction Advisory",
  "doha-transaction-advisory": "Doha Transaction Advisory",
  "hong-kong-transaction-advisory": "Hong Kong Transaction Advisory",
  "singapore-transaction-advisory": "Singapore Transaction Advisory",
  "london-transaction-advisory": "London Transaction Advisory",
  "new-york-transaction-advisory": "New York Transaction Advisory",
};

function titleCase(slug) {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function breadcrumbSchema(path, leafName) {
  const segments = path.split("/").filter(Boolean);
  if (!segments.length) return null;
  const items = [{ "@type": "ListItem", position: 1, name: "Home", item: BASE_URL }];
  let acc = "";
  segments.forEach((seg, i) => {
    acc += `/${seg}`;
    const isLeaf = i === segments.length - 1;
    const name = isLeaf && leafName ? leafName : CRUMB_LABELS[seg] || titleCase(seg);
    items.push({ "@type": "ListItem", position: i + 2, name, item: `${BASE_URL}${acc}` });
  });
  return `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  })}</script>`;
}

function unescapeHtml(s) {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&");
}

// Helmet output is already HTML-escaped; unescape so buildHead can
// re-escape once without double-encoding entities like &amp;amp;
function extract(re, s) {
  const m = s ? s.match(re) : null;
  return m ? unescapeHtml(m[1].trim()) : "";
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function fetchBlogMeta(slug) {
  try {
    const url = `${SUPABASE_URL}/rest/v1/blog_posts?slug=eq.${encodeURIComponent(slug)}&published=eq.true&select=*`;
    const res = await fetch(url, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } });
    if (!res.ok) return null;
    const rows = await res.json();
    return rows[0] || null;
  } catch {
    return null;
  }
}

const DEFAULT_TITLE = "Zenith | Financial infrastructure that scales with you.";
const DEFAULT_DESCRIPTION = "From seed round to 9-figure exits - without anxiety.";

function articleSchema(blogPost, canonical) {
  return `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blogPost.title,
    description: blogPost.description || undefined,
    image: blogPost.featured_image || undefined,
    datePublished: blogPost.published_at || undefined,
    dateModified: blogPost.updated_at || blogPost.published_at || undefined,
    author: { "@type": "Organization", name: "Zenith" },
    publisher: { "@type": "Organization", name: "Zenith", logo: { "@type": "ImageObject", url: `${BASE_URL}/favicon.png` } },
    mainEntityOfPage: canonical,
  })}</script>`;
}

function buildHead({ path, helmetHead, blogPost }) {
  const canonicalPath = CANONICAL_OVERRIDES[path] ?? path;
  const canonical = canonicalPath === "/" ? BASE_URL : `${BASE_URL}${canonicalPath}`;

  // Blog posts are fetched from Supabase asynchronously and are NOT resolved
  // during renderToString, so helmetHead is unreliable — rebuild from the
  // separately-fetched post data.
  if (blogPost) {
    const title = `${blogPost.title} | Zenith Resources`;
    const description = blogPost.description || DEFAULT_DESCRIPTION;
    const ogImage = blogPost.featured_image || DEFAULT_OG_IMAGE;
    const t = escapeHtml(title);
    const d = escapeHtml(description);
    return [
      `<title>${t}</title>`,
      `<meta name="description" content="${d}">`,
      `<link rel="canonical" href="${canonical}">`,
      `<meta property="og:type" content="article">`,
      `<meta property="og:title" content="${t}">`,
      `<meta property="og:description" content="${d}">`,
      `<meta property="og:image" content="${escapeHtml(ogImage)}">`,
      `<meta property="og:url" content="${canonical}">`,
      `<meta name="twitter:card" content="summary_large_image">`,
      `<meta name="twitter:title" content="${t}">`,
      `<meta name="twitter:description" content="${d}">`,
      `<meta name="twitter:image" content="${escapeHtml(ogImage)}">`,
      `<script type="application/ld+json">${ORG_JSONLD}</script>`,
      articleSchema(blogPost, canonical),
      breadcrumbSchema(path, blogPost.title),
    ]
      .filter(Boolean)
      .join("\n    ");
  }

  // Non-blog pages: PRESERVE the page's own Helmet tags (title, description,
  // keywords, any JSON-LD it sets) and only add what's globally missing.
  const has = (re) => re.test(helmetHead);
  const parts = [];
  const head = (helmetHead || "").trim();
  if (head) parts.push(head);

  const title = extract(/<title[^>]*>([\s\S]*?)<\/title>/, helmetHead) || DEFAULT_TITLE;
  const description =
    extract(/name="description"[^>]*content="([^"]*)"/, helmetHead) ||
    extract(/content="([^"]*)"[^>]*name="description"/, helmetHead) ||
    DEFAULT_DESCRIPTION;
  const t = escapeHtml(title);
  const d = escapeHtml(description);

  if (!has(/<title[^>]*>/)) parts.push(`<title>${t}</title>`);
  if (!has(/name="description"/)) parts.push(`<meta name="description" content="${d}">`);
  parts.push(`<link rel="canonical" href="${canonical}">`);

  // Add OG/Twitter only if the page didn't set its own.
  if (!has(/property="og:title"/)) {
    parts.push(
      `<meta property="og:type" content="website">`,
      `<meta property="og:title" content="${t}">`,
      `<meta property="og:description" content="${d}">`,
      `<meta property="og:image" content="${DEFAULT_OG_IMAGE}">`,
      `<meta property="og:url" content="${canonical}">`,
      `<meta name="twitter:card" content="summary_large_image">`,
      `<meta name="twitter:title" content="${t}">`,
      `<meta name="twitter:description" content="${d}">`,
      `<meta name="twitter:image" content="${DEFAULT_OG_IMAGE}">`
    );
  }

  parts.push(`<script type="application/ld+json">${ORG_JSONLD}</script>`);
  if (path === "/") {
    parts.push(`<script type="application/ld+json">${WEBSITE_JSONLD}</script>`);
  } else {
    const crumb = breadcrumbSchema(path);
    if (crumb) parts.push(crumb);
  }
  return parts.join("\n    ");
}

async function loadRenderer() {
  execSync("npx --no-install vite build --ssr src/entry-server.tsx --outDir dist-server", {
    cwd: ROOT,
    stdio: "inherit",
  });
  const js = resolve(ROOT, "dist-server/entry-server.js");
  const mjs = resolve(ROOT, "dist-server/entry-server.mjs");
  if (existsSync(js) && !existsSync(mjs)) renameSync(js, mjs);
  const entry = existsSync(mjs) ? mjs : js;
  const mod = await import(entry);
  return mod.render;
}

function routesFromSitemap() {
  const xml = readFileSync(resolve(ROOT, "public/sitemap.xml"), "utf8");
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => new URL(m[1]).pathname.replace(/\/$/, "") || "/")
    .filter((p) => !EXCLUDE.has(p));
  return [...new Set(paths)];
}

async function main() {
  const render = await loadRenderer();
  const template = readFileSync(resolve(ROOT, "dist/index.html"), "utf8");

  if (!template.includes("<!--seo:start-->") || !template.includes('<div id="root"></div>')) {
    throw new Error("dist/index.html is missing the seo markers or empty #root — template out of sync");
  }

  const routes = routesFromSitemap();
  let ok = 0;
  const failed = [];

  for (const path of routes) {
    try {
      const blogSlug = path.startsWith("/blog/") ? path.slice("/blog/".length) : null;
      const blogPost = blogSlug ? await fetchBlogMeta(blogSlug) : null;
      const { appHtml, head, ssrData } = render(path, { blogPost });
      const seoBlock = buildHead({ path, helmetHead: head, blogPost });

      let html = template
        .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, `<!--seo:start-->\n    ${seoBlock}\n    <!--seo:end-->`)
        .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

      // Serialize SSR blog data so the client seeds the same cache → hydration
      // matches and the full article text stays in the served HTML.
      if (ssrData) {
        const json = JSON.stringify(ssrData).replace(/</g, "\\u003c");
        html = html.replace(
          "<script type=\"module\"",
          `<script>window.__ZEN_BLOG__=${json}</script>\n    <script type="module"`
        );
      }

      const outDir = path === "/" ? resolve(ROOT, "dist") : resolve(ROOT, "dist", path.slice(1));
      mkdirSync(outDir, { recursive: true });
      writeFileSync(resolve(outDir, "index.html"), html);
      // Twin file for static hosts that resolve /foo via foo.html instead of foo/index.html
      if (path !== "/") writeFileSync(resolve(ROOT, "dist", `${path.slice(1)}.html`), html);
      ok++;
    } catch (err) {
      failed.push(`${path}: ${err.message}`);
    }
  }

  console.log(`[prerender] ${ok}/${routes.length} routes prerendered`);
  if (failed.length) console.warn(`[prerender] failed routes:\n  ${failed.join("\n  ")}`);
}

main().catch((err) => {
  console.warn(`[prerender] skipped — build remains a plain SPA. Reason: ${err.message}`);
  process.exit(0);
});
