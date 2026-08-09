import type { IndustrySlug, ServiceSlug } from "./types";
import { crossLinks } from "@/content";

/**
 * PROMPT 5 — the cross-link system.
 *
 * One string, two renders. `copy` is rendered identically on the service page
 * ("Sectors") and on the industry page ("Where Zenith fits"). Only the tile
 * heading changes by context. Never store two versions; they drift.
 *
 * Only the cells in the published matrix exist. The omissions are deliberate:
 * a service page claiming all six sectors reads worse than one claiming three.
 * Ordering is by `weight`, descending — never alphabetical.
 */
export interface CrossLink {
  service: ServiceSlug;
  industry: IndustrySlug;
  copy: string;
  weight: number;
}

export const CROSS_LINKS: CrossLink[] = crossLinks as CrossLink[];

/** Ordered by weight, descending — never alphabetically. */
export function crossLinksForService(service: ServiceSlug): CrossLink[] {
  return CROSS_LINKS.filter((c) => c.service === service).sort((a, b) => b.weight - a.weight);
}

export function crossLinksForIndustry(industry: IndustrySlug): CrossLink[] {
  return CROSS_LINKS.filter((c) => c.industry === industry).sort((a, b) => b.weight - a.weight);
}

export function hasCrossLink(service: ServiceSlug, industry: IndustrySlug) {
  return CROSS_LINKS.some((c) => c.service === service && c.industry === industry);
}
