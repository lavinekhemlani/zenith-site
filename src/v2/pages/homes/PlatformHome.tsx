import { Link } from "react-router-dom";
import { MonoLink, Section, SectionHead } from "@/v2/components/kit";
import { CTASection, FaqList, FaqSchema, V2Page } from "@/v2/components/pagekit";
import { HeroMedia, IMG, StatBar } from "./parts";
import platform from "@/content/platform.json";
import { insightsByDate } from "@/content";
import { LogoMarquee } from "@/v2/components/LogoMarquee";
import { PillarRing } from "@/v2/components/PillarRing";
import { MeetMapCompact } from "@/v2/components/MeetMap";

const home = platform.home;
const community = platform.pillars.find((p) => p.slug === "community");
const where = platform.pillars.find((p) => p.slug === "community")!.story!.where;
const photo = platform.pillars.find((p) => p.slug === "community")!.story!.photo;
const proof = platform.pillars.find((p) => p.slug === "community")!.story!.impact.proof;

/** Headline with the single marker highlight, driven by platform.json. */
function Headline() {
  const { headline, highlight } = home;
  if (!highlight || !headline.includes(highlight)) {
    // Three short beats, one per line on desktop (Lavine, 21 Dec 2026).
    const beats = headline.match(/[^.]+\.(\s|$)/g) ?? [headline];
    return (
      <>
        {beats.map((b) => (
          <span key={b} className="hero-beat">
            {b.trim()}{" "}
          </span>
        ))}
      </>
    );
  }
  const [before, ...rest] = headline.split(highlight);
  return (
    <>
      {before}
      <mark className="hl">{highlight}</mark>
      {rest.join(highlight)}
    </>
  );
}

/** Opening of the answer block: one sentence, or two when the first is very short. */
function firstSentence(text: string) {
  const parts = text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [text];
  const one = parts[0].trim();
  return one.length < 60 && parts[1] ? `${one} ${parts[1].trim()}` : one;
}

/** Promoted homepage: three pillars, with Community as its own band. All copy lives in platform.json. */
export default function PlatformHome() {
  const featured = insightsByDate().slice(0, 3);
  return (
    <V2Page title={home.title} description={home.description}>
      <FaqSchema faq={home.faq} />
      <HeroMedia
        src={IMG.harbour}
        alt="Harbour skyline at dusk"
        minHeight="86vh"
        overlay="linear-gradient(0deg, rgba(255,255,255,0.95) 8%, rgba(255,255,255,0.6) 42%, rgba(255,255,255,0.12) 100%)"
      >
        <div style={{ paddingBottom: 56, maxWidth: 980 }}>
          <h1 style={{ marginTop: 0, fontSize: "clamp(40px,5.2vw,76px)", lineHeight: 1.02 }}>
            <Headline />
          </h1>
          <p className="lede" style={{ marginTop: 26, maxWidth: "52ch" }}>{home.subline}</p>
          <div style={{ marginTop: 30, display: "flex", gap: 28, flexWrap: "wrap" }}>
            <MonoLink to="/contact">Start a conversation →</MonoLink>
            <MonoLink to="/work">Case studies →</MonoLink>
          </div>
        </div>
      </HeroMedia>

      <LogoMarquee />

      <section className="section dark proof-section">
        <div className="container">
          <StatBar />
          {/* ICONIQ move 3 (Lavine, 21 Dec 2026): date the stats. */}
          <p className="proof-asof">As of December 2026.</p>
        </div>
      </section>

      <Section>
        <SectionHead title={home.pillarTitle} />
        <PillarRing pillars={platform.pillars.filter((p) => p.slug !== "community")} />
      </Section>

      {/* Community and Impact: two separate sections, not pillars (Lavine, 21 Dec 2026).
          Visual-led rows (Lavine, 21 Dec 2026: "Photos or diagram this looks too word heavy"): text on one side,
          the meetup map / the 100K proof tile on the other. Same words as before; the tile reuses the Community
          page's impact proof (pillars.community.story.impact.proof), so no new claims. */}
      <Section>
        <div className="home-rows">
          {community && (
            <Link to={community.path} className="home-row">
              <div className="home-row-text">
                <p className="mono">{home.community.label}</p>
                <h3>{home.community.name}</h3>
                <p className="home-row-line">{community.blurb}</p>
                <p className="mono home-row-cta">Explore →</p>
              </div>
              {/* The real NextGen lunch photo once it exists (21 Dec 2026); the map until then. */}
              {photo.src ? (
                <div className="home-row-visual home-row-photo">
                  <img src={photo.src} alt={photo.alt} loading="lazy" width={960} height={740} />
                </div>
              ) : (
                <div className="home-row-visual home-row-map">
                  <MeetMapCompact cities={where.cities} legend={where.legend} />
                </div>
              )}
            </Link>
          )}

          {/* Impact: one short line, Iconiq-style partnering (Lavine, 21 Dec 2026: "dont talk so much about billion in credit", "just impact", "partnering like iconiq"). */}
          <Link to="/community#impact" className="home-row">
            <div className="home-row-text">
              <p className="mono">{home.impact.label}</p>
              <h3>{home.impact.name}</h3>
              <p className="home-row-line">{home.impact.line}</p>
              <p className="mono home-row-cta">Explore →</p>
            </div>
            {/* Three causes, one panel each (Lavine, 21 Dec 2026: "partnering with family offices ... to create impact in
                healthcare, education, energy"; the old single ink tile "needs better"). Only Education carries a number,
                the existing Xccelerate proof; Healthcare and Energy carry Lavine's own lines (21 Dec 2026), no numbers. */}
            <div className="home-row-visual home-row-impact">
              <div className="impact-panel is-ink">
                <ImpactIcon kind="education" />
                <div className="impact-proof">
                  <span className="impact-num">{proof.num}</span>
                  <span className="impact-num-label">{proof.numLabel}</span>
                  <span className="impact-src">{proof.name}</span>
                </div>
                <p className="mono impact-label">Education</p>
              </div>
              <div className="impact-panel">
                <ImpactIcon kind="healthcare" />
                <p className="impact-line">Securing funding for healthcare providers</p>
                <p className="mono impact-label">Healthcare</p>
              </div>
              <div className="impact-panel">
                <ImpactIcon kind="energy" />
                <p className="impact-line">Capital for affordable energy</p>
                <p className="mono impact-label">Energy</p>
              </div>
            </div>
          </Link>
        </div>
      </Section>

      {featured.length > 0 && (
        <Section>
          <SectionHead title={home.insightsTitle} />
          <div className="featured-insight-grid">
            {featured.map((x) => (
              <Link key={x.slug} to={`/insights/${x.slug}`} className="insight-platform-card">
                <p className="mono">Insight</p>
                <h3>{x.title}</h3>
                <p className="small" style={{ color: "var(--muted)" }}>{firstSentence(x.answerBlock)}</p>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <MonoLink to="/insights">All insights →</MonoLink>
          </div>
        </Section>
      )}

      <Section tone="band">
        <SectionHead title="Questions" />
        <FaqList faq={home.faq} />
      </Section>

      <CTASection
        title={home.cta}
        body="Tell us where the business is today and what it needs next. We will say where Zenith can help."
      />
    </V2Page>
  );
}

/* Monoline cause icons for the home Impact row: 1.25px strokes at any size, no fills. */
function ImpactIcon({ kind }: { kind: "education" | "healthcare" | "energy" }) {
  const rays = [180, 150, 120, 90, 60, 30, 0].map((a) => {
    const r = (a * Math.PI) / 180;
    const c = Math.cos(r), s = Math.sin(r);
    return `M${(24 + 13 * c).toFixed(2)} ${(31 - 13 * s).toFixed(2)}L${(24 + 17 * c).toFixed(2)} ${(31 - 17 * s).toFixed(2)}`;
  });
  return (
    <svg className="impact-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {kind === "education" && (
        <>
          <path d="M24 10 44 18 24 26 4 18Z" />
          <path d="M12 21.4v8.1c0 2.6 5.4 5 12 5s12-2.4 12-5v-8.1" />
          <path d="M44 18v11" />
          <circle cx="44" cy="30.5" r="1.5" />
        </>
      )}
      {kind === "healthcare" && (
        <>
          <path d="M24 39.5S8 30.6 8 19.6A8 8 0 0 1 24 15a8 8 0 0 1 16 4.6c0 11-16 19.9-16 19.9Z" />
          <path d="M12 25h7l2.5-5 5 10 2.5-5h7" />
        </>
      )}
      {kind === "energy" && (
        <>
          <path d="M14 31a10 10 0 0 1 20 0" />
          <path d="M5 31h38" />
          {rays.map((d) => <path key={d} d={d} />)}
          <path d="M12 37h24" />
          <path d="M18 42h12" />
        </>
      )}
    </svg>
  );
}
