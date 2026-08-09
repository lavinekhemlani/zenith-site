import { Section, SectionHead, ToBeSupplied } from "@/v2/components/kit";
import { CTASection, PageHero, V2Page } from "@/v2/components/pagekit";
import { people } from "@/v2/data/content";
import { IMG } from "@/v2/pages/homes/parts";

export default function Team() {
  return (
    <V2Page
      title="Team | Zenith"
      description="The people who run Zenith mandates across Hong Kong, Dubai and New York."
    >
      <PageHero
        eyebrow="Firm"
        title="The people on the mandate."
        lede="Senior people do the work. There is no layer between the person you meet and the person who runs the process."
        image={IMG.glass}
        crumbs={[{ to: "/v2", label: "Zenith" }]}
      />

      <Section>
        <SectionHead title="Team" />
        {people.length === 0 ? (
          <ToBeSupplied label="Team biographies" />
        ) : (
          <div style={{ display: "grid", gap: 40, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            {people.map((p) => (
              <article key={p.slug} className="rule-top-strong" style={{ paddingTop: 16 }}>
                <h3 style={{ fontSize: 20, margin: 0 }}>{p.name}</h3>
                <p className="mono" style={{ marginTop: 6 }}>
                  {p.role}
                </p>
                <p className="small" style={{ color: "var(--ink-80)", marginTop: 12 }}>
                  {p.credential_line}
                </p>
                {p.bio && (
                  <p className="small" style={{ color: "var(--muted)", marginTop: 12 }}>
                    {p.bio}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </Section>

      <CTASection title="Work with us on a live mandate." />
    </V2Page>
  );
}
