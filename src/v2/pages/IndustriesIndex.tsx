import { Link } from "react-router-dom";
import { Section, SectionHead } from "@/v2/components/kit";
import { CTASection, PageHero, V2Page } from "@/v2/components/pagekit";
import { INDUSTRY_CONTENT, INDUSTRY_IMAGE } from "@/v2/data/industries-content";
import { IMG } from "@/v2/pages/homes/parts";

export default function IndustriesIndex() {
  return (
    <V2Page
      title="Industries | Zenith"
      description="Sector coverage across lending and fintech, infrastructure and energy, life sciences, real assets, fund managers, industrials, e-commerce and consumer."
    >
      <PageHero
        eyebrow="Coverage"
        title="Eight sectors we work in."
        lede="Coverage is deliberately narrow. We work where we can read the collateral, the contracts and the counterparties without a learning curve."
        image={IMG.harbour}
      />

      <Section>
        <SectionHead
          title="Sectors"
          support="Each page carries the sector thesis and the services that route into it."
        />
        <div className="ind-grid">
          {INDUSTRY_CONTENT.map((i) => (
            <Link key={i.slug} to={`/v2/industries/${i.slug}`} className="ind-tile">
              <img src={INDUSTRY_IMAGE[i.slug]} alt={i.name} loading="lazy" />
              <span className="ind-scrim" />
              <h3>
                {i.name}
                <span
                  className="small"
                  style={{ display: "block", fontWeight: 400, marginTop: 8, opacity: 0.86 }}
                >
                  {i.lede}
                </span>
              </h3>
            </Link>
          ))}
        </div>
      </Section>

      <CTASection />
    </V2Page>
  );
}
