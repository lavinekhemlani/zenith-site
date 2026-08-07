import type { GlossaryTerm, IndustrySlug, Insight, Person, ServiceSlug, Tombstone } from "./types";

/**
 * Real transaction records only. Nothing here is invented — every collection
 * below stays empty until verified copy is supplied, and consuming views render
 * a visible [TO BE SUPPLIED] state instead of filler.
 */
export const tombstones: Tombstone[] = [];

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
