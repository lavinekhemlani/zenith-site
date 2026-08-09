import { DataTable, Section, SectionHead } from "@/v2/components/kit";
import { CTASection, FaqList, PageHero, V2Page } from "@/v2/components/pagekit";
import { IMG } from "@/v2/pages/homes/parts";

export default function Careers() {
  return (
    <V2Page
      title="Careers | Zenith"
      description="Zenith hires operators and transaction professionals who have run the process before, across Hong Kong, Dubai and New York."
    >
      <PageHero
        eyebrow="Firm"
        title="We hire people who have run the process."
        lede="Small team, senior work, no pyramid. Every hire owns mandates rather than supporting them."
        image={IMG.stair}
        crumbs={[{ to: "/v2", label: "Zenith" }]}
      />

      <Section>
        <SectionHead title="How we hire" support="Four steps, roughly three weeks." />
        <DataTable
          headers={["Step", "What happens"]}
          rows={[
            ["01 Screen", "A short call on background, sector coverage and what you want to own."],
            ["02 Case", "A live-style structuring or diligence exercise, discussed rather than graded."],
            ["03 Panel", "Conversations with the people you would work alongside."],
            ["04 Offer", "Terms, start date and the first mandate."],
          ]}
        />
      </Section>

      <Section tone="band">
        <SectionHead title="Open roles" />
        <p className="mono">[Open roles — TO BE SUPPLIED]</p>
        <p className="small" style={{ marginTop: 16, maxWidth: "56ch", color: "var(--ink-80)" }}>
          We read speculative applications from people with transaction or operating experience in our coverage
          sectors. Send a note explaining the deals you have run.
        </p>
      </Section>

      <Section>
        <SectionHead title="Questions we are asked" />
        <FaqList
          faq={[
            {
              question: "Do you take graduates?",
              answer:
                "Rarely. The model depends on people who can hold a lender or investor conversation unsupervised from the first month.",
            },
            {
              question: "Where are roles based?",
              answer: "Hong Kong, Dubai and New York. Mandates travel; people are anchored to one office.",
            },
            {
              question: "Is the work remote?",
              answer:
                "Partly. Advisory operators spend time inside client businesses, so the work is deliberately not fully remote.",
            },
          ]}
        />
      </Section>

      <CTASection title="Introduce yourself." body="Send the transactions you have worked on and the sectors you cover." />
    </V2Page>
  );
}
