import { Navigate, useParams } from "react-router-dom";
import {
  AnswerBlock,
  LastReviewed,
  MonoLink,
  Section,
  SectionHead,
  ToBeSupplied,
  TombstoneGrid,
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
import { INDUSTRY_IMAGE, industryContentBySlug } from "@/v2/data/industries-content";
import { crossLinksForIndustry } from "@/v2/data/crosslinks";
import { serviceBySlug } from "@/v2/data/taxonomy";
import { caseCount, insightsByIndustry, tombstonesByIndustry } from "@/v2/data/content";

/**
 * Industries are routers, not services. Nothing here describes a new offering —
 * it re-presents the same eight services in one sector's language and routes to
 * the canonical service pages.
 */
export default function IndustryPage() {
  const { slug = "" } = useParams();
  const industry = industryContentBySlug(slug);
  if (!industry) return <Navigate to="/v2/industries" replace />;

  const links = crossLinksForIndustry(industry.slug);
  const insights = insightsByIndustry(industry.slug, 3);
  const cases = tombstonesByIndustry(industry.slug, 3);

  return (
    <V2Page
      title={`${industry.name} | Zenith`}
      description={(industry.answer_block ?? industry.thesis).slice(0, 155)}
    >
      <FaqSchema faq={industry.faq} />

      <PageHero
        eyebrow={`Sector / ${industry.name}`}
        title={industry.thesis}
        mark={industry.thesis_mark}
        lede={industry.lede}
        image={INDUSTRY_IMAGE[industry.slug]}
      />

      <Section>
        <div style={{ display: "flex", gap: 28, flexWrap: "wrap", marginBottom: 40 }}>
          <MonoLink to="/v2/contact">Discuss a mandate →</MonoLink>
          <MonoLink to={`/v2/work?industry=${industry.slug}`}>See the transaction record →</MonoLink>
        </div>
        {industry.answer_block ? (
          <AnswerBlock>{industry.answer_block}</AnswerBlock>
        ) : (
          <ToBeSupplied label="Answer block" />
        )}
      </Section>

      <Section tone="band">
        <SectionHead
          title="The capital problem in this sector"
          support="Where financings in this sector are won, and where they stall."
        />
        {industry.pov_body.length === 0 ? (
          <ToBeSupplied label="Sector POV" />
        ) : (
          <div style={{ display: "grid", gap: 22, maxWidth: "68ch" }}>
            {industry.pov_body.map((p) => (
              <p key={p.slice(0, 40)} style={{ margin: 0, color: "var(--ink-80)" }}>
                {p}
              </p>
            ))}
          </div>
        )}
      </Section>

      <Section>
        <SectionHead
          title="Where Zenith fits"
          support="The same services, in this sector's terms. Each routes to the canonical page."
        />
        {links.length > 0 ? (
          <CrossLinkTiles
            mode="industry"
            items={links.map((l) => ({
              anchor: l.service,
              name: serviceBySlug(l.service)?.name ?? l.service,
              to: `${serviceBySlug(l.service)?.path ?? "/v2"}#${industry.slug}`,
              copy: l.copy,
              count: caseCount(l.service, industry.slug),
              countHref: `/v2/work?service=${l.service}&industry=${industry.slug}`,
            }))}
          />
        ) : (
          <LinkRows
            items={industry.service_routes.map((r) => {
              const s = serviceBySlug(r.service);
              return { to: s?.path ?? "/v2", name: s?.name ?? r.service, detail: r.detail };
            })}
          />
        )}
      </Section>

      <Section tone="band">
        <SectionHead title="Selected transactions" support="Tagged to this sector." />
        <TombstoneGrid items={cases} empty="Transaction record" />
      </Section>

      {insights.length > 0 && (
        <Section>
          <SectionHead title="Insights" support="Written for this sector." />
          <LinkRows
            items={insights.map((i) => ({
              to: `/v2/insights/${i.slug}`,
              name: i.title,
              detail: i.answer_block,
            }))}
          />
        </Section>
      )}

      <Section tone={insights.length > 0 ? "band" : undefined}>
        <SectionHead title="Questions we are asked" />
        <FaqList faq={industry.faq} />
        <LastReviewed date="2026-08-01" />
      </Section>

      <CTASection />
    </V2Page>
  );
}
