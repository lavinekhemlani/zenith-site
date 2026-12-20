import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import "@/v2/styles/zenith.css";
import { INDUSTRIES, SERVICES } from "@/v2/data/taxonomy";
import platform from "@/content/platform.json";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from "@/components/ui/navigation-menu";

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="platform-header">
      <div className="container platform-top">
        <Link to="/" className="platform-logo">Zenith</Link>
        <NavigationMenu className="platform-desktop" aria-label="Pillars">
          <NavigationMenuList>
            {platform.pillars.map((p) => (
              <NavigationMenuItem key={p.slug}>
                <NavigationMenuTrigger className="platform-trigger">{p.name}</NavigationMenuTrigger>
                <NavigationMenuContent className="platform-dropdown">
                  <NavigationMenuLink asChild><Link to={p.path} className="platform-overview">{p.name} overview →</Link></NavigationMenuLink>
                  <p className="small" style={{ padding: "0 24px 16px", color: "var(--muted)" }}>{p.blurb}</p>
                  {SERVICES.filter((s) => s.pillar === p.slug).map((s) => <NavigationMenuLink key={s.slug} asChild><Link to={s.path} className="platform-menu-link">{s.name}</Link></NavigationMenuLink>)}
                  {p.slug === "community" && <NavigationMenuLink asChild><Link to="/community#nextgen" className="platform-menu-link">NextGen</Link></NavigationMenuLink>}
                </NavigationMenuContent>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <button className="platform-toggle mono" aria-expanded={open} aria-controls="platform-mobile" onClick={() => setOpen(!open)}>{open ? "Close menu" : "Open menu"}</button>
      </div>
      <nav aria-label="Secondary" className="container platform-secondary">{platform.secondary.map((s) => <Link className="mono" key={s.path} to={s.path}>{s.name}</Link>)}</nav>
      {open && <nav id="platform-mobile" aria-label="Mobile navigation" className="container platform-mobile">
        {platform.pillars.map((p) => <div key={p.slug}><Link to={p.path} onClick={() => setOpen(false)}>{p.name} →</Link>{SERVICES.filter((s) => s.pillar === p.slug).map((s) => <Link className="small" to={s.path} key={s.slug} onClick={() => setOpen(false)}>{s.name}</Link>)}{p.slug === "community" && <Link className="small" to="/community#nextgen" onClick={() => setOpen(false)}>NextGen</Link>}</div>)}
      </nav>}
    </header>
  );
}

function Footer() {
  const col = (title: string, links: { path: string; name: string }[]) => <div><p className="mono" style={{ marginBottom: 14 }}>{title}</p><ul style={{ listStyle: "none", margin: 0, padding: 0 }}>{links.map((l) => <li key={l.path} style={{ marginBottom: 8 }}><Link to={l.path} className="small" style={{ color: "var(--ink-80)", textDecoration: "none" }}>{l.name}</Link></li>)}</ul></div>;
  return <footer style={{ borderTop: "1px solid var(--line)", padding: "56px 0 40px" }}><div className="container" style={{ display: "grid", gap: 32, gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
    {platform.pillars.map((p) => <div key={p.slug}>{col(p.name, [{ path: p.path, name: "Overview" }, ...SERVICES.filter((s) => s.pillar === p.slug), ...(p.slug === "community" ? [{ path: "/community#nextgen", name: "NextGen" }] : [])])}</div>)}
    {col("Industries", INDUSTRIES)}{col("Explore", [...platform.secondary, {path:"/work", name:"Case studies"}, {path:"/pricing",name:"Pricing"}])}
  </div><div className="container" style={{ marginTop: 48 }}><p className="mono">Zenith</p></div></footer>;
}

export function V2Layout({ children }: { children: ReactNode }) {
  return <div className="zen" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}><Header /><main style={{ flex: 1 }}>{children}</main><Footer /></div>;
}
