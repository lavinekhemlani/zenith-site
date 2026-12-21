import type { IndustrySlug, PillarSlug, ServiceSlug } from "./types";

import platform from "@/content/platform.json";
import divisionsJson from "@/content/divisions.json";

/** The three core businesses; Community and Impact sits beside them, not among them. */
export const BUSINESSES = platform.pillars.filter((p) => p.slug !== "community");
export const COMMUNITY = platform.pillars.find((p) => p.slug === "community")!;

export const PILLARS = Object.fromEntries(platform.pillars.map((p) => [p.slug, p])) as Record<PillarSlug, (typeof platform.pillars)[number]>;
export const SERVICES = platform.services as { slug: ServiceSlug; name: string; pillar: PillarSlug; path: string; oneLine: string }[];

/**
 * Industry divisions. Six divisions, each led by named heads in team.json.
 * Content (cases, insights, cross-links) is still tagged with the older,
 * finer sector slugs in `legacy`; every lookup maps those onto a division.
 */
export interface Division {
  /** One sharp line, Velociti-style ("From permit to financial close."). */
  line?: string;
  slug: string;
  name: string;
  short: string;
  lede: string;
  coverage: string;
  heads: string[];
  legacy: IndustrySlug[];
  image: string;
  path: string;
}

export const DIVISIONS: Division[] = (divisionsJson as Omit<Division, "path">[]).map((d) => ({
  ...d,
  path: `/industries/${d.slug}`,
}));

export const divisionBySlug = (slug: string) => DIVISIONS.find((d) => d.slug === slug);

/** Division for a division slug or for an older sector slug. */
export const divisionFor = (slug: string) =>
  divisionBySlug(slug) ?? DIVISIONS.find((d) => d.legacy.includes(slug as IndustrySlug));

/** True when a record tagged with `sectors` belongs to division or sector `slug`. */
export const inDivision = (sectors: string[], slug: string) => {
  const d = divisionBySlug(slug);
  return d ? sectors.some((s) => d.legacy.includes(s as IndustrySlug)) : sectors.includes(slug);
};

/** Navigation list: the six divisions. */
export const INDUSTRIES: { slug: string; name: string; path: string }[] = DIVISIONS.map((d) => ({
  slug: d.slug,
  name: d.name,
  path: d.path,
}));

export const serviceBySlug = (slug: ServiceSlug) => SERVICES.find((s) => s.slug === slug);

/** Accepts a division slug or an older sector slug; always returns the division. */
export const industryBySlug = (slug: string) => {
  const d = divisionFor(slug);
  return d ? { slug: d.slug, name: d.name, short: d.short, path: d.path } : undefined;
};
