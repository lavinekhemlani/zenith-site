import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SERVICES } from "@/v2/data/taxonomy";
import { Wordmark } from "@/components/Wordmark";

type Pillar = { slug: string; name: string; path: string; blurb?: string };

/**
 * The pillars flywheel (Lavine, 21 Dec 2026: "I like the flywheel idea", then "Can we make it better?").
 * Refined, not basic: one hairline ring, an ink dot at each pillar, small hairline chevrons on the ring
 * pointing clockwise in client-journey order (01 Office of the CFO at 12, 02 Investment Banking at 4,
 * 03 Investment Management at 8), hairline spokes to the hub, and the same Zenith wordmark as the header
 * at the hub. No pie segments, no boxes. A small ink dot with a fading trail runs the ring (9s a lap),
 * each node pulses as it passes, and scrolling through the section adds momentum.
 * Hover or tap a pillar: its blurb and services open in the deck type scale. Click opens the pillar page.
 * Phone: tap shows the blurb and services below the ring. History: v1 triangle 9c850e7, v2 ring b0ba7b5,
 * arrows c8385dd.
 */
const ORDER = ["office-of-the-cfo", "investment-banking", "investment-management"];
const C = 300;
const R = 210;
const HUB = 64;
const ANGLE = [-90, 30, 150]; // 12, 4 and 8 o'clock
const LOOP = 9; // seconds per lap
const TRAIL = 12; // trail dots behind the traveller
const TRAIL_STEP = 1.9; // degrees between trail dots
const rad = (deg: number) => (deg * Math.PI) / 180;
const pt = (deg: number, r = R) => ({ x: C + r * Math.cos(rad(deg)), y: C + r * Math.sin(rad(deg)) });

export function PillarRing({ pillars }: { pillars: Pillar[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const trail = useRef<(SVGCircleElement | null)[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const nodes = ORDER.map((slug) => pillars.find((p) => p.slug === slug)).filter((p): p is Pillar => Boolean(p));

  // Draw-in on first scroll into view (left drawn when already on screen, e.g. screenshots).
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    el.classList.add("armed");
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Flywheel: one lap per LOOP seconds; scrolling through the section adds up to 2.5x, easing back over ~1.5s.
  useEffect(() => {
    const el = ref.current;
    const d = dot.current;
    if (!el || !d) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const base = 360 / LOOP;
    const marks = Array.from(el.querySelectorAll<SVGGElement>(".pring-mark"));
    let angle = -90;
    let boost = 0;
    let lastY = window.scrollY;
    let last = performance.now();
    let raf = 0;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const dy = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      if (r.bottom > 0 && r.top < window.innerHeight) boost = Math.min(1.5, boost + dy / 400);
    };
    const place = (c: SVGCircleElement | null, deg: number) => {
      if (!c) return;
      const p = pt(deg);
      c.setAttribute("cx", p.x.toFixed(2));
      c.setAttribute("cy", p.y.toFixed(2));
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      boost *= Math.exp(-dt / 1.5);
      const prev = angle;
      angle += base * (1 + boost) * dt;
      ANGLE.forEach((a0, i) => {
        for (const a of [a0, a0 + 360]) {
          if (prev < a && angle >= a) {
            const m = marks[i];
            if (m) {
              m.classList.remove("pulse");
              void m.getBoundingClientRect();
              m.classList.add("pulse");
            }
          }
        }
      });
      if (angle >= 270) angle -= 360;
      place(d, angle);
      trail.current.forEach((c, k) => place(c, angle - (k + 1) * TRAIL_STEP));
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const P = ANGLE.map((a) => pt(a));
  const isPhone = () => typeof window !== "undefined" && window.matchMedia("(max-width: 760px)").matches;
  const services = (slug: string) => SERVICES.filter((s) => s.pillar === slug);
  const start = pt(-90);

  return (
    <div className={`pring${active !== null ? ` on-${active}` : ""}`} ref={ref} onMouseLeave={() => !isPhone() && setActive(null)}>
      <div className="pring-stage">
        <svg viewBox="0 0 600 600" className="pring-svg" aria-hidden="true">
          {/* a path, not a <circle>: Chrome rounds pathLength on circles and leaves a gap in the hairline */}
          <path className="pring-ring" d={`M ${C} ${C - R} A ${R} ${R} 0 1 1 ${C} ${C + R} A ${R} ${R} 0 1 1 ${C} ${C - R}`} pathLength={1} />
          <circle className="pring-hub" cx={C} cy={C} r={HUB} />
          {P.map((p, i) => {
            const s = pt(ANGLE[i], HUB);
            return <line key={`s${i}`} className={`pring-spoke k-${i}`} x1={p.x} y1={p.y} x2={s.x} y2={s.y} pathLength={1} />;
          })}
          {ANGLE.map((a0, i) => {
            const mid = a0 + 60;
            const at = pt(mid);
            return (
              <path
                key={`c${i}`}
                className={`pring-chev k-${i}`}
                d="M -3.5 -5.5 L 2.5 0 L -3.5 5.5"
                transform={`translate(${at.x.toFixed(2)} ${at.y.toFixed(2)}) rotate(${mid + 90})`}
              />
            );
          })}
          {P.map((p, i) => (
            <g key={`m${i}`} className={`pring-mark k-${i}`}>
              <circle cx={p.x} cy={p.y} r={14} className="pring-halo" />
              <circle cx={p.x} cy={p.y} r={5} className="pring-dotnode" />
            </g>
          ))}
          {Array.from({ length: TRAIL }, (_, k) => (
            <circle
              key={`t${k}`}
              ref={(c) => (trail.current[k] = c)}
              className="pring-trail"
              r={3.2 - (k * 2.2) / TRAIL}
              cx={start.x}
              cy={start.y}
              style={{ opacity: 0.42 * (1 - k / TRAIL) }}
            />
          ))}
          <circle ref={dot} className="pring-traveller" r={3.6} cx={start.x} cy={start.y} />
        </svg>
        <div className="pring-centre">
          <Wordmark size={24} />
        </div>
        {nodes.map((p, i) => {
          const at = P[i];
          return (
            <div
              key={p.slug}
              className={`pring-node k-${i}`}
              style={{ left: `${(at.x / 600) * 100}%`, top: `${(at.y / 600) * 100}%` }}
              onMouseEnter={() => !isPhone() && setActive(i)}
            >
              <Link
                to={p.path}
                className="pring-label"
                onFocus={() => setActive(i)}
                onClick={(e) => {
                  if (isPhone() && active !== i) {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
              >
                <span className="pring-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="pring-name">{p.name}</span>
              </Link>
              <div className="pring-panel">
                {p.blurb && <p className="pring-blurb">{p.blurb}</p>}
                <ul className="pring-services">
                  {services(p.slug).map((s) => (
                    <li key={s.slug}>
                      <Link to={s.path}>{s.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
      <div className="pring-below" aria-live="polite">
        {active !== null && nodes[active] && (
          <div>
            <p className="pring-below-head">
              <span className="pring-num">{String(active + 1).padStart(2, "0")}</span>
              <Link to={nodes[active].path}>{nodes[active].name} →</Link>
            </p>
            {nodes[active].blurb && <p className="pring-blurb">{nodes[active].blurb}</p>}
            <ul>
              {services(nodes[active].slug).map((s) => (
                <li key={s.slug}>
                  <Link to={s.path}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
