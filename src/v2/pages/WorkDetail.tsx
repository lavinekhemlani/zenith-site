import { Navigate, useParams } from "react-router-dom";
import { FactsRail, LastReviewed, MonoLink, Section, ToBeSupplied } from "@/v2/components/kit";
import { CTASection, PageHero, V2Page } from "@/v2/components/pagekit";
import { tombstoneBySlug } from "@/v2/data/content";
import { industryBySlug, serviceBySlug } from "@/v2/data/taxonomy";

export default function WorkDetail() {
  const { slug = "" } = useParams();
  const item = tombstoneBySlug(slug);
  if (!item) return <Navigate to="/v2/work" replace />;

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
    ["Sector", item.sector.map((s) => industryBySlug(s)?.name ?? s).join(" · ")],
    ["Service", item.service.map((s) => serviceBySlug(s)?.name ?? s).join(" · ")],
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
          { to: "/v2", label: "Zenith" },
          { to: "/v2/work", label: "Work" },
        ]}
      />

      <Section>
        <div style={{ display: "grid", gap: 48, gridTemplateColumns: "minmax(0, 2fr) minmax(240px, 1fr)" }}>
          <div style={{ maxWidth: "68ch" }}>
            {item.body_sections && item.body_sections.length > 0 ? (
              item.body_sections.map((s) => (
                <div key={s.heading} style={{ marginBottom: 40 }}>
                  <h2 style={{ fontSize: 24 }}>{s.heading}</h2>
                  {s.paragraphs.map((p) => (
                    <p key={p} className="small" style={{ color: "var(--ink-80)", marginTop: 12 }}>
                      {p}
                    </p>
                  ))}
                </div>
              ))
            ) : (
              <ToBeSupplied label="Case narrative" />
            )}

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

            <LastReviewed
              date={
                item.updated_at
                  ? new Date(item.updated_at).toLocaleDateString("en-GB", {
                      month: "long",
                      year: "numeric",
                    })
                  : null
              }
            />
          </div>

          <FactsRail facts={facts} />
        </div>
      </Section>

      <CTASection />
    </V2Page>
  );
}
