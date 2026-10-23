import { Section, SectionHead } from "@/v2/components/kit";
import { CTASection, PageHero, V2Page } from "@/v2/components/pagekit";
import { IMG } from "@/v2/pages/homes/parts";

const OFFICE = {
  city: "Dubai",
  address: "Dubai, United Arab Emirates",
  detail:
    "Infrastructure, energy and project finance, and family-office and institutional capital in the Gulf. Mandates run across Asia, the Middle East and the Americas from this desk.",
  image: IMG.towers,
};

export default function Offices() {
  return (
    <V2Page
      title="Offices | Zenith"
      description="Zenith operates from Dubai, United Arab Emirates, covering Asia, the Middle East and the Americas."
    >
      <PageHero
        eyebrow="Firm"
        title="One office, one process."
        lede="Delaware incorporated. Mandates run across Asia, the Gulf and the Americas from Dubai, with one team on each mandate regardless of where it sits."
        image={IMG.bridge}
        crumbs={[{ to: "/", label: "Zenith" }]}
      />

      <Section>
        <SectionHead title="Office" />
        <div
          style={{
            display: "grid",
            gap: 48,
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            alignItems: "center",
          }}
        >
          <div style={{ aspectRatio: "4 / 3", overflow: "hidden", background: "var(--ink)" }}>
            <img
              src={OFFICE.image}
              alt={OFFICE.city}
              loading="lazy"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div style={{ borderTop: "2px solid var(--ink)", paddingTop: 22 }}>
            <h3 style={{ fontSize: 30, margin: 0 }}>{OFFICE.city}</h3>
            <p className="mono" style={{ marginTop: 10 }}>
              {OFFICE.address}
            </p>
            <p className="small" style={{ color: "var(--ink-80)", marginTop: 16, maxWidth: "46ch" }}>
              {OFFICE.detail}
            </p>
          </div>
        </div>
      </Section>

      <CTASection />
    </V2Page>
  );
}
