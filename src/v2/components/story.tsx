import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Tombstone } from "@/v2/data/types";
import { headlineFigure } from "@/v2/components/kit";

/**
 * Story layout for industry and pillar pages (Lavine, 21 Dec 2026: "a story on each single page",
 * Iconiq style: B&W imagery, big numbers, diagrams, short lines). At most two short sentences show
 * per section; the long text sits in collapsed <details> blocks, still in the DOM for search.
 * Every number in a visual comes from the page's own content (src/content/stories.json).
 */

export type StoryVisual =
  | { type: "split"; title: string; columns: { kicker: string; title: string; rows: string[] }[] }
  | { type: "bars"; title: string; axis: string; max: number; items: { label: string; value: number; valueLabel: string }[]; caption?: string }
  | {
      type: "stack";
      title: string;
      total: number;
      segments: { label: string; value: number; valueLabel: string; tone: "ink" | "light" }[];
      marker?: { at: number; label: string };
      callout?: { value: string; label: string };
      caption?: string;
    }
  | { type: "timeline"; title: string; tracks: { label: string; marker: string; at: number }[]; gap: string; caption?: string }
  | { type: "flow"; title: string; nodes: { title: string; sub?: string }[]; gap?: string; caption?: string }
  | { type: "markets"; title: string; items: string[] };

export type StoryRecord = {
  thesis?: string;
  problem: { heading: string; lines: string[] };
  stat?: { value: string; label: string };
  visual: StoryVisual;
  steps?: { label: string; line: string }[];
  stepsTitle?: string;
};

/* ---------------- hero ---------------- */

function marked(title: string, mark?: string): ReactNode {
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

export function StoryHero({ eyebrow, title, mark, lede, image }: { eyebrow: string; title: string; mark?: string; lede?: string; image?: string }) {
  return (
    <section className="st-hero">
      <div className="container st-hero-grid">
        <div className="st-hero-copy">
          <p className="mono">{eyebrow}</p>
          <h1 className="page-hero-title st-hero-title">{marked(title, mark)}</h1>
          {lede && <p className="lede st-hero-lede">{lede}</p>}
        </div>
        {image ? (
          <div className="st-hero-media">
            <img src={image} alt="" loading="eager" />
          </div>
        ) : null}
      </div>
    </section>
  );
}

/* ---------------- section frame ---------------- */

export function StorySection({ label, children, tone, id }: { label: string; children: ReactNode; tone?: "band" | "ink"; id?: string }) {
  return (
    <section id={id} className={["section", "st-section", tone === "band" ? "band" : "", tone === "ink" ? "st-ink" : ""].filter(Boolean).join(" ")}>
      <div className="container">
        <p className="mono st-label">{label}</p>
        {children}
      </div>
    </section>
  );
}

/** Collapsed long text. Closed by default; the text stays in the page for search and AI answers. */
export function ReadMore({ summary = "Read more", children }: { summary?: string; children: ReactNode }) {
  return (
    <details className="st-more">
      <summary>
        <span>{summary}</span>
        <span aria-hidden className="st-more-icon">+</span>
      </summary>
      <div className="st-more-body">{children}</div>
    </details>
  );
}

/* ---------------- the problem ---------------- */

export function StoryProblem({ story }: { story: StoryRecord }) {
  return (
    <div className="st-problem">
      <div className="st-problem-copy">
        <h2 className="st-h2">{story.problem.heading}</h2>
        {story.problem.lines.map((l) => (
          <p className="lede st-line" key={l}>
            {l}
          </p>
        ))}
        {story.stat && (
          <div className="st-stat">
            <p className="st-stat-num">{story.stat.value}</p>
            <p className="mono">{story.stat.label}</p>
          </div>
        )}
      </div>
      <figure className="st-figure">
        <StoryVisualView v={story.visual} />
      </figure>
    </div>
  );
}

function Caption({ text }: { text?: string }) {
  return text ? <figcaption className="st-caption">{text}</figcaption> : null;
}

export function StoryVisualView({ v }: { v: StoryVisual }) {
  switch (v.type) {
    case "split":
      return (
        <>
          <p className="mono st-fig-title">{v.title}</p>
          <div className="st-split">
            {v.columns.map((c, i) => (
              <Fragment key={c.kicker}>
                {i > 0 && <div className="st-split-join" aria-hidden />}
                <div className="st-split-col">
                  <p className="mono">{c.kicker}</p>
                  <h3 className="st-split-title">{c.title}</h3>
                  <ul>
                    {c.rows.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              </Fragment>
            ))}
          </div>
        </>
      );
    case "bars":
      return (
        <>
          <p className="mono st-fig-title">{v.title}</p>
          <div className="st-bars" role="img" aria-label={`${v.title}: ${v.items.map((i) => `${i.label} ${i.valueLabel}`).join(", ")}`}>
            {v.items.map((i) => (
              <div className="st-bar-row" key={i.label}>
                <span className="st-bar-label small">{i.label}</span>
                <span className="st-bar-track">
                  <span className="st-bar-fill" style={{ width: `${(i.value / v.max) * 100}%` }} />
                  <span className="st-bar-value">{i.valueLabel}</span>
                </span>
              </div>
            ))}
            <p className="mono st-axis">{v.axis} →</p>
          </div>
          <Caption text={v.caption} />
        </>
      );
    case "stack": {
      return (
        <>
          <p className="mono st-fig-title">{v.title}</p>
          {v.callout && (
            <div className="st-callout">
              <span className="st-stat-num">{v.callout.value}</span>
              <span className="mono">{v.callout.label}</span>
            </div>
          )}
          <div className="st-stack" role="img" aria-label={v.segments.map((s) => `${s.label} ${s.valueLabel}`).join(", ")}>
            <div className="st-stack-bar">
              {v.segments.map((s) => (
                <span key={s.label} className={`st-seg st-seg-${s.tone}`} style={{ width: `${(s.value / v.total) * 100}%` }} />
              ))}
              {v.marker && <span className="st-marker" style={{ left: `${v.marker.at * 100}%` }} />}
            </div>
            {v.marker && (
              <p className="mono st-marker-label" style={{ left: `${v.marker.at * 100}%` }}>
                ↑ {v.marker.label}
              </p>
            )}
            <div className="st-stack-legend">
              {v.segments.map((s) => (
                <div key={s.label}>
                  <span className={`st-key st-seg-${s.tone}`} />
                  <span className="st-legend-num">{s.valueLabel}</span>
                  <span className="small st-muted">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <Caption text={v.caption} />
        </>
      );
    }
    case "timeline": {
      const [a, b] = v.tracks;
      return (
        <>
          <p className="mono st-fig-title">{v.title}</p>
          <div className="st-timeline" role="img" aria-label={`${a.label}: ${a.marker}. ${b.label}: ${b.marker}. ${v.gap} apart.`}>
            {v.tracks.map((t) => (
              <div className="st-track" key={t.label}>
                <p className="mono">{t.label}</p>
                <div className="st-track-line">
                  <span className="st-dot" style={{ left: `${t.at * 100}%` }} />
                </div>
                <p className={`small st-dot-label${t.at > 0.6 ? " st-dot-label-end" : ""}`} style={t.at > 0.6 ? { paddingRight: `${(1 - t.at) * 100}%` } : { paddingLeft: `${t.at * 100}%` }}>
                  {t.marker}
                </p>
              </div>
            ))}
            <div className="st-gap" style={{ marginLeft: `${Math.min(a.at, b.at) * 100}%`, width: `${Math.abs(a.at - b.at) * 100}%` }}>
              <span className="st-gap-num">{v.gap}</span>
            </div>
          </div>
          <Caption text={v.caption} />
        </>
      );
    }
    case "flow":
      return (
        <>
          <p className="mono st-fig-title">{v.title}</p>
          <ol className="st-flow" style={{ ["--n" as string]: v.nodes.length }}>
            {v.nodes.map((n, i) => (
              <li key={n.title}>
                <span className="st-flow-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="st-flow-title">{n.title}</span>
                {n.sub && <span className="small st-muted">{n.sub}</span>}
              </li>
            ))}
          </ol>
          {v.gap && (
            <div className="st-flow-gap">
              <span className="st-flow-gap-rule" aria-hidden />
              <span className="mono">{v.gap}</span>
            </div>
          )}
          <Caption text={v.caption} />
        </>
      );
    case "markets":
      return (
        <>
          <div className="st-callout">
            <span className="st-stat-num">{v.items.length}</span>
            <span className="mono">{v.title}</span>
          </div>
          <ul className="st-markets">
            {v.items.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </>
      );
  }
}

/* ---------------- how Zenith helps ---------------- */

export function StorySteps({ steps }: { steps: { label: string; line?: string; to?: string }[] }) {
  return (
    <ol className="st-steps" style={{ ["--n" as string]: steps.length }}>
      {steps.map((s, i) => (
        <li key={s.label} className="st-step">
          <span className="st-step-num">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="st-step-label">{s.to ? <Link to={s.to}>{s.label} →</Link> : s.label}</h3>
          {s.line && <p className="small st-step-line">{s.line}</p>}
        </li>
      ))}
    </ol>
  );
}

/* ---------------- proof ---------------- */

export function ProofTiles({ items }: { items: Tombstone[] }) {
  if (!items.length) return null;
  return (
    <div className="st-proof" style={{ ["--n" as string]: Math.min(items.length, 3) }}>
      {items.map((t) => {
        const amt = headlineFigure(t.amount, t.currency);
        // Number-first (ICONIQ move 1, Lavine 21 Dec 2026): figure, small label, title, then the meta line.
        return (
          <Link key={t.slug} to={`/work/${t.slug}`} className={`st-tile${amt ? " st-tile-fig" : ""}`}>
            {amt ? (
              <>
                <span className="st-tile-num">{amt}</span>
                <span className="mono st-tile-meta">{t.amount_label ?? t.status_label}</span>
                <span className="st-tile-head">{t.headline}</span>
                <span className="mono st-tile-meta st-tile-sub">
                  {t.amount_label ? `${t.geography} · ${t.status_label}` : t.geography}
                </span>
              </>
            ) : (
              <>
                <span className="mono st-tile-meta">
                  {t.geography} · {t.status_label}
                </span>
                <span className="st-tile-head st-tile-head-lg">{t.headline}</span>
              </>
            )}
            <span className="mono st-tile-link">Read the case →</span>
          </Link>
        );
      })}
    </div>
  );
}

/* ---------------- small helpers ---------------- */

export function ChipLinks({ items }: { items: { to: string; label: string }[] }) {
  if (!items.length) return null;
  return (
    <div className="st-chips">
      {items.map((i) => (
        <Link key={i.to} to={i.to} className="st-chip">
          {i.label} →
        </Link>
      ))}
    </div>
  );
}
