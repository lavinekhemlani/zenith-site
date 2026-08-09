import { Navigate, useParams } from "react-router-dom";
import { Section, SectionHead, DataTable, PhaseColumns, AnswerBlock, TombstoneGrid } from "@/v2/components/kit";
import { CTASection, FaqList, LinkRows, PageHero, V2Page } from "@/v2/components/pagekit";
import { serviceContentBySlug } from "@/v2/data/services-content";
import { INDUSTRY_CONTENT } from "@/v2/data/industries-content";
import { PILLARS, SERVICES } from "@/v2/data/taxonomy";
import { tombstonesByService } from "@/v2/data/content";
import { IMG } from "@/v2/pages/homes/parts";
import type { PillarSlug } from "@/v2/data/types";

const SERVICE_IMAGE: Record<string, string> = {
  "debt-placement": IMG.towers,
  "private-credit": IMG.glass,
  "project-finance": IMG.port,
  "fund-placement": IMG.atrium,
  "fractional-cfo": IMG.desk,
  "transaction-advisory": IMG.stair,
  "embedded-operators": IMG.bridge,
  "fundraise-readiness": IMG.skyline,
};

export default function ServicePage({ pillar }: { pillar: PillarSlug }) {
  const { slug = "" } = useParams();
  const service = serviceContentBySlug(slug);
  if (!service || service.pillar !== pillar) return <Navigate to={PILLARS[pillar].path} replace />;

  const siblings = SERVICES.filter((s) => s.pillar === pillar && s.slug !== service.slug);
  const industries = INDUSTRY_CONTENT.filter((i) => service.industries.includes(i.slug));

  return (
    <V2Page
      title={`${service.name} | Zenith`}
      description={service.answer_block.slice(0, 155)}
    >
      <PageHero
        eyebrow={PILLARS[pillar].name}
        title={service.name}
        lede={service.lede}
        image={SERVICE_IMAGE[service.slug]}
        crumbs={[
          { to: "/v2", label: "Zenith" },
          { to: PILLARS[pillar].path, label: PILLARS[pillar].name },
        ]}
      />

      <Section>
        <AnswerBlock>{service.answer_block}</AnswerBlock>
      </Section>

      <Section tone="band">
        <SectionHead title="Who this is for" />
        <div style={{ display: "grid", gap: 32, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
          {service.audience.map((a) => (
            <div key={a.label} className="rule-top-strong" style={{ paddingTop: 16 }}>
              <h3 style={{ fontSize: 19, margin: 0 }}>{a.label}</h3>
              <p className="small" style={{ color: "var(--muted)", marginTop: 8 }}>
                {a.detail}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead title="How the mandate runs" support="Three phases, each with a defined output." />
        <PhaseColumns phases={service.phases} />
      </Section>

      <Section tone="band">
        <SectionHead title="Parameters" support="Indicative ranges. Every mandate is sized on its own facts." />
        <DataTable
          headers={["Parameter", "Range"]}
          rows={service.parameters_table.map((r) => [r.parameter, r.range])}
        />
        <p className="small" style={{ marginTop: 28, maxWidth: "62ch", color: "var(--ink-80)" }}>
          <strong>Commercial model.</strong> {service.commercial_model}
        </p>
      </Section>

      <Section>
        <SectionHead title="Selected transactions" support="Tagged to this service." />
        <TombstoneGrid items={tombstonesByService(service.slug, 3)} empty="Transaction record" />
      </Section>

      <Section tone="band">
        <SectionHead title="Sectors" />
        <LinkRows
          items={industries.map((i) => ({ to: `/v2/industries/${i.slug}`, name: i.name, detail: i.thesis }))}
        />
      </Section>

      <Section>
        <SectionHead title="Questions we are asked" />
        <FaqList faq={service.faq} />
      </Section>

      <Section tone="band">
        <SectionHead title={`Also in ${PILLARS[pillar].name.toLowerCase()}`} />
        <LinkRows items={siblings.map((s) => ({ to: s.path, name: s.name, detail: s.oneLine }))} />
      </Section>

      <CTASection />
    </V2Page>
  );
}
