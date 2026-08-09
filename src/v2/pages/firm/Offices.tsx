import { Section, SectionHead } from "@/v2/components/kit";
import { CTASection, PageHero, V2Page } from "@/v2/components/pagekit";
import { IMG } from "@/v2/pages/homes/parts";

const OFFICES = [
  {
    city: "Hong Kong",
    role: "Asia coverage",
    detail: "Lending platforms, shipping and real assets, and fund managers raising into Asian capital.",
    image: IMG.harbour,
  },
  {
    city: "Dubai",
    role: "Middle East coverage",
    detail: "Infrastructure, energy and project finance, and family-office and institutional capital in the Gulf.",
    image: IMG.towers,
  },
  {
    city: "New York",
    role: "Americas coverage",
    detail: "Private credit, transaction advisory and fund placement into North American institutions.",
    image: IMG.skyline,
  },
];

export default function Offices() {
  return (
    <V2Page
      title="Offices | Zenith"
      description="Zenith operates from Hong Kong, Dubai and New York, covering Asia, the Middle East and the Americas."
    >
      <PageHero
        eyebrow="Firm"
        title="Three offices, one process."
        lede="Delaware incorporated. Coverage runs across Asia, the Gulf and the Americas, with one team on each mandate regardless of where it sits."
        image={IMG.bridge}
        crumbs={[{ to: "/v2", label: "Zenith" }]}
      />

      <Section>
        <SectionHead title="Offices" />
        <div style={{ display: "grid", gap: 32, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          {OFFICES.map((o) => (
            <article key={o.city}>
              <div style={{ aspectRatio: "4 / 3", overflow: "hidden", background: "var(--ink)" }}>
                <img
                  src={o.image}
                  alt={o.city}
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <h3 style={{ fontSize: 22, marginTop: 18 }}>{o.city}</h3>
              <p className="mono" style={{ marginTop: 6 }}>
                {o.role}
              </p>
              <p className="small" style={{ color: "var(--ink-80)", marginTop: 10, maxWidth: "40ch" }}>
                {o.detail}
              </p>
            </article>
          ))}
        </div>
        <p className="mono" style={{ marginTop: 40 }}>
          [Registered addresses and licensing detail — TO BE SUPPLIED]
        </p>
      </Section>

      <CTASection />
    </V2Page>
  );
}
