import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import "@/v2/styles/zenith.css";
import { INDUSTRIES, SERVICES } from "@/v2/data/taxonomy";
import platform from "@/content/platform.json";
import { Wordmark } from "@/components/Wordmark";
import { THESES } from "@/v2/data/theses";

// Right-hand nav (Lavine 21 Dec 2026: "there should just be like a drop down on the header ... so it looks less cluttered"):
// one "Firm" dropdown + Contact. One list feeds the desktop dropdown and the mobile menu.
const CASE_STUDIES = { path: "/work", name: "Case studies" };
const COMMUNITY = platform.pillars.find((p) => p.slug === "community");
// Lavine 21 Dec 2026: "where is the impact ... on the header". Zenith Impact lives on /community#impact.
const IMPACT = { path: "/community#impact", name: "Impact" };
const CONTACT = platform.secondary.find((s) => s.path === "/contact") ?? { path: "/contact", name: "Contact" };
const FIRM = [
  ...(COMMUNITY ? [{ path: COMMUNITY.path, name: COMMUNITY.name }] : []),
  IMPACT,
  CASE_STUDIES,
  ...platform.secondary.filter((s) => s.path !== "/industries" && s.path !== "/contact"),
];

const THESIS_BY_PILLAR: Record<string, string[]> = {
  "investment-banking": ["commodities", "maritime"],
  "investment-management": ["lp-liquidity", "secondaries"],
};

let firmFollowed = false;

/** "Firm" dropdown: opens on hover, focus or click; Escape and click outside close it; links reachable by Tab. */
function FirmMenu({ current }: { current: (to: string) => "page" | "location" | undefined }) {
  const [open, setOpen] = useState(false);
  const [hush, setHush] = useState(false); // Escape closes it even while hovered or focused
  const ref = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const { pathname, hash } = useLocation();
  useEffect(() => {
    // After a link in the menu is followed, keep it closed even though the pointer is still over it
    // (the header re-mounts with each page, so the flag lives outside the component).
    if (firmFollowed) setHush(true);
    firmFollowed = false;
    setOpen(false);
  }, [pathname, hash]);
  useEffect(() => {
    const down = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", down);
    return () => document.removeEventListener("mousedown", down);
  }, []);
  const active = FIRM.some((l) => current(l.path));
  return (
    <div
      ref={ref}
      className={`iq-item iq-firm${open ? " is-open" : ""}${hush ? " is-hushed" : ""}`}
      onMouseLeave={() => setHush(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          setHush(true);
          btn.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) {
          setOpen(false);
          setHush(false);
        }
      }}
    >
      <button
        ref={btn}
        type="button"
        className={`iq-firm-btn${active ? " is-current" : ""}`}
        aria-expanded={open && !hush}
        aria-controls="iq-firm-drop"
        onClick={() => {
          setHush(false);
          setOpen(!open);
        }}
      >
        About
      </button>
      <div className="iq-drop" id="iq-firm-drop">
        {FIRM.map((l) => (
          <Link key={l.path} to={l.path} aria-current={current(l.path)} onClick={() => { firmFollowed = true; setHush(true); }}>
            {l.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

/* Design only: the iconiq header and footer look, with main's nav items in main's order. */

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);
  const current = (to: string) => {
    const [path, frag] = to.split("#");
    if (frag) return pathname === path && hash === `#${frag}` ? ("location" as const) : undefined;
    return pathname === path || pathname.startsWith(`${path}/`) ? ("page" as const) : undefined;
  };
  return (
    <header className="iq-header">
      <div className="container iq-bar">
        <Link to="/" className="iq-logo" aria-label="Zenith home">
          <Wordmark size={24} />
        </Link>
        <nav className="iq-nav" aria-label="Pillars">
          {/* Lavine 21 Dec 2026: "lets swap industries and community": Industries sits with the pillars, Community moves right. */}
          {platform.pillars.filter((p) => p.slug !== "community").map((p) => (
            <div className="iq-item" key={p.slug}>
              <Link to={p.path} aria-current={current(p.path)}>
                {p.name}
              </Link>
              <div className="iq-drop">
                <Link to={p.path}>{p.name} overview →</Link>
                <p>{p.blurb}</p>
                {SERVICES.filter((s) => s.pillar === p.slug).map((s) => (
                  <Link key={s.slug} to={s.path}>
                    {s.name}
                  </Link>
                ))}
                {/* Lavine 26 Dec 2026: theses under their pillar (commodities, maritime -> IB; LP liquidity, secondaries -> IM). */}
                {THESIS_BY_PILLAR[p.slug] && (
                  <>
                    <div className="iq-drop-label mono">Theses</div>
                    {THESES.filter((t) => THESIS_BY_PILLAR[p.slug].includes(t.id)).map((t) => (
                      <Link key={t.id} to={`/thesis/${t.id}`}>
                        {t.tab}
                      </Link>
                    ))}
                  </>
                )}
                {/* Lavine 21 Dec 2026: "We should also the industries" under Investment Banking. */}
                {p.slug === "investment-banking" && (
                  <>
                    <div className="iq-drop-label mono">Industries</div>
                    {INDUSTRIES.map((i) => (
                      <Link key={i.slug} to={i.path}>
                        {i.name}
                      </Link>
                    ))}
                  </>
                )}
              </div>
            </div>
          ))}
          <div className="iq-item">
            <Link to="/industries" aria-current={current("/industries")}>
              Industries
            </Link>
            <div className="iq-drop">
              <Link to="/industries">Industries overview →</Link>
              {INDUSTRIES.map((i) => (
                <Link key={i.slug} to={i.path}>
                  {i.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>
        <nav className="iq-right" aria-label="Secondary">
          <div className="iq-item">
            <Link to="/thesis" aria-current={current("/thesis")}>
              Theses
            </Link>
            <div className="iq-drop">
              <Link to="/thesis">Theses overview →</Link>
              {THESES.map((t) => (
                <Link key={t.id} to={`/thesis/${t.id}`}>
                  {t.tab}
                </Link>
              ))}
            </div>
          </div>
          <FirmMenu current={current} />
          <Link className="iq-contact" to={CONTACT.path} aria-current={current(CONTACT.path)}>
            {CONTACT.name}
          </Link>
        </nav>
        <button className="iq-toggle" aria-expanded={open} aria-controls="iq-mobile" onClick={() => setOpen(!open)}>
          {open ? "Close menu" : "Open menu"}
        </button>
      </div>
      {open && (
        <nav id="iq-mobile" aria-label="Mobile navigation" className="container iq-mobile">
          {platform.pillars.filter((p) => p.slug !== "community").map((p) => (
            <div key={p.slug}>
              <Link to={p.path}>{p.name} →</Link>
              {SERVICES.filter((s) => s.pillar === p.slug).map((s) => (
                <Link className="sub" to={s.path} key={s.slug}>
                  {s.name}
                </Link>
              ))}
              {p.slug === "investment-banking" && (
                <>
                  <div className="iq-mobile-label mono">Industries</div>
                  {INDUSTRIES.map((i) => (
                    <Link className="sub" to={i.path} key={i.slug}>
                      {i.name}
                    </Link>
                  ))}
                </>
              )}
            </div>
          ))}
          <div>
            <Link to="/industries">Industries →</Link>
            {INDUSTRIES.map((i) => (
              <Link className="sub" to={i.path} key={i.slug}>
                {i.name}
              </Link>
            ))}
          </div>
          <div>
            <Link to="/thesis">Theses →</Link>
            {THESES.map((t) => (
              <Link className="sub" to={`/thesis/${t.id}`} key={t.id}>
                {t.tab}
              </Link>
            ))}
          </div>
          <div>
            <div className="iq-mobile-label mono">About</div>
            {FIRM.map((l) => (
              <Link className="sub" key={l.path} to={l.path}>
                {l.name}
              </Link>
            ))}
          </div>
          <Link to={CONTACT.path}>{CONTACT.name}</Link>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const col = (title: string, links: { path: string; name: string }[]) => (
    <div>
      <p className="mono" style={{ marginBottom: 18 }}>
        {title}
      </p>
      <ul>
        {links.map((l) => (
          <li key={l.path}>
            <Link to={l.path}>{l.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer className="iq-footer">
      <div className="container">
        <div className="iq-footer-grid">
          {/* Lavine 21 Dec 2026, footer "does not" make sense: one row, pillars + Industries + Firm; no duplicates. */}
          {platform.pillars.filter((p) => p.slug !== "community").map((p) => (
            <div key={p.slug}>
              {col(p.name, [
                { path: p.path, name: "Overview" },
                ...SERVICES.filter((s) => s.pillar === p.slug),
              ])}
            </div>
          ))}
          {col("Industries", INDUSTRIES)}
          {col("About", [
            { path: "/community", name: "Community" },
            { path: "/community#nextgen", name: "NextGen" },
            IMPACT,
            CASE_STUDIES,
            ...platform.secondary.filter((s) => s.path !== "/industries"),
          ])}
        </div>
        <div className="iq-footer-base">
          <Link to="/" className="iq-wordmark" aria-label="Zenith home">
            <Wordmark size={24} />
          </Link>
          <nav className="iq-legal" aria-label="Legal">
            <span>© {new Date().getFullYear()} Zenith Group</span>
            <Link to="/legal">Legal</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </nav>
        </div>
        {/* Approved by Lavine, 21 Dec 2026 */}
        <p className="iq-disclaimer">
          Nothing on this site is an offer, a solicitation or investment advice. Where a credit or equity placement
          requires a licence, it is carried out by or through licensed partners.
        </p>
      </div>
    </footer>
  );
}

export function V2Layout({ children }: { children: ReactNode }) {
  return (
    <div className="zen" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}
