import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { V2Layout } from "@/v2/components/V2Layout";
import {
  AnswerBlock,
  LastReviewed,
  MonoLink,
  Section,
  SectionHead,
  TombstoneGrid,
  ToBeSupplied,
} from "@/v2/components/kit";
import { INDUSTRIES, PILLARS, SERVICES } from "@/v2/data/taxonomy";
import { insights, ndaMandateCount, tombstones } from "@/v2/data/content";

const V2Home = () => {
  const featured = tombstones.slice(0, 3);
  const capital = SERVICES.filter((s) => s.pillar === "capital-markets");
  const advisory = SERVICES.filter((s) => s.pillar === "advisory");

  return (
    <V2Layout>
      <Helmet>
        <title>Zenith — Capital markets and advisory for private companies and funds</title>
        <meta
          name="description"
          content="Zenith places debt and equity for private companies and funds, and runs the office of the CFO around the transaction. Hong Kong, Dubai and New York."
        />
      </Helmet>

      {/* HERO */}
      <Section>
        <p className="mono">Capital markets · Advisory</p>
        <h1 style={{ marginTop: 20 }}>
          Capital raised against <span className="hl">structure</span>, not story.
        </h1>
        <p className="lede" style={{ marginTop: 28 }}>
          Zenith arranges debt and equity for private companies and funds, and runs the office of the
          CFO around the transaction — from first model to signed facility.
        </p>
        <div style={{ display: "flex", gap: 24, marginTop: 36, flexWrap: "wrap" }}>
          <MonoLink to="/v2/work">See the transaction record →</MonoLink>
          <MonoLink to="/v2/contact">Discuss a mandate →</MonoLink>
        </div>
      </Section>

      {/* ANSWER BLOCK */}
      <Section tone="band">
        <p className="mono" style={{ marginBottom: 20 }}>
          What Zenith does
        </p>
        <AnswerBlock>
          Zenith is a capital markets and advisory firm that arranges debt and equity for private
          companies and funds and provides the CFO-level work around it. Mandates cover debt
          placement, private credit, project finance and fund placement, supported by fractional CFO,
          transaction advisory and fundraise readiness teams across Hong Kong, Dubai and New York.
        </AnswerBlock>
      </Section>

      {/* TWO PILLARS */}
      <Section>
        <SectionHead
          title="Two pillars, one mandate team"
          support="Capital markets places the money. Advisory makes the company financeable before it is placed, and keeps it reportable afterwards."
        />
        <div
          style={{
            display: "grid",
            gap: 40,
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          }}
        >
          {[
            { pillar: PILLARS["capital-markets"], list: capital },
            { pillar: PILLARS.advisory, list: advisory },
          ].map(({ pillar, list }) => (
            <div key={pillar.path} className="rule-top-strong" style={{ paddingTop: 18 }}>
              <h3>{pillar.name}</h3>
              <p className="small" style={{ color: "var(--muted)", marginTop: 8 }}>
                {pillar.blurb}
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "22px 0 0" }}>
                {list.map((s) => (
                  <li key={s.slug} style={{ borderTop: "1px solid var(--line)", padding: "14px 0" }}>
                    <Link to={s.path} style={{ color: "var(--ink)", textDecoration: "none" }}>
                      <span style={{ fontWeight: 600 }}>{s.name}</span>
                      <span className="small" style={{ display: "block", color: "var(--muted)" }}>
                        {s.oneLine}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 20 }}>
                <MonoLink to={pillar.path}>{pillar.name} →</MonoLink>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* TRANSACTION RECORD */}
      <Section tone="dark">
        <SectionHead
          title="The transaction record"
          support="Every mandate is published as a tombstone: amount, structure, role, counterparty type and status. Where a client cannot be named, the structure still is."
        />
        <TombstoneGrid items={featured} empty="Featured tombstones" />
        <div style={{ marginTop: 40, display: "flex", gap: 24, flexWrap: "wrap" }}>
          <MonoLink to="/v2/work">All transactions →</MonoLink>
          <span className="mono">
            {ndaMandateCount === null
              ? "[NDA mandate count — TO BE SUPPLIED]"
              : `Plus ${ndaMandateCount} mandates under NDA`}
          </span>
        </div>
      </Section>

      {/* INDUSTRIES */}
      <Section>
        <SectionHead
          title="Where we are credible"
          support="Sector coverage is a claim about diligence, not a list. Each page carries its own thesis and the mandates behind it."
        />
        <div
          style={{
            display: "grid",
            gap: 0,
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          {INDUSTRIES.map((i) => (
            <Link
              key={i.slug}
              to={i.path}
              className="rule-top"
              style={{
                padding: "20px 0",
                textDecoration: "none",
                color: "var(--ink)",
                marginRight: 32,
              }}
            >
              <span style={{ fontWeight: 600 }}>{i.name}</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* INSIGHTS */}
      <Section tone="band">
        <SectionHead
          title="Insights"
          support="Written for the people who price risk. Each piece opens with the answer, then shows the working."
        />
        {insights.length === 0 ? (
          <ToBeSupplied label="Insight articles" />
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {insights.slice(0, 4).map((a) => (
              <li key={a.slug} className="rule-top" style={{ padding: "18px 0" }}>
                <Link to={`/v2/insights/${a.slug}`} style={{ color: "var(--ink)", textDecoration: "none" }}>
                  <span style={{ fontWeight: 600 }}>{a.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>

      {/* CONTACT */}
      <Section>
        <SectionHead
          title="Bring us a structure"
          support="Tell us the amount, the asset and the timetable. We will tell you whether it is financeable, and by whom."
        />
        <MonoLink to="/v2/contact">Start a conversation →</MonoLink>
        <LastReviewed date={null} />
      </Section>
    </V2Layout>
  );
};

export default V2Home;
