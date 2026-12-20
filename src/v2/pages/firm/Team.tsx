import { Section, SectionHead } from "@/v2/components/kit";
import { CTASection, PageHero, V2Page } from "@/v2/components/pagekit";
import { IMG } from "@/v2/pages/homes/parts";
import team from "@/content/team.json";
import lavine from "@/assets/team/lavine-ceo.jpeg";
import shreyas from "@/assets/team/shreyas-manchanda.png";
import richard from "@/assets/founders/richard-pattle.jpg";
import josh from "@/assets/team/josh-kriesel.jpg";
import evan from "@/assets/founders/evan-meagher.jpg";
import jimmy from "@/assets/board/jimmy-ku.jpeg";
import nikhil from "@/assets/board/nikhil-arora.jpeg";
import matt from "@/assets/board/matt-singer.jpeg";
const photos: Record<string, string> = {lavine, shreyas, richard, josh, evan, jimmy, nikhil, matt};

export default function Team() {
  return <V2Page title={team.title} description={team.description}>
    <PageHero eyebrow="Team" title={team.h1} lede={team.lede} image={IMG.glass} />
    {team.sections.map((section) => <Section key={section.title} tone={section.title === "Industry Leads" ? "band" : undefined}>
      <SectionHead title={section.title} />
      <div className={section.title === "Board" ? "team-platform-grid team-board-grid" : "team-platform-grid"}>{section.people.map((p) => <article className="team-platform-person" key={p.name}>
        {"image" in p && p.image && <img src={photos[p.image]} alt={p.name} loading="lazy" />}
        {"coverage" in p && <p className="mono" style={{ marginBottom: 12 }}>{p.coverage}</p>}
        <h3>{p.name}</h3><p className="small" style={{ color:"var(--muted)", marginTop: 8 }}>{p.role}</p>
        {p.bio && p.bio.split(/\n\n/).map((paragraph) => <p className="small" style={{ marginTop: 18 }} key={paragraph}>{paragraph}</p>)}
      </article>)}</div>
    </Section>)}<CTASection />
  </V2Page>;
}
