import { INDUSTRIES, PILLARS, SERVICES } from "@/v2/data/taxonomy";

/** Real Zenith facts, short-form. Shared by every homepage variant. */

export const STATS: [string, string][] = [
  ["100+", "Clients served"],
  ["8b+", "Aggregate transaction value"],
  ["40+", "Industries"],
  ["15+", "Global markets"],
];

export const OFFICES = ["Hong Kong", "Dubai", "New York"];

export const CAPITAL = SERVICES.filter((s) => s.pillar === "capital-markets");
export const ADVISORY = SERVICES.filter((s) => s.pillar === "advisory");

export const PILLAR_LIST = [
  { pillar: PILLARS["capital-markets"], list: CAPITAL },
  { pillar: PILLARS.advisory, list: ADVISORY },
];

export { INDUSTRIES, PILLARS, SERVICES };

export interface Variant {
  id: string;
  name: string;
  note: string;
}

export const VARIANTS: Variant[] = [
  { id: "1", name: "Stat Wall", note: "One headline, then a dense ruled wall of numbers." },
  { id: "2", name: "Ledger", note: "Hero as a two-column ledger of capabilities." },
  { id: "3", name: "Full Bleed", note: "Photograph dominates; one line of copy." },
  { id: "4", name: "Index", note: "Numbered index of everything the firm does." },
  { id: "5", name: "Broadsheet", note: "Newspaper masthead and rules." },
  { id: "6", name: "Monolith", note: "Single enormous statement, nothing else above the fold." },
  { id: "7", name: "Terminal", note: "Data-table density, mono labels, tabular figures." },
  { id: "8", name: "Split Rule", note: "50/50 split with a hard vertical rule." },
  { id: "9", name: "Plate", note: "Bordered plate card floating on paper." },
  { id: "10", name: "Margin Note", note: "Left margin rail of labels, wide editorial body." },
];
