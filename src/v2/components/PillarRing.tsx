import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SERVICES } from "@/v2/data/taxonomy";

type Pillar = { slug: string; name: string; path: string };

/**
 * Pillars diagram v2, "one ring" (Lavine, 21 Dec 2026: "The diagram is interesting. Can we make it
 * better?"). One thin circle is the platform, Zenith at its centre, the pillars on the ring at 12, 4
 * and 8 o'clock in client-journey order (01 Office of the CFO, 02 Investment Banking, 03 Investment
 * Management), joined by arcs and spokes. A small ink dot travels the ring every 9s and each node
 * pulses as it passes. Hover or tap a pillar: its arc and spoke darken and its own service names
 * fan out. Click opens the pillar page. Phone: tap shows the services below the ring.
 * v1 (triangle with boxes) is PillarCore.tsx in git history.
 */
const ORDER = ["office-of-the-cfo", "investment-banking", "investment-management"];
const C = 300;
const R = 210;
const ANGLE = [-90, 30, 150]; // 12, 4 and 8 o'clock
const pt = (deg: number) => ({ x: C + R * Math.cos((deg * Math.PI) / 180), y: C + R * Math.sin((deg * Math.PI) / 180) });
const LOOP = 9; // seconds per lap

export function PillarRing({ pillars }: { pillars: Pillar[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const navigate = useNavigate();
  const nodes = ORDER.map((slug) => pillars.find((p) => p.slug === slug)).filter((p): p is Pillar => Boolean(p));

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return; // on screen: leave drawn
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

  const P = ANGLE.map(pt);
  // arc i runs clockwise from node i to node i+1 (the journey 01 -> 02 -> 03 -> 01)
  const arcs = P.map((a, i) => {
    const b = P[(i + 1) % 3];
    return `M ${a.x} ${a.y} A ${R} ${R} 0 0 1 ${b.x} ${b.y}`;
  });
  const lap = `M ${P[0].x} ${P[0].y} A ${R} ${R} 0 1 1 ${C} ${C + R} A ${R} ${R} 0 1 1 ${P[0].x} ${P[0].y}`;
  const isPhone = () => typeof window !== "undefined" && window.matchMedia("(max-width: 760px)").matches;

  return (
    <div className={`pring${active !== null ? ` on-${active}` : ""}`} ref={ref} onMouseLeave={() => !isPhone() && setActive(null)}>
      <div className="pring-stage">
        <svg viewBox="0 0 600 600" className="pring-svg" aria-hidden="true">
          <circle className="pring-circle" cx={C} cy={C} r={R} pathLength={1} />
          {arcs.map((d, i) => (
            <path key={`a${i}`} className={`pring-arc k-${i}`} d={d} pathLength={1} />
          ))}
          {P.map((p, i) => (
            <line key={`s${i}`} className={`pring-spoke k-${i}`} x1={p.x} y1={p.y} x2={C} y2={C} pathLength={1} />
          ))}
          {P.map((p, i) => (
            <g key={`m${i}`} className={`pring-mark k-${i}`} style={{ animationDelay: `${(i * LOOP) / 3}s` }}>
              <circle cx={p.x} cy={p.y} r={14} className="pring-halo" />
              <circle cx={p.x} cy={p.y} r={5} className="pring-dotnode" />
            </g>
          ))}
          <circle className="pring-traveller" r={3.5}>
            <animateMotion dur={`${LOOP}s`} repeatCount="indefinite" path={lap} />
          </circle>
        </svg>
        <div className="pring-centre">
          <span>Zenith</span>
        </div>
        {nodes.map((p, i) => {
          const at = P[i];
          return (
            <div key={p.slug} className={`pring-node k-${i} side-${i === 2 ? "l" : "r"}`} style={{ left: `${(at.x / 600) * 100}%`, top: `${(at.y / 600) * 100}%` }} onMouseEnter={() => !isPhone() && setActive(i)}>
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
              <ul className="pring-services">
                {SERVICES.filter((s) => s.pillar === p.slug).map((s) => (
                  <li key={s.slug}>
                    <Link to={s.path}>{s.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="pring-below" aria-live="polite">
        {active !== null && nodes[active] && (
          <div>
            <p className="pring-below-head">
              <span className="pring-num">{String(active + 1).padStart(2, "0")}</span>
              <Link to={nodes[active].path} onClick={() => navigate(nodes[active].path)}>
                {nodes[active].name} →
              </Link>
            </p>
            <ul>
              {SERVICES.filter((s) => s.pillar === nodes[active].slug).map((s) => (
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
