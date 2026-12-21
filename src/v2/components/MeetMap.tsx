import { useState } from "react";
import world from "@/v2/data/worldDots.json";

/**
 * "Where we meet" (Lavine, 21 Dec 2026: "show a map like we did for the ZAR one").
 * A dotted world map, built once offline from world-atlas land-110m (equirectangular, bounds in worldDots.json),
 * inlined as one SVG path: no map service at runtime. Chapters that exist are solid ink dots; cities we have not
 * met in yet are outlined ("Coming next"), so the map never claims a meetup that has not happened.
 * Hover, focus or tap a city to see its name. The city list sits under the map at every width.
 */
export type City = { name: string; lat: number; lon: number; chapter: boolean };

const [LON0, LON1, LAT0, LAT1] = world.bounds;
const W = world.width, H = world.height;
const K = W / (LON1 - LON0);
// Abu Dhabi sits ~3px from Dubai at this scale; nudge it so both dots stay tappable (display only).
const NUDGE: Record<string, [number, number]> = { "Abu Dhabi": [-6, 5] };
const xy = (c: City): [number, number] => {
  const [dx, dy] = NUDGE[c.name] ?? [0, 0];
  return [(c.lon - LON0) * K + dx, (LAT1 - c.lat) * K + dy];
};

/**
 * Compact, static version for the home NextGen row (Lavine, 21 Dec 2026: "Photos or diagram this looks too word heavy").
 * No buttons or focus stops inside, because the whole row is one link; only the small Chapters / Coming next key.
 */
export function MeetMapCompact({ cities, legend }: { cities: City[]; legend: { chapter: string; next?: string } }) {
  return (
    <div className="mm mm-compact">
      <svg viewBox={`0 0 ${W} ${H}`} className="mm-svg" aria-hidden="true">
        <path d={world.path} className="mm-land" />
        {cities.map((c) => {
          const [x, y] = xy(c);
          return (
            <g key={c.name} className={`mm-city${c.chapter ? " is-chapter" : ""}`}>
              {c.chapter && <circle cx={x} cy={y} r={11} className="mm-halo" />}
              <circle cx={x} cy={y} r={5.5} className="mm-dot" />
            </g>
          );
        })}
      </svg>
      <div className="mm-compact-key">
        <p className="mono mm-key">
          <i className="mm-swatch is-chapter" aria-hidden="true" />
          {legend.chapter}
        </p>
        {legend.next && cities.some((c) => !c.chapter) && (
          <p className="mono mm-key">
            <i className="mm-swatch" aria-hidden="true" />
            {legend.next}
          </p>
        )}
      </div>
    </div>
  );
}

export function MeetMap({ cities, legend }: { cities: City[]; legend: { chapter: string; next?: string } }) {
  const [active, setActive] = useState<string | null>(null);
  const on = cities.find((c) => c.name === active);
  const groups = [
    { key: "chapter", label: legend.chapter, items: cities.filter((c) => c.chapter) },
    { key: "next", label: legend.next ?? "", items: cities.filter((c) => !c.chapter) },
  ].filter((g) => g.items.length > 0); // Lavine 21 Dec 2026: active in every city, so no "Coming next" group.
  return (
    <div className="mm">
      <div className="mm-stage" onMouseLeave={() => setActive(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} className="mm-svg" role="img" aria-label={`Map: ${groups.map((g) => `${g.label} ${g.items.map((c) => c.name).join(", ")}`).join("; ")}`}>
          <path d={world.path} className="mm-land" />
          {cities.map((c) => {
            const [x, y] = xy(c);
            return (
              <g
                key={c.name}
                className={`mm-city${c.chapter ? " is-chapter" : ""}${active === c.name ? " is-on" : ""}`}
                tabIndex={0}
                role="button"
                aria-label={`${c.name}, ${c.chapter ? "Chapter" : legend.next}`}
                onMouseEnter={() => setActive(c.name)}
                onFocus={() => setActive(c.name)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(active === c.name ? null : c.name)}
              >
                <circle cx={x} cy={y} r={16} className="mm-hit" />
                {c.chapter && <circle cx={x} cy={y} r={11} className="mm-halo" />}
                <circle cx={x} cy={y} r={5.5} className="mm-dot" />
              </g>
            );
          })}
        </svg>
        {on && (
          <div className="mm-tip" style={{ left: `${(xy(on)[0] / W) * 100}%`, top: `${(xy(on)[1] / H) * 100}%` }} role="status">
            {on.name}
            <span>{on.chapter ? "Chapter" : legend.next}</span>
          </div>
        )}
      </div>
      <div className="mm-list">
        {groups.map((g) => (
          <div key={g.key} className="mm-group">
            <p className="mono mm-key">
              <i className={`mm-swatch${g.key === "chapter" ? " is-chapter" : ""}`} aria-hidden="true" />
              {g.label}
            </p>
            <ul>
              {g.items.map((c) => (
                <li key={c.name}>
                  <button type="button" className={active === c.name ? "is-on" : ""} onMouseEnter={() => setActive(c.name)} onFocus={() => setActive(c.name)} onClick={() => setActive(c.name)}>
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
