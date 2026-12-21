import { Link } from "react-router-dom";
import { Section } from "@/v2/components/kit";
import { V2Page } from "@/v2/components/pagekit";
import { Closing, Hero, PeopleGrid } from "@/v2/components/editorial";
import { DIVISIONS } from "@/v2/data/taxonomy";
import { divisionHeads } from "@/v2/data/people";

export default function IndustriesIndex() {
  return (
    <V2Page
      title="Industries | Zenith"
      description="Six industry divisions: FIG and Credit; PERI (Power, Energy, Resources and Infrastructure); Real Estate; Sports, Media and Entertainment; Consumer and Retail; Life Sciences and Healthcare."
    >
      <Hero
        eyebrow="Coverage"
        title="Six sectors we work in."
        lede="Coverage is deliberately narrow. We work where we can read the collateral, the contracts and the counterparties without a learning curve."
      />
      <Section>
        {DIVISIONS.map((d, i) => (
          <div className="div-row" key={d.slug}>
            <div>
              <p className="mono" style={{ marginBottom: 16 }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3>
                <Link to={d.path}>{d.name}</Link>
              </h3>
              {d.line && <p className="div-line" style={{ marginTop: 12 }}>{d.line}</p>}
              {d.lede && <p style={{ color: "var(--ink-80)", marginTop: 14, maxWidth: "40ch" }}>{d.lede}</p>}
              <p style={{ marginTop: 20 }}>
                <Link className="mlink" to={d.path}>
                  {d.short} →
                </Link>
              </p>
            </div>
            <PeopleGrid people={divisionHeads(d.heads)} bio="none" />
          </div>
        ))}
      </Section>
      <Closing />
    </V2Page>
  );
}
