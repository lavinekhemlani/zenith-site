import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import type { Tombstone } from "@/v2/data/types";
import { industryBySlug } from "@/v2/data/taxonomy";

/* ---------------- primitives ---------------- */

export function Mono({ children, as: As = "p" }: { children: ReactNode; as?: "p" | "span" | "div" }) {
  return <As className="mono">{children}</As>;
}

export function MonoLink({ to, children }: { to: string; children: ReactNode }) {
  if (to.startsWith("http") || to.startsWith("mailto:")) {
    return (
      <a className="mlink" href={to}>
        {children}
      </a>
    );
  }
  return (
    <Link className="mlink" to={to}>
      {children}
    </Link>
  );
}

export function Section({
  children,
  tone,
  id,
}: {
  children: ReactNode;
  tone?: "band" | "dark";
  id?: string;
}) {
  const cls = ["section", tone === "band" ? "band" : "", tone === "dark" ? "dark-band" : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <section id={id} className={cls}>
      <div className="container">{children}</div>
    </section>
  );
}

export function SectionHead({ title, support }: { title: ReactNode; support?: ReactNode }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {support ? <div className="lede">{support}</div> : <div />}
    </div>
  );
}

export function ToBeSupplied({ label }: { label: string }) {
  return (
    <div
      className="mono"
      style={{
        border: "1px dashed var(--line-2)",
        padding: "20px 22px",
        color: "var(--muted)",
        background: "var(--paper-2)",
      }}
    >
      [{label}; TO BE SUPPLIED]
    </div>
  );
}

/* ---------------- answer block ---------------- */

export function AnswerBlock({ children }: { children: ReactNode }) {
  return (
    <div style={{ borderTop: "2px solid var(--sig)", paddingTop: 18, maxWidth: "62ch" }}>
      <p className="small" style={{ color: "var(--ink-80)" }}>
        {children}
      </p>
    </div>
  );
}

/* ---------------- tombstone ---------------- */

/** A case's own headline figure, ICONIQ style (US$250M). Only the amount already in cases.json; never invented. */
export function headlineFigure(amount: number | null, currency: string) {
  if (amount === null || amount === undefined) return null;
  const sym = currency === "USD" ? "US$" : `${currency} `;
  if (amount >= 1_000_000_000) {
    const b = amount / 1_000_000_000;
    return `${sym}${Number.isInteger(b) ? b : b.toFixed(1)}B`;
  }
  const m = amount / 1_000_000;
  return `${sym}${Number.isInteger(m) ? m : m.toFixed(1)}M`;
}

export function TombstoneCard({ item, href }: { item: Tombstone; href?: string }) {
  const rows: [string, string][] = [
    ["Sector", item.sector.map((s) => industryBySlug(s)?.name ?? s).join(" · ")],
    ["Geography", item.geography],
    ["Role", item.role],
    ["Counterparty", item.counterparty_type],
    ["Status", item.status_label],
  ];

  const amount = headlineFigure(item.amount, item.currency);
  const livePill = item.is_live && (
    <span className="pill pill-live" style={{ marginBottom: 14 }}>
      Live
    </span>
  );

  // Number-first (ICONIQ move 1, Lavine 21 Dec 2026): figure, small label, then the title.
  // Cards without a figure keep the old layout: the headline is the display element.
  const top = amount ? (
    <>
      <p className="tombstone-amount tbs-figure">{amount}</p>
      <p className="mono tbs-figure-label">{item.amount_label ?? item.status_label}</p>
      {livePill}
      <p className="tbs-title">{item.headline}</p>
    </>
  ) : (
    <>
      {livePill}
      <p
        className="tombstone-amount"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 32,
          fontWeight: 500,
          letterSpacing: "-0.035em",
          lineHeight: 1.15,
          margin: "10px 0 12px",
        }}
      >
        {item.headline}
      </p>
    </>
  );

  return (
    <article className={`tbs${amount ? " tbs-fig" : ""}`} style={{ borderTop: "2px solid var(--sig)", paddingTop: 22 }}>
      {top}
      <p className="small" style={{ color: "var(--muted)", marginTop: 6 }}>
        {item.structure_line}
      </p>


      <dl style={{ margin: "22px 0 0", borderTop: "1px solid var(--line)", paddingTop: 16 }}>
        {rows.map(([label, value]) => (
          <div
            key={label}
            style={{ display: "grid", gridTemplateColumns: "132px 1fr", gap: 12, marginBottom: 8 }}
          >
            <dt className="mono" style={{ margin: 0 }}>
              {label}
            </dt>
            <dd className="small" style={{ margin: 0 }}>
              {value}
            </dd>
          </div>
        ))}
      </dl>

      {href && (
        <div style={{ marginTop: 20, borderTop: "1px solid var(--line)", paddingTop: 16 }}>
          <MonoLink to={href}>Read the case →</MonoLink>
        </div>
      )}
    </article>
  );
}

export function TombstoneGrid({ items, empty }: { items: Tombstone[]; empty?: string }) {
  if (items.length === 0) {
    return <ToBeSupplied label={empty ?? "Case studies"} />;
  }
  return (
    <div
      style={{
        display: "grid",
        gap: 40,
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      }}
    >
      {items.map((t) => (
        <TombstoneCard key={t.slug} item={t} href={`/work/${t.slug}`} />
      ))}
    </div>
  );
}

/* ---------------- tranche bar ---------------- */

export interface Tranche {
  label: string;
  amount: number;
  seniority: "senior" | "mezzanine" | "junior";
}

const OPACITY = { senior: 1, mezzanine: 0.7, junior: 0.4 } as const;

export function TrancheBar({ tranches, currency = "USD" }: { tranches: Tranche[]; currency?: string }) {
  const total = tranches.reduce((s, t) => s + t.amount, 0) || 1;
  return (
    <div>
      <div style={{ display: "flex", height: 28, width: "100%" }}>
        {tranches.map((t) => (
          <div
            key={t.label}
            style={{
              width: `${(t.amount / total) * 100}%`,
              background: "var(--sig)",
              opacity: OPACITY[t.seniority],
              transition: "width 400ms ease",
            }}
          />
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gap: 20,
          gridTemplateColumns: `repeat(${tranches.length}, minmax(0, 1fr))`,
          marginTop: 14,
        }}
      >
        {tranches.map((t) => (
          <div key={t.label}>
            <p className="mono" style={{ margin: 0 }}>
              {t.label}
            </p>
            <p className="num small" style={{ margin: 0, fontWeight: 500 }}>
              {currency} {t.amount.toLocaleString("en-US")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- facts rail ---------------- */

export function FactsRail({ facts }: { facts: [string, string][] }) {
  return (
    <aside className="facts-rail">
      <dl style={{ margin: 0 }}>
        {facts.map(([k, v]) => (
          <div key={k} style={{ marginBottom: 14 }}>
            <dt className="mono" style={{ margin: 0 }}>
              {k}
            </dt>
            <dd className="small" style={{ margin: 0, fontWeight: 500 }}>
              {v}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

/* ---------------- data table ---------------- */

export function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <table>
      <thead>
        <tr>
          {headers.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.join("|")}>
            {r.map((cell, i) => (
              <td key={i}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ---------------- phase column ---------------- */

export function PhaseColumns({
  phases,
}: {
  phases: { label: string; title: string; items: string[] }[];
}) {
  return (
    <div
      style={{
        display: "grid",
        gap: 32,
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      }}
    >
      {phases.map((p) => (
        <div key={p.label} className="rule-top-strong" style={{ paddingTop: 16 }}>
          <p className="mono" style={{ margin: 0 }}>
            {p.label}
          </p>
          <h3 style={{ marginTop: 8, fontSize: 20 }}>{p.title}</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0" }}>
            {p.items.map((i) => (
              <li
                key={i}
                className="small"
                style={{ borderTop: "1px solid var(--line)", padding: "10px 0" }}
              >
                {i}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ---------------- filter row ---------------- */

export function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string | null;
  onChange: (next: string | null) => void;
}) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
      <span className="mono" style={{ marginRight: 8 }}>
        {label}
      </span>
      <button type="button" className="pill" aria-pressed={value === null} onClick={() => onChange(null)}>
        All
      </button>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className="pill"
          aria-pressed={value === o.value}
          onClick={() => onChange(value === o.value ? null : o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ---------------- pull quote ---------------- */

export function PullQuote({ children, attribution }: { children: ReactNode; attribution?: string }) {
  return (
    <figure style={{ margin: 0 }}>
      <blockquote className="pull-quote" style={{ margin: 0 }}>
        {children}
      </blockquote>
      {attribution && (
        <figcaption className="mono" style={{ marginTop: 12, paddingLeft: 20 }}>
          {attribution}
        </figcaption>
      )}
    </figure>
  );
}

/* ---------------- last reviewed ---------------- */

export function LastReviewed({ date }: { date: string | null }) {
  return (
    <p className="mono" style={{ marginTop: 40 }}>
      {date ? `Last reviewed ${date}` : "[Last reviewed date; TO BE SUPPLIED]"}
    </p>
  );
}
