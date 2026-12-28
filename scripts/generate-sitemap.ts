import { existsSync, readFileSync, readdirSync, writeFileSync } from "fs";
import { resolve } from "path";
import { programmaticPaths } from "../src/data/programmatic-pages";
import { cases } from "../src/v2/data/cases";
import insightsJson from "../src/content/insights.json";
import platform from "../src/content/platform.json";
import seo from "../src/content/seo.json";
import blogPostsJson from "../src/data/blogPosts.json";
// The publish-date gate: a route scheduled after the build date stays out of the sitemap,
// and the prerender only builds what the sitemap lists.
import { gateInsights, releaseGate } from "./release.mjs";

const gate = releaseGate();

// Pages whose search title/description changed on this date (src/content/seo.json).
const SEO_LASTMOD = "2026-12-26";
const SEO_PATHS = new Set(Object.keys(seo).filter((k) => k.startsWith("/")));

const BASE_URL = "https://zenithglobal.io";


interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const serviceIds = [
  "capital-raising",
  "growth-finance",
  "cash-runway",
  "ma-support",
  "tax-planning",
  "turnaround-restructuring",
  "strategic-cfo",
  "investor-relations",
];

const staticRoutes: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/services", changefreq: "monthly", priority: "0.8" },
  { path: "/pricing", changefreq: "monthly", priority: "0.8" },
  { path: "/industry", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
  { path: "/faq", changefreq: "monthly", priority: "0.8" },
  { path: "/transaction-readiness-score", changefreq: "monthly", priority: "0.8" },
  { path: "/blog", changefreq: "weekly", priority: "0.8" },
  { path: "/investors", changefreq: "monthly", priority: "0.7" },
  { path: "/scale", changefreq: "monthly", priority: "0.7" },
  { path: "/exit-ready", changefreq: "monthly", priority: "0.7" },
  { path: "/capital-ready", changefreq: "monthly", priority: "0.7" },
  { path: "/finance-academy", changefreq: "monthly", priority: "0.7" },
  { path: "/financial-intelligence", changefreq: "monthly", priority: "0.7" },
  { path: "/ma-transaction-advisory", changefreq: "monthly", priority: "0.7" },
  { path: "/capital", changefreq: "monthly", priority: "0.7" },
  // Note: /industry/life-sciences is a 301 redirect to /life-sciences — excluded from sitemap.
  { path: "/life-sciences", changefreq: "monthly", priority: "0.7" },
  { path: "/transaction-advisory", changefreq: "monthly", priority: "0.7" },
  { path: "/debt", changefreq: "monthly", priority: "0.7" },
  { path: "/growth-stage-equity", changefreq: "monthly", priority: "0.7" },
  { path: "/ma-advisory", changefreq: "monthly", priority: "0.7" },
  { path: "/pre-ipo", changefreq: "monthly", priority: "0.7" },
  { path: "/healthcare", changefreq: "monthly", priority: "0.7" },
  { path: "/industrials", changefreq: "monthly", priority: "0.7" },
  { path: "/infrastructure", changefreq: "monthly", priority: "0.7" },
  { path: "/consumer", changefreq: "monthly", priority: "0.7" },
  { path: "/fintech", changefreq: "monthly", priority: "0.7" },
  { path: "/deep-tech", changefreq: "monthly", priority: "0.7" },
  { path: "/energy-power-products", changefreq: "monthly", priority: "0.7" },
  { path: "/financial-institutes", changefreq: "monthly", priority: "0.7" },
  { path: "/construction-projects-assets", changefreq: "monthly", priority: "0.7" },
  // Programmatic SEO pages: /cfo-for-[industry] + /[city]-transaction-advisory
  ...programmaticPaths.map(
    (path): SitemapEntry => ({ path, changefreq: "monthly", priority: "0.7" }),
  ),
];

// Tool pages: each src/v2/pages/tools/*.tsx declares `export const TOOL_PATH = "/..."`.
const TOOLS_DIR = resolve("src/v2/pages/tools");
const TOOLS_LASTMOD = "2026-12-23"; // bump when the tool pages change
// Tools added after that date carry their own date, so the older tools' lastmod does not move.
const TOOL_LASTMOD_BY_PATH: Record<string, string> = {
  "/dscr-calculator": "2026-12-28",
  "/interest-coverage-ratio-calculator": "2026-12-28",
  "/covenant-headroom-calculator": "2026-12-28",
  "/borrowing-base-calculator": "2026-12-28",
  "/business-loan-repayment-calculator": "2026-12-28",
  "/working-capital-calculator": "2026-12-28",
  "/invoice-factoring-cost-calculator": "2026-12-28",
  "/cash-runway-calculator": "2026-12-28",
  "/cash-conversion-cycle-calculator": "2026-12-28",
  "/break-even-calculator": "2026-12-28",
  "/sba-loan-calculator": "2026-12-28",
  "/leverage-ratio-calculator": "2026-12-28",
  "/fixed-charge-coverage-ratio-calculator": "2026-12-28",
  "/ebitda-calculator": "2026-12-28",
  "/line-of-credit-cost-calculator": "2026-12-28",
  "/refinance-calculator": "2026-12-28",
  "/merchant-cash-advance-calculator": "2026-12-28",
  "/revenue-based-financing-calculator": "2026-12-28",
  "/venture-debt-calculator": "2026-12-28",
  "/floating-rate-stress-test": "2026-12-28",
  "/blended-interest-rate-calculator": "2026-12-28",
  "/pik-interest-calculator": "2026-12-28",
  "/sale-leaseback-calculator": "2026-12-28",
  "/purchase-order-financing-calculator": "2026-12-28",
  "/equity-dilution-calculator": "2026-12-28",
  "/convertible-note-calculator": "2026-12-28",
  "/lbo-calculator": "2026-12-28",
  "/seller-financing-calculator": "2026-12-28",
  "/due-diligence-checklist": "2026-12-28",
  "/exit-waterfall-calculator": "2026-12-28",
  "/earn-out-calculator": "2026-12-28",
  "/credit-enhancement-calculator": "2026-12-28",
  "/npl-portfolio-valuation-calculator": "2026-12-28",
  "/letter-of-credit-cost-calculator": "2026-12-28",
  "/founder-secondary-sale-calculator": "2026-12-28",
  "/management-fee-calculator": "2026-12-28",
  "/ship-finance-calculator": "2026-12-28",
  "/npv-irr-calculator": "2026-12-28",
  "/wacc-calculator": "2026-12-28",
  "/free-cash-flow-calculator": "2026-12-28",
  "/altman-z-score-calculator": "2026-12-28",
  "/liquidity-ratio-calculator": "2026-12-28",
  "/roic-calculator": "2026-12-28",
  "/enterprise-value-calculator": "2026-12-28",
  "/lease-vs-buy-calculator": "2026-12-28",
  "/sustainable-growth-rate-calculator": "2026-12-28",
  "/early-payment-discount-calculator": "2026-12-28",
  "/month-end-close-checklist": "2026-12-28",
  "/audit-readiness-check": "2026-12-28",
  "/rule-of-40-calculator": "2026-12-28",
  "/burn-multiple-calculator": "2026-12-28",
  "/ltv-cac-calculator": "2026-12-28",
  "/net-revenue-retention-calculator": "2026-12-28",
  "/loan-to-value-calculator": "2026-12-28",
  "/loan-pricing-calculator": "2026-12-28",
  "/net-interest-margin-calculator": "2026-12-28",
  "/expected-credit-loss-calculator": "2026-12-28",
  "/flat-to-reducing-rate-calculator": "2026-12-28",
  "/portfolio-at-risk-calculator": "2026-12-28",
  "/roll-rate-calculator": "2026-12-28",
  "/capital-adequacy-ratio-calculator": "2026-12-28",
  "/weighted-average-life-calculator": "2026-12-28",
  "/fund-performance-calculator": "2026-12-28",
  "/distribution-waterfall-calculator": "2026-12-28",
  "/gross-to-net-irr-calculator": "2026-12-28",
  "/yield-to-maturity-calculator": "2026-12-28",
  "/commitment-pacing-calculator": "2026-12-28",
  "/pme-calculator": "2026-12-28",
  "/fund-leverage-return-calculator": "2026-12-28",
  "/cpr-cdr-calculator": "2026-12-28",
  "/trade-deal-margin-calculator": "2026-12-28",
  "/cost-of-carry-calculator": "2026-12-28",
  "/fob-to-cif-calculator": "2026-12-28",
  "/tce-calculator": "2026-12-28",
  "/demurrage-calculator": "2026-12-28",
  "/ship-scrap-value-calculator": "2026-12-28",
};
const toolRoutes: SitemapEntry[] = existsSync(TOOLS_DIR)
  ? readdirSync(TOOLS_DIR)
      .filter((f) => f.endsWith(".tsx"))
      .sort()
      .map((f) => readFileSync(resolve(TOOLS_DIR, f), "utf8").match(/export const TOOL_PATH = "([^"]+)"/)?.[1])
      .filter((p): p is string => Boolean(p))
      .filter((p) => gate.isLive(p))
      // A scheduled tool carries its release date as lastmod.
      .map((path): SitemapEntry => ({ path, lastmod: gate.publishAt(path) ?? TOOL_LASTMOD_BY_PATH[path] ?? TOOLS_LASTMOD, changefreq: "monthly", priority: "0.8" }))
  : [];

const mainRoutes: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  ...platform.pillars.map(
    (p): SitemapEntry => ({ path: p.path, changefreq: "monthly", priority: "0.8" }),
  ),
  ...platform.services.map(
    (s): SitemapEntry => ({ path: s.path, changefreq: "monthly", priority: "0.7" }),
  ),
  { path: "/industries", changefreq: "monthly", priority: "0.8" },
  { path: "/industries/lending-and-fintech", changefreq: "monthly", priority: "0.7" },
  { path: "/industries/infrastructure-and-energy", changefreq: "monthly", priority: "0.7" },
  { path: "/industries/life-sciences-and-medtech", changefreq: "monthly", priority: "0.7" },
  { path: "/industries/real-assets-and-shipping", changefreq: "monthly", priority: "0.7" },
  { path: "/industries/asset-managers-and-funds", changefreq: "monthly", priority: "0.7" },
  { path: "/industries/industrials-and-materials", changefreq: "monthly", priority: "0.7" },
  { path: "/industries/ecommerce-and-dtc", changefreq: "monthly", priority: "0.7" },
  { path: "/industries/consumer-and-cpg", changefreq: "monthly", priority: "0.7" },
  // Credit pages under their pillar (Shreyas, 26 Dec 2026); the old /thesis/... URLs are redirects, not in the sitemap.
  { path: "/investment-banking/commodities-and-trade-finance", changefreq: "monthly", priority: "0.7" },
  { path: "/investment-banking/maritime", changefreq: "monthly", priority: "0.7" },
  { path: "/investment-management/lp-liquidity", changefreq: "monthly", priority: "0.7" },
  { path: "/investment-management/secondaries", changefreq: "monthly", priority: "0.7" },
  { path: "/v1/blog", changefreq: "weekly", priority: "0.8" },
  { path: "/work", changefreq: "monthly", priority: "0.8" },
  { path: "/insights", changefreq: "monthly", priority: "0.8" },
  { path: "/glossary", changefreq: "monthly", priority: "0.8" },
  { path: "/firm/team", changefreq: "monthly", priority: "0.7" },
  { path: "/firm/offices", changefreq: "monthly", priority: "0.7" },
  { path: "/firm/careers", changefreq: "monthly", priority: "0.7" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
  { path: "/legal", changefreq: "yearly", priority: "0.3" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
  ...toolRoutes,
  ...cases.map(
    (c): SitemapEntry => ({
      path: `/work/${c.slug}`,
      lastmod: c.updated_at,
      changefreq: "monthly",
      priority: "0.7",
    }),
  ),
  ...(gateInsights(insightsJson, gate) as typeof insightsJson).map(
    (i): SitemapEntry => ({
      path: `/insights/${i.slug}`,
      lastmod: i.updatedAt,
      changefreq: "monthly",
      priority: "0.7",
    }),
  ),
];


// Posts ship with the site (src/data/blogPosts.json), the same file the blog pages read.
async function fetchBlogPosts(): Promise<SitemapEntry[]> {
  return (blogPostsJson as { slug: string; published?: boolean; published_at?: string; updated_at?: string }[])
    .filter((p) => p.published !== false)
    .sort((a, b) => String(b.published_at).localeCompare(String(a.published_at)))
    .map((post) => ({
      path: `/v1/blog/${post.slug}`,
      lastmod: post.updated_at || post.published_at,
      changefreq: "monthly",
      priority: "0.6",
    }));
}

function generateSitemap(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.lastmod ? `    <lastmod>${new Date(e.lastmod).toISOString().split("T")[0]}</lastmod>` : null,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

async function main() {
  const serviceEntries: SitemapEntry[] = serviceIds.map((id) => ({
    path: `/services/${id}`,
    changefreq: "monthly",
    priority: "0.7",
  }));

  const blogEntries = await fetchBlogPosts();
  // Legacy pages now live under /v1 and are intentionally excluded from the sitemap.
  void staticRoutes;
  void serviceEntries;
  const entries = [...mainRoutes, ...blogEntries]
    // The schedule can hold any route, not only tools and posts.
    .filter((e) => gate.isLive(e.path))
    .map((e) => (!e.lastmod && SEO_PATHS.has(e.path) ? { ...e, lastmod: SEO_LASTMOD } : e));

  writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
  console.log(`sitemap.xml written (${entries.length} entries${gate.gated.size ? `, ${gate.gated.size} scheduled routes held back on ${gate.today}` : ""})`);
}

main();
