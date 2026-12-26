import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SERVICES } from "@/v2/data/taxonomy";
import platform from "@/content/platform.json";

type Pillar = { slug: string; name: string; path: string; blurb?: string };

/**
 * The pillars wheel (Lavine, 21 Dec 2026: "I like this style more for our connect platform", an
 * "Our investment process" wheel; then "When you hover on it, then it comes up, and if not, then it's
 * slightly grayed out", "the bigger the wheel", "show slightly different shades for each pillar").
 * At rest the whole wheel is quiet: each pillar sits in a faint tint of its own shade, nothing is filled
 * and nothing moves; the ink disc carries one existing sentence. Hover, focus or tap on a segment, a node
 * or a service label and that pillar comes up: its band fills its shade, the arc label turns white, its
 * nodes become filled dots in a white ring, its labels go dark, a thin arrow in the grey ring follows it,
 * and the disc shows the pillar's line. Touch: first tap reveals, second tap follows the link.
 * Phone (<=900px): the wheel takes the full width and a list sits below it.
 * Every text is Inter (set explicitly on the SVG text, which otherwise falls back to a system font).
 * History: idle-loop wheel c6bbe87, flywheel 40ef423, v1 triangle 9c850e7, v2 plain ring b0ba7b5.
 */
const ORDER = ["investment-banking", "office-of-the-cfo", "investment-management"];
// One shade per pillar, all dark enough for white text on the filled band.
const SHADES = ["#161616", "#474747", "#6b6b6b"];
// Centre line at rest: an existing sentence, the first line of the Investment Banking page's second paragraph (platform.json).
const IB = platform.pillars.find((p) => p.slug === "investment-banking");
const REST_LINE = IB ? IB.body[1].split(". ")[0].replace(/\.?$/, ".") : "";
// viewBox units are 1:1 with CSS px at the desktop size (760px), so SVG type renders on the type scale.
const VB = 760;
const C = VB / 2;
const DISC = 214;
const GREY_OUT = 284;
const BAND_IN = 296;
const BAND_OUT = 356;
const NODE_R = 11;
const ARROW_R = 250;
const LABEL_R = 384;
const GAP = 0.8; // degrees of paper between the three bands
const rad = (deg: number) => (deg * Math.PI) / 180;
const pt = (deg: number, r: number) => ({ x: C + r * Math.cos(rad(deg)), y: C + r * Math.sin(rad(deg)) });
const f = (n: number) => n.toFixed(2);
const arc = (a0: number, a1: number, r: number, sweep: 0 | 1 = 1) => {
  const p = pt(a0, r);
  const q = pt(a1, r);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M ${f(p.x)} ${f(p.y)} A ${r} ${r} 0 ${large} ${sweep} ${f(q.x)} ${f(q.y)}`;
};
const sector = (a0: number, a1: number) => {
  const o0 = pt(a0, BAND_OUT), o1 = pt(a1, BAND_OUT), i1 = pt(a1, BAND_IN), i0 = pt(a0, BAND_IN);
  return `M ${f(o0.x)} ${f(o0.y)} A ${BAND_OUT} ${BAND_OUT} 0 0 1 ${f(o1.x)} ${f(o1.y)} L ${f(i1.x)} ${f(i1.y)} A ${BAND_IN} ${BAND_IN} 0 0 0 ${f(i0.x)} ${f(i0.y)} Z`;
};
// Services sit evenly inside each 120-degree pillar: 4 at 15, 45, 75, 105; 3 at 20, 60, 100.
const serviceAngle = (i: number, j: number, n: number) => -90 + 120 * i + (120 * (j + 0.5)) / n;
const shade = (i: number) => ({ "--pc": SHADES[i] }) as CSSProperties;

export function PillarRing({ pillars }: { pillars: Pillar[] }) {
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [svc, setSvc] = useState<string | null>(null);
  const leaveTimer = useRef<number | undefined>(undefined);
  const nodes = ORDER.map((slug) => pillars.find((p) => p.slug === slug)).filter((p): p is Pillar => Boolean(p));
  const services = (slug: string) => SERVICES.filter((s) => s.pillar === slug);
  const isTouch = () => typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;

  // Touch: a tap outside the wheel puts it back to rest.
  useEffect(() => {
    const out = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setActive(null);
        setSvc(null);
      }
    };
    document.addEventListener("pointerdown", out);
    return () => {
      document.removeEventListener("pointerdown", out);
      window.clearTimeout(leaveTimer.current);
    };
  }, []);

  const show = (i: number, s: string | null = null) => {
    window.clearTimeout(leaveTimer.current);
    setActive(i);
    setSvc(s);
  };
  // A short delay so moving from a band to its labels does not flicker back to rest.
  const rest = () => {
    if (isTouch()) return;
    window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => {
      setActive(null);
      setSvc(null);
    }, 140);
  };
  // Touch: the first tap shows the pillar, the second follows the link.
  const tap = (i: number, s: string | null, to?: string) => (e: React.MouseEvent) => {
    if (isTouch() && (active !== i || (s !== null && svc !== s))) {
      e.preventDefault();
      show(i, s);
      return;
    }
    if (to) {
      e.preventDefault();
      navigate(to);
    }
  };
  const hoverProps = (i: number, s: string | null = null) => ({
    onMouseEnter: () => show(i, s),
    onMouseLeave: rest,
    onFocus: () => show(i, s),
    onBlur: rest,
  });

  const cur = active !== null ? nodes[active] : null;

  return (
    <div className={`pwheel${active !== null ? ` is-on on-${active}` : ""}`} ref={ref}>
      <div className="pwheel-stage">
        <svg viewBox={`0 0 ${VB} ${VB}`} className="pwheel-svg" role="group" aria-label="The three Zenith pillars and their services">
          <defs>
            {nodes.map((_, i) => {
              const a0 = -90 + 120 * i;
              const bottom = Math.sin(rad(a0 + 60)) > 0.3;
              // bottom band: the text path runs anticlockwise so the label reads upright.
              // Baselines put the capitals in the middle of the band either way.
              return <path key={i} id={`pw-arc-${i}`} d={bottom ? arc(a0 + 118, a0 + 2, 331, 0) : arc(a0 + 2, a0 + 118, 321, 1)} />;
            })}
          </defs>
          <circle className="pw-grey" cx={C} cy={C} r={GREY_OUT} />
          <circle className="pw-disc" cx={C} cy={C} r={DISC} />
          {nodes.map((p, i) => {
            const a0 = -90 + 120 * i;
            return (
              <Link
                key={p.slug}
                to={p.path}
                className={`pw-seg k-${i}`}
                style={shade(i)}
                aria-label={`${p.name}${p.blurb ? `: ${p.blurb}` : ""}`}
                {...hoverProps(i)}
                onClick={tap(i, null)}
              >
                <path className="pw-sector" d={sector(a0 + GAP / 2, a0 + 120 - GAP / 2)} />
                <text className="pw-arc-text" textAnchor="middle" aria-hidden="true">
                  <textPath href={`#pw-arc-${i}`} startOffset="50%">
                    {p.name.toUpperCase()}
                  </textPath>
                </text>
              </Link>
            );
          })}
          {/* the active pillar's direction: a thin clockwise arrow arc in the grey ring */}
          {nodes.map((_, i) => {
            const a0 = -90 + 120 * i;
            const end = pt(a0 + 108, ARROW_R);
            return (
              <g key={i} className={`pw-arrow k-${i}`} style={shade(i)} aria-hidden="true">
                <path d={arc(a0 + 12, a0 + 108, ARROW_R)} />
                <path d="M -6 -5 L 0 0 L -6 5" transform={`translate(${f(end.x)} ${f(end.y)}) rotate(${a0 + 108 + 90})`} />
              </g>
            );
          })}
          {nodes.map((p, i) =>
            services(p.slug).map((s, j) => {
              const a = serviceAngle(i, j, services(p.slug).length);
              const n = pt(a, BAND_OUT);
              const t0 = pt(a, BAND_IN - 2);
              const t1 = pt(a, GREY_OUT - 12);
              return (
                <g key={s.slug} className={`pw-node k-${i}${svc === s.slug ? " is-hot" : ""}`} style={shade(i)}>
                  <line className="pw-tick" x1={f(t0.x)} y1={f(t0.y)} x2={f(t1.x)} y2={f(t1.y)} />
                  <Link to={s.path} tabIndex={-1} aria-hidden="true" {...hoverProps(i, s.slug)} onClick={tap(i, s.slug, s.path)}>
                    <circle className="pw-hit" cx={f(n.x)} cy={f(n.y)} r={NODE_R + 9} />
                    <circle className="pw-plus-ring" cx={f(n.x)} cy={f(n.y)} r={NODE_R} />
                    <path className="pw-plus" d={`M ${f(n.x - 4.5)} ${f(n.y)} H ${f(n.x + 4.5)} M ${f(n.x)} ${f(n.y - 4.5)} V ${f(n.y + 4.5)}`} />
                    <circle className="pw-dot" cx={f(n.x)} cy={f(n.y)} r={5} />
                  </Link>
                </g>
              );
            }),
          )}
          {/* the start: a small dot at 12 o'clock */}
          <circle className="pw-start" cx={C} cy={C - BAND_OUT} r={4} aria-hidden="true" />
        </svg>
        <div className="pwheel-centre" aria-live="polite">
          {cur ? (
            <>
              <p className="pw-centre-name">{cur.name}</p>
              <p className="pw-centre-line">{cur.blurb}</p>
            </>
          ) : (
            <p className="pw-centre-line is-rest">{REST_LINE}</p>
          )}
        </div>
        {nodes.map((p, i) =>
          services(p.slug).map((s, j) => {
            const a = serviceAngle(i, j, services(p.slug).length);
            const at = pt(a, LABEL_R);
            const cos = Math.cos(rad(a));
            const sin = Math.sin(rad(a));
            // anchor the label's nearest edge to the point, so labels sit evenly around the ring
            const tx = -50 * (1 - cos);
            const ty = -50 * (1 - sin);
            const align = cos > 0.3 ? "l" : cos < -0.3 ? "r" : "c";
            return (
              <Link
                key={s.slug}
                to={s.path}
                className={`pw-label al-${align} k-${i}${svc === s.slug ? " is-hot" : ""}`}
                style={{ ...shade(i), left: `${(at.x / VB) * 100}%`, top: `${(at.y / VB) * 100}%`, transform: `translate(${tx.toFixed(1)}%, ${ty.toFixed(1)}%)` }}
                {...hoverProps(i, s.slug)}
                onClick={tap(i, s.slug)}
                aria-label={`${s.name}, ${p.name}`}
              >
                {s.name}
              </Link>
            );
          }),
        )}
      </div>
      {/* phone: the wheel stays on top, the pillars and services as a clean list below */}
      <div className="pwheel-list">
        {nodes.map((p, i) => (
          <div key={p.slug} className={`pw-list-item k-${i}${active === i ? " is-on" : ""}`}>
            <Link to={p.path} className="pw-list-head">
              {p.name} →
            </Link>
            {p.blurb && <p className="pw-list-blurb">{p.blurb}</p>}
            <ul>
              {services(p.slug).map((s) => (
                <li key={s.slug}>
                  <Link to={s.path}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
