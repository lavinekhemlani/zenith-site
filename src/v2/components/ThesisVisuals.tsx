import { Fragment } from "react";
import { StoryVisualView, type StoryVisual } from "@/v2/components/story";

/**
 * Visuals for the four credit pages (Lavine + Shreyas, 26 Dec 2026: "more diagrams and charts and visuals").
 * Paper and ink, thin lines, Inter, one axis, direct labels. Every word and number comes from
 * src/content/theses.json (viz); market numbers carry their public source in the caption.
 */

/* ---------------- types (mirrors theses.json "viz") ---------------- */

export type FlowNode = { id: string; col: number; row: number; title: string; sub?: string; ink?: boolean };
export type FlowEdge = { from: string; to: string; kind: "money" | "paper"; label: string };
export type DealFlowData = { title: string; nodes: FlowNode[]; edges: FlowEdge[]; legend: { money: string; paper: string }; note?: string };
export type TimelineData = { title: string; weeks: number; rows: [string, number, number, string?][]; caption?: string };
export type ColumnsData = {
  type: "columns";
  title: string;
  unit: string;
  series: { label: string; tone: "ink" | "light" }[];
  points: { x: string; v: number[]; label: string }[];
  caption?: string;
};
export type LayersData = {
  type: "layers";
  title: string;
  sized?: boolean;
  layers: { title: string; sub?: string; tag?: string; tagSub?: string; weight?: number; ink?: boolean; light?: boolean }[];
  side?: string;
  caption?: string;
};
export type ChartData = ColumnsData | LayersData | StoryVisual;

const lines = (s: string) => s.split("|");

/* ---------------- deal flow ---------------- */

const W = 960;
const BW = 232;
const BH = 68;
const COLX = [140, 480, 820];
const ROWY = (r: number) => 52 + r * 176;

function clip(cx: number, cy: number, dx: number, dy: number) {
  // Point where the ray from the box centre along (dx, dy) leaves the box (plus a small gap).
  const hx = BW / 2 + 6;
  const hy = BH / 2 + 6;
  const t = Math.min(dx ? hx / Math.abs(dx) : Infinity, dy ? hy / Math.abs(dy) : Infinity);
  return [cx + dx * t, cy + dy * t];
}

export function DealFlow({ d, id }: { d: DealFlowData; id: string }) {
  const byId = Object.fromEntries(d.nodes.map((n) => [n.id, n]));
  const rows = Math.max(...d.nodes.map((n) => n.row)) + 1;
  const H = ROWY(rows - 1) + BH / 2 + 16;
  const pairs = new Set(d.edges.map((e) => `${e.from}>${e.to}`));
  const desc = d.edges.map((e) => `${byId[e.from].title} to ${byId[e.to].title}: ${e.label.replace(/\|/g, " ")}`).join(". ");

  return (
    <figure className="tv-fig tv-flow">
      <p className="mono st-fig-title">{d.title}</p>
      <svg className="tv-flow-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={desc}>
        <defs>
          <marker id={`${id}-ah`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10" fill="none" stroke="currentColor" strokeWidth="1.25" />
          </marker>
        </defs>
        {d.edges.map((e) => {
          const a = byId[e.from];
          const b = byId[e.to];
          const ax = COLX[a.col], ay = ROWY(a.row), bx = COLX[b.col], by = ROWY(b.row);
          let dx = bx - ax, dy = by - ay;
          const len = Math.hypot(dx, dy);
          dx /= len; dy /= len;
          // Two edges between the same pair run side by side.
          const twin = pairs.has(`${e.to}>${e.from}`);
          // Twins sit either side of the same line: offset along the perpendicular of the pair's canonical direction.
          const canon = e.from < e.to ? 1 : -1;
          const off = twin ? 9 * canon : 0;
          const ox = -dy * canon * off, oy = dx * canon * off;
          const [x1, y1] = clip(ax, ay, dx, dy);
          const [x2, y2] = clip(bx, by, -dx, -dy);
          const mx = (x1 + x2) / 2 + ox, my = (y1 + y2) / 2 + oy;
          const vertical = Math.abs(dx) < 0.01;
          const horizontal = Math.abs(dy) < 0.01;
          const ls = lines(e.label);
          const block = (ls.length - 1) * 16;
          // Label placement: beside vertical lines, above or below horizontal ones, off to the side of diagonals.
          let tx = mx, ty = my, anchor: "start" | "middle" | "end" = "middle";
          if (vertical) {
            const side = twin ? Math.sign(ox) || 1 : 1;
            tx = mx + side * 14;
            anchor = side > 0 ? "start" : "end";
            ty = my - block / 2 + 5;
          } else if (horizontal) {
            const below = twin ? oy > 0 : false;
            ty = below ? my + 20 : my - 12 - block;
          } else {
            let nx = -dy, ny = dx;
            if (nx < 0) { nx = -nx; ny = -ny; }
            tx = mx + nx * 16;
            anchor = "start";
            ty = ny < 0 ? my + ny * 16 - block : my + ny * 16 + 12;
          }
          return (
            <g key={`${e.from}-${e.to}`} className={`tv-edge tv-${e.kind}`}>
              <line x1={x1 + ox} y1={y1 + oy} x2={x2 + ox} y2={y2 + oy} markerEnd={`url(#${id}-ah)`} />
              <text x={tx} y={ty} textAnchor={anchor} className="tv-edge-label">
                {ls.map((l, i) => (
                  <tspan key={l} x={tx} dy={i ? 16 : 0}>
                    {l}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}
        {d.nodes.map((n) => {
          const x = COLX[n.col] - BW / 2;
          const y = ROWY(n.row) - BH / 2;
          return (
            <g key={n.id} className={`tv-node${n.ink ? " tv-node-ink" : ""}`}>
              <rect x={x} y={y} width={BW} height={BH} />
              <text x={COLX[n.col]} y={y + (n.sub ? 29 : 40)} textAnchor="middle" className="tv-node-title">
                {n.title}
              </text>
              {n.sub && (
                <text x={COLX[n.col]} y={y + 50} textAnchor="middle" className="tv-node-sub">
                  {n.sub}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Phone: the same flows as a list, one line each. */}
      <ol className="tv-flow-list">
        {d.edges.map((e) => (
          <li key={`${e.from}-${e.to}`} className={`tv-${e.kind}`}>
            <span className="tv-flow-who">
              {byId[e.from].title} <span aria-hidden>→</span> {byId[e.to].title}
            </span>
            <span className="tv-flow-what">
              <span className="tv-key" aria-hidden />
              {e.label.replace(/\|/g, " ")}
            </span>
          </li>
        ))}
      </ol>

      <div className="tv-legend">
        <span className="tv-money">
          <span className="tv-key" aria-hidden />
          {d.legend.money}
        </span>
        <span className="tv-paper">
          <span className="tv-key" aria-hidden />
          {d.legend.paper}
        </span>
      </div>
      {d.note && <figcaption className="st-caption">{d.note}</figcaption>}
    </figure>
  );
}

/* ---------------- process timeline ---------------- */

export function Timeline({ d }: { d: TimelineData }) {
  const ticks = Array.from({ length: d.weeks / 2 + 1 }, (_, i) => i * 2);
  const wk = (a: number, b: number) => (b - a === 1 ? `Week ${b}` : `Weeks ${a + 1} to ${b}`);
  return (
    <figure className="tv-fig tv-time">
      <p className="mono st-fig-title">{d.title}</p>
      <ol className="tv-time-rows" aria-label={d.rows.map(([l, a, b]) => `${l}: ${wk(a, b)}`).join(". ")}>
        {d.rows.map(([label, a, b, tone]) => (
          <li key={label} className="tv-time-row">
            <span className="tv-time-label">
              <span>{label}</span>
              <span className="tv-time-wk">{wk(a, b)}</span>
            </span>
            <span className="tv-time-track">
              <span
                className={`tv-time-bar${tone === "light" ? " tv-time-bar-light" : ""}`}
                style={{ left: `${(a / d.weeks) * 100}%`, width: `${((b - a) / d.weeks) * 100}%` }}
              />
            </span>
          </li>
        ))}
        <li className="tv-time-row tv-time-axis" aria-hidden>
          <span className="tv-time-label" />
          <span className="tv-time-track">
            {ticks.map((t) => (
              <span key={t} className="tv-time-tick" style={{ left: `${(t / d.weeks) * 100}%` }}>
                {t}
              </span>
            ))}
            <span className="tv-time-unit">weeks</span>
          </span>
        </li>
      </ol>
      {d.caption && <figcaption className="st-caption">{d.caption}</figcaption>}
    </figure>
  );
}

/* ---------------- column chart (one axis, direct labels) ---------------- */

function Columns({ d }: { d: ColumnsData }) {
  const max = Math.max(...d.points.map((p) => p.v.reduce((s, x) => s + x, 0)));
  const aria = d.points.map((p) => `${p.x}: ${p.label} ${d.unit}${p.v.length > 1 ? ` (${d.series.map((s, i) => `${s.label} ${p.v[i]}`).join(", ")})` : ""}`).join("; ");
  return (
    <>
      <p className="mono st-fig-title">{d.title}</p>
      {d.series.length > 1 && (
        <div className="tv-legend tv-legend-top">
          {d.series.map((s) => (
            <span key={s.label}>
              <span className={`tv-swatch tv-swatch-${s.tone}`} aria-hidden />
              {s.label}
            </span>
          ))}
        </div>
      )}
      <div className="tv-cols" role="img" aria-label={`${d.title}. ${aria}`} style={{ ["--n" as string]: d.points.length }}>
        {d.points.map((p) => {
          const tot = p.v.reduce((s, x) => s + x, 0);
          return (
            <div className="tv-col" key={p.x}>
              <div className="tv-col-plot">
                <span className="tv-col-val">{p.label}</span>
                <span className="tv-col-stack" style={{ height: `${(tot / max) * 100}%` }}>
                  {p.v.map((v, i) => (
                    <span key={i} className={`tv-col-seg tv-swatch-${d.series[i].tone}`} style={{ flexGrow: v }} />
                  ))}
                </span>
              </div>
              <span className="tv-col-x">{p.x}</span>
            </div>
          );
        })}
      </div>
      {d.caption && <figcaption className="st-caption">{d.caption}</figcaption>}
    </>
  );
}

/* ---------------- layers: security package, capital stack, facility positions ---------------- */

function Layers({ d }: { d: LayersData }) {
  const total = d.layers.reduce((s, l) => s + (l.weight ?? 1), 0);
  return (
    <>
      <p className="mono st-fig-title">{d.title}</p>
      <div className={`tv-layers${d.sized ? " tv-layers-sized" : ""}${d.layers.some((l) => l.tag) ? " tv-layers-tagged" : ""}`}>
        <div className="tv-layer-stack">
          {d.layers.map((l, i) => (
            <Fragment key={l.title}>
              <div
                className={`tv-layer${l.ink ? " tv-layer-ink" : ""}${l.light ? " tv-layer-light" : ""}`}
                style={d.sized ? { flexGrow: l.weight ?? 1, minHeight: `${Math.max(64, ((l.weight ?? 1) / total) * 360)}px` } : undefined}
              >
                <span className="tv-layer-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="tv-layer-title">{l.title}</span>
                {l.sub && <span className="tv-layer-sub">{l.sub}</span>}
              </div>
              {l.tag && (
                <div className="tv-layer-tag">
                  <span className="tv-layer-tag-line" aria-hidden />
                  <span className="tv-layer-tag-body">
                    <span className="tv-layer-tag-title">{l.tag}</span>
                    {l.tagSub && <span className="tv-layer-sub">{l.tagSub}</span>}
                  </span>
                </div>
              )}
            </Fragment>
          ))}
        </div>
        {d.side && (
          <p className="tv-layer-side">
            <span className="tv-layer-brace" aria-hidden />
            <span>{d.side}</span>
          </p>
        )}
      </div>
      {d.caption && <figcaption className="st-caption">{d.caption}</figcaption>}
    </>
  );
}

/* ---------------- any chart from the content ---------------- */

export function ThesisChart({ d }: { d: ChartData }) {
  if (d.type === "columns") return <figure className="tv-fig"><Columns d={d as ColumnsData} /></figure>;
  if (d.type === "layers") return <figure className="tv-fig"><Layers d={d as LayersData} /></figure>;
  return (
    <figure className="tv-fig st-figure-plain">
      <StoryVisualView v={d as StoryVisual} />
    </figure>
  );
}
