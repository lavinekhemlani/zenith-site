import { useMemo, useState } from "react";
import { Section, SectionHead, FilterRow, TombstoneGrid } from "@/v2/components/kit";
import { CTASection, PageHero, V2Page } from "@/v2/components/pagekit";
import { filterTombstones, ndaMandateCount } from "@/v2/data/content";
import { INDUSTRIES, SERVICES } from "@/v2/data/taxonomy";
import type { IndustrySlug, ServiceSlug } from "@/v2/data/types";
import { IMG } from "@/v2/pages/homes/parts";

export default function WorkIndex() {
  const [service, setService] = useState<string | null>(null);
  const [industry, setIndustry] = useState<string | null>(null);

  const rows = useMemo(
    () =>
      filterTombstones({
        service: (service as ServiceSlug) || undefined,
        industry: (industry as IndustrySlug) || undefined,
      }),
    [service, industry],
  );

  return (
    <V2Page
      title="Work | Zenith"
      description="Selected mandates across debt placement, private credit, project finance, fund placement and advisory."
    >
      <PageHero
        eyebrow="Transaction record"
        title="Work."
        lede="Mandates are listed once they are signed and clearable for publication. Nothing on this page is illustrative."
        image={IMG.city}
      />

      <Section>
        <div style={{ display: "grid", gap: 16, marginBottom: 40 }}>
          <FilterRow
            label="Service"
            value={service}
            onChange={setService}
            options={SERVICES.map((s) => ({ value: s.slug, label: s.name }))}
          />
          <FilterRow
            label="Sector"
            value={industry}
            onChange={setIndustry}
            options={INDUSTRIES.map((i) => ({ value: i.slug, label: i.name }))}
          />
        </div>
        <TombstoneGrid items={rows} empty="Transaction record" />
        <p className="mono" style={{ marginTop: 32 }}>
          {ndaMandateCount === null
            ? "Confidential mandates not shown — count to be confirmed."
            : `${ndaMandateCount} further mandates cannot be published.`}
        </p>
      </Section>

      <CTASection />
    </V2Page>
  );
}
