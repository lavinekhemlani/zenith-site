import { Navigate, useParams } from "react-router-dom";
import {
  AnswerBlock,
  LastReviewed,
  MonoLink,
  Section,
  SectionHead,
  TombstoneGrid,
} from "@/v2/components/kit";
import {
  CTASection,
  CrossLinkTiles,
  FaqAccordion,
  FaqSchema,
  LinkRows,
  PageHero,
  V2Page,
} from "@/v2/components/pagekit";
import { INDUSTRY_IMAGE, industryContentBySlug } from "@/v2/data/industries-content";
import { crossLinksForIndustry } from "@/v2/data/crosslinks";
import { serviceBySlug } from "@/v2/data/taxonomy";
import { caseCount, insightsByIndustry, tombstonesByIndustry } from "@/v2/data/content";
import { Prose } from "@/v2/components/autolink";
import { lastReviewed } from "@/content";
import { PeopleGrid, headsForIndustry } from "@/v2/components/PersonCard";

/**
 * Industries are routers, not services. Nothing here describes a new offering ;
 * it re-presents the same eight services in one sector's language and routes to
 * the canonical service pages.
 *
 * Where a filtered block returns nothing, it renders nothing. No empty state.
 */
export default function IndustryPage() {
  const { slug = "" } = useParams();
  const industry = industryContentBySlug(slug);
  if (!industry) return <Navigate to="/industries" replace />;

  // Ordered by the record's `services` array, not by weight.
  const all = crossLinksForIndustry(industry.slug);
  const links = industry.services
    .map((s) => all.find((l) => l.service === s))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));
  const insights = insightsByIndustry(industry.slug, 3);
  const cases = tombstonesByIndustry(industry.slug, 3);
  const heads = headsForIndustry(industry.slug);

  return (
    <V2Page
      title={`${industry.name} | Zenith`}
      description={industry.answerBlock.slice(0, 155)}
    >
      <FaqSchema faq={industry.faq} />

      <PageHero
        eyebrow={`Sector / ${industry.name}`}
        title={industry.h1}
        mark={industry.highlight}
        lede={industry.lede}
        image={INDUSTRY_IMAGE[industry.slug]}
      />

      <Section>
        <div style={{ display: "flex", gap: 28, flexWrap: "wrap", marginBottom: 40 }}>
          <MonoLink to="/contact">Discuss a mandate →</MonoLink>
          <MonoLink to={`/work?industry=${industry.slug}`}>See the case studies →</MonoLink>
        </div>
        {heads.length > 0 && (
          <div style={{ marginBottom: 56 }}>
            <SectionHead title={heads.length > 1 ? "Division heads" : "Division head"} />
            <PeopleGrid people={heads} showCoverage firstParagraphOnly />
          </div>
        )}
        <AnswerBlock>{industry.answerBlock}</AnswerBlock>
      </Section>

      <Section tone="band">
        <SectionHead
          title="The capital problem in this sector"
          support="Where financings in this sector are won, and where they stall."
        />
        <div style={{ display: "grid", gap: 44, maxWidth: "68ch" }}>
          {industry.pov.map((p) => (
            <div key={p.heading}>
              <h2 style={{ fontSize: 24, margin: 0 }}>{p.heading}</h2>
              <Prose text={p.body} />
            </div>
          ))}
        </div>
      </Section>

      {links.length > 0 && (
        <Section>
          <SectionHead
            title="Where Zenith fits"
            support="The same services, in this sector's terms. Each routes to the canonical page."
          />
          <CrossLinkTiles
            mode="industry"
            items={links.map((l) => ({
              anchor: l.service,
              name: serviceBySlug(l.service)?.name ?? l.service,
              to: `${serviceBySlug(l.service)?.path ?? "/"}#${industry.slug}`,
              copy: l.copy,
              count: caseCount(l.service, industry.slug),
              countHref: `/work?service=${l.service}&industry=${industry.slug}`,
            }))}
          />
        </Section>
      )}

      {cases.length > 0 && (
        <Section tone="band">
          <SectionHead title="Selected transactions" support="Tagged to this sector." />
          <TombstoneGrid items={cases} />
        </Section>
      )}

      {insights.length > 0 && (
        <Section>
          <SectionHead title="Insights" support="Written for this sector." />
          <LinkRows
            items={insights.map((i) => ({
              to: `/insights/${i.slug}`,
              name: i.title,
              detail: i.answer_block,
            }))}
          />
        </Section>
      )}

      <Section tone={insights.length > 0 ? "band" : undefined}>
        <SectionHead title="Questions we are asked" />
        <FaqAccordion faq={industry.faq} />
        <LastReviewed date={lastReviewed(industry.updatedAt)} />
      </Section>

      <CTASection />
    </V2Page>
  );
}
