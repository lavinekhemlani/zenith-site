import { useParams, Navigate, useLocation } from "react-router-dom";
import nextgenEvents from "@/content/nextgen-events.json";
import { PILLARS, SERVICES, DIVISIONS } from "@/v2/data/taxonomy";
import { MonoLink, Section } from "@/v2/components/kit";
import { V2Page, FaqAccordion, FaqSchema } from "@/v2/components/pagekit";
import { Closing, Gallery, Head, Hero, IndexRows, PeopleGrid, WhereWeWorked, WorkGrid } from "@/v2/components/editorial";
import type { PillarSlug } from "@/v2/data/types";
import { tombstones } from "@/v2/data/content";
import { divisionHeads, leaders, pillarLeads } from "@/v2/data/people";
import platform from "@/content/platform.json";

type Pillar = (typeof platform.pillars)[number] & {
  leads?: string[];
  leadCoverage?: string;
  metaTitle?: string;
  metaDescription?: string;
  pricing?: string;
  examples?: { title: string; body: string }[];
  acquisitions?: { title: string; body: string };
  chapters?: { city: string }[];
};

/** "Zenith is not currently running a fund..." is kept visible as a note, not buried in prose. */
const isNotice = (p: string) => /not currently running a fund/i.test(p);

export default function PillarPage({ pillar }: { pillar: PillarSlug }) {
  const meta = PILLARS[pillar];
  const copy = platform.pillars.find((p) => p.slug === pillar) as Pillar;
  if (pillar === "community") return <NextGenPage copy={copy} />;

  const services = SERVICES.filter((s) => s.pillar === pillar);
  const work = tombstones.filter((t) => t.service.some((s) => services.some((x) => x.slug === s)));
  // First sentence reads as the statement; the remainder of that paragraph follows as body text.
  const [first, ...rest0] = copy.body;
  const [lead, ...leadRest] = first.split(/(?<=\.)\s+(?=[A-Z])/);
  const rest = [...(leadRest.length ? [leadRest.join(" ")] : []), ...rest0];
  const notice = rest.find(isNotice);
  const prose = rest.filter((p) => !isNotice(p));
  const isIB = pillar === "investment-banking";
  const heads = isIB ? DIVISIONS.flatMap((d) => divisionHeads(d.heads)) : pillarLeads(copy.leads, copy.leadCoverage);

  return (
    <V2Page title={copy.metaTitle ?? `${meta.name} | Zenith`} description={copy.metaDescription ?? copy.lede}>
      <FaqSchema faq={copy.faq} />
      <Hero eyebrow="Our businesses" title={meta.name} lede={copy.lede} />

      <Section>
        <div className="two-col">
          <p className="mono">Overview</p>
          <div>
            <p className="statement">{lead}</p>
            {prose.map((p) => (
              <p className="lede" style={{ marginTop: 28, maxWidth: "60ch" }} key={p}>
                {p}
              </p>
            ))}
            {notice && (
              <p className="note" style={{ marginTop: 36 }}>
                {notice}
              </p>
            )}
            {copy.pricing && (
              <div className="note" style={{ marginTop: 36 }}>
                <p style={{ color: "var(--ink)" }}>{copy.pricing}</p>
                <p style={{ marginTop: 14 }}>
                  <MonoLink to="/contact">Discuss a mandate →</MonoLink>
                </p>
              </div>
            )}
          </div>
        </div>
      </Section>

      <WhereWeWorked slim />

      {heads.length > 0 && (
        <Section tone="band">
          <Head
            eyebrow={isIB ? "Division heads" : "Leadership"}
            title={isIB ? "Led by sector specialists." : heads.length === 1 ? `Led by ${heads[0].name}` : "Leadership"}
            action={<MonoLink to="/firm/team">All of our people →</MonoLink>}
          />
          <div className="lead-heads">
            <PeopleGrid
              people={heads}
              bio="none"
              linkFor={isIB ? (p) => DIVISIONS.find((d) => d.heads.includes(p.name) && divisionHeads(d.heads).includes(p))?.path : undefined}
            />
          </div>
        </Section>
      )}

      {services.length > 0 && (
        <Section>
          <Head eyebrow="Services" title="What we do." support={meta.blurb} />
          <IndexRows items={services.map((s) => ({ to: s.path, name: s.name, detail: s.oneLine }))} />
        </Section>
      )}

      {copy.examples && (
        <Section tone="band">
          <Head eyebrow="Client contexts" title="Selected client contexts." />
          <div className="work-grid">
            {copy.examples.map((e) => (
              <article className="work-card" key={e.title}>
                <p className="mono">{e.title}</p>
                <h3>{e.body}</h3>
              </article>
            ))}
          </div>
        </Section>
      )}

      {copy.acquisitions && (
        <Section tone="band">
          <div className="two-col">
            <p className="mono">{copy.acquisitions.title}</p>
            <p className="statement">{copy.acquisitions.body}</p>
          </div>
        </Section>
      )}

      {isIB && (
        <Section tone="band">
          <Head eyebrow="Industries" title="Six industry divisions." />
          <IndexRows items={DIVISIONS.map((d) => ({ to: d.path, name: d.name, detail: d.lede }))} />
        </Section>
      )}

      {work.length > 0 && (
        <Section>
          <Head eyebrow="Selected work" title="Recent mandates." action={<MonoLink to="/work">All case studies →</MonoLink>} />
          <WorkGrid items={work.slice(0, 6)} />
        </Section>
      )}

      <Section tone="band">
        <Head eyebrow="Questions" title="Questions we are asked." />
        <FaqAccordion faq={copy.faq} />
      </Section>
      <Closing label={isIB ? "Discuss a mandate" : undefined} />
    </V2Page>
  );
}

/**
 * Upcoming NextGen gatherings, from src/content/nextgen-events.json:
 * [{ "date": "2027-02-12", "city": "Dubai", "label": "Thursday 12 February, Dubai" }].
 * The "Next gathering" line shows only when a future date is listed.
 */
type NextGenEvent = { date: string; city: string; label?: string };
const NEXT_EVENTS = nextgenEvents as NextGenEvent[];

function nextGathering(): NextGenEvent | undefined {
  const today = new Date().toISOString().slice(0, 10);
  return [...NEXT_EVENTS].filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0];
}

function NextGenPage({ copy }: { copy: Pillar }) {
  const [lead, ...rest] = copy.body;
  const next = nextGathering();
  return (
    <V2Page title="NextGen | Zenith" description={copy.blurb}>
      <FaqSchema faq={copy.faq} />
      <Hero eyebrow="NextGen community" title="NextGen" lede={copy.lede}>
        {next && (
          <p className="gathering">
            Next gathering: {next.label ?? `${next.date}, ${next.city}`}
          </p>
        )}
      </Hero>

      <Section>
        <div className="two-col">
          <p className="mono">The community</p>
          <div>
            <p className="statement">{lead}</p>
            {rest.map((p) => (
              <p className="lede" style={{ marginTop: 28, maxWidth: "60ch" }} key={p}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <WhereWeWorked slim />

      {copy.chapters && (
        <Section tone="band">
          <Head eyebrow="Chapters" title="Two chapters." />
          <div className="chapters">
            {copy.chapters.map((c) => (
              <div className="chapter" key={c.city}>
                <p className="city">{c.city}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {leaders(copy.leads ?? []).length > 0 && (
        <Section>
          <Head eyebrow="Leadership" title="Hosted by" />
          <div className="lead-heads">
            <PeopleGrid people={leaders(copy.leads ?? [])} bio="none" />
          </div>
        </Section>
      )}

      <Section tone="band">
        <Head eyebrow="Format" title="How members meet." />
        <IndexRowsStatic items={["Closed-door dinners", "Deal previews", "Insights"]} />
      </Section>

      <Gallery />

      <Section>
        <Head eyebrow="Questions" title="Questions we are asked." />
        <FaqAccordion faq={copy.faq} />
      </Section>
      <Closing
        title="Request an introduction."
        body="Membership is curated. Tell us a little about yourself and the team will follow up."
        label="Contact Zenith"
      />
    </V2Page>
  );
}

function IndexRowsStatic({ items }: { items: string[] }) {
  return (
    <div className="index-rows">
      {items.map((name, i) => (
        <div key={name} className="index-row">
          <span className="mono">{String(i + 1).padStart(2, "0")}</span>
          <span className="name">{name}</span>
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}

export function ServicePillarRedirect() {
  const { slug } = useParams();
  const { search, hash } = useLocation();
  const service = SERVICES.find((s) => s.slug === slug);
  return <Navigate to={service ? `${service.path}${search}${hash}` : "/"} replace />;
}

export function OldPillarRedirect({ pillar }: { pillar: PillarSlug }) {
  const { slug } = useParams();
  const { search, hash } = useLocation();
  const service = SERVICES.find((s) => s.slug === slug);
  return <Navigate to={`${service?.path ?? PILLARS[pillar].path}${search}${hash}`} replace />;
}
