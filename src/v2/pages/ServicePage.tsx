import { Navigate, useParams } from "react-router-dom";
import {
  Section,
  SectionHead,
  DataTable,
  PhaseColumns,
  AnswerBlock,
  TombstoneGrid,
  MonoLink,
  LastReviewed,
} from "@/v2/components/kit";
import {
  CTASection,
  CrossLinkTiles,
  FaqList,
  FaqSchema,
  LinkRows,
  PageHero,
  V2Page,
} from "@/v2/components/pagekit";
import { serviceContentBySlug } from "@/v2/data/services-content";
import { crossLinksForService } from "@/v2/data/crosslinks";
import { PILLARS, SERVICES, industryBySlug } from "@/v2/data/taxonomy";
import { caseCount, insightsByService, tombstonesByService } from "@/v2/data/content";
import { IMG } from "@/v2/pages/homes/parts";
import { PeopleGrid, peopleByName } from "@/v2/components/PersonCard";
import type { PillarSlug } from "@/v2/data/types";

// Pages whose content really changed after the August review (R17: the date follows the content, never the build).
const REVIEWED: Record<string, string> = {
  "private-credit": "2026-12-26",
  "lp-liquidity-and-nav-financing": "2026-12-26",
  "gp-financing": "2026-12-26",
};

const SERVICE_IMAGE: Record<string, string> = {
  "debt-placement": IMG.towers,
  "private-credit": IMG.city,
  "project-finance": IMG.port,
  "fund-placement": IMG.glass,
  "fractional-cfo": IMG.atrium,
  "transaction-advisory": IMG.stair,
  "valuation-services": IMG.desk,
  "acquisition-desk": IMG.skyline,
  "embedded-operators": IMG.bridge,
  "fundraise-readiness": IMG.harbour,
};

export default function ServicePage({ pillar }: { pillar: PillarSlug }) {
  const { slug = "" } = useParams();
  const service = serviceContentBySlug(slug);
  if (!service || service.pillar !== pillar) return <Navigate to={PILLARS[pillar].path} replace />;

  const siblings = SERVICES.filter((s) => s.pillar === pillar && s.slug !== service.slug);
  const links = crossLinksForService(service.slug);
  const insights = insightsByService(service.slug, 3);
  const isCapital = pillar === "investment-banking" && (service as { layout?: string }).layout !== "engagement";
  const cta = (service as { cta?: { label: string; url: string; title?: string; body?: string } }).cta;
  const leads = peopleByName((service as { leads?: string[] }).leads ?? []);

  return (
    <V2Page
      title={`${service.name} | Zenith`}
      description={service.answer_block.slice(0, 155)}
    >
      <FaqSchema faq={service.faq} />

      <PageHero
        eyebrow={`${PILLARS[pillar].name} / ${service.name}`}
        title={service.h1 ?? service.name}
        mark={service.h1_mark}
        lede={service.lede}
        image={SERVICE_IMAGE[service.slug] ?? IMG.desk}
      />

      <Section>
        <div style={{ display: "flex", gap: 28, flexWrap: "wrap", marginBottom: 40 }}>
          <MonoLink to={cta?.url ?? "/contact"}>{cta?.label ?? "Discuss a mandate"} →</MonoLink>
          {service.tools?.map((t) => <MonoLink key={t.path} to={t.path}>{t.label} →</MonoLink>)}
          <MonoLink to={`/work?service=${service.slug}`}>See the case studies →</MonoLink>
        </div>
        <AnswerBlock>{service.answer_block}</AnswerBlock>
      </Section>

      <Section tone="band">
        <SectionHead title="Who this is for" />
        <div style={{ display: "grid", gap: 32, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
          {service.audience.map((a) => (
            <div key={a.label} className="rule-top-strong" style={{ paddingTop: 16 }}>
              <h3 style={{ fontSize: 20, margin: 0 }}>{a.label}</h3>
              <p className="small" style={{ color: "var(--muted)", marginTop: 8 }}>
                {a.detail}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {isCapital ? (
        <>
      <Section tone={isCapital ? undefined : "band"}>
        <SectionHead
          title={isCapital ? "Parameters" : "Engagement"}
          support={
            isCapital
              ? "Indicative ranges. Every mandate is sized on its own facts."
              : "How the engagement runs: who embeds, at what cadence, and where it ends."
          }
        />
        <DataTable
          headers={[isCapital ? "Parameter" : "Term", isCapital ? "Range" : "Detail"]}
          rows={service.parameters_table.map((r) => [r.parameter, r.range])}
        />
        {service.commercial_model && (
        <div style={{ marginTop: 34, borderTop: "2px solid var(--sig)", paddingTop: 16 }}>
          <p className="mono" style={{ margin: 0 }}>
            Commercial model
          </p>
          <p style={{ maxWidth: "62ch", marginTop: 10 }}>{service.commercial_model}</p>
        </div>
        )}
      </Section>

      <Section tone={isCapital ? "band" : undefined}>
        <SectionHead
          title="How it works"
          support={
            isCapital
              ? "Three phases. The desk stays open after the first close."
              : "Three phases, each with a defined output and a handover point."
          }
        />
        <PhaseColumns phases={service.phases} />
      </Section>

        </>
      ) : (
        <>
      <Section tone={isCapital ? "band" : undefined}>
        <SectionHead
          title="How it works"
          support={
            isCapital
              ? "Three phases. The desk stays open after the first close."
              : "Three phases, each with a defined output and a handover point."
          }
        />
        <PhaseColumns phases={service.phases} />
      </Section>

      <Section tone={isCapital ? undefined : "band"}>
        <SectionHead
          title={isCapital ? "Parameters" : "Engagement"}
          support={
            isCapital
              ? "Indicative ranges. Every mandate is sized on its own facts."
              : "How the engagement runs: who embeds, at what cadence, and where it ends."
          }
        />
        <DataTable
          headers={[isCapital ? "Parameter" : "Term", isCapital ? "Range" : "Detail"]}
          rows={service.parameters_table.map((r) => [r.parameter, r.range])}
        />
        {service.commercial_model && (
        <div style={{ marginTop: 34, borderTop: "2px solid var(--sig)", paddingTop: 16 }}>
          <p className="mono" style={{ margin: 0 }}>
            Commercial model
          </p>
          <p style={{ maxWidth: "62ch", marginTop: 10 }}>{service.commercial_model}</p>
        </div>
        )}
      </Section>

        </>
      )}

      <Section>
        <SectionHead
          title="Sectors"
          support="What this service means in the sectors where Zenith runs it."
        />
        <CrossLinkTiles
          mode="service"
          items={links.map((l) => ({
            anchor: l.industry,
            name: industryBySlug(l.industry)?.name ?? l.industry,
            to: `/industries/${l.industry}#${service.slug}`,
            copy: l.copy,
            count: caseCount(service.slug, l.industry),
            countHref: `/work?service=${service.slug}&industry=${l.industry}`,
          }))}
        />
      </Section>

      {leads.length > 0 && (
        <Section tone="band">
          <SectionHead title="Who leads it" />
          <PeopleGrid people={leads} />
        </Section>
      )}

      {tombstonesByService(service.slug).length > 0 && (
        <Section tone="band">
          <SectionHead title="Selected transactions" support="Tagged to this service." />
          <TombstoneGrid items={tombstonesByService(service.slug, 3)} />
        </Section>
      )}


      {insights.length > 0 && (
        <Section>
          <SectionHead title="Insights" support="Written out of this service." />
          <LinkRows
            items={insights.map((i) => ({ to: `/insights/${i.slug}`, name: i.title, detail: i.answer_block }))}
          />
        </Section>
      )}


      <Section tone={insights.length > 0 ? "band" : undefined}>
        <SectionHead title="Questions we are asked" />
        <FaqList faq={service.faq} />
      </Section>

      <Section>
        <SectionHead title={`Also in ${PILLARS[pillar].name.toLowerCase()}`} />
        <LinkRows items={siblings.map((s) => ({ to: s.path, name: s.name, detail: s.oneLine }))} />
        <LastReviewed date={REVIEWED[service.slug] ?? "2026-08-01"} />
      </Section>

      {cta ? <CTASection title={cta.title} body={cta.body} linkTo={cta.url} linkLabel={cta.label} /> : <CTASection />}
    </V2Page>
  );
}
