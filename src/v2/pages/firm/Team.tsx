import { Section, SectionHead } from "@/v2/components/kit";
import { CTASection, PageHero, V2Page } from "@/v2/components/pagekit";
import { IMG } from "@/v2/pages/homes/parts";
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

// TODO(team): Shreyansh (Head of E-commerce, Consumer & Retail) has no surname or photo yet.
// He shows as "Shreyansh" with an initials card. Headshots still to collect into
// handoff/files/team/: Elle, Shalen, Thierry, Charles, Sanjeet, Shreyansh.
const photos: Record<string, string> = { lavine, shreyas, richard, josh, kate, evan, jimmy, nikhil, matt, raymond };

type Person = { name: string; role: string; image?: string; bio?: string; coverage?: string };

const initials = (name: string) =>
  name
    .replace(/,.*$/, "")
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

/** One crop and one black and white filter for every photo; initials card until a photo arrives. */
function Portrait({ person }: { person: Person }) {
  const src = person.image ? photos[person.image] : undefined;
  return (
    <div className="portrait team-portrait">
      {src ? (
        <img src={src} alt={person.name} loading="lazy" />
      ) : (
        <div className="monogram" role="img" aria-label={`${person.name}, photo to follow`}>
          {initials(person.name)}
        </div>
      )}
    </div>
  );
}

export default function Team() {
  return <V2Page title={team.title} description={team.description}>
    <PageHero eyebrow="Team" title={team.h1} lede={team.lede} image={IMG.glass} />
    {team.sections.map((section) => {
      const isBoard = section.title === "Board";
      return <Section key={section.title} tone={section.title === "Division Heads" ? "band" : undefined}>
        <SectionHead title={section.title} />
        <div className={isBoard ? "team-platform-grid team-board-grid" : "team-platform-grid"}>{(section.people as Person[]).map((p) => <article className="team-platform-person" key={p.name}>
          <Portrait person={p} />
          {!isBoard && p.coverage && <p className="mono" style={{ marginBottom: 12 }}>{p.coverage}</p>}
          <h3>{p.name}</h3><p className="small" style={{ color:"var(--muted)", marginTop: 8 }}>{p.role}</p>
          {!isBoard && p.bio && p.bio.split(/\n\n/).map((paragraph) => <p className="small" style={{ marginTop: 18 }} key={paragraph}>{paragraph}</p>)}
        </article>)}</div>
      </Section>;
    })}<CTASection />
  </V2Page>;
}
