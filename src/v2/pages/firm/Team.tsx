import { Section, SectionHead } from "@/v2/components/kit";
import { CTASection, PageHero, V2Page } from "@/v2/components/pagekit";
import { IMG } from "@/v2/pages/homes/parts";
import { PeopleGrid, type Person } from "@/v2/components/PersonCard";
import team from "@/content/team.json";

// Headshots still to collect: Elle, Shalen, Thierry, Charles, Sanjeet, Shreyansh. Until then their
// cards show no image box (src/v2/components/PersonCard.tsx).
export default function Team() {
  return <V2Page title={team.title} description={team.description}>
    <PageHero eyebrow="Team" title={team.h1} lede={team.lede} image={IMG.glass} />
    {team.sections.map((section) => (
      <Section key={section.title} tone={section.title === "Division Heads" ? "band" : undefined}>
        <SectionHead title={section.title} />
        <PeopleGrid people={section.people as Person[]} showCoverage={section.title !== "Board"} />
      </Section>
    ))}<CTASection />
  </V2Page>;
}
