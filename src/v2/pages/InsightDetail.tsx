import { Navigate, useParams } from "react-router-dom";
import { AnswerBlock, LastReviewed, MonoLink, Section, SectionHead, ToBeSupplied } from "@/v2/components/kit";
import { ArticleSchema, CTASection, FaqAccordion, FaqSchema, LinkRows, PageHero, TagRow, V2Page } from "@/v2/components/pagekit";
import { insights } from "@/v2/data/content";
import { Prose } from "@/v2/components/autolink";
import { glossaryTermBySlug, lastReviewed } from "@/content";
import { serviceBySlug, industryBySlug } from "@/v2/data/taxonomy";

const BOOK_URL = "https://calendly.com/hemlani-lavine";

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
  const relatedPosts = (post.related ?? [])
    .map((r) => insights.find((i) => i.slug === r))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <V2Page title={`${post.title} | Zenith`} description={post.answer_block.slice(0, 155)}>
      <ArticleSchema
        headline={post.title}
        description={post.answer_block}
        url={`https://zenithglobal.io/insights/${post.slug}`}
        datePublished={post.published_at}
        dateModified={post.updated_at}
      />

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
                <div key={s.heading} style={{ minWidth: 0 }}>
                  <h2 style={{ fontSize: 24, margin: 0 }}>{s.heading}</h2>
                  {s.paragraphs.map((p) => (
                    <Prose key={p.slice(0, 40)} text={p} used={used} />
                  ))}
                  {s.table && (
                    <>
                      <div className="ins-table-wrap">
                        <table className={s.table.text ? "ins-table ins-table-text" : "ins-table"}>
                          <thead>
                            <tr>
                              {s.table.columns.map((c, i) => (
                                <th key={i} scope="col">{c}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {s.table.rows.map((row, r) => (
                              <tr key={r}>
                                {row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {s.table.note && <p className="ins-note">{s.table.note}</p>}
                    </>
                  )}
                  {s.after?.map((p) => (
                    <Prose key={p.slice(0, 40)} text={p} used={used} />
                  ))}
                </div>
              ))}
              {post.tool && (
                <div style={{ minWidth: 0 }}>
                  <h2 style={{ fontSize: 24, margin: 0 }}>Run your own numbers</h2>
                  <Prose text={`${post.tool.lead ?? `The figures above are the example in our ${post.tool.name}.`} ${post.tool.line}`} />
                  <div style={{ marginTop: 20 }}>
                    <MonoLink to={post.tool.path}>Open the {post.tool.name} →</MonoLink>
                  </div>
                </div>
              )}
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
            sectors={post.sector.map((s) => ({
              to: `/industries/${s}`,
              label: industryBySlug(s)?.name ?? s,
            }))}
          />

          {post.sources && post.sources.length > 0 && (
            <div style={{ borderTop: "1px solid var(--line)", paddingTop: 18, marginTop: 40 }}>
              <p className="mono" style={{ margin: "0 0 12px" }}>
                Sources
              </p>
              {post.sources.map((src) => (
                <p key={src.url} className="ins-note" style={{ marginTop: 8 }}>
                  <a href={src.url} target="_blank" rel="noopener noreferrer">
                    {src.label}
                  </a>
                  , {src.year}.
                </p>
              ))}
            </div>
          )}

          <LastReviewed date={lastReviewed(post.updated_at)} />
        </div>
      </Section>

      {post.faq && post.faq.length > 0 && (
        <Section>
          <FaqSchema faq={post.faq} />
          <SectionHead title="Questions" />
          <FaqAccordion faq={post.faq} />
        </Section>
      )}

      {relatedPosts.length > 0 && (
        <Section tone="band">
          <SectionHead title="Related notes" />
          <LinkRows
            items={relatedPosts.map((r) => ({
              to: `/insights/${r.slug}`,
              name: r.title,
              detail: r.answer_block,
            }))}
          />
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

      {post.tool || post.book ? (
        <CTASection
          title="Talk it through with a Zenith partner."
          body={post.book ?? "Bring your numbers. We will tell you which kinds of lender fit."}
          linkTo={BOOK_URL}
          linkLabel="Book a call"
        />
      ) : (
        <CTASection />
      )}
    </V2Page>
  );
}
