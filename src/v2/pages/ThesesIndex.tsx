import { Link } from "react-router-dom";
import { Section, SectionHead } from "@/v2/components/kit";
import { CTASection, PageHero, V2Page } from "@/v2/components/pagekit";
import { THESES, thesisImage } from "@/v2/data/theses";
import { IMG } from "@/v2/pages/homes/parts";

export default function ThesesIndex() {
  return (
    <V2Page
      title="Theses | Zenith"
      description="Zenith's theses on commodities and trade finance, maritime, LP liquidity and secondaries."
    >
      <PageHero
        eyebrow="Theses"
        title="Where we see credit working next."
        lede="Four areas where real assets and real cash flows are short of financing, and how we arrange it."
        image={IMG.bridge}
      />
      <Section>
        <SectionHead title="Theses" support="Each page carries the thesis, what we arrange and who leads it." />
        <div className="ind-grid">
          {THESES.map((t) => (
            <Link key={t.id} to={`/thesis/${t.id}`} className="ind-tile">
              <img src={thesisImage(t.id)} alt={t.tab} loading="lazy" />
              <span className="ind-scrim" />
              <h3>
                {t.tab}
                <span className="small" style={{ display: "block", fontWeight: 400, marginTop: 8, opacity: 0.86 }}>
                  {t.h1}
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
