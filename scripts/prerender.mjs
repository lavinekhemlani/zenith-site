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

// Routes whose canonical should point at a different URL (duplicate content).
const CANONICAL_OVERRIDES = {
  "/industry/life-sciences": "/life-sciences",
  "/blog": "/v1/blog", // /blog redirects there
};

// Prerendered but not in the sitemap (redirects kept as static files).
const EXTRA_ROUTES = ["/blog"];

// Never prerender these.
const EXCLUDE = new Set(["/admin"]);

// LinkedIn profiles from team.json (Lavine, 26 Dec 2026: "add everyone's LinkedIn"), as Person sameAs.
const TEAM_PEOPLE = JSON.parse(readFileSync(resolve(ROOT, "src/content/team.json"), "utf8")).sections.flatMap((s) => s.people);
const sameAsFor = (name) => {
  const url = TEAM_PEOPLE.find((p) => p.name === name)?.linkedin;
  return url ? { sameAs: [url] } : {};
};

const ORG_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "Zenith Group",
  alternateName: "Zenith",
  url: BASE_URL,
  // Organization completed 26 Dec 2026 (R7): logo as an ImageObject, country-level address (never a city), contactPoint.
  logo: { "@type": "ImageObject", url: `${BASE_URL}/favicon.png`, width: 540, height: 540, caption: "Zenith" },
  image: DEFAULT_OG_IMAGE,
  email: "lavine@zenith-grp.co",
  address: { "@type": "PostalAddress", addressCountry: "AE" },
  areaServed: "Worldwide",
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "new business",
      email: "lavine@zenith-grp.co",
      url: `${BASE_URL}/contact`,
      availableLanguage: ["English"],
    },
  ],
  description:
    "Zenith is an advisory and investment platform with three pillars: Investment Banking (M&A, credit placement, equity and fund placement, project finance), Office of the CFO (fractional CFO, finance operations, fundraise readiness, embedded operators) and Investment Management (private credit, NAV financing, LP liquidity and GP financing arranged with lending partners).",
  slogan: "Advisory and capital, built to compound.",
  founder: [
    { "@type": "Person", name: "Lavine Hemlani", jobTitle: "Managing Partner and Co-Founder", ...sameAsFor("Lavine Hemlani") },
    { "@type": "Person", name: "Shreyas Manchanda", jobTitle: "Co-Founder and Head of Capital Markets", ...sameAsFor("Shreyas Manchanda") },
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
  "dscr-calculator": "Repayment Cover Calculator",
  "interest-coverage-ratio-calculator": "Interest Cover Calculator",
  "covenant-headroom-calculator": "Covenant Headroom Calculator",
  "borrowing-base-calculator": "Borrowing Base Calculator",
  "business-loan-repayment-calculator": "Business Loan Repayment Calculator",
  "working-capital-calculator": "Working Capital Calculator",
  "invoice-factoring-cost-calculator": "Invoice Factoring Cost Calculator",
  "cash-runway-calculator": "Cash Runway Calculator",
  "cash-conversion-cycle-calculator": "Cash Conversion Cycle Calculator",
  "break-even-calculator": "Break-Even Calculator",
  "sba-loan-calculator": "SBA 7(a) Loan Calculator",
  "leverage-ratio-calculator": "Leverage Ratio Calculator",
  "fixed-charge-coverage-ratio-calculator": "Fixed Charge Cover Calculator",
  "ebitda-calculator": "Adjusted EBITDA Calculator",
  "line-of-credit-cost-calculator": "Credit Line Cost Calculator",
  "refinance-calculator": "Business Loan Refinance Calculator",
  "merchant-cash-advance-calculator": "Merchant Cash Advance Cost Calculator",
  "revenue-based-financing-calculator": "Revenue-Based Financing Calculator",
  "venture-debt-calculator": "Venture Credit Calculator",
  "floating-rate-stress-test": "Floating-Rate Stress Test",
  "blended-interest-rate-calculator": "Blended Rate Calculator",
  "pik-interest-calculator": "PIK Interest Calculator",
  "sale-leaseback-calculator": "Sale and Leaseback Calculator",
  "purchase-order-financing-calculator": "Purchase Order Financing Calculator",
  "equity-dilution-calculator": "Equity Dilution Calculator",
  "convertible-note-calculator": "Convertible Note Calculator",
  "lbo-calculator": "Acquisition Financing Calculator",
  "seller-financing-calculator": "Seller Financing Calculator",
  "due-diligence-checklist": "Due Diligence Data Room Checklist",
  "exit-waterfall-calculator": "Exit Proceeds Calculator",
  "earn-out-calculator": "Earn-Out Calculator",
  "credit-enhancement-calculator": "Credit Enhancement Calculator",
  "npl-portfolio-valuation-calculator": "NPL Portfolio Valuation Calculator",
  "letter-of-credit-cost-calculator": "Letter of Credit Cost Calculator",
  "founder-secondary-sale-calculator": "Founder Secondary Sale Calculator",
  "management-fee-calculator": "Management Fee Calculator",
  "ship-finance-calculator": "Ship Loan Calculator",
  "npv-irr-calculator": "NPV and IRR Calculator",
  "wacc-calculator": "WACC Calculator",
  "free-cash-flow-calculator": "Free Cash Flow Calculator",
  "altman-z-score-calculator": "Altman Z-Score Calculator",
  "liquidity-ratio-calculator": "Current and Quick Ratio Calculator",
  "roic-calculator": "ROIC Calculator",
  "enterprise-value-calculator": "Enterprise to Equity Value Calculator",
  "lease-vs-buy-calculator": "Lease or Buy Calculator",
  "sustainable-growth-rate-calculator": "Sustainable Growth Rate Calculator",
  "early-payment-discount-calculator": "Early Payment Discount Calculator",
  "month-end-close-checklist": "Month-End Close Checklist",
  "audit-readiness-check": "Audit Readiness Check",
  "rule-of-40-calculator": "Rule of 40 Calculator",
  "burn-multiple-calculator": "Burn Multiple Calculator",
  "ltv-cac-calculator": "LTV to CAC Calculator",
  "net-revenue-retention-calculator": "Net Revenue Retention Calculator",
  "loan-to-value-calculator": "Loan-to-Value Calculator",
  "loan-pricing-calculator": "Loan Pricing Calculator",
  "net-interest-margin-calculator": "Net Interest Margin Calculator",
  "expected-credit-loss-calculator": "Expected Credit Loss Calculator",
  "flat-to-reducing-rate-calculator": "Flat to Reducing Rate Calculator",
  "portfolio-at-risk-calculator": "Portfolio at Risk Calculator",
  "roll-rate-calculator": "Roll Rate Calculator",
  "capital-adequacy-ratio-calculator": "Capital Adequacy Ratio Calculator",
  "weighted-average-life-calculator": "Weighted Average Life Calculator",
  "fund-performance-calculator": "Fund IRR, TVPI and DPI Calculator",
  "distribution-waterfall-calculator": "Distribution Waterfall Calculator",
  "gross-to-net-irr-calculator": "Gross to Net IRR Calculator",
  "yield-to-maturity-calculator": "Yield to Maturity Calculator",
  "commitment-pacing-calculator": "Commitment Pacing Calculator",
  "pme-calculator": "Public Market Equivalent Calculator",
  "fund-leverage-return-calculator": "Levered Return Calculator",
  "cpr-cdr-calculator": "CPR, CDR and SMM Calculator",
  "trade-deal-margin-calculator": "Trade Margin Calculator",
  "cost-of-carry-calculator": "Cost of Carry Calculator",
  "fob-to-cif-calculator": "FOB to CIF Calculator",
  "tce-calculator": "Time Charter Equivalent Calculator",
  "demurrage-calculator": "Laytime and Demurrage Calculator",
  "ship-scrap-value-calculator": "Ship Scrap Value Calculator",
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
  "valuation-services": "Valuation Services",
  "acquisition-desk": "Acquisition Desk",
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
  "commodities-and-trade-finance": "Commodities and Trade Finance",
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

// Filled in main() from the sitemap: intermediate crumbs are only listed when they are real pages.
let ROUTE_SET = null;

function breadcrumbSchema(path, leafName) {
  // /v1 is a path prefix, not a page: fold it into the next crumb (/v1/blog -> "Blog").
  const raw = path.split("/").filter(Boolean);
  const prefix = raw[0] === "v1" ? "/v1" : "";
  const segments = prefix ? raw.slice(1) : raw;
  if (!segments.length) return null;
  const items = [{ "@type": "ListItem", position: 1, name: "Home", item: BASE_URL }];
  let acc = prefix;
  segments.forEach((seg, i) => {
    acc += `/${seg}`;
    const isLeaf = i === segments.length - 1;
    // /firm has no page of its own (26 Dec 2026: the /firm crumb was a 404), so skip non-pages.
    if (!isLeaf && ROUTE_SET && !ROUTE_SET.has(acc)) return;
    const name = (isLeaf && leafName && (path.includes("/blog/") || !CRUMB_LABELS[seg]) ? leafName : CRUMB_LABELS[seg]) || titleCase(seg);
    items.push({ "@type": "ListItem", position: items.length + 1, name, item: `${BASE_URL}${acc}` });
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

// Posts ship with the site (src/data/blogPosts.json), the same file the pages read.
const BLOG_POSTS = JSON.parse(readFileSync(resolve(ROOT, "src/data/blogPosts.json"), "utf8"));

const DEFAULT_TITLE = "Zenith | Private Credit, M&A and Fractional CFO Advisory";
const DEFAULT_DESCRIPTION =
  "Zenith arranges private credit and acquisition credit, runs M&A and places equity, with an Office of the CFO behind every mandate.";

// Search titles/descriptions per path (same file V2Page and the blog pages read at runtime).
const SEO = JSON.parse(readFileSync(resolve(ROOT, "src/content/seo.json"), "utf8"));

const AUTHOR = {
  "@type": "Person",
  name: "Lavine Hemlani",
  jobTitle: "Managing Partner and Co-Founder",
  url: `${BASE_URL}/firm/team`,
  ...sameAsFor("Lavine Hemlani"),
  worksFor: { "@type": "Organization", name: "Zenith Group", url: BASE_URL },
};
// The byline on the page is the schema author. Lavine keeps his full record; other named team members get theirs.
function authorFor(post) {
  const name = (post.author_name || "").trim();
  if (!name || name === "Lavine Hemlani") return AUTHOR;
  const person = TEAM_PEOPLE.find((p) => p.name === name);
  return {
    "@type": "Person",
    name,
    ...(person?.role || post.author_role ? { jobTitle: person?.role || post.author_role } : {}),
    ...(person ? { url: `${BASE_URL}/firm/team` } : {}),
    ...sameAsFor(name),
    worksFor: { "@type": "Organization", name: "Zenith Group", url: BASE_URL },
  };
}

const PUBLISHER = {
  "@type": "Organization",
  name: "Zenith Group",
  url: BASE_URL,
  logo: { "@type": "ImageObject", url: `${BASE_URL}/favicon.png` },
};

const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

function articleSchema(blogPost, canonical, description) {
  return ld({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blogPost.title.trim(),
    description: description || undefined,
    image: blogPost.featured_image ? new URL(blogPost.featured_image, BASE_URL).href : DEFAULT_OG_IMAGE,
    datePublished: blogPost.published_at || undefined,
    dateModified: blogPost.updated_at || blogPost.published_at || undefined,
    author: authorFor(blogPost),
    publisher: PUBLISHER,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
  });
}

// Blog posts carry their FAQ as "**Question?**" followed by the answer paragraph.
function blogFaqSchema(content) {
  const m = content.match(/\n#+\s*(?:Frequently asked questions|FAQs?)\s*\n([\s\S]*?)(?=\n#{1,2}\s[^#]|\n---|$)/i);
  if (!m) return null;
  const items = [...m[1].matchAll(/\*\*([^*\n]+\?)\*\*\s*\n+([^\n][\s\S]*?)(?=\n\s*\n|\n\*\*|$)/g)]
    .map((q) => ({ q: q[1].trim(), a: q[2].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]/g, "").trim() }))
    .filter((x) => x.a);
  if (!items.length) return null;
  return ld({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
  });
}

function firstH1(appHtml) {
  const m = (appHtml || "").match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  return m ? unescapeHtml(m[1].replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim() : "";
}

function buildHead({ path, helmetHead, blogPost, appHtml }) {
  const canonicalPath = CANONICAL_OVERRIDES[path] ?? path;
  const canonical = canonicalPath === "/" ? BASE_URL : `${BASE_URL}${canonicalPath}`;
  const seo = SEO[path];

  // PRESERVE the page's own Helmet tags (title, description, OG, any JSON-LD it
  // sets) and only add what's missing. Every page reads seo.json at runtime too,
  // so the served head and the hydrated head match.
  const has = (re) => re.test(helmetHead || "");
  const parts = [];
  const head = (helmetHead || "").trim();
  if (head) parts.push(head);

  const title =
    seo?.title ||
    extract(/<title[^>]*>([\s\S]*?)<\/title>/, helmetHead) ||
    (blogPost ? `${blogPost.title.trim()} | Zenith Resources` : DEFAULT_TITLE);
  const description =
    seo?.description ||
    extract(/name="description"[^>]*content="([^"]*)"/, helmetHead) ||
    extract(/content="([^"]*)"[^>]*name="description"/, helmetHead) ||
    blogPost?.description ||
    DEFAULT_DESCRIPTION;
  const image = blogPost && blogPost.featured_image ? new URL(blogPost.featured_image, BASE_URL).href : DEFAULT_OG_IMAGE;
  const t = escapeHtml(title);
  const d = escapeHtml(description);

  if (!has(/<title[^>]*>/)) parts.push(`<title>${t}</title>`);
  if (!has(/name="description"/)) parts.push(`<meta name="description" content="${d}">`);
  if (!has(/rel="canonical"/)) parts.push(`<link rel="canonical" href="${canonical}">`);
  const ensure = [
    [/property="og:type"/, `<meta property="og:type" content="${blogPost ? "article" : "website"}">`],
    [/property="og:title"/, `<meta property="og:title" content="${t}">`],
    [/property="og:description"/, `<meta property="og:description" content="${d}">`],
    [/property="og:url"/, `<meta property="og:url" content="${canonical}">`],
    [/property="og:image"/, `<meta property="og:image" content="${escapeHtml(image)}">`],
    [/property="og:site_name"/, `<meta property="og:site_name" content="Zenith">`],
    [/name="twitter:card"/, `<meta name="twitter:card" content="summary_large_image">`],
    [/name="twitter:title"/, `<meta name="twitter:title" content="${t}">`],
    [/name="twitter:description"/, `<meta name="twitter:description" content="${d}">`],
    [/name="twitter:image"/, `<meta name="twitter:image" content="${escapeHtml(image)}">`],
  ];
  for (const [re, tag] of ensure) if (!has(re)) parts.push(tag);

  parts.push(`<script type="application/ld+json">${ORG_JSONLD}</script>`);
  if (path === "/") parts.push(`<script type="application/ld+json">${WEBSITE_JSONLD}</script>`);
  if (blogPost) {
    parts.push(articleSchema(blogPost, canonical, description));
    const faq = blogFaqSchema(blogPost.content || "");
    if (faq && !has(/"FAQPage"/)) parts.push(faq);
  }
  const crumb = path === "/"
    ? ld({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: BASE_URL }] })
    : breadcrumbSchema(path, (blogPost && blogPost.title.trim()) || firstH1(appHtml) || undefined);
  if (crumb && !has(/"BreadcrumbList"/)) parts.push(crumb);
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
  // /blog redirects to /v1/blog, so it stays out of the sitemap but keeps a static file.
  return [...new Set([...paths, ...EXTRA_ROUTES])];
}

async function main() {
  const render = await loadRenderer();
  const template = readFileSync(resolve(ROOT, "dist/index.html"), "utf8");

  if (!template.includes("<!--seo:start-->") || !template.includes('<div id="root"></div>')) {
    throw new Error("dist/index.html is missing the seo markers or empty #root — template out of sync");
  }

  const routes = routesFromSitemap();
  ROUTE_SET = new Set(routes);
  let ok = 0;
  const failed = [];

  for (const path of routes) {
    try {
      const blogSlug = path.match(/^(?:\/v1)?\/blog\/(.+)$/)?.[1] ?? null;
      const blogPost = blogSlug ? BLOG_POSTS.find((p) => p.slug === blogSlug) ?? null : null;
      const { appHtml, head, ssrData } = render(path);
      const seoBlock = buildHead({ path, helmetHead: head, blogPost, appHtml });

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
