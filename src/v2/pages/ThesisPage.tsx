import { Navigate, useParams } from "react-router-dom";
import { CTASection, FaqAccordion, FaqSchema, V2Page } from "@/v2/components/pagekit";
import { PeopleGrid, type Person } from "@/v2/components/PersonCard";
import { ChipLinks, StoryHero, StoryProblem, StorySection, StorySteps } from "@/v2/components/story";
import { THESES, thesisBySlug, thesisImage, thesisLead } from "@/v2/data/theses";

/**
 * Thesis pages (Lavine, 26 Dec 2026): same story layout as the industry pages, so a visitor can't tell
 * they were made separately. Words come only from src/content/theses.json.
 */
export default function ThesisPage() {
  const { slug = "" } = useParams();
  const t = thesisBySlug(slug);
  if (!t) return <Navigate to="/thesis" replace />;
  const faq = t.faq.map(([question, answer]) => ({ question, answer }));
  const lead: Person | undefined = thesisLead(t);
  const story = {
    // Short heading like the industry pages: the gap's first sentence; the rest stays as the lines.
    problem: (() => {
      if ((t as any).gapTitle) return { heading: (t as any).gapTitle as string, lines: t.gap };
      const [first, ...rest] = t.gap[0].split(/(?<=\.)\s+/);
      return { heading: first, lines: [rest.join(" "), ...t.gap.slice(1)].filter(Boolean) };
    })(),
    visual: { type: "flow" as const, title: t.tab, nodes: t.pic.map((title, i) => ({ title, sub: t.picNote[i] })) },
  };
  const others = THESES.filter((x) => x.id !== t.id).map((x) => ({ to: `/thesis/${x.id}`, label: x.tab }));

  return (
    <V2Page title={`${t.tab} | Zenith`} description={t.lede.slice(0, 155)}>
      <FaqSchema faq={faq} />
      <StoryHero eyebrow={`Thesis / ${t.tab}`} title={t.h1} lede={t.lede} image={thesisImage(t.id)} />

      <StorySection label="The gap">
        <StoryProblem story={story} />
      </StorySection>

      <StorySection label="What we arrange" tone="band">
        <div className="st-fits th-arrange">
          {t.do.map(([name, line]) => (
            <div key={name} className="st-fit">
              <h3>{name}</h3>
              <p className="small">{line}</p>
            </div>
          ))}
        </div>
      </StorySection>

      <StorySection label="How it works">
        <StorySteps steps={t.steps.map(([label, line]) => ({ label, line }))} />
      </StorySection>

      <StorySection label="Where we are" tone="band">
        <p className="lede th-proof">{t.proof}</p>
        {t.tool && <ChipLinks items={[{ to: t.tool[0], label: t.tool[1] }]} />}
      </StorySection>

      {lead && (
        <StorySection label="Who leads it">
          <PeopleGrid people={[lead]} />
        </StorySection>
      )}

      <StorySection label="Common questions" tone="band">
        <FaqAccordion faq={faq} />
      </StorySection>

      <StorySection label="Other theses">
        <ChipLinks items={others} />
      </StorySection>

      <CTASection />
    </V2Page>
  );
}
