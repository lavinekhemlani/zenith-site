import type { GlossaryTerm, IndustrySlug, Insight, Person, ServiceSlug, Tombstone } from "./types";
import { cases } from "./cases";

/**
 * Real transaction records only. Nothing here is invented — the case library
 * lives in ./cases.ts and every record is anonymised to the published rules.
 */
export const tombstones: Tombstone[] = cases;

/** Mandates that cannot be published. Set once the real count is confirmed. */
export const ndaMandateCount: number | null = null;

export const insights: Insight[] = [];

export const glossary: GlossaryTerm[] = [];

export const people: Person[] = [];


// ---------- tagging: the cross-sell mechanism ----------

export function tombstonesByService(service: ServiceSlug, limit?: number) {
  const rows = tombstones.filter((t) => t.service.includes(service));
  return typeof limit === "number" ? rows.slice(0, limit) : rows;
}

export function tombstonesByIndustry(industry: IndustrySlug, limit?: number) {
  const rows = tombstones.filter((t) => t.sector.includes(industry));
  return typeof limit === "number" ? rows.slice(0, limit) : rows;
}

export function filterTombstones(opts: { service?: ServiceSlug; industry?: IndustrySlug }) {
  return tombstones.filter(
    (t) =>
      (!opts.service || t.service.includes(opts.service)) &&
      (!opts.industry || t.sector.includes(opts.industry))
  );
}

export function insightsByService(service: ServiceSlug, limit?: number) {
  const rows = insights.filter((i) => i.service.includes(service));
  return typeof limit === "number" ? rows.slice(0, limit) : rows;
}

export function insightsByIndustry(industry: IndustrySlug, limit?: number) {
  const rows = insights.filter((i) => i.sector.includes(industry));
  return typeof limit === "number" ? rows.slice(0, limit) : rows;
}

export const tombstoneBySlug = (slug: string) => tombstones.find((t) => t.slug === slug);
export const glossaryBySlug = (slug: string) => glossary.find((g) => g.slug === slug);

/**
 * Number of published mandates tagged to both a service and an industry.
 * The UI renders nothing when this is zero — never "0 mandates".
 */
export function caseCount(service: ServiceSlug, industry: IndustrySlug) {
  return tombstones.filter((t) => t.service.includes(service) && t.sector.includes(industry)).length;
}
