import { Link } from "react-router-dom";
import { Section } from "@/v2/components/kit";
import { V2Page, FaqList, FaqSchema } from "@/v2/components/pagekit";
import platform from "@/content/platform.json";
import { MeetMap } from "@/v2/components/MeetMap";

/**
 * Community (NextGen) as a visual story (Lavine, 21 Dec 2026: "Every page needs a story", "Community looks very dull").
 * Why, who, what happens, where we meet (map), the rule, where Zenith fits, join. All copy lives in platform.json (pillars.community.story).
 * The photo band shows a real NextGen photo only. Until one is supplied (story.photo.src empty) it is hidden.
 * Zenith Impact sits after "Where Zenith fits" and before the questions.
 */
const copy = platform.pillars.find((p) => p.slug === "community")!;
const s = copy.story;
const impact = { ...platform.home.impact, proof: s.impact.proof };

/** Member mix: three overlapping rings, NextGen where they meet. No numbers: none are sourced. */
function MemberRings({ labels }: { labels: string[] }) {
  const c = [
    { x: 250, y: 190 },
    { x: 182, y: 308 },
    { x: 318, y: 308 },
  ];
  const t = [
    { x: 250, y: 120 },
    { x: 128, y: 350 },
    { x: 372, y: 350 },
  ];
  return (
    <svg className="cm-svg" viewBox="0 0 500 480" role="img" aria-label={`${labels.join(", ")}, meeting in NextGen`}>
      {c.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={128} className="cm-ring" />
      ))}
      {labels.map((l, i) => {
        const words = l.split(" ");
        const lines = words.length > 2 ? [words.slice(0, 2).join(" "), words.slice(2).join(" ")] : [l];
        return (
          <text key={l} x={t[i].x} y={t[i].y - (lines.length - 1) * 11} className="cm-svg-label" textAnchor="middle">
            {lines.map((ln, j) => (
              <tspan key={ln} x={t[i].x} dy={j === 0 ? 0 : "1.25em"}>
                {ln}
              </tspan>
            ))}
          </text>
        );
      })}
      <circle cx={250} cy={268} r={5} className="cm-dot" />
      <text x={250} y={298} className="cm-svg-hub" textAnchor="middle">
        NextGen
      </text>
    </svg>
  );
}

/** One-way clockwise wheel: members, introductions, trust, mandates and co-investments, back to members. */
function RelationshipWheel({ nodes, hub }: { nodes: string[]; hub: string }) {
  const cx = 250, cy = 250, r = 160;
  const at = (deg: number, rad = r) => ({ x: cx + rad * Math.sin((deg * Math.PI) / 180), y: cy - rad * Math.cos((deg * Math.PI) / 180) });
  const step = 360 / nodes.length;
  const arc = (a: number, b: number) => {
    const p = at(a), q = at(b);
    return `M ${p.x} ${p.y} A ${r} ${r} 0 0 1 ${q.x} ${q.y}`;
  };
  const labelPos = [
    { dx: 0, dy: -34, anchor: "middle" },
    { dx: 26, dy: 6, anchor: "start" },
    { dx: 0, dy: 46, anchor: "middle" },
    { dx: -26, dy: 6, anchor: "end" },
  ] as const;
  return (
    <svg className="cm-svg cm-wheel" viewBox="-210 -30 920 560" role="img" aria-label={`${nodes.join(", then ")}, then back to ${nodes[0]}`}>
      <defs>
        <marker id="cm-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="12" markerHeight="12" orient="auto-start-reverse">
          <path d="M 1 1 L 8 5 L 1 9" className="cm-head" />
        </marker>
      </defs>
      <circle cx={cx} cy={cy} r={r + 26} className="cm-grid" />
      {nodes.map((_, i) => (
        <path key={i} d={arc(i * step + 9, (i + 1) * step - 9)} className="cm-arc" markerEnd="url(#cm-head)" />
      ))}
      <g className="cm-orbit">
        <circle cx={cx} cy={cy - r} r={4} className="cm-dot" />
      </g>
      {nodes.map((n, i) => {
        const p = at(i * step);
        const lp = labelPos[i % 4];
        const words = n.split(" ");
        const lines = words.length > 2 ? [words.slice(0, 2).join(" "), words.slice(2).join(" ")] : [n];
        return (
          <g key={n}>
            <line x1={cx} y1={cy} x2={p.x} y2={p.y} className="cm-spoke" />
            <circle cx={p.x} cy={p.y} r={7} className="cm-node" />
            <text x={p.x + lp.dx} y={p.y + lp.dy - (lines.length > 1 && lp.anchor !== "middle" ? 12 : 0)} className="cm-svg-label" textAnchor={lp.anchor}>
              {lines.map((ln, j) => (
                <tspan key={ln} x={p.x + lp.dx} dy={j === 0 ? 0 : "1.25em"}>
                  {ln}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={62} className="cm-hub" />
      <text x={cx} y={cy + 6} className="cm-svg-hub on-ink" textAnchor="middle">
        {hub}
      </text>
    </svg>
  );
}

function Chapter({ label, title, body }: { label: string; title: string; body: string }) {
  return (
    <div className="cm-text">
      <p className="mono">{label}</p>
      <h2>{title}</h2>
      <p className="lede">{body}</p>
    </div>
  );
}

export default function CommunityPage() {
  return (
    <V2Page title="Community | Zenith" description={copy.lede}>
      <FaqSchema faq={copy.faq} />

      <section className="iq-hero cm-hero">
        <div className="container">
          <p className="mono eyebrow">{s.hero.eyebrow}</p>
          <h1>{s.hero.title}</h1>
        </div>
      </section>

      {/* Photo band: a real NextGen gathering only, in black and white. Never a stock photo, never a placeholder.
          Until the real photo is supplied (story.photo.src empty) the band is not rendered at all. */}
      {s.photo.src && (
        // The original is 960px wide, so it sits in a contained frame (never full-bleed) to stay sharp.
        <section className="cm-photo" id="nextgen" aria-label="NextGen gathering">
          <div className="container">
            <figure className="cm-photo-frame">
              <img src={s.photo.src} alt={s.photo.alt} className="bw" loading="eager" width={960} height={740} />
              <figcaption>{s.photo.caption}</figcaption>
            </figure>
          </div>
        </section>
      )}

      <Section>
        <div className="cm-why">
          <p className="mono">{s.why.label}</p>
          <h2 className="cm-big">{s.why.title}</h2>
          <p className="lede">{s.why.body}</p>
        </div>
      </Section>

      <Section tone="band">
        <div className="cm-split">
          <div>
            <Chapter {...s.who} />
            <div className="cm-chapters">
              <p className="mono">{s.who.chaptersLabel}</p>
              <ul className="firms">
                {s.who.chapters.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
          <MemberRings labels={s.who.rings} />
        </div>
      </Section>

      <Section>
        <Chapter {...s.what} />
        <ol className="cm-steps">
          {s.what.items.map((it) => (
            <li key={it.n}>
              <span className="mono">{it.n}</span>
              <h3>{it.name}</h3>
              <p>{it.line}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="band">
        <Chapter {...s.where} />
        <MeetMap cities={s.where.cities} legend={s.where.legend} />
      </Section>

      <section className="section dark cm-rule">
        <div className="container">
          <p className="mono">{s.rule.label}</p>
          <h2 className="cm-huge">{s.rule.title}</h2>
          <p className="lede">{s.rule.body}</p>
          <ol className="cm-principles">
            {s.rule.principles.map((p) => (
              <li key={p.n}>
                <span className="mono">{p.n}</span>
                <p>{p.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Section>
        <div className="cm-split">
          <Chapter {...s.zenith} />
          <RelationshipWheel nodes={s.zenith.wheel} hub={s.zenith.hub} />
        </div>
      </Section>

      {/* Zenith Impact (Lavine, 21 Dec 2026): approved wording only, from home.impact and his live team bio. */}
      <Section tone="band" id="impact">
        <div className="cm-split">
          <Chapter label={impact.label} title={impact.name} body={impact.line} />
          <div className="st-tile cm-impact-tile">
            <p className="mono">{impact.proof.name}</p>
            <span className="st-tile-num">{impact.proof.num}</span>
            <p className="mono">{impact.proof.numLabel}</p>
            <p className="st-tile-head">{impact.proof.line}</p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="cm-faq">
          <h2>Questions we are asked</h2>
          <FaqList faq={copy.faq} />
        </div>
      </Section>

      <section className="section dark cm-join">
        <div className="container cta">
          <h2>{s.join.title}</h2>
          <div>
            <p className="lede">{s.join.body}</p>
            <div style={{ marginTop: 28 }}>
              <Link className="btn" to="/contact">
                {s.join.cta} →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </V2Page>
  );
}
