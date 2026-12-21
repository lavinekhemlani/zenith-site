import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

type Pillar = { slug: string; name: string; path: string; blurb: string };

/**
 * Option C, "the shared core" (Lavine, 21 Dec 2026): three pillar cards hang by thin lines
 * from one ink bar that carries the shared-network sentence. On phone it becomes a vertical
 * spine with the cards hanging off it. The lines draw in once on scroll; the prerendered
 * HTML shows them drawn, so nothing depends on script.
 */
export function PillarCore({ pillars, core, after }: { pillars: Pillar[]; core: string; after?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.85) return; // already on screen: leave drawn
    el.classList.add("armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="pcore" ref={ref}>
      <div className="pcore-spine">
      <div className="pcore-cards">
        {pillars.map((p) => (
          <Link key={p.slug} to={p.path} className="pcore-card">
            <h3>{p.name}</h3>
            <p>{p.blurb}</p>
            <span className="pcore-stem" aria-hidden="true" />
          </Link>
        ))}
      </div>
      <div className="pcore-bar">
        <p>{core}</p>
      </div>
      </div>
      {after && <p className="pcore-after">{after}</p>}
    </div>
  );
}
