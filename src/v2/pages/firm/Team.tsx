import { Link } from "react-router-dom";
import { Section } from "@/v2/components/kit";
import { V2Page } from "@/v2/components/pagekit";
import { Closing, Head, Hero, JsonLd, PeopleGrid, WhereWeWorked } from "@/v2/components/editorial";
import team from "@/content/team.json";
import { DIVISIONS } from "@/v2/data/taxonomy";
import { SECTIONS, divisionHeads, photoFor, section, pillarLeads, linkedinFor } from "@/v2/data/people";

const BASE = "https://zenithglobal.io";

function personLd() {
  const seen = new Map<string, { "@type": "Person"; name: string; jobTitle: string[]; image?: string; sameAs?: string; description?: string; worksFor: unknown }>();
  for (const s of SECTIONS) {
    for (const p of s.people) {
      const existing = seen.get(p.name);
      if (existing) {
        existing.jobTitle.push(p.role);
        continue;
      }
      const img = photoFor(p.name);
      seen.set(p.name, {
        "@type": "Person",
        name: p.name.replace(/,.*$/, ""),
        jobTitle: [p.role],
        ...(img ? { image: img.startsWith("http") ? img : `${BASE}${img}` } : {}),
        ...(linkedinFor(p.name) ? { sameAs: linkedinFor(p.name) } : {}),
        ...(p.bio ? { description: p.bio.split(/\n\n/)[0] } : {}),
        worksFor: { "@type": "Organization", name: "Zenith Group", url: BASE, "@id": `${BASE}/#organization` },
      });
    }
  }
  return {
    "@context": "https://schema.org",
    "@graph": [...seen.values()].map((p) => ({ ...p, jobTitle: p.jobTitle.join("; ") })),
  };
}

export default function Team() {
  return (
    <V2Page title="People | Zenith" description={team.description}>
      <JsonLd data={personLd()} />
      <Hero
        eyebrow="People"
        title="Bankers, operators and founders, organised around the client."
        lede="Leadership, the Office of the CFO, six industry divisions and a board, across one platform."
      />
      <WhereWeWorked />

      <Section>
        <Head eyebrow="Leadership" title="Leadership" />
        <PeopleGrid people={section("Leadership")} variant="large" bio="open" />
      </Section>

      <Section tone="band">
        <Head eyebrow="Division heads" title="Division heads." support="The Office of the CFO and six industry divisions, each led by its own heads and drawing on the whole platform." />
        <div className="div-row" id="office-of-the-cfo">
          <div>
            <h3>
              <Link to="/office-of-the-cfo">Office of the CFO</Link>
            </h3>
            <p className="small" style={{ color: "var(--muted)", marginTop: 14, maxWidth: "36ch" }}>
              Fractional CFO, finance operations, fundraise readiness, embedded operators, and valuation and Quality of Earnings.
            </p>
          </div>
          <PeopleGrid people={pillarLeads(["Lavine Hemlani"], "Office of the CFO")} />
        </div>
        {DIVISIONS.map((d) => (
          <div className="div-row" key={d.slug} id={d.slug}>
            <div>
              <h3>
                <Link to={d.path}>{d.name}</Link>
              </h3>
              <p className="small" style={{ color: "var(--muted)", marginTop: 14, maxWidth: "36ch" }}>
                {d.coverage}
              </p>
            </div>
            <PeopleGrid people={divisionHeads(d.heads)} />
          </div>
        ))}
      </Section>

      <Section>
        <Head eyebrow="Board" title="Board" />
        <PeopleGrid people={section("Board")} variant="board" />
      </Section>

      <Closing title="Work with the team." />
    </V2Page>
  );
}
