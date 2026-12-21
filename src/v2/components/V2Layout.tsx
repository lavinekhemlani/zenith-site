import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import "@/v2/styles/zenith.css";
import { BUSINESSES, COMMUNITY, DIVISIONS, SERVICES } from "@/v2/data/taxonomy";
import platform from "@/content/platform.json";
import disclosures from "@/content/disclosures.json";
import { WHATSAPP_URL, mailtoHref } from "@/lib/mailto";

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const current = (path: string) => (pathname === path || pathname.startsWith(`${path}/`) ? ("page" as const) : undefined);
  return (
    <header className="iq-header">
      <div className="container iq-bar">
        <Link to="/" className="iq-logo" aria-label="Zenith home">
          ZENITH
        </Link>
        <nav className="iq-nav" aria-label="Businesses">
          {BUSINESSES.map((p) => {
            const services = SERVICES.filter((s) => s.pillar === p.slug);
            return (
              <div className="iq-item" key={p.slug}>
                <Link to={p.path} aria-current={current(p.path)}>
                  {p.name}
                </Link>
                {services.length > 0 && (
                  <div className="iq-drop">
                    <p>{p.blurb}</p>
                    {services.map((s) => (
                      <Link key={s.slug} to={s.path}>
                        {s.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <nav className="iq-right" aria-label="Firm">
          {platform.secondary.map((s) => (
            <Link key={s.path} to={s.path} aria-current={current(s.path)}>
              {s.name}
            </Link>
          ))}
          <Link to="/contact" className="iq-cta">
            Book a credit review
          </Link>
        </nav>
        <button className="iq-toggle" aria-expanded={open} aria-controls="iq-mobile" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="iq-mobile" aria-label="Mobile navigation" className="container iq-mobile">
          {BUSINESSES.map((p) => (
            <div key={p.slug}>
              <Link to={p.path}>{p.name}</Link>
            </div>
          ))}
          {platform.secondary.map((s) => (
            <Link key={s.path} to={s.path}>
              {s.name}
            </Link>
          ))}
          <Link to="/contact">Book a credit review</Link>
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
          {col("Businesses", [...BUSINESSES.map((p) => ({ path: p.path, name: p.name })), { path: COMMUNITY.path, name: COMMUNITY.name }])}
          {col("Industries", DIVISIONS.map((d) => ({ path: d.path, name: d.short })))}
          {col("Explore", [
            { path: "/firm/team", name: "Team" },
            { path: "/work", name: "Case studies" },
            { path: "/insights", name: "Insights" },
            { path: "/glossary", name: "Glossary" },
            { path: "/firm/careers", name: "Careers" },
            { path: "/contact", name: "Contact" },
          ])}
          <div>
            <p className="mono" style={{ marginBottom: 18 }}>
              Talk to us
            </p>
            <ul>
              <li>
                <Link to="/contact">Book a credit review</Link>
              </li>
              <li>
                <a href={mailtoHref()}>Email</a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="iq-footer-base">
          <p className="mono" style={{ color: "var(--ink)", letterSpacing: "0.26em" }}>
            ZENITH
          </p>
          <p>
            This website is for general information only. Nothing on it is an offer, solicitation or recommendation
            to buy or sell any investment or to enter into any transaction. Zenith is not currently running a fund;
            financing is arranged with lending partners and is subject to diligence and their requirements.
          </p>
        </div>
        {/* Securities disclosure. Empty until compliance supplies the exact wording; renders nothing while empty. */}
        {disclosures.brokerDealerDisclosure.trim() && (
          <p className="iq-disclosure" style={{ marginTop: 20, fontSize: 12.5, color: "var(--muted)", maxWidth: "110ch" }}>
            {disclosures.brokerDealerDisclosure}
          </p>
        )}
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
