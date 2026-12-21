import { useParams, Navigate, useLocation } from "react-router-dom";
import { PILLARS, SERVICES } from "@/v2/data/taxonomy";
import { Section, SectionHead, AnswerBlock } from "@/v2/components/kit";
import { CTASection, LinkRows, PageHero, V2Page, FaqList, FaqSchema, FaqAccordion } from "@/v2/components/pagekit";
import { ChipLinks, ProofTiles, ReadMore, StoryHero, StoryProblem, StorySection, StorySteps, type StoryRecord } from "@/v2/components/story";
import { tombstonesByService } from "@/v2/data/content";
import stories from "@/content/stories.json";
import { IMG } from "@/v2/pages/homes/parts";
import type { PillarSlug } from "@/v2/data/types";
import { industries } from "@/content";
import platform from "@/content/platform.json";

/**
 * Pillar pages tell one story (Lavine, 21 Dec 2026): thesis + B&W image, one line and a diagram,
 * the services as a numbered sequence, proof from tagged cases, the sectors, then questions.
 * The full body copy stays on the page, collapsed. Community keeps its own layout (other owner).
 */
export default function PillarPage({ pillar }: { pillar: PillarSlug }) {
  if (pillar === "community") return <CommunityPillarPage pillar={pillar} />;
  const meta = PILLARS[pillar];
  const copy = platform.pillars.find((p) => p.slug === pillar)!;
  const story = (stories.pillars as Record<string, StoryRecord>)[pillar];
  const services = SERVICES.filter((s) => s.pillar === pillar);
  const sectors = industries.filter((i) => i.services.some((slug) => services.some((s) => s.slug === slug)));
  const caseSlugs = new Set<string>();
  const proof = services.flatMap((s) => tombstonesByService(s.slug)).filter((t) => (caseSlugs.has(t.slug) ? false : (caseSlugs.add(t.slug), true)));
  // Lead with cases that carry a published number.
  proof.sort((a, b) => Number(b.amount !== null) - Number(a.amount !== null));
  return <V2Page title={`${meta.name} | Zenith`} description={copy.lede}>
    <FaqSchema faq={copy.faq} />
    <StoryHero eyebrow="Platform" title={meta.name} lede={story?.thesis ?? copy.lede} image={IMG[copy.image as keyof typeof IMG]} />
    {story && <StorySection label={story.problem.heading}><StoryProblem story={{ ...story, problem: { heading: copy.lede, lines: story.problem.lines } }} /></StorySection>}
    {services.length > 0 && <StorySection label="How Zenith helps" tone="band">
      <StorySteps steps={services.map((s) => ({ label: s.name, line: s.oneLine.split(/(?<=\.) /)[0], to: s.path }))} />
      {copy.body.some((b) => b.startsWith("Zenith is not currently running a fund.")) && <p className="small st-note">Zenith is not currently running a fund.</p>}
      <div className="st-more-stack"><ReadMore summary="Read more">{copy.body.map((p) => <p className="small" key={p}>{p}</p>)}</ReadMore></div>
    </StorySection>}
    {proof.length > 0 && <StorySection label="Proof"><ProofTiles items={proof.slice(0, 3)} /></StorySection>}
    {"examples" in copy && copy.examples && <StorySection label="Selected client contexts" tone="band"><div className="st-contexts">{copy.examples.map((e) => <article key={e.title}><p className="mono">{e.title}</p><p className="small" style={{ marginTop: 12 }}>{e.body}</p></article>)}</div></StorySection>}
    {"acquisitions" in copy && copy.acquisitions && <StorySection label={copy.acquisitions.title} tone="band"><p className="lede st-line" style={{ marginTop: 0 }}>{copy.acquisitions.body.split(". ")[0]}.</p><div className="st-more-stack"><ReadMore summary="Read more"><p className="small">{copy.acquisitions.body}</p></ReadMore></div></StorySection>}
    {sectors.length > 0 && <StorySection label="Industries"><ChipLinks items={sectors.map((i) => ({ to: `/industries/${i.slug}`, label: i.name }))} /></StorySection>}
    <StorySection label="Common questions" tone="band"><FaqAccordion faq={copy.faq} /></StorySection><CTASection />
  </V2Page>;
}

function CommunityPillarPage({ pillar }: { pillar: PillarSlug }) {
  const meta = PILLARS[pillar];
  const copy = platform.pillars.find((p) => p.slug === pillar)!;
  const services = SERVICES.filter((s) => s.pillar === pillar);
  const sectors = industries.filter((i) => i.services.some((slug) => services.some((s) => s.slug === slug)));
  return <V2Page title={`${meta.name} | Zenith`} description={copy.lede}>
    <FaqSchema faq={copy.faq} />
    <PageHero eyebrow="Platform" title={meta.name} lede={copy.lede} image={IMG[copy.image as keyof typeof IMG]} />
    <Section><AnswerBlock>{copy.body[0]}</AnswerBlock><div style={{ maxWidth: "68ch", marginTop: 28 }}>{copy.body.slice(1).map((p) => <p className="lede" style={{ marginTop: 20 }} key={p}>{p}</p>)}</div></Section>
    {services.length > 0 && <Section tone="band"><SectionHead title="Services" support={meta.blurb} /><LinkRows items={services.map((s, idx) => ({ to: s.path, name: s.name, detail: s.oneLine, index: String(idx + 1).padStart(2, "0") }))} /></Section>}
    {"examples" in copy && copy.examples && <Section><SectionHead title="Selected client contexts" /><div className="platform-card-grid">{copy.examples.map((e) => <article className="rule-top" style={{ paddingTop: 20 }} key={e.title}><h3>{e.title}</h3><p style={{ marginTop: 16 }}>{e.body}</p></article>)}</div></Section>}
    {"acquisitions" in copy && copy.acquisitions && <Section><SectionHead title={copy.acquisitions.title} /><p className="lede" style={{ maxWidth: "65ch" }}>{copy.acquisitions.body}</p></Section>}
    {"format" in copy && <Section tone="band"><div id="nextgen"><SectionHead title="NextGen" /><p className="mono">Format and cadence: {copy.format}</p></div></Section>}
    {sectors.length > 0 && <Section><SectionHead title="Industries" /><LinkRows items={sectors.map((i) => ({ to: `/industries/${i.slug}`, name: i.name, detail: i.lede }))} /></Section>}
    <Section tone="band"><SectionHead title="Questions we are asked" /><FaqList faq={copy.faq} /></Section><CTASection />
  </V2Page>;
}

export function ServicePillarRedirect() {
  const { slug } = useParams();
  const { search, hash } = useLocation();
  const service = SERVICES.find((s) => s.slug === slug);
  return <Navigate to={service ? `${service.path}${search}${hash}` : "/"} replace />;
}

export function OldPillarRedirect({ pillar }: { pillar: PillarSlug }) {
  const { slug } = useParams();
  const { search, hash } = useLocation();
  const service = SERVICES.find((s) => s.slug === slug);
  return <Navigate to={`${service?.path ?? PILLARS[pillar].path}${search}${hash}`} replace />;
}
