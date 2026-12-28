// Zenith v2 content model (PART 7). Tags on Tombstone and Insight power every
// filtered view on the site; service[] and industry[] use these slugs.

export type PillarSlug = "investment-banking" | "office-of-the-cfo" | "investment-management" | "community";

export type ServiceSlug =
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

export type IndustrySlug =
  | "lending-and-fintech"
  | "infrastructure-and-energy"
  | "life-sciences-and-medtech"
  | "real-assets-and-shipping"
  | "asset-managers-and-funds"
  | "industrials-and-materials"
  | "ecommerce-and-dtc"
  | "consumer-and-cpg";

export type OfficeSlug = "hong-kong" | "dubai" | "new-york";

/**
 * Fixed role vocabulary; these words carry regulatory weight in HK and the DIFC.
 * Do not add to this set without counsel review.
 */
export type MandateRole =
  | "Financial modelling lead"
  | "Credit advisory"
  | "Credit advisory · placement"
  | "Placement agent"
  | "Placement support"
  | "Transaction finance partner"
  | "Fundraise readiness"
  | "Fundraise readiness · investor introductions"
  | "Buy-side diligence"
  | "Sole external consultant";

export type MandateStatus = "secured" | "live" | "closed" | "advised" | "ongoing";

export interface BodySection {
  heading: string;
  paragraphs: string[];
  table?: { columns: string[]; rows: string[][]; note?: string };
  after?: string[];
}

export interface Tombstone {
  slug: string;
  /** null → the structure line becomes the display element instead. */
  amount: number | null;
  currency: "USD" | "EUR" | "AED" | "HKD";
  /** e.g. "total project cost", "pre-money valuation" */
  amount_label?: string;
  /** Structure headline, e.g. "Senior secured warehouse facility". */
  headline: string;
  /** Supporting structure detail line(s). */
  structure_line: string;
  sector: IndustrySlug[];
  service: ServiceSlug[];
  geography: string;
  role: MandateRole;
  counterparty_type: string;
  status: MandateStatus;
  status_label: string;
  is_live: boolean;
  is_named: boolean;
  client_name?: string;
  body_sections?: BodySection[];
  published_at?: string;
  updated_at?: string;
}


export interface Insight {
  slug: string;
  title: string;
  answer_block: string;
  body?: string;
  /** The article's H2 sequence. */
  outline?: string[];
  /** Expanded prose, one entry per outline heading. */
  sections?: BodySection[];
  related_terms: string[];
  sector: IndustrySlug[];
  service: ServiceSlug[];
  author: string;
  published_at: string;
  updated_at: string;
  /** Release date from the schedule (src/content/release-schedule.json), when the post has one. */
  publish_at?: string;
  tool?: { path: string; name: string; line: string };
  book?: string;
  sources?: { label: string; url: string; year: string }[];
  related?: string[];
}


export interface GlossaryTerm {
  slug: string;
  term: string;
  /** Pattern: "[Term] is a [category] that [what it does]." */
  definition_sentence: string;
  body?: string[];
  related_terms: string[];
  related_service?: ServiceSlug;
}

export interface Person {
  slug: string;
  name: string;
  role: string;
  credential_line: string;
  bio?: string;
  office: OfficeSlug;
  expertise: string[];
}

export interface Phase {
  label: string;
  title: string;
  items: string[];
}

export interface ParameterRow {
  parameter: string;
  range: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Service {
  slug: ServiceSlug;
  pillar: PillarSlug;
  name: string;
  /** H1 override. Falls back to `name`. */
  h1?: string;
  /** Literal substring of h1 to receive the single marker highlight. */
  h1_mark?: string;
  /** 40–60 words. The block AI engines quote. */
  answer_block: string;
  lede: string;
  audience: { label: string; detail: string }[];
  phases: Phase[];
  parameters_table: ParameterRow[];
  commercial_model: string;
  industries: IndustrySlug[];
  /** Further free tools linked from the service page. */
  tools?: { path: string; label: string }[];
  faq: FAQ[];
}

export interface ServiceRoute {
  service: ServiceSlug;
  /** What that service means in this sector's terms. */
  detail: string;
}

export interface Industry {
  slug: IndustrySlug;
  name: string;
  /** Sector-specific thesis used as the H1. */
  thesis: string;
  /** Literal substring of thesis to receive the single marker highlight. */
  thesis_mark?: string;
  /** 40–60 words. The block AI engines quote. */
  answer_block?: string;
  lede?: string;
  /** Real sector POV. Empty array renders a visible [SECTOR POV; TO BE SUPPLIED] block. */
  pov_body: string[];
  service_routes: ServiceRoute[];
  faq: FAQ[];
}
