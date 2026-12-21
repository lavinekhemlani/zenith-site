import team from "@/content/team.json";
import lavine from "@/assets/team/lavine-ceo.jpeg";
import shreyas from "@/assets/team/shreyas-manchanda.png";
import josh from "@/assets/team/josh-kriesel.jpg";
import richard from "@/assets/founders/richard-pattle.jpg";
import evan from "@/assets/founders/evan-meagher.jpg";
import jimmy from "@/assets/board/jimmy-ku.jpeg";
import nikhil from "@/assets/board/nikhil-arora.jpeg";
import matt from "@/assets/board/matt-singer.jpeg";
import raymond from "@/assets/board/raymond-oleary.jpg";

// TODO(team): Shreyansh (Head of E-commerce, Consumer & Retail) has no surname or photo yet;
// team.json lists him as "Shreyansh" and Portrait shows an initials card until both arrive.
// Photos to collect: handoff/files/team/ (Kate, Elle, Shalen, Thierry, Charles, Sanjeet, Shreyansh).
export const PHOTOS: Record<string, string> = { lavine, shreyas, josh, richard, evan, jimmy, nikhil, matt, raymond };

export interface TeamPerson {
  name: string;
  role: string;
  image?: string;
  bio?: string;
  coverage?: string;
  /** Public LinkedIn profile; shown on the card and used as JSON-LD sameAs. */
  linkedin?: string;
}

export const SECTIONS = team.sections as { title: string; people: TeamPerson[] }[];
export const section = (title: string) => SECTIONS.find((s) => s.title === title)?.people ?? [];

/** Photo for a person, from any entry with the same name (one photo per person). */
export function photoFor(name: string): string | undefined {
  for (const s of SECTIONS) {
    const hit = s.people.find((p) => p.name === name && p.image);
    if (hit?.image) return PHOTOS[hit.image];
  }
  return undefined;
}

/** Heads of a business (not an industry division) sit in Division Heads with this coverage. */
const BUSINESS_COVERAGE = ["Office of the CFO"];

/** Industry division head entries by name, in the order given. */
export const divisionHeads = (names: string[]) =>
  names
    .map((n) => section("Division Heads").find((p) => p.name === n && !BUSINESS_COVERAGE.includes(p.coverage ?? "")))
    .filter((p): p is TeamPerson => Boolean(p));

/** Leadership entries by name. */
export const leaders = (names: string[]) =>
  names
    .map((n) => section("Leadership").find((p) => p.name === n))
    .filter((p): p is TeamPerson => Boolean(p));

/**
 * Firms named in the published bios in team.json. A name is shown only if it
 * appears verbatim in at least one bio, so nothing here can drift from the
 * source text.
 */
const FIRMS = [
  "BNP Paribas",
  "Lazard",
  "Deutsche Bank",
  "Crédit Agricole CIB",
  "Qatari Diar",
  "Lendlease",
  "Sanford C. Bernstein",
  "Rabobank",
  "BNY Mellon",
  "Fortis Bank",
  "VTB",
  "Strand Hanson",
  "KingsRock",
  "Campus Living Villages",
  "AlphaSights",
  "Frontera",
  "Solent",
];
const ALL_BIOS = SECTIONS.flatMap((s) => s.people.map((p) => p.bio ?? "")).join("\n");
export const FORMER_FIRMS = FIRMS.filter((f) => ALL_BIOS.includes(f));

export const initials = (name: string) =>
  name
    .replace(/,.*$/, "")
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

/** LinkedIn URL for a person, from any team.json entry with the same name. */
export function linkedinFor(name: string): string | undefined {
  for (const s of SECTIONS) {
    const hit = s.people.find((p) => p.name === name && p.linkedin);
    if (hit?.linkedin) return hit.linkedin;
  }
  return undefined;
}

/**
 * Named leads for a business: Division Heads entries with the business's
 * coverage when `coverage` is set, otherwise Leadership entries.
 */
export function pillarLeads(names: string[] = [], coverage?: string) {
  if (coverage) {
    return names
      .map((n) => section("Division Heads").find((p) => p.name === n && p.coverage === coverage))
      .filter((p): p is TeamPerson => Boolean(p));
  }
  return leaders(names);
}

/**
 * Logos for "Where our people have worked": official files from Wikimedia
 * Commons, stored in public/media/logos (see CREDITS.txt there). A logo shows
 * only if its firm is named in a published bio. `tone` picks the monochrome
 * treatment: "solid" flattens to one grey; "grey" keeps tonal detail for marks
 * with knocked-out text.
 */
const LOGOS: { firm: string; src: string; tone: "solid" | "grey"; h?: number }[] = [
  { firm: "Lazard", src: "/media/logos/lazard.svg", tone: "solid", h: 24 },
  { firm: "BNP Paribas", src: "/media/logos/bnp-paribas.svg", tone: "grey", h: 30 },
  { firm: "Deutsche Bank", src: "/media/logos/deutsche-bank.svg", tone: "solid", h: 26 },
  { firm: "Crédit Agricole CIB", src: "/media/logos/credit-agricole-cib.svg", tone: "solid", h: 30 },
  { firm: "Rabobank", src: "/media/logos/rabobank.svg", tone: "solid", h: 22 },
  { firm: "BNY Mellon", src: "/media/logos/bny-mellon.svg", tone: "solid", h: 34 },
  { firm: "Fortis Bank", src: "/media/logos/fortis.svg", tone: "solid", h: 24 },
];
export const FIRM_LOGOS = LOGOS.filter((l) => ALL_BIOS.includes(l.firm));
