import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SERVICES } from "@/v2/data/taxonomy";
import { Wordmark } from "@/components/Wordmark";
import platform from "@/content/platform.json";

type Pillar = { slug: string; name: string; path: string; blurb?: string };

/**
 * The pillars wheel (Lavine, 21 Dec 2026: "I like this style more for our connect platform", an
 * "Our investment process" wheel). An ink disc at the centre with one sentence in white, a light grey
 * ring, and an outer hairline ring split into three arc segments (the pillars, clockwise from 12:
 * Investment Banking, Office of the CFO, Investment Management) with letter-spaced labels on the curve.
 * The active segment is filled ink, a thin arrow arc in the grey ring shows the clockwise flow, and the
 * centre swaps to that pillar's blurb. Services sit as "+" nodes on the outer ring, each with a short
 * tick into the grey ring and a two-line label outside. Idle: the active segment moves on slowly (off
 * under prefers-reduced-motion). Phone: the wheel takes the full width and a list sits below it.
 * History: flywheel 40ef423 (PillarRing with .pring-*), v1 triangle 9c850e7, v2 plain ring b0ba7b5.
 */
const ORDER = ["investment-banking", "office-of-the-cfo", "investment-management"];
// Centre line at rest: an existing sentence, the first line of the Investment Banking page's second paragraph (platform.json).
const IB = platform.pillars.find((p) => p.slug === "investment-banking");
const REST_LINE = IB ? IB.body[1].split(". ")[0].replace(/\.?$/, ".") : "";
const C = 320;
const DISC = 172;
const GREY_OUT = 244;
const BAND_IN = 252;
const BAND_OUT = 300;
const NODE_R = 10;
const ARROW_R = 208;
const LABEL_R = 326;
const STEP = 4200; // ms per segment when idle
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

export function PillarRing({ pillars }: { pillars: Pillar[] }) {
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const hover = useRef(false);
  const nodes = ORDER.map((slug) => pillars.find((p) => p.slug === slug)).filter((p): p is Pillar => Boolean(p));
  const services = (slug: string) => SERVICES.filter((s) => s.pillar === slug);
  const isTouch = () => typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;

  // Idle loop: the active segment moves on clockwise every few seconds while the wheel is on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver((es) => (visible = es.some((e) => e.isIntersecting)), { threshold: 0.25 }) : null;
    io?.observe(el);
    const id = window.setInterval(() => {
      if (hover.current || !visible || document.hidden) return;
      setActive((a) => (a === null ? 0 : (a + 1) % 3));
    }, STEP);
    return () => {
      window.clearInterval(id);
      io?.disconnect();
    };
  }, []);

  const enter = (i: number) => {
    hover.current = true;
    setActive(i);
  };
  // Touch: the first tap shows the pillar, the second follows the link.
  const tap = (i: number) => (e: React.MouseEvent) => {
    if (isTouch() && active !== i) {
      e.preventDefault();
      hover.current = true;
      setActive(i);
    }
  };

  const cur = active !== null ? nodes[active] : null;

  return (
    <div
      className={`pwheel${active !== null ? ` on-${active}` : ""}`}
      ref={ref}
      onMouseLeave={() => {
        hover.current = false;
      }}
    >
      <div className="pwheel-stage">
        <svg viewBox="0 0 640 640" className="pwheel-svg" role="group" aria-label="The three Zenith pillars and their services">
          <defs>
            {nodes.map((_, i) => {
              const a0 = -90 + 120 * i;
              const mid = a0 + 60;
              const bottom = Math.sin(rad(mid)) > 0.3;
              // bottom segment: the text path runs anticlockwise so the label reads upright
              return (
                <path
                  key={i}
                  id={`pw-arc-${i}`}
                  d={bottom ? arc(a0 + 118, a0 + 2, 282, 0) : arc(a0 + 2, a0 + 118, 270, 1)}
                />
              );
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
                aria-label={`${p.name}${p.blurb ? `: ${p.blurb}` : ""}`}
                onMouseEnter={() => enter(i)}
                onFocus={() => setActive(i)}
                onClick={tap(i)}
              >
                <path className="pw-sector" d={sector(a0 + 0.6, a0 + 119.4)} />
                <text className="pw-arc-text" textAnchor="middle" aria-hidden="true">
                  <textPath href={`#pw-arc-${i}`} startOffset="50%">
                    {p.name.toUpperCase()}
                  </textPath>
                </text>
              </Link>
            );
          })}
          {/* the clockwise flow: a thin arrow arc in the grey ring under the active segment */}
          <g className="pw-arrow" style={{ transform: `rotate(${(active ?? 0) * 120}deg)` }} aria-hidden="true">
            <path d={arc(-80, 20, ARROW_R)} />
            <path d="M -5 -4.5 L 0 0 L -5 4.5" transform={`translate(${f(pt(20, ARROW_R).x)} ${f(pt(20, ARROW_R).y)}) rotate(${20 + 90})`} />
          </g>
          {nodes.map((p, i) =>
            services(p.slug).map((s, j) => {
              const a = -90 + 120 * i + 15 + 30 * j;
              const n = pt(a, BAND_OUT);
              const t0 = pt(a, BAND_IN);
              const t1 = pt(a, GREY_OUT - 10);
              return (
                <g key={s.slug} className={`pw-node k-${i}`}>
                  <line className="pw-tick" x1={t0.x} y1={t0.y} x2={t1.x} y2={t1.y} />
                  <Link
                    to={s.path}
                    tabIndex={-1}
                    aria-hidden="true"
                    onMouseEnter={() => enter(i)}
                    onClick={(e) => {
                      if (isTouch() && active !== i) {
                        e.preventDefault();
                        setActive(i);
                      } else {
                        e.preventDefault();
                        navigate(s.path);
                      }
                    }}
                  >
                    <circle className="pw-hit" cx={n.x} cy={n.y} r={NODE_R + 8} />
                    <circle className="pw-plus-ring" cx={n.x} cy={n.y} r={NODE_R} />
                    <path className="pw-plus" d={`M ${f(n.x - 4)} ${f(n.y)} H ${f(n.x + 4)} M ${f(n.x)} ${f(n.y - 4)} V ${f(n.y + 4)}`} />
                  </Link>
                </g>
              );
            }),
          )}
          {/* the start: a filled dot at 12 o'clock */}
          <circle className="pw-start" cx={C} cy={C - BAND_OUT} r={5} aria-hidden="true" />
        </svg>
        <div className="pwheel-centre" aria-live="polite">
          <Wordmark size={20} />
          {cur ? (
            <>
              <p className="pw-centre-name">{cur.name}</p>
              <p className="pw-centre-line">{cur.blurb}</p>
            </>
          ) : (
            <p className="pw-centre-line">{REST_LINE}</p>
          )}
        </div>
        {nodes.map((p, i) =>
          services(p.slug).map((s, j) => {
            const a = -90 + 120 * i + 15 + 30 * j;
            const at = pt(a, LABEL_R);
            const cos = Math.cos(rad(a));
            const sin = Math.sin(rad(a));
            const side = cos >= 0 ? "r" : "l";
            const ty = -50 * (1 - sin);
            return (
              <Link
                key={s.slug}
                to={s.path}
                className={`pw-label side-${side} k-${i}`}
                style={{ left: `${(at.x / 640) * 100}%`, top: `${(at.y / 640) * 100}%`, transform: `translate(${side === "r" ? 0 : -100}%, ${ty.toFixed(1)}%)` }}
                onMouseEnter={() => enter(i)}
                onFocus={() => setActive(i)}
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
