import { Link } from "react-router-dom";
import { MonoLink, Section, SectionHead } from "@/v2/components/kit";
import { ADVISORY, CAPITAL, INDUSTRIES, OFFICES, PILLAR_LIST, PILLARS, STATS } from "./shared";

const ink = "var(--ink)";
const line = "1px solid var(--line)";
const rule = "2px solid var(--ink)";

/* ---------- shared small pieces ---------- */

function ServiceRows() {
  return (
    <div style={{ display: "grid", gap: 40, gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))" }}>
      {PILLAR_LIST.map(({ pillar, list }) => (
        <div key={pillar.path} style={{ borderTop: rule, paddingTop: 18 }}>
          <h3>{pillar.name}</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: "18px 0 0" }}>
            {list.map((s) => (
              <li key={s.slug} style={{ borderTop: line, padding: "13px 0" }}>
                <Link to={s.path} style={{ color: ink, textDecoration: "none", fontWeight: 600 }}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function IndustryRow() {
  return (
    <div style={{ display: "grid", gap: 0, gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))" }}>
      {INDUSTRIES.map((i) => (
        <Link
          key={i.slug}
          to={i.path}
          style={{ borderTop: line, padding: "18px 32px 18px 0", textDecoration: "none", color: ink, fontWeight: 600 }}
        >
          {i.name}
        </Link>
      ))}
    </div>
  );
}

function CTA() {
  return (
    <Section tone="dark">
      <div style={{ display: "grid", gap: 32, gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", alignItems: "end" }}>
        <h2>Bring us a structure.</h2>
        <div>
          <MonoLink to="/v2/contact">Start a conversation →</MonoLink>
          <p className="mono" style={{ marginTop: 16 }}>{OFFICES.join(" · ")}</p>
        </div>
      </div>
    </Section>
  );
}

/* ---------- 1. STAT WALL ---------- */

export function Home1() {
  return (
    <>
      <Section>
        <p className="mono">Capital markets · Advisory</p>
        <h1 style={{ marginTop: 22, maxWidth: "14ch" }}>Capital. Structure. Execution.</h1>
        <p className="lede" style={{ marginTop: 24 }}>Debt and equity for private companies and funds.</p>
      </Section>
      <Section>
        <div style={{ borderTop: rule, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))" }}>
          {STATS.map(([v, l]) => (
            <div key={l} style={{ borderRight: line, padding: "28px 24px 32px 0" }}>
              <p className="stat-value" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(38px,5vw,68px)", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.03em" }}>{v}</p>
              <p className="mono" style={{ marginTop: 14 }}>{l}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="band"><SectionHead title="What we do" /><ServiceRows /></Section>
      <Section><SectionHead title="Where we are credible" /><IndustryRow /></Section>
      <CTA />
    </>
  );
}

/* ---------- 2. LEDGER ---------- */

export function Home2() {
  return (
    <>
      <Section>
        <div style={{ borderTop: rule, display: "grid", gap: 0, gridTemplateColumns: "repeat(auto-fit, minmax(320px,1fr))" }}>
          <div style={{ padding: "36px 40px 40px 0", borderRight: line }}>
            <p className="mono">Zenith</p>
            <h1 style={{ marginTop: 20, fontSize: "clamp(36px,4.6vw,62px)" }}>We arrange financeable transactions.</h1>
            <div style={{ marginTop: 30 }}><MonoLink to="/v2/work">Transaction record →</MonoLink></div>
          </div>
          <div style={{ padding: "36px 0 40px 40px" }}>
            {[...CAPITAL, ...ADVISORY].map((s) => (
              <Link key={s.slug} to={s.path} style={{ display: "flex", justifyContent: "space-between", gap: 20, borderBottom: line, padding: "11px 0", textDecoration: "none", color: ink }}>
                <span style={{ fontWeight: 600 }}>{s.name}</span>
                <span className="mono">{s.pillar === "advisory" ? "ADV" : "CM"}</span>
              </Link>
            ))}
          </div>
        </div>
      </Section>
      <Section tone="band">
        <div style={{ display: "grid", gap: 32, gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))" }}>
          {STATS.map(([v, l]) => (
            <div key={l}>
              <p className="stat-value" style={{ fontFamily: "var(--font-display)", fontSize: 44, fontWeight: 700, lineHeight: 1 }}>{v}</p>
              <p className="mono" style={{ marginTop: 10 }}>{l}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section><SectionHead title="Sectors" /><IndustryRow /></Section>
      <CTA />
    </>
  );
}

/* ---------- 3. FULL BLEED ---------- */

export function Home3() {
  return (
    <>
      <section className="hero-media" style={{ minHeight: "72vh" }}>
        <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2400&q=80" alt="Global capital network at night" />
        <div className="hero-inner">
          <div className="container">
            <div className="hero-card" style={{ maxWidth: 560 }}>
              <p className="mono">Capital markets · Advisory</p>
              <h1 style={{ marginTop: 16, fontSize: "clamp(32px,4vw,54px)" }}>Private capital. Public discipline.</h1>
              <div style={{ marginTop: 26 }}><MonoLink to="/v2/contact">Discuss a mandate →</MonoLink></div>
            </div>
          </div>
        </div>
      </section>
      <Section>
        <div style={{ borderTop: rule, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px,1fr))" }}>
          {STATS.map(([v, l]) => (
            <div key={l} style={{ borderRight: line, padding: "22px 20px 24px 0" }}>
              <p className="stat-value" style={{ fontFamily: "var(--font-display)", fontSize: 38, fontWeight: 700, lineHeight: 1 }}>{v}</p>
              <p className="mono" style={{ marginTop: 10 }}>{l}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="band"><SectionHead title="Two pillars" /><ServiceRows /></Section>
      <Section><SectionHead title="Sectors" /><IndustryRow /></Section>
      <CTA />
    </>
  );
}

/* ---------- 4. INDEX ---------- */

export function Home4() {
  const all = [...CAPITAL, ...ADVISORY];
  return (
    <>
      <Section>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
          <p className="mono">Index — 2026</p>
          <p className="mono">{OFFICES.join(" / ")}</p>
        </div>
        <h1 style={{ marginTop: 40, maxWidth: "16ch" }}>Everything we do, listed.</h1>
      </Section>
      <Section>
        <div style={{ borderTop: rule }}>
          {all.map((s, n) => (
            <Link key={s.slug} to={s.path} style={{ display: "grid", gridTemplateColumns: "72px 1fr auto", gap: 20, alignItems: "baseline", borderBottom: line, padding: "20px 0", textDecoration: "none", color: ink }}>
              <span className="mono">{String(n + 1).padStart(2, "0")}</span>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px,2.4vw,34px)", fontWeight: 700, letterSpacing: "-0.02em" }}>{s.name}</span>
              <span className="mono">{PILLARS[s.pillar].name}</span>
            </Link>
          ))}
        </div>
      </Section>
      <Section tone="band">
        <div style={{ display: "grid", gap: 32, gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))" }}>
          {STATS.map(([v, l]) => (
            <div key={l}><p className="stat-value" style={{ fontFamily: "var(--font-display)", fontSize: 42, fontWeight: 700 }}>{v}</p><p className="mono" style={{ marginTop: 8 }}>{l}</p></div>
          ))}
        </div>
      </Section>
      <Section><SectionHead title="Sectors" /><IndustryRow /></Section>
      <CTA />
    </>
  );
}

/* ---------- 5. BROADSHEET ---------- */

export function Home5() {
  return (
    <>
      <Section>
        <div style={{ borderTop: "4px solid var(--ink)", borderBottom: rule, padding: "18px 0", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(34px,6vw,72px)", fontWeight: 700, letterSpacing: "0.06em", margin: "0 auto" }}>ZENITH</p>
          <p className="mono" style={{ marginTop: 10 }}>Capital markets and advisory · {OFFICES.join(" · ")}</p>
        </div>
        <div style={{ display: "grid", gap: 40, gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", marginTop: 44 }}>
          <div style={{ gridColumn: "span 2", minWidth: 0 }}>
            <h1 style={{ fontSize: "clamp(34px,4.4vw,58px)" }}>Capital raised against structure.</h1>
            <p className="lede" style={{ marginTop: 20 }}>Debt, private credit, project finance and fund placement.</p>
          </div>
          <div style={{ borderLeft: line, paddingLeft: 28 }}>
            {STATS.map(([v, l]) => (
              <div key={l} style={{ borderBottom: line, padding: "12px 0" }}>
                <p className="stat-value" style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 700, lineHeight: 1 }}>{v}</p>
                <p className="mono" style={{ marginTop: 6 }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section tone="band"><SectionHead title="Capabilities" /><ServiceRows /></Section>
      <Section><SectionHead title="Sectors" /><IndustryRow /></Section>
      <CTA />
    </>
  );
}
