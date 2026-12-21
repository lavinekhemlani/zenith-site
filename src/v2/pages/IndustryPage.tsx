import { Link, Navigate, useParams } from "react-router-dom";
import { MonoLink, Section } from "@/v2/components/kit";
import { FaqAccordion, FaqSchema, V2Page } from "@/v2/components/pagekit";
import { Closing, Head, Hero, IndexRows, PeopleGrid, WorkGrid } from "@/v2/components/editorial";
import { Prose } from "@/v2/components/autolink";
import { industryContentBySlug } from "@/v2/data/industries-content";
import { crossLinksForIndustry } from "@/v2/data/crosslinks";
import { divisionBySlug, divisionFor, serviceBySlug } from "@/v2/data/taxonomy";
import { filterTombstones, insights as allInsights } from "@/v2/data/content";
import { divisionHeads } from "@/v2/data/people";
import { inDivision } from "@/v2/data/taxonomy";
import type { IndustryRecord } from "@/content";

/**
 * A division page. Led by its named heads; the sector perspective, services,
 * case studies and insights come from the finer sector records the division
 * absorbs. Where a block has nothing, it renders nothing.
 */
export default function IndustryPage() {
  const { slug = "" } = useParams();
  const division = divisionBySlug(slug);
  if (!division) {
    // Older sector URLs move permanently to their division.
    const target = divisionFor(slug);
    return <Navigate to={target ? target.path : "/industries"} replace />;
  }

  const records = division.legacy.map((l) => industryContentBySlug(l)).filter((r): r is IndustryRecord => Boolean(r));
  const heads = divisionHeads(division.heads);
  const faq = records.flatMap((r) => r.faq);

  // Services in record order, one row per service.
  const serviceRows: { to: string; name: string; detail?: string }[] = [];
  for (const r of records) {
    const links = crossLinksForIndustry(r.slug);
    for (const s of r.services) {
      const svc = serviceBySlug(s);
      if (!svc || serviceRows.some((x) => x.to === svc.path)) continue;
      serviceRows.push({ to: svc.path, name: svc.name, detail: links.find((l) => l.service === s)?.copy ?? svc.oneLine });
    }
  }

  const work = filterTombstones({ industry: division.slug });
  const notes = allInsights.filter((i) => inDivision(i.sector, division.slug)).slice(0, 3);

  return (
    <V2Page title={`${division.name} | Zenith`} description={division.lede || division.coverage}>
      {faq.length > 0 && <FaqSchema faq={faq} />}
      <Hero eyebrow={`Sector / ${division.name}`} title={division.line ?? division.name} lede={division.lede || undefined} crumbs={[{ to: "/industries", label: "Industries" }]}>
        <div style={{ marginTop: 30, display: "flex", gap: 28, flexWrap: "wrap" }}>
          <MonoLink to="/contact">Book a credit review →</MonoLink>
          <MonoLink to={`/work?industry=${division.slug}`}>See the case studies →</MonoLink>
        </div>
      </Hero>

      {heads.length > 0 && (
        <Section>
          <Head title="Division Heads" support={division.coverage} />
          <PeopleGrid people={heads} variant="large" bio="open" />
        </Section>
      )}

      {records.map((r, i) => (
        <Section tone="band" key={r.slug}>
          {i === 0 && <Head title="The capital problem in this sector" support="Where financings in this sector are won, and where they stall." />}
          <div className="two-col">
            <p className="mono">{r.name}</p>
            <div>
              {r.h1 !== division.line && <p className="statement">{r.h1}</p>}
              <p className="lede" style={{ marginTop: 28, maxWidth: "62ch" }}>
                {r.answerBlock}
              </p>
              <div className="acc-group" style={{ marginTop: 40 }}>
                {r.pov.map((p) => (
                  <details key={p.heading} className="acc">
                    <summary>
                      <h3>{p.heading}</h3>
                    </summary>
                    <div className="acc-body">
                      <Prose text={p.body} />
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </Section>
      ))}

      {serviceRows.length > 0 && (
        <Section>
          <Head title="Where Zenith fits" support="The same services, in this sector's terms. Each routes to the canonical page." />
          <IndexRows items={serviceRows} />
        </Section>
      )}

      {work.length > 0 && (
        <Section tone="band">
          <Head title="Selected transactions" support="Tagged to this sector." />
          <WorkGrid items={work} />
        </Section>
      )}

      {notes.length > 0 && (
        <Section>
          <Head title="Insights" support="Written for this sector." />
          <div className="insight-grid">
            {notes.map((x) => (
              <Link key={x.slug} to={`/insights/${x.slug}`} className="insight-card">
                <p className="mono">Insight</p>
                <h3>{x.title}</h3>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {faq.length > 0 && (
        <Section tone="band">
          <Head title="Questions we are asked" />
          <FaqAccordion faq={faq} />
        </Section>
      )}

      <Closing />
    </V2Page>
  );
}
