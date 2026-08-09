import { Section, SectionHead, ToBeSupplied, LastReviewed } from "@/v2/components/kit";
import { CTASection, LinkRows, PageHero, V2Page } from "@/v2/components/pagekit";
import { insights } from "@/v2/data/content";
import { IMG } from "@/v2/pages/homes/parts";

export default function InsightsIndex() {
  return (
    <V2Page
      title="Insights | Zenith"
      description="Notes on structuring, financing and running the office of the CFO — written by the people who run the mandates."
    >
      <PageHero
        eyebrow="Insights"
        title="Notes from live mandates."
        lede="Short, specific and written by the people doing the work. No commentary on markets we do not transact in."
        image={IMG.stair}
      />

      <Section>
        <SectionHead title="All notes" />
        {insights.length === 0 ? (
          <ToBeSupplied label="Insights" />
        ) : (
          <LinkRows
            items={insights.map((i) => ({
              to: `/v2/insights/${i.slug}`,
              name: i.title,
              detail: i.answer_block,
            }))}
          />
        )}
        <LastReviewed date={insights[0]?.updated_at ?? null} />
      </Section>

      <CTASection />
    </V2Page>
  );
}
