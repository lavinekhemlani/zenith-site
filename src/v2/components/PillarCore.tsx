import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { SERVICES } from "@/v2/data/taxonomy";

type Pillar = { slug: string; name: string; path: string };

/**
 * The three pillars as one connected system (Lavine, 21 Dec 2026: "It just needs to be like a
 * chart or a visual"). A central Zenith node; the three pillars around it in a triangle; lines
 * from each pillar to the centre and to each other. Each node lists main's own service names and
 * links to its pillar page. Lines draw in once on scroll (the prerendered HTML shows them drawn);
 * hovering a node lights it and its links. Phone: centre on top, nodes stacked on a spine.
 */
const POS: Record<string, { x: number; y: number; key: string }> = {
  "investment-banking": { x: 50, y: 13, key: "a" },
  "office-of-the-cfo": { x: 15, y: 83, key: "b" },
  "investment-management": { x: 85, y: 83, key: "c" },
};
const CENTRE = { x: 50, y: 57 };

export function PillarCore({ pillars }: { pillars: Pillar[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return; // on screen: leave drawn
    el.classList.add("armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const nodes = pillars.filter((p) => POS[p.slug]);
  const spokes = nodes.map((p) => ({ k: POS[p.slug].key, a: POS[p.slug], b: CENTRE }));
  const edges = nodes.flatMap((p, i) =>
    nodes.slice(i + 1).map((q) => ({ k: `${POS[p.slug].key}${POS[q.slug].key}`, a: POS[p.slug], b: POS[q.slug] })),
  );

  return (
    <div className="pnet" ref={ref}>
      <svg className="pnet-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {edges.map((l) => (
          <line key={l.k} className={`pnet-edge ${l.k.split("").map((c) => `l-${c}`).join(" ")}`} x1={l.a.x} y1={l.a.y} x2={l.b.x} y2={l.b.y} vectorEffect="non-scaling-stroke" />
        ))}
        {spokes.map((l) => (
          <line key={l.k} className={`pnet-spoke l-${l.k}`} x1={l.a.x} y1={l.a.y} x2={l.b.x} y2={l.b.y} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div className="pnet-centre" style={{ left: `${CENTRE.x}%`, top: `${CENTRE.y}%` }}>
        <span>Zenith</span>
      </div>
      {nodes.map((p) => (
        <Link
          key={p.slug}
          to={p.path}
          className={`pnet-node n-${POS[p.slug].key}`}
          style={{ left: `${POS[p.slug].x}%`, top: `${POS[p.slug].y}%` }}
        >
          <h3>{p.name}</h3>
          <ul>
            {SERVICES.filter((s) => s.pillar === p.slug).map((s) => (
              <li key={s.slug}>{s.name}</li>
            ))}
          </ul>
        </Link>
      ))}
    </div>
  );
}
