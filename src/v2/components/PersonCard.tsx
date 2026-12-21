import team from "@/content/team.json";
import lavine from "@/assets/team/lavine-ceo.jpeg";
import shreyas from "@/assets/team/shreyas-manchanda.png";
import richard from "@/assets/founders/richard-pattle.jpg";
import josh from "@/assets/team/josh-kriesel.jpg";
import kate from "@/assets/founders/kate-boyer.jpg";
import evan from "@/assets/founders/evan-meagher.jpg";
import jimmy from "@/assets/board/jimmy-ku.jpeg";
import nikhil from "@/assets/board/nikhil-arora.jpeg";
import matt from "@/assets/board/matt-singer.jpeg";
import raymond from "@/assets/board/raymond-oleary.jpg";
// Sources for these five: cockpit handoff/files/team/photos/SOURCES.md (21 Dec 2026). Shalen's and Sanjeet's
// originals are low resolution: card size only, never a larger display.
import charles from "@/assets/team/charles-wong.jpg";
import elle from "@/assets/team/elle-xu.jpg";
import thierry from "@/assets/team/thierry-olive.jpg";
import sanjeet from "@/assets/team/sanjeet-sahni.jpg";
import shreyansh from "@/assets/team/shreyansh-pincha.jpg";
import shalen from "@/assets/team/shalen-shivpuri.jpg";

// Real photos only (Lavine, 21 Dec 2026: "EVERYONE NEEDS TO HAVE A REAL PHOTO"). A person with no
// photo yet shows the card with no image box: never initials, a placeholder or a silhouette.
export const photos: Record<string, string> = { lavine, shreyas, richard, josh, kate, evan, jimmy, nikhil, matt, raymond, charles, elle, sanjeet, shreyansh, shalen, thierry };

export type Person = { name: string; role: string; image?: string; bio?: string; coverage?: string };

/** One crop and one black and white filter for every photo; same size as the board cards. */
export function Portrait({ person }: { person: Person }) {
  const src = person.image ? photos[person.image] : undefined;
  if (!src) return null;
  return (
    <div className="portrait team-portrait">
      <img src={src} alt={person.name} loading="lazy" />
    </div>
  );
}

export function PersonCard({ person, showCoverage = false, firstParagraphOnly = false }: { person: Person; showCoverage?: boolean; firstParagraphOnly?: boolean }) {
  const paragraphs = person.bio ? person.bio.split(/\n\n/) : [];
  return (
    <article className="team-platform-person">
      <Portrait person={person} />
      {showCoverage && person.coverage && <p className="mono" style={{ marginBottom: 12 }}>{person.coverage}</p>}
      <h3>{person.name}</h3>
      <p className="small" style={{ color: "var(--muted)", marginTop: 8 }}>{person.role}</p>
      {(firstParagraphOnly ? paragraphs.slice(0, 1) : paragraphs).map((p) => <p className="small" style={{ marginTop: 18 }} key={p}>{p}</p>)}
    </article>
  );
}

/** Same grid as the board, so every portrait on the site is one size. */
export function PeopleGrid({ people, showCoverage = false, firstParagraphOnly = false }: { people: Person[]; showCoverage?: boolean; firstParagraphOnly?: boolean }) {
  return (
    <div className="team-platform-grid team-board-grid">
      {people.map((p) => <PersonCard key={p.name} person={p} showCoverage={showCoverage} firstParagraphOnly={firstParagraphOnly} />)}
    </div>
  );
}

/** Division head(s) for an industry slug, in the order set in team.json "industryHeads". */
export function headsForIndustry(slug: string): Person[] {
  const map = (team as { industryHeads?: Record<string, string[]> }).industryHeads ?? {};
  const everyone = team.sections.flatMap((s) => s.people as Person[]);
  return (map[slug] ?? []).map((n) => everyone.find((p) => p.name === n)).filter((p): p is Person => Boolean(p));
}
