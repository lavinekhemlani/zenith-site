import { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router-dom";
import { Section, SectionHead, FilterRow, LastReviewed } from "@/v2/components/kit";
import { CTASection, LinkRows, PageHero, V2Page } from "@/v2/components/pagekit";
import { insights } from "@/v2/data/content";
import { INDUSTRIES, SERVICES } from "@/v2/data/taxonomy";
import type { IndustrySlug, ServiceSlug } from "@/v2/data/types";
import { IMG } from "@/v2/pages/homes/parts";
import { lastReviewed } from "@/content";

/** Filters compose and are crawlable: /v2/insights?service=x&industry=y */
export default function InsightsIndex() {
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
      insights.filter(
        (i) =>
          (!service || i.service.includes(service as ServiceSlug)) &&
          (!industry || i.sector.includes(industry as IndustrySlug)),
      ),
    [service, industry],
  );

  return (
    <V2Page
      title="Insights | Zenith"
      description="Notes on structuring, financing and running the office of the CFO — written by the people who run the mandates."
    >
      {/* Filtered views are canonicalised to the unfiltered parent. */}
      <Helmet>
        <link rel="canonical" href="https://zenithglobal.io/v2/insights" />
      </Helmet>

      <PageHero
        eyebrow="Insights"
        title="Notes from live mandates."
        lede="Short, specific and written by the people doing the work. No commentary on markets we do not transact in."
        image={IMG.stair}
      />

      <Section>
        <SectionHead title="All notes" />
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

        {rows.length > 0 && (
          <LinkRows
            items={rows.map((i) => ({
              to: `/v2/insights/${i.slug}`,
              name: i.title,
              detail: i.answer_block,
              index: lastReviewed(i.published_at)?.split(" ")[0].slice(0, 3) ?? "",
            }))}
          />
        )}
        <LastReviewed date={lastReviewed(insights[0]?.updated_at)} />
      </Section>

      <CTASection />
    </V2Page>
  );
}
