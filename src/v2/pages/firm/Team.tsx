import { Helmet } from "react-helmet-async";
import { Section } from "@/v2/components/kit";
import { CTASection, PageHero, V2Page } from "@/v2/components/pagekit";
import { IMG } from "@/v2/pages/homes/parts";
import { PeopleGrid, personSlug, type Person } from "@/v2/components/PersonCard";
import team from "@/content/team.json";

// Person schema for every team member; sameAs = their LinkedIn (Lavine, 26 Dec 2026: "add everyone's LinkedIn").
const PEOPLE_JSONLD = {
  "@context": "https://schema.org",
  "@graph": team.sections.flatMap((section) => (section.people as Person[]).map((p) => ({
    "@type": "Person",
    "@id": `https://zenithglobal.io/firm/team#${personSlug(p.name)}`,
    name: p.name,
    jobTitle: p.role,
    url: `https://zenithglobal.io/firm/team#${personSlug(p.name)}`,
    ...(p.linkedin ? { sameAs: [p.linkedin] } : {}),
    worksFor: { "@type": "Organization", name: "Zenith Group", url: "https://zenithglobal.io" },
  }))),
};

// Compact equal grid, bios in a drawer (Lavine, 21 Dec 2026). Every bio is still in the prerendered HTML.
export default function Team() {
  return <V2Page title={team.title} description={team.description}>
    <Helmet><script type="application/ld+json">{JSON.stringify(PEOPLE_JSONLD)}</script></Helmet>
    <PageHero compact eyebrow="Team" title={team.h1} lede={team.lede} image={IMG.glass} />
    <div className="team-page">
      {team.sections.map((section) => (
        <Section key={section.title} tone={section.title === "Industry Leaders" ? "band" : undefined}>
          <div className="team-row">
            <div className="team-head">
              <h2>{section.title}</h2>
              <span className="team-count">{String(section.people.length).padStart(2, "0")}</span>
            </div>
            <PeopleGrid people={section.people as Person[]} showCoverage={section.title !== "Board"} variant={section.title === "Leadership" ? "lead" : undefined} />
          </div>
        </Section>
      ))}
    </div><CTASection />
  </V2Page>;
}
