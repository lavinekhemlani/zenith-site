import type { IndustrySlug, PillarSlug, ServiceSlug } from "./types";

export const PILLARS: Record<PillarSlug, { name: string; path: string; blurb: string }> = {
  "capital-markets": {
    name: "Capital markets",
    path: "/v2/capital-markets",
    blurb: "Placing debt and equity for companies and funds.",
  },
  advisory: {
    name: "Advisory",
    path: "/v2/advisory",
    blurb: "Running the office of the CFO.",
  },
};

export const SERVICES: {
  slug: ServiceSlug;
  name: string;
  pillar: PillarSlug;
  path: string;
  oneLine: string;
}[] = [
  {
    slug: "debt-placement",
    name: "Debt placement",
    pillar: "capital-markets",
    path: "/v2/capital-markets/debt-placement",
    oneLine: "Warehouse, onward-lending and asset-backed facilities.",
  },
  {
    slug: "private-credit",
    name: "Private credit",
    pillar: "capital-markets",
    path: "/v2/capital-markets/private-credit",
    oneLine: "Bilateral and club credit from funds rather than banks.",
  },
  {
    slug: "project-finance",
    name: "Project finance",
    pillar: "capital-markets",
    path: "/v2/capital-markets/project-finance",
    oneLine: "Limited-recourse debt against contracted project cash flows.",
  },
  {
    slug: "fund-placement",
    name: "Fund placement",
    pillar: "capital-markets",
    path: "/v2/capital-markets/fund-placement",
    oneLine: "GP raises and top-ups to existing vehicles.",
  },
  {
    slug: "fractional-cfo",
    name: "Fractional CFO",
    pillar: "advisory",
    path: "/v2/advisory/fractional-cfo",
    oneLine: "A senior finance function on a monthly cadence.",
  },
  {
    slug: "transaction-advisory",
    name: "Transaction advisory",
    pillar: "advisory",
    path: "/v2/advisory/transaction-advisory",
    oneLine: "Quality of earnings, diligence response, data rooms.",
  },
  {
    slug: "embedded-operators",
    name: "Embedded operators",
    pillar: "advisory",
    path: "/v2/advisory/embedded-operators",
    oneLine: "Operator teams inside science-heavy companies.",
  },
  {
    slug: "fundraise-readiness",
    name: "Fundraise readiness",
    pillar: "advisory",
    path: "/v2/advisory/fundraise-readiness",
    oneLine: "Model, materials and investor process before the raise starts.",
  },
];

export const INDUSTRIES: { slug: IndustrySlug; name: string; path: string }[] = [
  {
    slug: "lending-and-fintech",
    name: "Lending and fintech",
    path: "/v2/industries/lending-and-fintech",
  },
  {
    slug: "infrastructure-and-energy",
    name: "Infrastructure and energy",
    path: "/v2/industries/infrastructure-and-energy",
  },
  {
    slug: "life-sciences-and-medtech",
    name: "Life sciences and medtech",
    path: "/v2/industries/life-sciences-and-medtech",
  },
  {
    slug: "real-assets-and-shipping",
    name: "Real assets and shipping",
    path: "/v2/industries/real-assets-and-shipping",
  },
  {
    slug: "asset-managers-and-funds",
    name: "Asset managers and funds",
    path: "/v2/industries/asset-managers-and-funds",
  },
  {
    slug: "industrials-and-materials",
    name: "Industrials and materials",
    path: "/v2/industries/industrials-and-materials",
  },
  {
    slug: "ecommerce-and-dtc",
    name: "E-commerce and DTC",
    path: "/v2/industries/ecommerce-and-dtc",
  },
  {
    slug: "consumer-and-cpg",
    name: "Consumer and CPG",
    path: "/v2/industries/consumer-and-cpg",
  },
];

export const serviceBySlug = (slug: ServiceSlug) => SERVICES.find((s) => s.slug === slug);
export const industryBySlug = (slug: IndustrySlug) => INDUSTRIES.find((i) => i.slug === slug);
