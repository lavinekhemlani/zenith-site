import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import { V2Layout } from "@/v2/components/V2Layout";
import { MonoLink, Section } from "@/v2/components/kit";
import type { FAQ } from "@/v2/data/types";
import seo from "@/content/seo.json";
import { imageAlt } from "@/v2/data/imageAlt";
import team from "@/content/team.json";

type SeoEntry = { title: string; description: string; service?: { name: string; serviceType: string[] } };
const SEO = seo as unknown as Record<string, SeoEntry>;
const DEFAULT_IMAGE = "https://zenithglobal.io/og-image.png";
/** Byline for Article schema on insights (head only). */
const AUTHOR = {
  "@type": "Person",
  name: "Lavine Hemlani",
  jobTitle: "Managing Partner and Co-Founder",
  url: "https://zenithglobal.io/firm/team",
  sameAs: team.sections.flatMap((s) => s.people as { name: string; linkedin?: string }[])
    .filter((p) => p.name === "Lavine Hemlani" && p.linkedin).map((p) => p.linkedin as string),
  worksFor: { "@type": "Organization", name: "Zenith Group", url: "https://zenithglobal.io" },
};

export function V2Page({
  title,
  description,
  image,
  children,
}: {
  title: string;
  description: string;
  /** Absolute URL of a 1200x630 share image (og:image / twitter:image). */
  image?: string;
  children: ReactNode;
}) {
  const { pathname } = useLocation();
  const canonical = `https://zenithglobal.io${pathname}`;
  // Search title/description per path (src/content/seo.json); visible copy is untouched.
  const override = SEO[pathname.replace(/\/$/, "") || "/"];
  title = override?.title ?? title;
  description = override?.description ?? description;
  image = image ?? DEFAULT_IMAGE;
  const service = override?.service
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        name: override.service.name,
        serviceType: override.service.serviceType,
        description,
        url: canonical,
        provider: { "@type": "FinancialService", name: "Zenith Group", url: "https://zenithglobal.io" },
        areaServed: "Worldwide",
      }
    : null;
  return (
    <V2Layout>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <link rel="canonical" href={canonical} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:card" content="summary_large_image" />
        {image && <meta property="og:image" content={image} />}
        {image && <meta property="og:image:width" content="1200" />}
        {image && <meta property="og:image:height" content="630" />}
        {image && <meta name="twitter:image" content={image} />}
        {service && <script type="application/ld+json">{JSON.stringify(service)}</script>}
      </Helmet>
      {children}
    </V2Layout>
  );
}

/**
 * Marker highlight: maximum one per page, on the single most important phrase
 * in the H1. `mark` must be a literal substring of `title`.
 */
function renderMarked(title: string, mark?: string) {
  if (!mark || !title.includes(mark)) return title;
  const [before, ...rest] = title.split(mark);
  return (
    <>
      {before}
      <mark className="hl">{mark}</mark>
      {rest.join(mark)}
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  mark,
  lede,
  image,
  crumbs,
  compact,
}: {
  compact?: boolean;
  eyebrow: string;
  title: string;
  mark?: string;
  lede?: string;
  image?: string;
  crumbs?: { to: string; label: string }[];
}) {
  return (
    <section
      style={{
        position: "relative",
        borderBottom: "1px solid var(--line)",
        // compact (team page, Lavine 21 Dec 2026): 56vh but never under 420px or over 640px, so people show in the first screen.
        minHeight: image ? (compact ? "clamp(420px, 56vh, 640px)" : "52vh") : undefined,
        display: "flex",
        alignItems: "flex-end",
        overflow: "hidden",
      }}
    >
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt(image, title)}
            loading="eager"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.72) 55%, rgba(255,255,255,0.25) 100%)",
            }}
          />
        </>
      )}
      <div className="container" style={{ position: "relative", paddingTop: 72, paddingBottom: 56 }}>
        {crumbs && crumbs.length > 0 && (
          <nav style={{ display: "flex", gap: 10, marginBottom: 18, flexWrap: "wrap" }}>
            {crumbs.map((c) => (
              <MonoLink key={c.to} to={c.to}>
                {c.label} /
              </MonoLink>
            ))}
          </nav>
        )}
        <p className="mono" style={{ marginBottom: 16 }}>
          {eyebrow}
        </p>
        <h1 className="page-hero-title">{renderMarked(title, mark)}</h1>
        {lede && (
          <p className="lede" style={{ maxWidth: "60ch", marginTop: 20 }}>
            {lede}
          </p>
        )}
      </div>
    </section>
  );
}

export function LinkRows({
  items,
}: {
  items: { to: string; name: string; detail?: string; index?: string }[];
}) {
  return (
    <div style={{ borderTop: "2px solid var(--ink)" }}>
      {items.map((i) => (
        <Link
          key={i.to}
          to={i.to}
          className="row-link"
          style={{
            display: "grid",
            gridTemplateColumns: "72px 1fr auto",
            gap: 20,
            alignItems: "baseline",
            padding: "22px 0",
            borderBottom: "1px solid var(--line)",
            textDecoration: "none",
            color: "var(--ink)",
          }}
        >
          <span className="mono">{i.index ?? ""}</span>
          <span>
            <span style={{ fontSize: 20, fontWeight: 500 }}>{i.name}</span>
            {i.detail && (
              <span className="small" style={{ display: "block", color: "var(--muted)", marginTop: 4 }}>
                {i.detail}
              </span>
            )}
          </span>
          <span className="mono">→</span>
        </Link>
      ))}
    </div>
  );
}

export function FaqList({ faq }: { faq: FAQ[] }) {
  return (
    <div style={{ borderTop: "2px solid var(--ink)" }}>
      {faq.map((f) => (
        <div
          key={f.question}
          style={{
            display: "grid",
            gap: 20,
            gridTemplateColumns: "minmax(220px, 1fr) 2fr",
            padding: "24px 0",
            borderBottom: "1px solid var(--line)",
          }}
        >
          <h3 style={{ fontSize: 17, margin: 0 }}>{f.question}</h3>
          <p className="small" style={{ margin: 0, color: "var(--ink-80)", maxWidth: "62ch" }}>
            {f.answer}
          </p>
        </div>
      ))}
    </div>
  );
}

export function CTASection({
  title = "Start with the structure, not the pitch.",
  body = "Tell us the transaction and the timetable. If it is not something we should run, we will say so.",
  linkTo = "/contact",
  linkLabel = "Contact Zenith",
}: {
  title?: string;
  body?: string;
  linkTo?: string;
  linkLabel?: string;
}) {
  return (
    <Section tone="dark">
      <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        <h2 style={{ maxWidth: "16ch" }}>{title}</h2>
        <div>
          <p className="lede" style={{ maxWidth: "48ch" }}>
            {body}
          </p>
          <div style={{ marginTop: 24 }}>
            <MonoLink to={linkTo}>{linkLabel} →</MonoLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

/**
 * PROMPT 5; cross-link tile. One string, two renders.
 * On a service page the heading is the industry; on an industry page it is the
 * service. The copy is the same string in both places. No icons.
 */
export function CrossLinkTiles({
  mode,
  items,
}: {
  mode: "service" | "industry";
  items: { anchor: string; name: string; to: string; copy: string; count: number; countHref: string }[];
}) {
  return (
    <div style={{ display: "grid", gap: 34, gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))" }}>
      {items.map((t) => (
        <div
          key={t.anchor}
          id={t.anchor}
          style={{ borderTop: "1px solid var(--line)", paddingTop: 16, scrollMarginTop: 96 }}
        >
          <h3 style={{ fontSize: 17, fontWeight: 500, margin: 0, letterSpacing: "-0.01em" }}>{t.name}</h3>
          <p className="small" style={{ color: "var(--muted)", margin: "10px 0 0", maxWidth: "46ch" }}>
            {t.copy}
          </p>
          {t.count > 0 && (
            <p style={{ margin: "14px 0 0" }}>
              <Link className="mlink" to={t.countHref}>
                {t.count} {t.count === 1 ? "mandate" : "mandates"} → {t.name}
              </Link>
            </p>
          )}
          <p style={{ margin: "14px 0 0" }}>
            <Link className="mlink" to={t.to}>
              {mode === "service" ? "Sector page" : "Service page"} →
            </Link>
          </p>
        </div>
      ))}
    </div>
  );
}

/** FAQ accordion. Same data as <FaqList />, collapsed by default. */
export function FaqAccordion({ faq }: { faq: FAQ[] }) {
  if (!faq.length) return null;
  return (
    <div style={{ borderTop: "2px solid var(--ink)" }}>
      {faq.map((f) => (
        <details key={f.question} className="faq-item" style={{ borderBottom: "1px solid var(--line)" }}>
          <summary
            style={{
              cursor: "pointer",
              listStyle: "none",
              padding: "22px 0",
              display: "flex",
              gap: 20,
              alignItems: "baseline",
              justifyContent: "space-between",
            }}
          >
            <h3 style={{ fontSize: 20, margin: 0, maxWidth: "52ch" }}>{f.question}</h3>
            <span className="mono" aria-hidden>
              +
            </span>
          </summary>
          <p className="small" style={{ color: "var(--ink-80)", maxWidth: "62ch", margin: "0 0 24px" }}>
            {f.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

/**
 * Content → taxonomy. Every case and insight links back to each of its
 * service[] and sector[] pages from a tag row at the foot of the article.
 */
export function TagRow({
  services,
  sectors,
}: {
  services: { to: string; label: string }[];
  sectors: { to: string; label: string }[];
}) {
  const all = [...services, ...sectors];
  if (!all.length) return null;
  return (
    <div style={{ borderTop: "1px solid var(--line)", paddingTop: 18, marginTop: 40 }}>
      <p className="mono" style={{ margin: "0 0 12px" }}>
        Filed under
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {all.map((t) => (
          <Link
            key={t.to}
            to={t.to}
            className="mono"
            style={{
              border: "1px solid var(--line)",
              padding: "7px 12px",
              textDecoration: "none",
              color: "var(--ink)",
            }}
          >
            {t.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

/** FAQPage structured data. Emit once per page, alongside <FaqList />. */
export function FaqSchema({ faq }: { faq: FAQ[] }) {
  if (!faq.length) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
}

/** Article structured data. dateModified is real, from the record's updatedAt. */
export function ArticleSchema({
  headline,
  description,
  url,
  datePublished,
  dateModified,
}: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    datePublished,
    dateModified,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: DEFAULT_IMAGE,
    author: AUTHOR,
    publisher: { "@type": "Organization", name: "Zenith Group", url: "https://zenithglobal.io", logo: { "@type": "ImageObject", url: "https://zenithglobal.io/favicon.png" } },
  };
  return (
    <Helmet>
      <link rel="canonical" href={url} />
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
}

