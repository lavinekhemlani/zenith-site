import { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { Section, FilterRow, TombstoneGrid } from "@/v2/components/kit";
import { CTASection, PageHero, V2Page } from "@/v2/components/pagekit";
import { filterTombstones } from "@/v2/data/content";
import { INDUSTRIES, SERVICES } from "@/v2/data/taxonomy";
import type { IndustrySlug, ServiceSlug } from "@/v2/data/types";
import { IMG } from "@/v2/pages/homes/parts";

/** Filters compose and are crawlable: /v2/work?service=x&industry=y */
export default function WorkIndex() {
  const [params, setParams] = useSearchParams();
  const service = params.get("service");
  const industry = params.get("industry");

  const setParam = (key: string) => (value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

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
      title="Case studies | Zenith"
      description="Selected mandates across debt placement, private credit, project finance, fund placement and advisory."
    >
      {/* Filtered views are canonicalised to the unfiltered parent. */}
      <Helmet>
        <link rel="canonical" href="https://zenithglobal.io/v2/work" />
      </Helmet>

      <PageHero
        eyebrow="Experience"
        title="The mandates are confidential. The results aren't."
        mark="The results aren't."
        lede="Mandates are anonymised where the client requires it. Every figure on this page comes from a real engagement — nothing here is illustrative — and we will walk qualified counterparties through the detail on a call."
        image={IMG.city}
      />

      <Section>
        <div style={{ display: "grid", gap: 16, marginBottom: 40 }}>
          <FilterRow
            label="Service"
            value={service}
            onChange={setParam("service")}
            options={SERVICES.map((s) => ({ value: s.slug, label: s.name }))}
          />
          <FilterRow
            label="Industry"
            value={industry}
            onChange={setParam("industry")}
            options={INDUSTRIES.map((i) => ({ value: i.slug, label: i.name }))}
          />
        </div>

        <TombstoneGrid items={rows} empty="Transaction record" />

        {/* Permanent card. Never filters out. */}
        <div
          className="nda"
          style={{
            borderTop: "2px solid var(--ink)",
            paddingTop: 22,
            marginTop: 44,
            maxWidth: 420,
          }}
        >
          <p className="mono" style={{ margin: 0 }}>
            Under NDA
          </p>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 32,
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.15,
              margin: "10px 0 12px",
            }}
          >
            Mandates we can't publish
          </p>
          <p className="small" style={{ color: "var(--muted)", margin: 0 }}>
            We'll walk you through the ones relevant to your situation on a call.
          </p>
          <p style={{ margin: "16px 0 0" }}>
            <Link className="mlink" to="/v2/contact">
              Request a call →
            </Link>
          </p>
        </div>
      </Section>

      <CTASection />
    </V2Page>
  );
}
