import theses from "@/content/theses.json";
import team from "@/content/team.json";
import type { Person } from "@/v2/components/PersonCard";
import { IMG } from "@/v2/pages/homes/parts";
import { INDUSTRY_IMAGE } from "@/v2/data/industries-content";

export type Thesis = {
  id: string; tab: string; kicker: string; h1: string; lede: string;
  pic: string[]; picNote: string[]; gap: string[]; do: [string, string][]; steps: [string, string][];
  proof: string; proofFlag?: boolean; tool?: [string, string]; faq: [string, string][]; lead?: string[];
};

export const THESES = theses as unknown as Thesis[];
export const thesisBySlug = (slug: string) => THESES.find((t) => t.id === slug);

const IMAGE: Record<string, string> = {
  commodities: "https://images.pexels.com/photos/35421778/pexels-photo-35421778.jpeg?auto=compress&cs=tinysrgb&w=1600",
  maritime: "https://images.pexels.com/photos/36112907/pexels-photo-36112907.jpeg?auto=compress&cs=tinysrgb&w=1600",
  "lp-liquidity": IMG.desk,
  secondaries: IMG.skyline,
};
export const thesisImage = (id: string) => IMAGE[id] ?? IMG.city;

/** Lead from team.json (real photo and bio): Secondaries = Lavine, the other three = Shreyas (Lavine, 26 Dec 2026). */
export function thesisLead(t: Thesis): Person | undefined {
  const first = t.lead?.[1] ?? "Shreyas";
  const everyone = team.sections.flatMap((s) => s.people as Person[]);
  return everyone.find((p) => p.name.split(" ")[0] === first);
}
