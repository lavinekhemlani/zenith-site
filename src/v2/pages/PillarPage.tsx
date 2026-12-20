import { useParams, Navigate, useLocation } from "react-router-dom";
import { PILLARS, SERVICES } from "@/v2/data/taxonomy";
import { Section, SectionHead, AnswerBlock } from "@/v2/components/kit";
import { CTASection, LinkRows, PageHero, V2Page, FaqList, FaqSchema } from "@/v2/components/pagekit";
import { IMG } from "@/v2/pages/homes/parts";
import type { PillarSlug } from "@/v2/data/types";
import { industries } from "@/content";
import platform from "@/content/platform.json";

export default function PillarPage({ pillar }: { pillar: PillarSlug }) {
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
