import { MonoLink, Section, SectionHead } from "@/v2/components/kit";
import { Audiences, Body, CTA, HeroCard, HeroMedia, IMG, ImageBand, IndustryRow, ServiceIndex, ServiceRows, StatBar, StatStrip, line, rule } from "./parts";
import { OFFICES } from "./shared";

/* ---------- 1. FULL BLEED — CLASSIC ---------- */

export function Home1() {
  return (
    <>
      <HeroMedia src={IMG.city} alt="Financial district at night" minHeight="80vh">
        <HeroCard>
          <p className="mono">Capital markets · Advisory</p>
          <h1 style={{ marginTop: 16, fontSize: "clamp(32px,4vw,54px)" }}>Private capital. Public discipline.</h1>
          <div style={{ marginTop: 26 }}><MonoLink to="/v2/contact">Discuss a mandate →</MonoLink></div>
        </HeroCard>
      </HeroMedia>
      <Section><StatBar /></Section>
      <Body headTitle="Two pillars" />
    </>
  );
}

/* ---------- 2. FULL BLEED — CENTRED PLATE ---------- */

export function Home2() {
  return (
    <>
      <HeroMedia
        src={IMG.towers}
        alt="Corporate towers from below"
        minHeight="86vh"
        align="center"
        justify="center"
        overlay="linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.75) 100%)"
      >
        <HeroCard style={{ maxWidth: 680, margin: "0 auto", textAlign: "center", borderTop: "3px solid var(--ink)" }}>
          <p className="mono">Zenith</p>
          <h1 style={{ marginTop: 18, fontSize: "clamp(34px,4.4vw,60px)" }}>Capital. Structure. Execution.</h1>
          <div style={{ marginTop: 26, display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
            <MonoLink to="/v2/capital-markets">Capital markets →</MonoLink>
            <MonoLink to="/v2/advisory">Advisory →</MonoLink>
          </div>
        </HeroCard>
      </HeroMedia>
      <Section><StatBar /></Section>
      <Body />
    </>
  );
}

/* ---------- 3. FULL BLEED — TYPE ON IMAGE ---------- */

export function Home3() {
  return (
    <>
      <HeroMedia
        src={IMG.harbour}
        alt="Harbour skyline at dusk"
        minHeight="88vh"
        overlay="linear-gradient(0deg, rgba(255,255,255,0.94) 6%, rgba(255,255,255,0.55) 40%, rgba(255,255,255,0.1) 100%)"
      >
        <div style={{ paddingBottom: 56, maxWidth: 900 }}>
          <p className="mono">Hong Kong · Dubai · New York</p>
          <h1 style={{ marginTop: 18, fontSize: "clamp(38px,6vw,86px)", lineHeight: 1 }}>We arrange financeable transactions.</h1>
          <div style={{ marginTop: 30 }}><MonoLink to="/v2/work">Transaction record →</MonoLink></div>
        </div>
      </HeroMedia>
      <Section><StatBar /></Section>
      <Section tone="band">
        <SectionHead title="Who we work for" support="Three mandates, one desk." />
        <Audiences />
      </Section>
      <Section><SectionHead title="What we do" /><ServiceIndex /></Section>
      <Section tone="band"><SectionHead title="Sectors" /><IndustryRow /></Section>
      <CTA />

    </>
  );
}

/* ---------- 4. FULL BLEED — RIGHT CARD ---------- */

export function Home4() {
  return (
    <>
      <HeroMedia
        src={IMG.desk}
        alt="Trading desk"
        minHeight="82vh"
        justify="flex-end"
        align="center"
        overlay="linear-gradient(270deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.3) 60%, rgba(255,255,255,0) 100%)"
      >
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <HeroCard style={{ maxWidth: 500 }}>
            <p className="mono">Mandate desk</p>
            <h1 style={{ marginTop: 16, fontSize: "clamp(30px,3.6vw,48px)" }}>Debt and equity, priced on evidence.</h1>
            <StatStrip />
          </HeroCard>
        </div>
      </HeroMedia>
      <Section><SectionHead title="What we do" /><ServiceRows /></Section>
      <ImageBand src={IMG.bridge} alt="Infrastructure bridge" caption="Project finance · Infrastructure" />
      <Section><SectionHead title="Sectors" /><IndustryRow /></Section>
      <CTA />
    </>
  );
}

/* ---------- 5. FULL BLEED — CARD WITH STATS ---------- */

export function Home5() {
  return (
    <>
      <HeroMedia src={IMG.glass} alt="Glass facade" minHeight="90vh">
        <HeroCard style={{ maxWidth: 720 }}>
          <h1 style={{ fontSize: "clamp(32px,4vw,54px)", maxWidth: "16ch" }}>Structure before story.</h1>
          <p className="lede" style={{ marginTop: 18 }}>Debt, private credit, project finance and fund placement.</p>
          <StatStrip />
        </HeroCard>
      </HeroMedia>
      <Section><SectionHead title="Capabilities" /><ServiceIndex /></Section>
      <Section tone="band"><SectionHead title="Sectors" /><IndustryRow /></Section>
      <CTA />
    </>
  );
}
