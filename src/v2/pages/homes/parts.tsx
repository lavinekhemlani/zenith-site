import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import { MonoLink, Section, SectionHead } from "@/v2/components/kit";
import { ADVISORY, CAPITAL, INDUSTRIES, OFFICES, PILLAR_LIST, STATS } from "./shared";

export const ink = "var(--ink)";
export const line = "1px solid var(--line)";
export const rule = "2px solid var(--ink)";

/* ---------- imagery ---------- */

export const IMG = {
  city: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2400&q=80",
  towers: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=80",
  harbour: "https://images.unsplash.com/photo-1444723121867-7a241cacace9?auto=format&fit=crop&w=2400&q=80",
  desk: "https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=2400&q=80",
  glass: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=2400&q=80",
  bridge: "https://images.unsplash.com/photo-1493397212122-2b85dda8106b?auto=format&fit=crop&w=2400&q=80",
  port: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=2400&q=80",
  atrium: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2400&q=80",
  skyline: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=2400&q=80",
  stair: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2400&q=80",
};

/* ---------- hero shell ---------- */

export function HeroMedia({
  src,
  alt,
  minHeight = "78vh",
  align = "flex-end",
  justify = "flex-start",
  overlay = "linear-gradient(90deg, rgba(255,255,255,0.86) 0%, rgba(255,255,255,0.35) 55%, rgba(255,255,255,0) 100%)",
  children,
  inner,
}: {
  src: string;
  alt: string;
  minHeight?: string;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  overlay?: string;
  children: ReactNode;
  inner?: CSSProperties;
}) {
  return (
    <section style={{ position: "relative", minHeight, display: "flex", overflow: "hidden" }}>
      <img
        src={src}
        alt={alt}
        loading="eager"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />
      <div style={{ position: "absolute", inset: 0, background: overlay }} />
      <div
        style={{
          position: "relative",
          width: "100%",
          display: "flex",
          alignItems: align,
          justifyContent: justify,
          ...inner,
        }}
      >
        <div className="container" style={{ width: "100%" }}>
          {children}
        </div>
      </div>
    </section>
  );
}

export function HeroCard({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        background: "var(--paper)",
        borderTop: "3px solid var(--ink)",
        padding: "clamp(26px,3vw,44px)",
        maxWidth: 560,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ---------- shared body sections ---------- */

export function StatBar({ compact }: { compact?: boolean }) {
  return (
    <div style={{ borderTop: rule, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px,1fr))" }}>
      {STATS.map(([v, l]) => (
        <div key={l} style={{ borderRight: line, padding: compact ? "20px 20px 22px 0" : "26px 24px 30px 0" }}>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: compact ? 34 : "clamp(32px,3.4vw,50px)",
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-0.03em",
            }}
          >
            {v}
          </p>
          <p className="mono" style={{ marginTop: 12 }}>{l}</p>
        </div>
      ))}
    </div>
  );
}

export function StatStrip() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(150px,1fr))",
        gap: 24,
        borderTop: line,
        paddingTop: 20,
        marginTop: 26,
      }}
    >
      {STATS.map(([v, l]) => (
        <div key={l}>
          <p style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 700, lineHeight: 1 }}>{v}</p>
          <p className="mono" style={{ marginTop: 8 }}>{l}</p>
        </div>
      ))}
    </div>
  );
}

export function ServiceRows() {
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

export function ServiceIndex() {
  return (
    <div className="svc-grid">
      {PILLAR_LIST.map(({ pillar, list }, pi) => (
        <section key={pillar.path} className="svc-col">
          <header className="svc-col-head">
            <span className="mono">{String(pi + 1).padStart(2, "0")} / {pillar.name === "Advisory" ? "ADV" : "CM"}</span>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(22px,2.2vw,30px)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                margin: "10px 0 6px",
              }}
            >
              {pillar.name}
            </h3>
            <p style={{ color: "var(--muted)", maxWidth: "42ch" }}>{pillar.blurb}</p>
          </header>

          <div>
            {list.map((s) => (
              <Link key={s.slug} to={s.path} className="svc-item">
                <span className="svc-item-name">{s.name}</span>
                <span className="svc-item-line">{s.oneLine}</span>
                <span className="svc-item-arrow" aria-hidden>→</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}


const IND_IMG: Record<string, string> = {
  "lending-and-fintech": "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&w=1200&q=80",
  "infrastructure-and-energy": "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80",
  "life-sciences-and-medtech": "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80",
  "real-assets-and-shipping": "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80",
  "asset-managers-and-funds": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
  "industrials-and-materials": "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80",
};

export function IndustryRow() {
  return (
    <div className="ind-grid">
      {INDUSTRIES.map((i) => (
        <Link key={i.slug} to={i.path} className="ind-tile">
          <img src={IND_IMG[i.slug]} alt={i.name} loading="lazy" />
          <span className="ind-scrim" />
          <h3>{i.name}</h3>
        </Link>
      ))}
    </div>
  );
}


export function ImageBand({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <section style={{ position: "relative", height: "46vh", minHeight: 300, overflow: "hidden", display: "flex", alignItems: "flex-end" }}>
      <img src={src} alt={alt} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 60%)" }} />
      <div className="container" style={{ position: "relative", paddingBottom: 28, width: "100%" }}>
        <p className="mono">{caption}</p>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <Section tone="band">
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

export function Body({ headTitle = "What we do", index }: { headTitle?: string; index?: boolean }) {
  return (
    <>
      <Section tone="band">
        <SectionHead title={headTitle} />
        {index ? <ServiceIndex /> : <ServiceRows />}
      </Section>
      <Section>
        <SectionHead title="Sectors" />
        <IndustryRow />
      </Section>
      <CTA />
    </>
  );
}

/* ---------- audiences ---------- */

export const AUDIENCES = [
  {
    kicker: "01 — Founders & operators",
    title: "For founders",
    line: "Growth capital and a finance function that survives diligence.",
    items: ["Growth-stage equity", "Debt advisory", "Office of the CFO"],
    to: "/v2/advisory",
    img: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=80",
    alt: "Founders in a working session",
  },
  {
    kicker: "02 — Funds & sponsors",
    title: "For funds",
    line: "Placement, co-investment and structures that clear an IC.",
    items: ["Fund placement", "Co-investment", "Transaction advisory"],
    to: "/v2/capital-markets",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
    alt: "Investment committee meeting",
  },
  {
    kicker: "03 — Financiers & fintechs",
    title: "For financiers",
    line: "Warehouse lines, credit structuring and institutional backing.",
    items: ["Private credit", "Structured finance", "Institutional capital"],
    to: "/v2/industries",
    img: "https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=1400&q=80",
    alt: "Financial data on screen",
  },
];

export function Audiences() {
  return (
    <div className="aud-grid">
      {AUDIENCES.map((a) => (
        <Link key={a.title} to={a.to} className="aud-card">
          <div className="aud-media">
            <img src={a.img} alt={a.alt} loading="lazy" />
            <span className="aud-num">{a.kicker}</span>
          </div>
          <h3>{a.title}</h3>
          <p className="small" style={{ color: "var(--muted)", marginTop: 10 }}>{a.line}</p>
          <ul className="aud-list">
            {a.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <span className="aud-cta">Enter →</span>
        </Link>
      ))}
    </div>
  );
}
