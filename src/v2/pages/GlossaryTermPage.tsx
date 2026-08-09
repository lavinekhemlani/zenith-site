import { Navigate, useParams } from "react-router-dom";
import { AnswerBlock, Section, SectionHead } from "@/v2/components/kit";
import { CTASection, LinkRows, PageHero, V2Page } from "@/v2/components/pagekit";
import { glossary, glossaryBySlug } from "@/v2/data/content";
import { serviceBySlug } from "@/v2/data/taxonomy";

export default function GlossaryTermPage() {
  const { slug = "" } = useParams();
  const term = glossaryBySlug(slug);
  if (!term) return <Navigate to="/v2/glossary" replace />;

  const related = glossary.filter((g) => term.related_terms.includes(g.slug));
  const service = term.related_service ? serviceBySlug(term.related_service) : undefined;

  return (
    <V2Page title={`${term.term} | Zenith glossary`} description={term.definition_sentence.slice(0, 155)}>
      <PageHero
        eyebrow="Glossary"
        title={term.term}
        crumbs={[
          { to: "/v2", label: "Zenith" },
          { to: "/v2/glossary", label: "Glossary" },
        ]}
      />

      <Section>
        <div style={{ maxWidth: "68ch" }}>
          <AnswerBlock>{term.definition_sentence}</AnswerBlock>
          {term.body?.map((p) => (
            <p key={p} className="small" style={{ color: "var(--ink-80)", marginTop: 18 }}>
              {p}
            </p>
          ))}
        </div>
      </Section>

      {(related.length > 0 || service) && (
        <Section tone="band">
          <SectionHead title="Related" />
          <LinkRows
            items={[
              ...related.map((g) => ({ to: `/v2/glossary/${g.slug}`, name: g.term, detail: g.definition_sentence })),
              ...(service ? [{ to: service.path, name: service.name, detail: service.oneLine }] : []),
            ]}
          />
        </Section>
      )}

      <CTASection />
    </V2Page>
  );
}
