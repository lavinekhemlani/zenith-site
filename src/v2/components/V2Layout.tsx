import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import "@/v2/styles/zenith.css";
import { INDUSTRIES, PILLARS, SERVICES } from "@/v2/data/taxonomy";
import { MonoLink } from "@/v2/components/kit";

function Header() {
  return (
    <header style={{ borderBottom: "1px solid var(--line)" }}>
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          height: 72,
        }}
      >
        <Link
          to="/v2"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            letterSpacing: "-0.035em",
            fontSize: 22,
            color: "var(--ink)",
            textDecoration: "none",
          }}
        >
          Zenith
        </Link>
        <nav style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center" }}>
          <MonoLink to={PILLARS["capital-markets"].path}>Capital markets</MonoLink>
          <MonoLink to={PILLARS.advisory.path}>Advisory</MonoLink>
          <MonoLink to="/v2/industries">Industries</MonoLink>
          <MonoLink to="/v2/work">Case studies</MonoLink>
          <MonoLink to="/v2/insights">Insights</MonoLink>
          <MonoLink to="/v2/contact">Contact</MonoLink>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  const capital = SERVICES.filter((s) => s.pillar === "capital-markets");
  const advisory = SERVICES.filter((s) => s.pillar === "advisory");

  const col = (title: string, links: { path: string; name: string }[]) => (
    <div>
      <p className="mono" style={{ marginBottom: 14 }}>
        {title}
      </p>
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {links.map((l) => (
          <li key={l.path} style={{ marginBottom: 8 }}>
            <Link
              to={l.path}
              className="small"
              style={{ color: "var(--ink-80)", textDecoration: "none" }}
            >
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer style={{ borderTop: "1px solid var(--line)", padding: "56px 0 40px" }}>
      <div
        className="container"
        style={{
          display: "grid",
          gap: 40,
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        }}
      >
        {col("Capital markets", capital)}
        {col("Advisory", advisory)}
        {col("Industries", INDUSTRIES)}
        {col("Firm", [
          { path: "/v2/firm/team", name: "Team" },
          { path: "/v2/firm/offices", name: "Offices" },
          { path: "/v2/firm/careers", name: "Careers" },
          { path: "/v2/glossary", name: "Glossary" },
          { path: "/v2/contact", name: "Contact" },
        ])}
      </div>
      <div className="container" style={{ marginTop: 48 }}>
        <p className="mono">
          Zenith · Delaware incorporated · 12B Wing Cheong Commercial Building, Jervois Street, Hong Kong · Dubai · 235 West 48th Street, New York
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
