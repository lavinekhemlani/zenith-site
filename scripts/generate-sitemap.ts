import { writeFileSync } from "fs";
import { resolve } from "path";
import { createClient } from "@supabase/supabase-js";
import { programmaticPaths } from "../src/data/programmatic-pages";
import { cases } from "../src/v2/data/cases";
import insightsJson from "../src/content/insights.json";

const BASE_URL = "https://zenithglobal.io";

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || "https://bvvrmgiqvemyomylbhqo.supabase.co";
const SUPABASE_KEY = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ2dnJtZ2lxdmVteW9teWxiaHFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY5MzM1NjgsImV4cCI6MjA4MjUwOTU2OH0.VEncMR3iG-lgzBu0AJxLD5ligOngz6UEqDRRmjxKEMI";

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

const v2StaticRoutes: SitemapEntry[] = [
  { path: "/v2", changefreq: "weekly", priority: "0.9" },
  { path: "/v2/capital-markets", changefreq: "monthly", priority: "0.8" },
  { path: "/v2/capital-markets/debt-placement", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/capital-markets/private-credit", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/capital-markets/project-finance", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/capital-markets/fund-placement", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/advisory", changefreq: "monthly", priority: "0.8" },
  { path: "/v2/advisory/fractional-cfo", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/advisory/transaction-advisory", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/advisory/embedded-operators", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/advisory/fundraise-readiness", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/industries", changefreq: "monthly", priority: "0.8" },
  { path: "/v2/industries/lending-and-fintech", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/industries/infrastructure-and-energy", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/industries/life-sciences-and-medtech", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/industries/real-assets-and-shipping", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/industries/asset-managers-and-funds", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/industries/industrials-and-materials", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/work", changefreq: "monthly", priority: "0.8" },
  { path: "/v2/insights", changefreq: "monthly", priority: "0.8" },
  { path: "/v2/glossary", changefreq: "monthly", priority: "0.8" },
  { path: "/v2/firm/team", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/firm/offices", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/firm/careers", changefreq: "monthly", priority: "0.7" },
  { path: "/v2/contact", changefreq: "monthly", priority: "0.8" },
  ...cases.map(
    (c): SitemapEntry => ({
      path: `/v2/work/${c.slug}`,
      lastmod: c.updated_at,
      changefreq: "monthly",
      priority: "0.7",
    }),
  ),
  ...insightsJson.map(
    (i): SitemapEntry => ({
      path: `/v2/insights/${i.slug}`,
      lastmod: i.updatedAt,
      changefreq: "monthly",
      priority: "0.7",
    }),
  ),
];


async function fetchBlogPosts(): Promise<SitemapEntry[]> {
  try {
    const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
    const { data, error } = await supabase
      .from("blog_posts")
      .select("slug, published_at, updated_at")
      .eq("published", true)
      .order("published_at", { ascending: false });

    if (error) {
      console.warn("Could not fetch blog posts for sitemap:", error.message);
      return [];
    }

    return (data || []).map((post) => ({
      path: `/blog/${post.slug}`,
      lastmod: post.updated_at || post.published_at,
      changefreq: "monthly",
      priority: "0.6",
    }));
  } catch (err) {
    console.warn("Could not fetch blog posts for sitemap:", err);
    return [];
  }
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
  const entries = [...staticRoutes, ...serviceEntries, ...blogEntries, ...v2StaticRoutes];

  writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
  console.log(`sitemap.xml written (${entries.length} entries)`);
}

main();
