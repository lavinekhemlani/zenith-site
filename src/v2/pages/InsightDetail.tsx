import { Navigate, useParams } from "react-router-dom";
import { AnswerBlock, LastReviewed, Section, ToBeSupplied } from "@/v2/components/kit";
import { ArticleSchema, CTASection, FaqAccordion, FaqSchema, LinkRows, PageHero, TagRow, V2Page } from "@/v2/components/pagekit";
import { Head } from "@/v2/components/editorial";
import { insights } from "@/v2/data/content";
import { Prose } from "@/v2/components/autolink";
import { glossaryTermBySlug, lastReviewed } from "@/content";
import { serviceBySlug, industryBySlug } from "@/v2/data/taxonomy";

export default function InsightDetail() {
  const { slug = "" } = useParams();
  const post = insights.find((i) => i.slug === slug);
  if (!post) return <Navigate to="/insights" replace />;

  // One shared set: a glossary term links on its first use in the article.
  const used = new Set<string>();
  const terms = post.related_terms
    .map((t) => glossaryTermBySlug(t))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const primaryService = post.service[0];

  return (
    <V2Page title={`${post.title} | Zenith`} description={post.answer_block.slice(0, 155)}>
      <ArticleSchema
        headline={post.title}
        description={post.answer_block}
        url={`https://zenithglobal.io/insights/${post.slug}`}
        datePublished={post.published_at}
        dateModified={post.updated_at}
      />
      {post.faq && post.faq.length > 0 && <FaqSchema faq={post.faq} />}

      <PageHero
        eyebrow={lastReviewed(post.published_at) ?? "Insight"}
        title={post.title}
        crumbs={[
          { to: "/", label: "Zenith" },
          { to: "/insights", label: "Insights" },
        ]}
      />

      <Section>
        <div style={{ maxWidth: "68ch" }}>
          <AnswerBlock>{post.answer_block}</AnswerBlock>

          {post.sections && post.sections.length > 0 ? (
            <div style={{ display: "grid", gap: 40, marginTop: 44 }}>
              {post.sections.map((s) => (
                <div key={s.heading}>
                  <h2 style={{ fontSize: 26, margin: 0 }}>{s.heading}</h2>
                  {s.paragraphs.map((p) => (
                    <Prose key={p.slice(0, 40)} text={p} used={used} />
                  ))}
                </div>
              ))}
            </div>
          ) : post.body ? (
            <Prose text={post.body} used={used} />
          ) : (
            <div style={{ marginTop: 28 }}>
              <ToBeSupplied label="Article body" />
            </div>
          )}

          <TagRow
            services={post.service.map((s) => ({
              to: serviceBySlug(s)?.path ?? "/",
              label: serviceBySlug(s)?.name ?? s,
            }))}
            sectors={post.sector.filter((s, i, all) => all.findIndex((o) => industryBySlug(o)?.slug === industryBySlug(s)?.slug) === i).map((s) => ({
              to: industryBySlug(s)?.path ?? "/industries",
              label: industryBySlug(s)?.name ?? s,
            }))}
          />

          <LastReviewed date={lastReviewed(post.updated_at)} />
        </div>
      </Section>

      {post.faq && post.faq.length > 0 && (
        <Section>
          <Head eyebrow="Questions" title="Questions we are asked." />
          <FaqAccordion faq={post.faq} />
        </Section>
      )}

      {terms.length > 0 && (
        <Section tone="band">
          <LinkRows
            items={terms.map((t) => ({
              to: `/glossary/${t.slug}`,
              name: t.term,
              detail: t.definitionSentence,
            }))}
          />
        </Section>
      )}

      {primaryService && (
        <Section>
          <LinkRows
            items={[
              {
                to: serviceBySlug(primaryService)?.path ?? "/",
                name: serviceBySlug(primaryService)?.name ?? primaryService,
                detail: "The service this note comes out of.",
              },
            ]}
          />
        </Section>
      )}

      <CTASection />
    </V2Page>
  );
}
