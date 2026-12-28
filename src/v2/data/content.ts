import type { GlossaryTerm, IndustrySlug, Insight, Person, ServiceSlug, Tombstone } from "./types";
import { cases } from "./cases";
import { glossary as glossaryJson, insights as insightsJson } from "@/content";

/**
 * Real transaction records only. Nothing here is invented; the content
 * library lives in /src/content/*.json and every record is anonymised to the
 * published rules. This module only adapts JSON into the v2 render shapes.
 */
export const tombstones: Tombstone[] = cases;

/** Mandates that cannot be published. Set once the real count is confirmed. */
export const ndaMandateCount: number | null = null;

export const insights: Insight[] = insightsJson
  .map((i) => ({
    slug: i.slug,
    title: i.title,
    answer_block: i.answerBlock,
    body: i.body,
    outline: i.outline,
    sections: i.sections,
    related_terms: i.relatedTerms ?? [],
    sector: i.sector,
    service: i.service,
    author: "Zenith",
    published_at: i.publishedAt,
    updated_at: i.updatedAt,
    publish_at: i.publishAt,
    tool: i.tool,
    book: i.book,
    sources: i.sources,
    related: i.related,
  }))
  // Reverse-chronological. publishedAt runs forward on a fortnightly cadence.
  .sort((a, b) => (a.published_at < b.published_at ? 1 : -1));


export const glossary: GlossaryTerm[] = glossaryJson.map((g) => ({
  slug: g.slug,
  term: g.term,
  definition_sentence: g.definitionSentence,
  body: [g.body, g.workedExample].filter(Boolean) as string[],
  related_terms: g.relatedTerms ?? [],
  related_service: g.relatedService,
}));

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
 * The UI renders nothing when this is zero; never "0 mandates".
 */
export function caseCount(service: ServiceSlug, industry: IndustrySlug) {
  return tombstones.filter((t) => t.service.includes(service) && t.sector.includes(industry)).length;
}
