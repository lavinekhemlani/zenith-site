import { INDUSTRIES, PILLARS, SERVICES } from "@/v2/data/taxonomy";

/** Real Zenith facts, short-form. Shared by every homepage variant. */

import platform from "@/content/platform.json";
export const STATS = platform.home.proof;

export const CAPITAL = SERVICES.filter((s) => s.pillar === "investment-banking");
export const ADVISORY = SERVICES.filter((s) => s.pillar === "office-of-the-cfo");

export const PILLAR_LIST = [
  { pillar: PILLARS["investment-banking"], list: CAPITAL },
  { pillar: PILLARS["office-of-the-cfo"], list: ADVISORY },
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
  { id: "3", name: "Type on Image", note: "No card; headline sits on the photograph." },
  { id: "4", name: "Right Plate", note: "Image left-weighted, card and stats on the right." },
  { id: "5", name: "Wide Plate", note: "Broad card with headline, lede and stat strip." },
  { id: "6", name: "Half Plate", note: "Solid paper half against a full-bleed image." },
  { id: "7", name: "Bottom Bar", note: "Image above a full-width ruled headline bar." },
  { id: "8", name: "Dark Overlay", note: "Duotone image with white type and inline stats." },
  { id: "9", name: "Framed", note: "Inset image framed by paper margin." },
  { id: "10", name: "Overlap Card", note: "Card pulled up over the base of the image." },
];
