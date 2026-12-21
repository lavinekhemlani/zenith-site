import { Link } from "react-router-dom";
import { MonoLink, Section } from "@/v2/components/kit";
import { FaqAccordion, FaqSchema, V2Page } from "@/v2/components/pagekit";
import { Closing, Head, Hero, JsonLd, PeopleGrid, WhereWeWorked, WorkGrid } from "@/v2/components/editorial";
import { IMG } from "./parts";
import platform from "@/content/platform.json";
import { insightsByDate } from "@/content";
import { tombstones } from "@/v2/data/content";
import { BUSINESSES, COMMUNITY, DIVISIONS } from "@/v2/data/taxonomy";
import { Gallery } from "@/v2/components/editorial";
import { divisionHeads, leaders, linkedinFor } from "@/v2/data/people";

const home = platform.home;
const BASE = "https://zenithglobal.io";

/** Editorial image per business; rendered in black and white. */
const BUSINESS_IMAGE: Record<string, string> = {
  "investment-banking": IMG.towers,
  "office-of-the-cfo": IMG.atrium,
  "investment-management": IMG.bridge,
  community: IMG.desk,
};

function firstSentence(text: string) {
  const parts = text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [text];
  const one = parts[0].trim();
  return one.length < 60 && parts[1] ? `${one} ${parts[1].trim()}` : one;
}

const fmtDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Headline with the single highlight from platform.json, as on the original site. */
function Headline() {
  const { headline, highlight } = home;
  if (!highlight || !headline.includes(highlight)) return <>{headline}</>;
  const [before, ...rest] = headline.split(highlight);
  return (
    <>
      {before}
      <em className="hl">{highlight}</em>
      {rest.join(highlight)}
    </>
  );
}

const ORG = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE}/#organization`,
  name: "Zenith Group",
  alternateName: "Zenith",
  url: BASE,
  logo: `${BASE}/favicon.png`,
  description: home.description,
  founder: [
    { "@type": "Person", name: "Lavine Hemlani", sameAs: linkedinFor("Lavine Hemlani") },
    { "@type": "Person", name: "Shreyas Manchanda", sameAs: linkedinFor("Shreyas Manchanda") },
  ],
  department: BUSINESSES.map((p) => ({ "@type": "Organization", name: `Zenith ${p.name}`, url: `${BASE}${p.path}` })),
  knowsAbout: [
    "M&A advisory",
    "credit placement",
    "fund placement",
    "project finance",
    "fractional CFO",
    "private credit",
    "LP liquidity and NAV financing",
    "GP financing",
  ],
};

/** Homepage: statement, proof, three businesses, Community and Impact, credit, work, people, insights. */
export default function PlatformHome() {
  const [featured, ...more] = insightsByDate().slice(0, 4);
  const heads = DIVISIONS.flatMap((d) => divisionHeads(d.heads));
  const founders = leaders(["Lavine Hemlani", "Shreyas Manchanda"]);
  const community = COMMUNITY as typeof COMMUNITY & { impact?: { title: string; body: string[] } };
  return (
    <V2Page title={home.title} description={home.description}>
      <FaqSchema faq={home.faq} />
      <JsonLd data={ORG} />

      <Hero home eyebrow="Zenith" title={<Headline />} lede={home.subline}>
        <p className="market-line">{home.marketLine}</p>
        <p style={{ marginTop: 36, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link className="btn btn-solid" to="/contact">
            Book a credit review
          </Link>
          <Link className="btn" to="/work">
            Case studies
          </Link>
        </p>
        {founders.length > 0 && (
          <p className="led-by">
            <span className="mono">Led by</span>{" "}
            {founders.map((f, i) => (
              <span key={f.name}>
                {i > 0 && " and "}
                <Link to="/firm/team">{f.name}</Link>
              </span>
            ))}
          </p>
        )}
      </Hero>

      <Section>
        <div className="facts">
          {home.proof.map(([value, label]) => (
            <div className="fact" key={label}>
              <p className="fact-value">{value}</p>
              <p className="fact-label">{label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="band">
        <Head title={home.pillarTitle} support={home.pillarSupport} />
        <div className="biz-grid three">
          {BUSINESSES.map((p, i) => (
            <Link key={p.slug} to={p.path} className="biz-tile">
              <div className="biz-media">
                <img src={BUSINESS_IMAGE[p.slug]} alt="" loading={i < 2 ? "eager" : "lazy"} />
              </div>
              <div className="biz-meta">
                <p className="mono">{String(i + 1).padStart(2, "0")}</p>
                <p className="mono">Explore →</p>
              </div>
              <h3>{p.name}</h3>
              <p>{p.blurb}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="dark">
        <Head title={community.name} action={<MonoLink to={community.path}>{community.name} →</MonoLink>} />
        <div className="cards two">
          <Link className="card" to={`${community.path}#nextgen`}>
            <p className="tag">NextGen</p>
            <h3 className="title">{community.lede}</h3>
            <p className="line">{community.blurb}</p>
          </Link>
          {community.impact && (
            <Link className="card" to={`${community.path}#impact`}>
              <p className="tag">{community.impact.title}</p>
              <h3 className="title">{community.impact.body[0]}</h3>
            </Link>
          )}
        </div>
      </Section>
      <Gallery />

      <Section>
        <Head title={home.doors.title} />
        <div className="cards">
          {home.doors.items.map((d) => (
            <div className="card door" key={d.title}>
              <p className="tag">{d.tag}</p>
              <h3 className="title">{d.title}</h3>
              <p className="line">{d.line}</p>
              <ul style={{ listStyle: "none", padding: 0, margin: "8px 0 0" }}>
                {d.links.map((l) => (
                  <li key={l.to} style={{ borderTop: "1px solid var(--rule)", padding: "10px 0" }}>
                    <Link className="mlink" to={l.to}>
                      {l.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <WhereWeWorked />

      <Section tone="dark">
        <Head title={home.traps.title} support={home.traps.support} />
        <div className="cards">
          {home.traps.items.map((t) => (
            <div className="card trap" key={t.title}>
              <p className="tag">{t.tag}</p>
              <h3 className="title">{t.title}</h3>
              <p className="line">{t.line}</p>
              <p style={{ marginTop: 4 }}>{t.fix}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 48 }}>
          <Link className="btn" to="/investment-banking/debt-placement">
            Credit Placement
          </Link>
        </p>
      </Section>

      <Section tone="band">
        <div className="two-col">
          <p className="mono">{home.score.eyebrow}</p>
          <div>
            <h2 style={{ fontSize: "clamp(30px, 3.4vw, 46px)", margin: 0, maxWidth: "22ch" }}>{home.score.title}</h2>
            <p className="lede" style={{ marginTop: 20, maxWidth: "56ch" }}>
              {home.score.body}
            </p>
            <p style={{ marginTop: 32 }}>
              <a className="btn btn-solid" href={home.score.href}>
                {home.score.cta}
              </a>
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <Head title="Selected transactions" action={<MonoLink to="/work">Case studies →</MonoLink>} />
        <WorkGrid items={tombstones} />
      </Section>

      <Section tone="band">
        <Head title="Division Heads" action={<MonoLink to="/firm/team">Team →</MonoLink>} />
        <PeopleGrid
          people={heads}
          bio="none"
          linkFor={(p) => DIVISIONS.find((d) => d.heads.includes(p.name) && divisionHeads(d.heads).includes(p))?.path}
        />
      </Section>

      {featured && (
        <Section>
          <Head title={home.insightsTitle} action={<MonoLink to="/insights">All insights →</MonoLink>} />
          <div className="insight-feature">
            <Link to={`/insights/${featured.slug}`} className="insight-card featured">
              <p className="mono">{fmtDate(featured.publishedAt)}</p>
              <h3>{featured.title}</h3>
              <p>{firstSentence(featured.answerBlock)}</p>
            </Link>
            <div className="insight-list">
              {more.map((x) => (
                <Link key={x.slug} to={`/insights/${x.slug}`} className="insight-card">
                  <p className="mono">{fmtDate(x.publishedAt)}</p>
                  <h3>{x.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </Section>
      )}

      <Section tone="band">
        <Head title="Questions" />
        <FaqAccordion faq={home.faq} />
      </Section>

      <Closing title={home.cta} body="Tell us where the business is today and what it needs next. We will say where Zenith can help." />
    </V2Page>
  );
}
