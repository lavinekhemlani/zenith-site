import { Link } from "react-router-dom";
import { MonoLink, Section, SectionHead } from "@/v2/components/kit";
import { ADVISORY, CAPITAL, INDUSTRIES, OFFICES, PILLAR_LIST, PILLARS, STATS } from "./shared";

const ink = "var(--ink)";
const line = "1px solid var(--line)";
const rule = "2px solid var(--ink)";

function ServiceRows() {
  return (
    <div style={{ display: "grid", gap: 40, gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))" }}>
      {PILLAR_LIST.map(({ pillar, list }) => (
        <div key={pillar.path} style={{ borderTop: rule, paddingTop: 18 }}>
          <h3>{pillar.name}</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: "18px 0 0" }}>
            {list.map((s) => (
              <li key={s.slug} style={{ borderTop: line, padding: "13px 0" }}>
                <Link to={s.path} style={{ color: ink, textDecoration: "none", fontWeight: 600 }}>{s.name}</Link>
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
        <Link key={i.slug} to={i.path} style={{ borderTop: line, padding: "18px 32px 18px 0", textDecoration: "none", color: ink, fontWeight: 600 }}>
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

/* ---------- 6. MONOLITH ---------- */

export function Home6() {
  return (
    <>
      <Section>
        <div style={{ padding: "clamp(40px,7vw,120px) 0" }}>
          <h1 style={{ fontSize: "clamp(46px,8.4vw,124px)", maxWidth: "12ch", lineHeight: 0.98 }}>Structure before story.</h1>
          <div style={{ marginTop: 48, display: "flex", gap: 28, flexWrap: "wrap" }}>
            <MonoLink to="/v2/capital-markets">Capital markets →</MonoLink>
            <MonoLink to="/v2/advisory">Advisory →</MonoLink>
          </div>
        </div>
      </Section>
      <Section tone="band">
        <div style={{ borderTop: rule, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px,1fr))" }}>
          {STATS.map(([v, l]) => (
            <div key={l} style={{ borderRight: line, padding: "24px 22px 26px 0" }}>
              <p className="stat-value" style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 700, lineHeight: 1 }}>{v}</p>
              <p className="mono" style={{ marginTop: 10 }}>{l}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section><SectionHead title="What we do" /><ServiceRows /></Section>
      <Section tone="band"><SectionHead title="Sectors" /><IndustryRow /></Section>
      <CTA />
    </>
  );
}

/* ---------- 7. TERMINAL ---------- */

export function Home7() {
  const all = [...CAPITAL, ...ADVISORY];
  return (
    <>
      <Section>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap", borderBottom: line, paddingBottom: 14 }}>
          <p className="mono">Zenith · Mandate desk</p>
          <p className="mono">{OFFICES.join(" / ")}</p>
        </div>
        <h1 style={{ marginTop: 36, fontSize: "clamp(32px,4vw,54px)", maxWidth: "18ch" }}>Debt and equity, priced on evidence.</h1>
      </Section>
      <Section>
        <table>
          <thead>
            <tr><th>Capability</th><th>Pillar</th><th>Detail</th></tr>
          </thead>
          <tbody>
            {all.map((s) => (
              <tr key={s.slug}>
                <td><Link to={s.path} style={{ color: ink, fontWeight: 600, textDecoration: "none" }}>{s.name}</Link></td>
                <td className="mono">{PILLARS[s.pillar].name}</td>
                <td className="small" style={{ color: "var(--muted)" }}>{s.oneLine}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
      <Section tone="band">
        <table>
          <thead><tr><th>Metric</th><th>Value</th></tr></thead>
          <tbody>{STATS.map(([v, l]) => (<tr key={l}><td>{l}</td><td className="num" style={{ fontWeight: 700 }}>{v}</td></tr>))}</tbody>
        </table>
      </Section>
      <Section><SectionHead title="Sectors" /><IndustryRow /></Section>
      <CTA />
    </>
  );
}

/* ---------- 8. SPLIT RULE ---------- */

export function Home8() {
  return (
    <>
      <Section>
        <div style={{ display: "grid", gap: 0, gridTemplateColumns: "repeat(auto-fit, minmax(320px,1fr))", borderTop: rule }}>
          <div style={{ borderRight: line, padding: "44px 44px 48px 0" }}>
            <p className="mono">Capital markets</p>
            <h1 style={{ marginTop: 18, fontSize: "clamp(32px,3.8vw,52px)" }}>We place the money.</h1>
            <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0" }}>
              {CAPITAL.map((s) => (<li key={s.slug} style={{ borderTop: line, padding: "12px 0" }}><Link to={s.path} style={{ color: ink, textDecoration: "none", fontWeight: 600 }}>{s.name}</Link></li>))}
            </ul>
          </div>
          <div style={{ padding: "44px 0 48px 44px" }}>
            <p className="mono">Advisory</p>
            <h1 style={{ marginTop: 18, fontSize: "clamp(32px,3.8vw,52px)" }}>We make it financeable.</h1>
            <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0" }}>
              {ADVISORY.map((s) => (<li key={s.slug} style={{ borderTop: line, padding: "12px 0" }}><Link to={s.path} style={{ color: ink, textDecoration: "none", fontWeight: 600 }}>{s.name}</Link></li>))}
            </ul>
          </div>
        </div>
      </Section>
      <Section tone="band">
        <div style={{ display: "grid", gap: 32, gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))" }}>
          {STATS.map(([v, l]) => (<div key={l}><p className="stat-value" style={{ fontFamily: "var(--font-display)", fontSize: 44, fontWeight: 700, lineHeight: 1 }}>{v}</p><p className="mono" style={{ marginTop: 10 }}>{l}</p></div>))}
        </div>
      </Section>
      <Section><SectionHead title="Sectors" /><IndustryRow /></Section>
      <CTA />
    </>
  );
}

/* ---------- 9. PLATE ---------- */

export function Home9() {
  return (
    <>
      <section className="band" style={{ padding: "clamp(32px,5vw,72px) 0" }}>
        <div className="container">
          <div style={{ background: "var(--paper)", border: line, borderTop: "4px solid var(--ink)", padding: "clamp(32px,4vw,64px)" }}>
            <p className="mono">Zenith · Est. mandate desk</p>
            <h1 style={{ marginTop: 22, fontSize: "clamp(36px,4.8vw,66px)", maxWidth: "15ch" }}>Capital. Structure. Execution.</h1>
            <div style={{ marginTop: 34, display: "flex", gap: 26, flexWrap: "wrap" }}>
              <MonoLink to="/v2/work">Transaction record →</MonoLink>
              <MonoLink to="/v2/contact">Discuss a mandate →</MonoLink>
            </div>
            <div style={{ marginTop: 44, borderTop: line, paddingTop: 26, display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(150px,1fr))" }}>
              {STATS.map(([v, l]) => (<div key={l}><p className="stat-value" style={{ fontFamily: "var(--font-display)", fontSize: 34, fontWeight: 700, lineHeight: 1 }}>{v}</p><p className="mono" style={{ marginTop: 8 }}>{l}</p></div>))}
            </div>
          </div>
        </div>
      </section>
      <Section><SectionHead title="Two pillars" /><ServiceRows /></Section>
      <Section tone="band"><SectionHead title="Sectors" /><IndustryRow /></Section>
      <CTA />
    </>
  );
}

/* ---------- 10. MARGIN NOTE ---------- */

export function Home10() {
  const rail = (label: string, body: React.ReactNode) => (
    <div style={{ display: "grid", gap: 28, gridTemplateColumns: "minmax(0,1fr)", borderTop: line, paddingTop: 20, marginBottom: 44 }}>
      <div className="mono">{label}</div>
      <div>{body}</div>
    </div>
  );
  return (
    <>
      <Section>
        <div style={{ display: "grid", gap: 48, gridTemplateColumns: "repeat(auto-fit, minmax(260px,1fr))" }}>
          <div style={{ maxWidth: 220 }}>
            <p className="mono">Zenith</p>
            <p className="mono" style={{ marginTop: 10 }}>{OFFICES.join(" · ")}</p>
          </div>
          <div style={{ gridColumn: "span 2", minWidth: 0 }}>
            <h1 style={{ fontSize: "clamp(36px,4.8vw,68px)" }}>Financeable, then financed.</h1>
            <p className="lede" style={{ marginTop: 22 }}>Debt and equity for private companies and funds.</p>
          </div>
        </div>
      </Section>
      <Section tone="band">
        {rail("01 — Scale", (
          <div style={{ display: "grid", gap: 28, gridTemplateColumns: "repeat(auto-fit, minmax(150px,1fr))" }}>
            {STATS.map(([v, l]) => (<div key={l}><p className="stat-value" style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 700, lineHeight: 1 }}>{v}</p><p className="mono" style={{ marginTop: 8 }}>{l}</p></div>))}
          </div>
        ))}
        {rail("02 — Capabilities", <ServiceRows />)}
        {rail("03 — Sectors", <IndustryRow />)}
      </Section>
      <CTA />
    </>
  );
}
