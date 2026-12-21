import { Navigate, useParams } from "react-router-dom";
import { FactsRail, LastReviewed, MonoLink, PullQuote, Section, SectionHead, TombstoneGrid, ToBeSupplied } from "@/v2/components/kit";
import { Prose } from "@/v2/components/autolink";
import { caseBySlug, lastReviewed, relatedCases } from "@/content";
import { cases as allTombstones } from "@/v2/data/cases";
import { CTASection, PageHero, V2Page } from "@/v2/components/pagekit";
import { tombstoneBySlug } from "@/v2/data/content";
import { industryBySlug, serviceBySlug } from "@/v2/data/taxonomy";

export default function WorkDetail() {
  const { slug = "" } = useParams();
  const item = tombstoneBySlug(slug);
  if (!item) return <Navigate to="/work" replace />;

  const record = caseBySlug(slug);
  const glossaryUsed = new Set<string>();
  const related = record ? relatedCases(record, 3) : [];
  const relatedTombstones = allTombstones.filter((t) => related.some((r) => r.slug === t.slug));

  const facts: [string, string][] = [
    ...(item.amount !== null
      ? ([
          [
            "Amount",
            `${item.currency} ${item.amount.toLocaleString("en-US")}${item.amount_label ? ` (${item.amount_label})` : ""}`,
          ],
        ] as [string, string][])
      : []),
    ["Role", item.role],
    ["Sector", item.tag ?? item.sector.map((s) => industryBySlug(s)?.name ?? s).join(" · ")],
    ...(item.service.length
      ? ([["Service", item.service.map((s) => serviceBySlug(s)?.name ?? s).join(" · ")]] as [string, string][])
      : []),
    ["Geography", item.geography],
    ["Counterparty", item.counterparty_type],
    ["Status", item.status_label],
  ];


  return (
    <V2Page title={`${item.headline} | Zenith`} description={item.structure_line}>
      <PageHero
        eyebrow={item.role}
        title={item.headline}
        lede={item.structure_line}
        crumbs={[
          { to: "/", label: "Zenith" },
          { to: "/work", label: "Work" },
        ]}
      />

      <Section>
        <div style={{ display: "grid", gap: 48, gridTemplateColumns: "minmax(0, 2fr) minmax(240px, 1fr)" }}>
          <div style={{ maxWidth: "68ch" }}>
            {item.body_sections && item.body_sections.length > 0 ? (
              item.body_sections.map((s) => (
                <div key={s.heading} style={{ marginBottom: 40 }}>
                  <h2 style={{ fontSize: 24 }}>{s.heading}</h2>
                  <Prose text={s.paragraphs.join("\n\n")} used={glossaryUsed} />
                </div>
              ))
            ) : (
              <ToBeSupplied label="Case narrative" />
            )}

            {item.service.length + item.sector.length > 0 && (
            <div className="rule-top-strong" style={{ paddingTop: 16, marginTop: 8 }}>
              <p className="mono" style={{ margin: 0 }}>
                Related
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 12 }}>
                {item.service.map((s) => {
                  const svc = serviceBySlug(s);
                  return svc ? (
                    <MonoLink key={s} to={svc.path}>
                      {svc.name} →
                    </MonoLink>
                  ) : null;
                })}
                {item.sector.map((s) => {
                  const ind = industryBySlug(s);
                  return ind ? (
                    <MonoLink key={s} to={ind.path}>
                      {ind.name} →
                    </MonoLink>
                  ) : null;
                })}
              </div>
            </div>
            )}

            {record?.pullQuote ? <PullQuote>{record.pullQuote}</PullQuote> : null}

            <LastReviewed date={lastReviewed(item.updated_at)} />
          </div>

          <FactsRail facts={facts.filter(([, v]) => Boolean(v && v.trim()))} />
        </div>
      </Section>

      {relatedTombstones.length > 0 ? (
        <Section tone="band">
          <SectionHead title="Related mandates" support="Same service or the same sector." />
          <TombstoneGrid items={relatedTombstones} />
        </Section>
      ) : null}

      <CTASection />
    </V2Page>
  );
}
