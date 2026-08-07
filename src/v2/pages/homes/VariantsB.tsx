import { MonoLink, Section, SectionHead } from "@/v2/components/kit";
import { Body, CTA, HeroCard, HeroMedia, IMG, ImageBand, IndustryRow, ServiceIndex, ServiceRows, StatBar, StatStrip, line, rule } from "./parts";
import { OFFICES, STATS } from "./shared";

/* ---------- 6. FULL BLEED — HALF PLATE ---------- */

export function Home6() {
  return (
    <>
      <section style={{ position: "relative", minHeight: "84vh", overflow: "hidden", display: "flex", alignItems: "stretch" }}>
        <img src={IMG.port} alt="Container port at dawn" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "relative", width: "100%", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px,1fr))" }}>
          <div style={{ background: "var(--paper)", display: "flex", alignItems: "center", padding: "clamp(32px,5vw,80px)" }}>
            <div>
              <p className="mono">Zenith · Capital markets</p>
              <h1 style={{ marginTop: 18, fontSize: "clamp(34px,4.2vw,58px)" }}>We place the money.</h1>
              <p className="lede" style={{ marginTop: 18 }}>Then we make it financeable.</p>
              <div style={{ marginTop: 28 }}><MonoLink to="/v2/contact">Discuss a mandate →</MonoLink></div>
            </div>
          </div>
          <div />
        </div>
      </section>
      <Section><StatBar /></Section>
      <Body />
    </>
  );
}

/* ---------- 7. FULL BLEED — BOTTOM BAR ---------- */

export function Home7() {
  return (
    <>
      <section style={{ position: "relative", minHeight: "88vh", overflow: "hidden", display: "flex", alignItems: "flex-end" }}>
        <img src={IMG.skyline} alt="City skyline" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 55%)" }} />
        <div style={{ position: "relative", width: "100%", background: "var(--paper)", borderTop: "3px solid var(--ink)" }}>
          <div className="container" style={{ padding: "34px 28px 38px" }}>
            <div style={{ display: "grid", gap: 32, gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", alignItems: "end" }}>
              <h1 style={{ fontSize: "clamp(30px,3.6vw,50px)", maxWidth: "14ch" }}>Capital raised against structure.</h1>
              <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(130px,1fr))" }}>
                {STATS.map(([v, l]) => (
                  <div key={l}>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 700, lineHeight: 1 }}>{v}</p>
                    <p className="mono" style={{ marginTop: 8 }}>{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Section><SectionHead title="What we do" /><ServiceIndex /></Section>
      <Section tone="band"><SectionHead title="Sectors" /><IndustryRow /></Section>
      <CTA />
    </>
  );
}

/* ---------- 8. FULL BLEED — DARK OVERLAY ---------- */

export function Home8() {
  return (
    <>
      <section style={{ position: "relative", minHeight: "90vh", overflow: "hidden", display: "flex", alignItems: "center" }}>
        <img src={IMG.atrium} alt="Corporate atrium" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(15,23,42,0.86) 0%, rgba(15,23,42,0.55) 60%, rgba(15,23,42,0.25) 100%)" }} />
        <div className="container" style={{ position: "relative", color: "#fff" }}>
          <p className="mono" style={{ color: "rgba(255,255,255,0.72)" }}>Capital markets · Advisory</p>
          <h1 style={{ marginTop: 18, fontSize: "clamp(36px,5.2vw,76px)", maxWidth: "13ch", lineHeight: 1.02, color: "#fff" }}>
            Precision in liquidity.
          </h1>
          <div style={{ marginTop: 34, display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(150px,1fr))", maxWidth: 780, borderTop: "1px solid rgba(255,255,255,0.28)", paddingTop: 22 }}>
            {STATS.map(([v, l]) => (
              <div key={l}>
                <p style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 700, lineHeight: 1, color: "#fff" }}>{v}</p>
                <p className="mono" style={{ marginTop: 8, color: "rgba(255,255,255,0.72)" }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Body headTitle="Two pillars" />
    </>
  );
}

/* ---------- 9. FULL BLEED — FRAMED ---------- */

export function Home9() {
  return (
    <>
      <section style={{ background: "var(--paper)", padding: "clamp(20px,3vw,44px)" }}>
        <div style={{ position: "relative", minHeight: "76vh", overflow: "hidden", display: "flex", alignItems: "flex-end" }}>
          <img src={IMG.stair} alt="Architectural staircase" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0) 58%)" }} />
          <div style={{ position: "relative", padding: "clamp(24px,3vw,48px)", maxWidth: 760 }}>
            <p className="mono">Est. mandate desk · {OFFICES.join(" · ")}</p>
            <h1 style={{ marginTop: 16, fontSize: "clamp(32px,4.4vw,60px)" }}>Financeable, then financed.</h1>
          </div>
        </div>
      </section>
      <Section><StatBar compact /></Section>
      <Section tone="band"><SectionHead title="Capabilities" /><ServiceRows /></Section>
      <Section><SectionHead title="Sectors" /><IndustryRow /></Section>
      <CTA />
    </>
  );
}

/* ---------- 10. FULL BLEED — OVERLAP CARD ---------- */

export function Home10() {
  return (
    <>
      <section style={{ position: "relative", minHeight: "70vh", overflow: "hidden" }}>
        <img src={IMG.bridge} alt="Bridge infrastructure" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 60%)" }} />
      </section>
      <div className="container" style={{ position: "relative", marginTop: "clamp(-120px,-8vw,-60px)" }}>
        <HeroCard style={{ maxWidth: 820, border: line, borderTop: "3px solid var(--ink)" }}>
          <p className="mono">Zenith</p>
          <h1 style={{ marginTop: 16, fontSize: "clamp(32px,4vw,54px)" }}>Structure. Capital. Certainty.</h1>
          <div style={{ marginTop: 26, display: "flex", gap: 26, flexWrap: "wrap" }}>
            <MonoLink to="/v2/work">Transaction record →</MonoLink>
            <MonoLink to="/v2/contact">Discuss a mandate →</MonoLink>
          </div>
          <StatStrip />
        </HeroCard>
      </div>
      <Section><SectionHead title="What we do" /><ServiceRows /></Section>
      <Section tone="band"><SectionHead title="Sectors" /><IndustryRow /></Section>
      <CTA />
    </>
  );
}
