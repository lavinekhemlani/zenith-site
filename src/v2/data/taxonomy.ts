import type { IndustrySlug, PillarSlug, ServiceSlug } from "./types";

import platform from "@/content/platform.json";

export const PILLARS = Object.fromEntries(platform.pillars.map((p) => [p.slug, p])) as Record<PillarSlug, (typeof platform.pillars)[number]>;
export const SERVICES = platform.services as { slug: ServiceSlug; name: string; pillar: PillarSlug; path: string; oneLine: string }[];

export const INDUSTRIES: { slug: IndustrySlug; name: string; path: string }[] = [
  {
    slug: "lending-and-fintech",
    name: "Lending and fintech",
    path: "/industries/lending-and-fintech",
  },
  {
    slug: "infrastructure-and-energy",
    name: "Infrastructure and energy",
    path: "/industries/infrastructure-and-energy",
  },
  {
    slug: "life-sciences-and-medtech",
    name: "Life sciences and medtech",
    path: "/industries/life-sciences-and-medtech",
  },
  {
    slug: "real-assets-and-shipping",
    name: "Real assets and shipping",
    path: "/industries/real-assets-and-shipping",
  },
  {
    slug: "asset-managers-and-funds",
    name: "Asset managers and funds",
    path: "/industries/asset-managers-and-funds",
  },
  {
    slug: "industrials-and-materials",
    name: "Industrials and materials",
    path: "/industries/industrials-and-materials",
  },
  {
    slug: "ecommerce-and-dtc",
    name: "E-commerce and DTC",
    path: "/industries/ecommerce-and-dtc",
  },
  {
    slug: "consumer-and-cpg",
    name: "Consumer and CPG",
    path: "/industries/consumer-and-cpg",
  },
];

export const serviceBySlug = (slug: ServiceSlug) => SERVICES.find((s) => s.slug === slug);
export const industryBySlug = (slug: IndustrySlug) => INDUSTRIES.find((i) => i.slug === slug);
