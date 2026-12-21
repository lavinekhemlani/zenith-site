import { Link } from "react-router-dom";
import { MonoLink, Section } from "@/v2/components/kit";
import { FaqAccordion, FaqSchema, V2Page } from "@/v2/components/pagekit";
import { Closing, Head, Hero, JsonLd, PeopleGrid, WhereWeWorked, WorkGrid } from "@/v2/components/editorial";
import { IMG } from "./parts";
import platform from "@/content/platform.json";
import { insightsByDate } from "@/content";
import { tombstones } from "@/v2/data/content";
import { DIVISIONS } from "@/v2/data/taxonomy";
import { divisionHeads, linkedinFor } from "@/v2/data/people";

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
  department: platform.pillars.map((p) => ({ "@type": "Organization", name: `Zenith ${p.name}`, url: `${BASE}${p.path}` })),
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

/** Homepage: one statement, four businesses, proof, people, work, insights. */
export default function PlatformHome() {
  const featured = insightsByDate().slice(0, 3);
  const heads = DIVISIONS.flatMap((d) => divisionHeads(d.heads));
  return (
    <V2Page title={home.title} description={home.description}>
      <FaqSchema faq={home.faq} />
      <JsonLd data={ORG} />

      <Hero home eyebrow="Zenith" title={home.headline} lede={home.subline}>
        <p style={{ marginTop: 36, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link className="btn btn-solid" to="/contact">
            Book a credit review
          </Link>
          <a className="btn" href={home.score.href}>
            Take the readiness score
          </a>
        </p>
      </Hero>

      <Section>
        <Head eyebrow="Who we work with" title={home.doors.title} />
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

      <Section>
        <Head eyebrow="Our businesses" title={home.pillarTitle} support={home.pillarSupport} />
        <div className="biz-grid">
          {platform.pillars.map((p, i) => (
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
        <Head eyebrow="Credit" title={home.traps.title} support={home.traps.support} />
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
            How we run a credit process
          </Link>
        </p>
      </Section>

      <Section tone="band">
        <Head eyebrow="Track record" title="Selected facts." />
        <div className="facts">
          {home.proof.map(([value, label]) => (
            <div className="fact" key={label}>
              <p className="fact-value">{value}</p>
              <p className="fact-label">{label}</p>
            </div>
          ))}
        </div>
      </Section>

      <WhereWeWorked />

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
        <Head
          eyebrow="Selected work"
          title="The mandates are confidential. The work is not."
          support="Anonymised where the client requires it."
          action={<MonoLink to="/work">All case studies →</MonoLink>}
        />
        <WorkGrid items={tombstones} />
      </Section>

      <Section tone="band">
        <Head
          eyebrow="Division heads"
          title="Six industry divisions, each led by its own heads."
          action={<MonoLink to="/firm/team">Meet our people →</MonoLink>}
        />
        <PeopleGrid
          people={heads}
          bio="none"
          linkFor={(p) => DIVISIONS.find((d) => d.heads.includes(p.name) && divisionHeads(d.heads).includes(p))?.path}
        />
      </Section>

      {featured.length > 0 && (
        <Section>
          <Head eyebrow="Insights" title={home.insightsTitle} action={<MonoLink to="/insights">All insights →</MonoLink>} />
          <div className="insight-grid">
            {featured.map((x) => (
              <Link key={x.slug} to={`/insights/${x.slug}`} className="insight-card">
                <p className="mono">Insight</p>
                <h3>{x.title}</h3>
                <p>{firstSentence(x.answerBlock)}</p>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <Section tone="band">
        <Head eyebrow="Questions" title="About Zenith." />
        <FaqAccordion faq={home.faq} />
      </Section>

      <Closing title={home.cta} />
    </V2Page>
  );
}
