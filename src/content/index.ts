/**
 * The content system.
 *
 * All substantive content ships as JSON in this folder; never inline in
 * components. Everything below is a typed reader over those files plus the
 * query helpers every template uses. Nothing is duplicated onto a second
 * page; it is only filtered onto it.
 */
import casesJson from "./cases.json";
import insightsJson from "./insights.json";
import glossaryJson from "./glossary.json";
import crosslinksJson from "./crosslinks.json";
import industriesJson from "./industries.json";


export type Service =
  | "debt-placement"
  | "private-credit"
  | "project-finance"
  | "fund-placement"
  | "fractional-cfo"
  | "transaction-advisory"
  | "valuation-services"
  | "acquisition-desk"
  | "embedded-operators"
  | "fundraise-readiness"
  | "finance-operations-and-bookkeeping"
  | "lp-liquidity-and-nav-financing"
  | "gp-financing";

export type Industry =
  | "lending-and-fintech"
  | "infrastructure-and-energy"
  | "life-sciences-and-medtech"
  | "real-assets-and-shipping"
  | "asset-managers-and-funds"
  | "industrials-and-materials"
  | "ecommerce-and-dtc"
  | "consumer-and-cpg";

export type CaseStatus = "secured" | "live" | "closed" | "advised" | "ongoing";

export interface CaseBody {
  situation: string;
  constraint: string;
  whatWeBuilt: string;
  outcome?: string;
  transferablePoint: string;
}

export interface Case {
  slug: string;
  amount?: number | null;
  currency?: "USD" | "EUR" | "AED" | "HKD";
  amountLabel?: string;
  headline: string;
  structureLine: string;
  sector: Industry[];
  service: Service[];
  geography: string;
  role: string;
  counterpartyType?: string;
  status: CaseStatus;
  pullQuote?: string;
  body: CaseBody;
  publishedAt?: string;
  updatedAt: string;
}

export interface Section {
  heading: string;
  paragraphs: string[];
  /** Optional small comparison table, shown after the paragraphs. */
  table?: { columns: string[]; rows: string[][]; note?: string };
  /** Paragraphs shown after the table. */
  after?: string[];
}

export interface Insight {
  slug: string;
  title: string;
  answerBlock: string;
  /** Legacy single-string body. New records ship `outline` + `sections`. */
  body?: string;
  /** The article's H2 sequence. */
  outline?: string[];
  /** Expanded prose, one entry per outline heading. */
  sections?: Section[];
  /** A constraint that must be honoured by the prose. Editorial only. */
  note?: string;
  sector: Industry[];
  service: Service[];
  publishedAt: string;
  updatedAt: string;
  /** Release date from src/content/release-schedule.json, set at build time. Never typed into insights.json. */
  publishAt?: string;
  relatedTerms?: string[];
  /** The free tool this note is paired with; rendered as the closing link. */
  tool?: { path: string; name: string; line: string };
  /** One line for the booking step that closes a tool note. */
  book?: string;
  /** Public sources for any outside figure in the note. */
  sources?: { label: string; url: string; year: string }[];
  /** Slugs of related notes. */
  related?: string[];
}

export interface GlossaryTerm {
  slug: string;
  term: string;
  definitionSentence: string;
  body: string;
  workedExample?: string;
  relatedTerms: string[];
  relatedService?: Service;
}

export interface CrossLink {
  service: Service;
  industry: Industry;
  copy: string;
  weight: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface IndustryRecord {
  slug: Industry;
  name: string;
  h1: string;
  /** Literal substring of h1 that receives the single marker highlight. */
  highlight: string;
  lede: string;
  answerBlock: string;
  pov: { heading: string; body: string }[];
  faq: FAQ[];
  /** Which cross-link tiles to render, in this order. */
  services: Service[];
  updatedAt: string;
}

export const cases = casesJson as unknown as Case[];
export const insights = insightsJson as unknown as Insight[];
export const glossary = glossaryJson as unknown as GlossaryTerm[];
export const crossLinks = crosslinksJson as unknown as CrossLink[];
export const industries = industriesJson as unknown as IndustryRecord[];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);

/** Reverse-chronological. Never backdated to make the archive look fuller. */
export const insightsByDate = () =>
  [...insights].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));


// ---------- query helpers ----------

export const casesByService = (s: Service) => cases.filter((c) => c.service.includes(s));
export const casesByIndustry = (i: Industry) => cases.filter((c) => c.sector.includes(i));
export const casesByBoth = (s: Service, i: Industry) =>
  cases.filter((c) => c.service.includes(s) && c.sector.includes(i));

export const insightsByService = (s: Service) => insights.filter((x) => x.service.includes(s));
export const insightsByIndustry = (i: Industry) => insights.filter((x) => x.sector.includes(i));

/** Ordered by weight, descending; never alphabetically. */
export const crossLinksForService = (s: Service) =>
  crossLinks.filter((c) => c.service === s).sort((a, b) => b.weight - a.weight);

export const crossLinksForIndustry = (i: Industry) =>
  crossLinks.filter((c) => c.industry === i).sort((a, b) => b.weight - a.weight);

/** Zero renders nothing at all; never the string "0 mandates". */
export const caseCount = (s: Service, i: Industry) => casesByBoth(s, i).length;

export const caseBySlug = (slug: string) => cases.find((c) => c.slug === slug);
export const insightBySlug = (slug: string) => insights.find((x) => x.slug === slug);
export const glossaryTermBySlug = (slug: string) => glossary.find((g) => g.slug === slug);

/** Same service or sector, excluding the case itself. */
export function relatedCases(c: Case, limit = 3) {
  return cases
    .filter(
      (o) =>
        o.slug !== c.slug &&
        (o.service.some((s) => c.service.includes(s)) || o.sector.some((s) => c.sector.includes(s)))
    )
    .slice(0, limit);
}

/** "29 December 2026"; the release date of a scheduled post. */
export function fullDate(iso?: string | null) {
  if (!iso) return null;
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** "Last reviewed August 2026"; driven by updatedAt, never by build time. */
export function lastReviewed(iso?: string | null) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}
