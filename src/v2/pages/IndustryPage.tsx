import { Navigate, useParams } from "react-router-dom";
import { LastReviewed } from "@/v2/components/kit";
import { CTASection, FaqAccordion, FaqSchema, V2Page } from "@/v2/components/pagekit";
import { INDUSTRY_IMAGE, industryContentBySlug } from "@/v2/data/industries-content";
import { crossLinksForIndustry } from "@/v2/data/crosslinks";
import { serviceBySlug } from "@/v2/data/taxonomy";
import { caseCount, insightsByIndustry, tombstonesByIndustry } from "@/v2/data/content";
import { Prose } from "@/v2/components/autolink";
import { lastReviewed } from "@/content";
import { PeopleGrid, headsForIndustry } from "@/v2/components/PersonCard";
import stories from "@/content/stories.json";
import {
  ProofTiles,
  ReadMore,
  StoryHero,
  StoryProblem,
  StorySection,
  StorySteps,
  type StoryRecord,
} from "@/v2/components/story";
import { Link } from "react-router-dom";

/**
 * Industry pages tell one story (Lavine, 21 Dec 2026): thesis, the problem with a chart or diagram,
 * three steps, proof, who leads it, then the questions. Industries are still routers, not services:
 * the eight services are re-presented in the sector's language and route to the canonical pages.
 * All the long text from industries.json stays on the page, collapsed. A block with no data renders nothing.
 */
export default function IndustryPage() {
  const { slug = "" } = useParams();
  const industry = industryContentBySlug(slug);
  if (!industry) return <Navigate to="/industries" replace />;
  const story = (stories.industries as Record<string, StoryRecord>)[industry.slug];

  const all = crossLinksForIndustry(industry.slug);
  const links = industry.services
    .map((s) => all.find((l) => l.service === s))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));
  const insights = insightsByIndustry(industry.slug, 3);
  const cases = tombstonesByIndustry(industry.slug, 3);
  const heads = headsForIndustry(industry.slug);

  return (
    <V2Page title={`${industry.name} | Zenith`} description={industry.answerBlock.slice(0, 155)}>
      <FaqSchema faq={industry.faq} />

      <StoryHero
        eyebrow={`Sector / ${industry.name}`}
        title={industry.h1}
        mark={industry.highlight}
        lede={industry.lede}
        image={INDUSTRY_IMAGE[industry.slug]}
      />

      {story && (
        <StorySection label="The problem">
          <StoryProblem story={story} />
        </StorySection>
      )}

      <StorySection label="How Zenith helps" tone="band">
        {story?.steps && <StorySteps steps={story.steps} />}
        <div className="st-more-stack">
          <ReadMore summary="In short">
            <p className="small">{industry.answerBlock}</p>
          </ReadMore>
          <ReadMore summary="The full view: where financings in this sector are won, and where they stall">
            {industry.pov.map((p) => (
              <div key={p.heading} className="st-pov">
                <h3>{p.heading}</h3>
                <Prose text={p.body} />
              </div>
            ))}
          </ReadMore>
          {links.length > 0 && (
            <ReadMore summary={`Where Zenith fits: ${links.length} services`}>
              <div className="st-fits">
                {links.map((l) => {
                  const svc = serviceBySlug(l.service);
                  const count = caseCount(l.service, industry.slug);
                  return (
                    <div key={l.service} id={l.service} className="st-fit">
                      <h3>
                        <Link to={`${svc?.path ?? "/"}#${industry.slug}`}>{svc?.name ?? l.service} →</Link>
                      </h3>
                      <p className="small">{l.copy}</p>
                      {count > 0 && (
                        <p className="small">
                          <Link className="mlink" to={`/work?service=${l.service}&industry=${industry.slug}`}>
                            {count} {count === 1 ? "mandate" : "mandates"}
                          </Link>
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </ReadMore>
          )}
        </div>
      </StorySection>

      {cases.length > 0 && (
        <StorySection label="Proof">
          <ProofTiles items={cases} />
        </StorySection>
      )}

      {heads.length > 0 && (
        <StorySection label="Who leads it" tone="band">
          <PeopleGrid people={heads} showCoverage firstParagraphOnly />
        </StorySection>
      )}

      {insights.length > 0 && (
        <StorySection label="Insights">
          <div className="st-insights">
            {insights.map((i) => (
              <Link key={i.slug} to={`/insights/${i.slug}`} className="st-insight">
                <span>{i.title}</span>
                <span className="mono">→</span>
              </Link>
            ))}
          </div>
        </StorySection>
      )}

      <StorySection label="Common questions" tone={insights.length > 0 ? "band" : undefined}>
        <FaqAccordion faq={industry.faq} />
        <LastReviewed date={lastReviewed(industry.updatedAt)} />
      </StorySection>

      <CTASection />
    </V2Page>
  );
}
