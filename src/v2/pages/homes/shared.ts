import { INDUSTRIES, PILLARS, SERVICES } from "@/v2/data/taxonomy";

/** Real Zenith facts, short-form. Shared by every homepage variant. */

export const STATS: [string, string][] = [
  ["100+", "Clients served"],
  ["4B+", "Aggregate transaction value"],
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
  { id: "1", name: "Classic Overlay", note: "Photograph with a white plate bottom-left." },
  { id: "2", name: "Centred Plate", note: "Symmetrical card floating over the image." },
  { id: "3", name: "Type on Image", note: "No card — headline sits on the photograph." },
  { id: "4", name: "Right Plate", note: "Image left-weighted, card and stats on the right." },
  { id: "5", name: "Wide Plate", note: "Broad card with headline, lede and stat strip." },
  { id: "6", name: "Half Plate", note: "Solid paper half against a full-bleed image." },
  { id: "7", name: "Bottom Bar", note: "Image above a full-width ruled headline bar." },
  { id: "8", name: "Dark Overlay", note: "Duotone image with white type and inline stats." },
  { id: "9", name: "Framed", note: "Inset image framed by paper margin." },
  { id: "10", name: "Overlap Card", note: "Card pulled up over the base of the image." },
];
