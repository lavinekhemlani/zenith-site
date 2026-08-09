import { Section, SectionHead, ToBeSupplied } from "@/v2/components/kit";
import { CTASection, LinkRows, PageHero, V2Page } from "@/v2/components/pagekit";
import { glossary } from "@/v2/data/content";
import { IMG } from "@/v2/pages/homes/parts";

export default function GlossaryIndex() {
  return (
    <V2Page
      title="Glossary | Zenith"
      description="Plain definitions of the structuring and financing terms used across Zenith mandates."
    >
      <PageHero
        eyebrow="Reference"
        title="Glossary."
        lede="One sentence per term, then the detail. Written for boards, not for bankers."
        image={IMG.atrium}
      />

      <Section>
        <SectionHead title="Terms" />
        {glossary.length === 0 ? (
          <ToBeSupplied label="Glossary" />
        ) : (
          <LinkRows
            items={glossary.map((g) => ({
              to: `/v2/glossary/${g.slug}`,
              name: g.term,
              detail: g.definition_sentence,
            }))}
          />
        )}
      </Section>

      <CTASection />
    </V2Page>
  );
}
