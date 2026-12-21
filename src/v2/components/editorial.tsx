import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { MonoLink, Section } from "@/v2/components/kit";
import { initials, photoFor, FIRM_LOGOS, LINKEDIN, type TeamPerson } from "@/v2/data/people";
import { industryBySlug } from "@/v2/data/taxonomy";
import type { Tombstone } from "@/v2/data/types";
import nextgenPhotos from "@/content/nextgen-photos.json";

/* ---------- hero: text only, no full-screen imagery ---------- */

export function Hero({
  eyebrow,
  title,
  lede,
  home,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  home?: boolean;
  crumbs?: { to: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className={`iq-hero${home ? " home" : ""}`}>
      <div className="container">
        {crumbs && crumbs.length > 0 && (
          <nav className="iq-crumbs" aria-label="Breadcrumb">
            {crumbs.map((c) => (
              <Link key={c.to} to={c.to}>
                {c.label} /
              </Link>
            ))}
          </nav>
        )}
        {eyebrow && <p className="mono eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {children}
      </div>
    </section>
  );
}

/* ---------- section heading: eyebrow + title + optional support ---------- */

export function Head({ eyebrow, title, support, action }: { eyebrow?: string; title: ReactNode; support?: ReactNode; action?: ReactNode }) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <p className="mono eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      <div>
        {support && <p className="lede">{support}</p>}
        {action && <div style={{ marginTop: support ? 24 : 0 }}>{action}</div>}
      </div>
    </div>
  );
}

/* ---------- portrait with monogram fallback ---------- */

export function Portrait({ name, eager }: { name: string; eager?: boolean }) {
  const src = photoFor(name);
  return (
    <div className="portrait">
      {src ? (
        <img src={src} alt={name} loading={eager ? "eager" : "lazy"} />
      ) : (
        <div className="monogram" role="img" aria-label={`${name}, photo to follow`}>
          {initials(name)}
        </div>
      )}
    </div>
  );
}

export function PersonCard({
  person,
  bio = "collapsed",
  to,
}: {
  person: TeamPerson;
  bio?: "open" | "collapsed" | "none";
  to?: string;
}) {
  const paragraphs = (person.bio ?? "").split(/\n\n/).filter(Boolean);
  const body = (
    <>
      <Portrait name={person.name} />
      <h3>{person.name}</h3>
      <p className="role">{person.role}</p>
    </>
  );
  return (
    <article className="person">
      {to ? (
        <Link to={to} className="person-link">
          {body}
        </Link>
      ) : (
        body
      )}
      {paragraphs.length > 0 && bio === "open" && (
        <div className="bio">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      )}
      {paragraphs.length > 0 && bio === "collapsed" && (
        <details>
          <summary>Biography +</summary>
          <div className="bio" style={{ marginTop: 10 }}>
            {paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </details>
      )}
      {LINKEDIN[person.name] && bio !== "none" && (
        <p style={{ marginTop: 14 }}>
          <a className="mlink" href={LINKEDIN[person.name]} rel="noopener" target="_blank">
            LinkedIn
          </a>
        </p>
      )}
    </article>
  );
}

export function PeopleGrid({
  people,
  variant,
  bio = "collapsed",
  linkFor,
}: {
  people: TeamPerson[];
  variant?: "large" | "board";
  bio?: "open" | "collapsed" | "none";
  linkFor?: (p: TeamPerson) => string | undefined;
}) {
  return (
    <div className={`people-grid${variant ? ` ${variant}` : ""}`}>
      {people.map((p) => (
        <PersonCard key={`${p.name}-${p.role}`} person={p} bio={bio} to={linkFor?.(p)} />
      ))}
    </div>
  );
}

/* ---------- index rows ---------- */

export function IndexRows({ items }: { items: { to: string; name: string; detail?: string; index?: string }[] }) {
  return (
    <div className="index-rows">
      {items.map((i, n) => (
        <Link key={i.to} to={i.to} className="index-row">
          <span className="mono">{i.index ?? String(n + 1).padStart(2, "0")}</span>
          <span className="name">{i.name}</span>
          {i.detail ? <span className="detail">{i.detail}</span> : <span />}
          <span className="arrow" aria-hidden>
            →
          </span>
        </Link>
      ))}
    </div>
  );
}

/* ---------- case studies ---------- */

export function WorkGrid({ items }: { items: Tombstone[] }) {
  if (!items.length) return null;
  return (
    <div className="work-grid">
      {items.map((t) => {
        const sectors = [...new Set(t.sector.map((s) => industryBySlug(s)?.short ?? industryBySlug(s)?.name ?? s))];
        return (
          <Link key={t.slug} to={`/work/${t.slug}`} className="work-card">
            <p className="mono">{sectors.join(" · ")}</p>
            <h3>{t.headline}</h3>
            <p className="foot">
              {t.geography} · {t.status_label}
            </p>
          </Link>
        );
      })}
    </div>
  );
}

/* ---------- closing call to action ---------- */

export function Closing({
  title = "Start a conversation.",
  body = "Tell us where the business is today and what it needs next. We will say plainly where Zenith can help.",
  label = "Contact Zenith",
  to = "/contact",
}: {
  title?: string;
  body?: string;
  label?: string;
  to?: string;
}) {
  return (
    <Section tone="dark">
      <div className="cta">
        <h2>{title}</h2>
        <div>
          <p className="lede">{body}</p>
          <div style={{ marginTop: 28 }}>
            <Link className="btn" to={to}>
              {label}
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------- photo gallery (NextGen) ---------- */

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

/**
 * Reads src/content/nextgen-photos.json. Renders nothing while the list is
 * empty, so the page carries no placeholder.
 */
export function Gallery({ photos = nextgenPhotos as GalleryPhoto[], title = "Moments", eyebrow = "Gallery" }: { photos?: GalleryPhoto[]; title?: string; eyebrow?: string }) {
  if (!photos.length) return null;
  return (
    <Section>
      <Head eyebrow={eyebrow} title={title} />
      <div className="gallery">
        {photos.map((p) => (
          <figure key={p.src}>
            <img src={p.src} alt={p.alt} loading="lazy" width={p.width} height={p.height} />
            {p.caption && <figcaption>{p.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </Section>
  );
}

/* ---------- career history logos ---------- */

/**
 * "Where our people have worked": career history, never clients or partners.
 * Used on home, the team page and (slim) the four business pages only.
 */
export function WhereWeWorked({ slim }: { slim?: boolean }) {
  if (!FIRM_LOGOS.length) return null;
  return (
    <section className={`logos${slim ? " slim" : ""}`} aria-label="Where our people have worked">
      <div className="container">
        <p className="mono logos-label">Where our people have worked</p>
        <ul className="logo-row">
          {FIRM_LOGOS.map((l) => (
            <li key={l.firm}>
              <img
                src={l.src}
                alt={l.firm}
                title={l.firm}
                loading="lazy"
                className={`logo ${l.tone}`}
                style={{ height: Math.round((l.h ?? 26) * (slim ? 0.82 : 1)) }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- structured data ---------- */

export function JsonLd({ data }: { data: unknown }) {
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
}

export { MonoLink };
