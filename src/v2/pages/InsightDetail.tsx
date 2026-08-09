import { Navigate, useParams } from "react-router-dom";
import { AnswerBlock, LastReviewed, Section, ToBeSupplied } from "@/v2/components/kit";
import { CTASection, LinkRows, PageHero, V2Page } from "@/v2/components/pagekit";
import { insights } from "@/v2/data/content";
import { Prose } from "@/v2/components/autolink";
import { glossaryTermBySlug, insightBySlug, lastReviewed } from "@/content";
import { serviceBySlug, industryBySlug } from "@/v2/data/taxonomy";

export default function InsightDetail() {
  const { slug = "" } = useParams();
  const post = insights.find((i) => i.slug === slug);
  if (!post) return <Navigate to="/v2/insights" replace />;

  return (
    <V2Page title={`${post.title} | Zenith`} description={post.answer_block.slice(0, 155)}>
      <PageHero
        eyebrow={post.author}
        title={post.title}
        crumbs={[
          { to: "/v2", label: "Zenith" },
          { to: "/v2/insights", label: "Insights" },
        ]}
      />

      <Section>
        <div style={{ maxWidth: "68ch" }}>
          <AnswerBlock>{post.answer_block}</AnswerBlock>
          {post.body ? (
            <Prose text={post.body} />
          ) : (
            <div style={{ marginTop: 28 }}>
              <ToBeSupplied label="Article body" />
            </div>
          )}
          <LastReviewed date={lastReviewed(post.updated_at)} />
        </div>
      </Section>

      <Section tone="band">
        <LinkRows
          items={[
            ...(insightBySlug(slug)?.relatedTerms ?? []).flatMap((t) => {
              const term = glossaryTermBySlug(t);
              return term
                ? [{ to: `/v2/glossary/${term.slug}`, name: term.term, detail: "Glossary" }]
                : [];
            }),
            ...post.service.map((s) => ({
              to: serviceBySlug(s)?.path ?? "/v2",
              name: serviceBySlug(s)?.name ?? s,
              detail: "Related service",
            })),
            ...post.sector.map((s) => ({
              to: `/v2/industries/${s}`,
              name: industryBySlug(s)?.name ?? s,
              detail: "Related sector",
            })),
          ]}
        />
      </Section>

      <CTASection />
    </V2Page>
  );
}
