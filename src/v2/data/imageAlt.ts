import { IMG } from "@/v2/pages/homes/parts";

/** Alt text for the shared hero photos (geo/keywords-2026-12-26). Unknown images fall back to the page title. */
const ALT: Record<string, string> = {
  [IMG.city]: "Earth at night from orbit, with city lights across the continents",
  [IMG.towers]: "Glass office towers seen from street level",
  [IMG.harbour]: "City lights spread across a valley at dusk",
  [IMG.desk]: "Hands holding the business section of a newspaper",
  [IMG.glass]: "Green highland valley under morning cloud",
  [IMG.bridge]: "Curved white facade of a modern building against a blue sky",
  [IMG.port]: "Container port from above, with cranes and stacked containers",
  [IMG.atrium]: "Empty modern office corridor",
  [IMG.skyline]: "City street lined with tall buildings at dusk",
  [IMG.stair]: "Engineer reviewing construction drawings at a desk",
};

export function imageAlt(src: string | undefined, fallback?: string): string {
  if (!src) return fallback ?? "";
  return ALT[src] ?? fallback ?? "";
}
