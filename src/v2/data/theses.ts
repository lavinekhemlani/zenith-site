import theses from "@/content/theses.json";
import team from "@/content/team.json";
import type { Person } from "@/v2/components/PersonCard";
import { IMG } from "@/v2/pages/homes/parts";
import type { ChartData, DealFlowData, TimelineData } from "@/v2/components/ThesisVisuals";

export type Thesis = {
  id: string; tab: string; kicker: string; h1: string; lede: string;
  pic: string[]; picNote: string[]; gap: string[]; do: [string, string][]; steps: [string, string][];
  proof: string; proofFlag?: boolean; tool?: [string, string]; faq: [string, string][]; lead?: string[];
  gapTitle?: string;
  /** Optional heading for the `do` cards (default "What we arrange"); investor pages say "What you get". */
  doLabel?: string;
  /** More than one lead, by first name (team.json). */
  leads?: string[];
  newsletter?: { title: string; line: string; consent: string; note: string };
  /** CTA button target and label (default: the contact page). */
  ctaLink?: [string, string];
  /** v2 (26 Dec 2026, from the 4-space competitor study): optional sections. */
  who?: [string, string][];
  uses?: [string, string][];
  example?: { label: string; rows: [string, string][] };
  fit?: [string, string][]; fitLabel?: string;
  sources?: { items: [string, string][]; note?: string };
  lenders?: { label: string; title: string; text: string };
  compare?: { label: string; cols: [string, string]; rows: [string, string, string][]; note?: string };
  caveats?: string[];
  deal?: { fig: string; label: string; head: string };
  links?: [string, string][];
  send?: { items: string[]; reply: string };
  risk?: string;
  cta?: string;
  /** 26 Dec 2026 (Shreyas): each page lives under its pillar; old /thesis/<id> URLs redirect here. */
  pillar: "investment-banking" | "investment-management";
  path: string;
  picTags?: string[][];
  picGap?: string;
  doNote?: string;
  sister?: { label: string; title: string; text: string; items: string[] };
  viz?: { market: ChartData; flow: DealFlowData; timeline: TimelineData; structure: ChartData };
};

export const THESES = theses as unknown as Thesis[];
export const thesisBySlug = (slug: string) => THESES.find((t) => t.id === slug);
/** Old URL -> new URL, for the redirects (Shreyas already has the /thesis/... links). */
export const OLD_THESIS_PATHS = THESES.map((t) => [`/thesis/${t.id}`, t.path] as const);

const IMAGE: Record<string, string> = {
  commodities: "https://images.pexels.com/photos/35421778/pexels-photo-35421778.jpeg?auto=compress&cs=tinysrgb&w=1600",
  maritime: "https://images.pexels.com/photos/36112907/pexels-photo-36112907.jpeg?auto=compress&cs=tinysrgb&w=1600",
  "lp-liquidity": IMG.desk,
  secondaries: IMG.skyline,
  "family-office-credit": IMG.atrium,
};
export const thesisImage = (id: string) => IMAGE[id] ?? IMG.city;

/** Lead from team.json (real photo and bio): Secondaries = Lavine, the other three = Shreyas (Lavine, 26 Dec 2026). */
export function thesisLead(t: Thesis): Person | undefined {
  const first = t.lead?.[1] ?? "Shreyas";
  const everyone = team.sections.flatMap((s) => s.people as Person[]);
  return everyone.find((p) => p.name.split(" ")[0] === first);
}

/** All leads for a page: `leads` (first names) when set, else the single lead. */
export function thesisLeads(t: Thesis): Person[] {
  if (!t.leads) return [thesisLead(t)].filter(Boolean) as Person[];
  const everyone = team.sections.flatMap((s) => s.people as Person[]);
  return t.leads.map((f) => everyone.find((p) => p.name.split(" ")[0] === f)).filter(Boolean) as Person[];
}
