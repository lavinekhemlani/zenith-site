import { useState } from "react";
import {
  Block,
  Chips,
  FaqBlock,
  FlowDiagram,
  HowZenithHelps,
  MethodBlock,
  SendPanel,
  ToolCTA,
  ToolFine,
  ToolPage,
  SourcesBlock,
  type Source,
  type ToolFaq,
} from "@/v2/components/toolkit";
import map from "./us-private-credit-map.json";

export const TOOL_PATH = "/us-private-credit-map";
const SLUG = "us-private-credit-map";
const NAME = "Who Lends to What: US Private Credit Map";
const PDF = "/downloads/zenith-us-private-credit-map.pdf";

type Lender = (typeof map.lenders)[number];

const FAQ: ToolFaq[] = [
  {
    question: "Who lends to private companies in the US?",
    answer:
      "Banks, SBA lenders, asset-based lenders, equipment finance companies, direct lenders (private credit funds), mezzanine funds, venture debt lenders, revenue-based financing providers, warehouse and specialty finance lenders, family offices, special situations funds and fund finance lenders. Each funds a different kind of need, on different terms.",
  },
  {
    question: "What is private credit?",
    answer:
      "Lending by non-bank investors, mostly funds, directly to companies or to pools of assets. In the US it covers direct lending, asset-based lending, mezzanine, venture debt, specialty finance and special situations, among others.",
  },
  {
    question: "Are the ranges on this map quotes?",
    answer:
      "No. They are typical market descriptions for each lender type, not offers or quotes. Individual lenders vary widely by size, sector, structure and market conditions.",
  },
  {
    question: "Does the map name specific lenders?",
    answer: "No. It describes lender types only. Which specific lenders fit depends on the company, the use of funds and the structure.",
  },
  {
    question: "Is the guide free?",
    answer: "Yes. The full guide is on this page and the PDF is a free direct download, with no sign-up.",
  },
];

const SOURCES: Source[] = [
  { label: "U.S. Small Business Administration, 7(a) loans: maximum loan amount US$5 million", url: "https://www.sba.gov/funding-programs/loans/7a-loans", year: "2026" },
  { label: "13 CFR 120.160: holders of at least 20% ownership generally must guarantee an SBA loan (Cornell LII)", url: "https://www.law.cornell.edu/cfr/text/13/120.160", year: "2026" },
];

/**
 * Illustrative positioning for the chart: typical ticket range (US$, low and high) and relative cost of capital
 * (1 = lowest, 5 = highest). Zenith's reading of the "Typical ticket" and "Watch for" lines in the map data;
 * not survey data.
 */
const POS: Record<string, { lo: number; hi: number; cost: number }> = {
  banks: { lo: 1e6, hi: 1e8, cost: 1 },
  sba: { lo: 1.5e5, hi: 5e6, cost: 1.4 },
  fundfin: { lo: 2e7, hi: 5e8, cost: 1.8 },
  equipment: { lo: 5e4, hi: 3e7, cost: 2.1 },
  abl: { lo: 3e6, hi: 3e8, cost: 2.4 },
  warehouse: { lo: 1e7, hi: 3e8, cost: 2.8 },
  direct: { lo: 1e7, hi: 5e8, cost: 3.1 },
  fo: { lo: 3e6, hi: 2e8, cost: 3.4 },
  venture: { lo: 2e6, hi: 5e7, cost: 3.7 },
  mezz: { lo: 5e6, hi: 1e8, cost: 4.2 },
  rbf: { lo: 1e5, hi: 3e6, cost: 4.5 },
  specsits: { lo: 1e7, hi: 5e8, cost: 4.8 },
};
const TICKS: [number, string][] = [
  [1e5, "100K"],
  [1e6, "1M"],
  [1e7, "10M"],
  [1e8, "100M"],
  [1e9, "1B"],
];

/** Lender map: each lender type as its typical ticket range (log scale), ordered by relative cost. Redraws for the chosen need. */
function LenderMap({ need }: { need: string }) {
  const rows = [...map.lenders].sort((a, b) => POS[a.id].cost - POS[b.id].cost);
  const on = (l: Lender) => need === "all" || l.uses.includes(need);
  const label = need === "all" ? "all lender types" : map.needs.find((n) => n.id === need)!.label.toLowerCase();
  const aria = `Lender map for ${label}: ${rows.filter(on).map((l) => l.name).join(", ")}. Illustrative positioning.`;
  // desktop geometry
  const X0 = 230, X1 = 740, ROW = 34, TOP = 34;
  const x = (v: number) => X0 + ((Math.log10(v) - 4.5) / (9 - 4.5)) * (X1 - X0);
  const H = TOP + rows.length * ROW + 40;
  // phone geometry
  const PX0 = 0, PX1 = 340, PROW = 46;
  const px = (v: number) => PX0 + ((Math.log10(v) - 4.5) / (9 - 4.5)) * (PX1 - PX0);
  const PH = 30 + rows.length * PROW + 24;
  return (
    <figure className="pcm-map">
      <style>{`.pcm-map .pcm-phone{display:none}@media (max-width:640px){.pcm-map .pcm-desk{display:none}.pcm-map .pcm-phone{display:block}}`}</style>
      <svg className="pcm-desk" viewBox={`0 0 760 ${H}`} role="img" aria-labelledby="pcm-t">
        <title id="pcm-t">{aria}</title>
        <text x="0" y="14" fontSize="12" fontWeight="500" fill="#6b6b6b" letterSpacing="1.2">LOWER COST OF CAPITAL</text>
        <text x={X1} y="14" fontSize="12" fontWeight="500" fill="#6b6b6b" textAnchor="end" letterSpacing="1.2">TYPICAL TICKET, US$ (LOG SCALE)</text>
        {TICKS.map(([v, t]) => (
          <g key={t}>
            <line x1={x(v)} x2={x(v)} y1={TOP - 8} y2={TOP + rows.length * ROW} stroke="#CFCDC7" strokeWidth="1" />
            <text x={x(v)} y={TOP + rows.length * ROW + 18} fontSize="12" fill="#6b6b6b" textAnchor="middle">{t}</text>
          </g>
        ))}
        {rows.map((l, i) => {
          const y = TOP + i * ROW;
          const p = POS[l.id];
          return (
            <g key={l.id} opacity={on(l) ? 1 : 0.28}>
              <text x="0" y={y + 17} fontSize="13" fontWeight={on(l) ? 500 : 400} fill="#161616">{l.name}</text>
              <rect x={x(p.lo)} y={y + 6} width={Math.max(6, x(p.hi) - x(p.lo))} height="16" fill={on(l) ? "#161616" : "#9a9893"} />
            </g>
          );
        })}
        <text x="0" y={H - 4} fontSize="12" fontWeight="500" fill="#6b6b6b" letterSpacing="1.2">HIGHER COST OF CAPITAL</text>
      </svg>
      <svg className="pcm-phone" viewBox={`0 0 340 ${PH}`} role="img" aria-label={aria}>
        <text x="0" y="12" fontSize="11" fontWeight="500" fill="#6b6b6b" letterSpacing="1">LOWER COST, TICKET US$ (LOG SCALE)</text>
        {rows.map((l, i) => {
          const y = 26 + i * PROW;
          const p = POS[l.id];
          return (
            <g key={l.id} opacity={on(l) ? 1 : 0.28}>
              <text x="0" y={y + 14} fontSize="15" fontWeight={on(l) ? 500 : 400} fill="#161616">{l.name}</text>
              <line x1="0" x2={PX1} y1={y + 27} y2={y + 27} stroke="#CFCDC7" />
              <rect x={px(p.lo)} y={y + 21} width={Math.max(6, px(p.hi) - px(p.lo))} height="12" fill={on(l) ? "#161616" : "#9a9893"} />
            </g>
          );
        })}
        {TICKS.map(([v, t]) => (
          <text key={t} x={Math.min(Math.max(px(v), 12), 326)} y={PH - 6} fontSize="11" fill="#6b6b6b" textAnchor="middle">{t}</text>
        ))}
      </svg>
      <figcaption className="t-note">
        Illustrative positioning: each bar spans the typical ticket for that lender type, rows run from lower to higher
        cost of capital. Lender types that fit your selection are in ink. Individual lenders sit outside these ranges.
      </figcaption>
    </figure>
  );
}

function Profile({ l }: { l: Lender }) {
  const rows: [string, string][] = [
    ["What it funds", l.funds],
    ["Typical ticket", l.ticket],
    ["Typical tenor", l.tenor],
    ["Structures", l.structures],
    ["What they need to see", l.needs],
    ["Watch for", l.watch],
  ];
  return (
    <dl style={{ margin: 0 }}>
      {rows.map(([k, v]) => (
        <div key={k} style={{ display: "grid", gap: 4, padding: "12px 0", borderTop: "1px solid var(--t-rule)" }}>
          <dt className="t-label">{k}</dt>
          <dd style={{ margin: 0, fontSize: 15 }}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function UsPrivateCreditMap() {
  const [need, setNeed] = useState<string>("all");
  const shown = map.lenders.filter((l) => need === "all" || l.uses.includes(need));
  const needLabel = map.needs.find((n) => n.id === need)?.label;

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Types of Private Credit Lenders: US Lender Map | Zenith"
      description="Twelve US lender types side by side: what each funds, typical ticket, tenor, structures and what it needs to see. Filter by need. Free PDF, no sign-up."
      eyebrow="Free guide / Credit"
      h1="Types of Private Credit Lenders: Who Lends to What"
      intro="Different US lenders fund different things: banks and SBA lenders for steady profitable businesses, asset-based lenders against receivables and inventory, private credit funds for acquisitions, and specialists for loan books, funds and complex situations. Pick what you need to fund to see which lender types fit, with typical ticket sizes, tenors, structures and what each needs to see."
      answer="US private companies borrow from twelve main lender types: banks, SBA lenders, asset-based lenders, equipment finance, direct lenders, mezzanine funds, venture lenders, revenue-based financing, warehouse lenders, family offices, special situations funds and fund finance lenders. Each funds a different need, such as working capital, an acquisition or a loan book, on different terms and tickets."
      meta={["12 lender types", "No lender names", "Free PDF, no sign-up"]}
    >
      <Block label="The map" title="What do you need to fund?">
        <Chips
          value={need}
          onChange={setNeed}
          options={[{ value: "all", label: "Show all" }, ...map.needs.map((n) => ({ value: n.id, label: n.label }))]}
        />
        <p className="t-mute" style={{ marginTop: 16 }} aria-live="polite">
          {need === "all"
            ? `All ${map.lenders.length} lender types.`
            : `${shown.length} lender types typically fund ${needLabel!.toLowerCase()}.`}
        </p>
        <LenderMap need={need} />
        <div className="t-cards" style={{ marginTop: 40 }}>
          {shown.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="t-card" style={{ textDecoration: "none", color: "inherit", display: "block" }}>
              <p className="t-label">{l.kind}</p>
              <h3 style={{ marginTop: 10 }}>{l.name}</h3>
              <p className="t-mute t-small" style={{ marginTop: 8 }}>
                {l.funds}
              </p>
              <p className="t-small" style={{ marginTop: 12 }}>
                <span className="t-label">Ticket </span> {l.ticket}
              </p>
              <p className="t-small" style={{ marginTop: 6 }}>
                <span className="t-label">Tenor </span> {l.tenor}
              </p>
              <p className="t-label" style={{ marginTop: 14 }}>
                Full profile ↓
              </p>
            </a>
          ))}
        </div>
      </Block>

      <Block tone="panel" id="result" label="The full guide" title="Twelve lender types, side by side.">
        <div className="t-btns t-noprint" style={{ marginBottom: 32 }}>
          <a className="t-btn" href={PDF} download>
            Download the PDF →
          </a>
          <button type="button" className="t-btn ghost" onClick={() => window.print()}>
            Print this page
          </button>
        </div>
        <div className="t-faq">
          {map.lenders.map((l, i) => (
            <details key={l.id} id={l.id} open={need !== "all" && l.uses.includes(need)}>
              <summary>
                <h3>
                  <span className="t-label" style={{ marginRight: 12 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {l.name}
                </h3>
                <span className="t-plus" aria-hidden>
                  +
                </span>
              </summary>
              <div style={{ paddingBottom: 22 }}>
                <p className="t-mute t-small" style={{ marginBottom: 10 }}>
                  {l.kind}
                </p>
                <Profile l={l} />
              </div>
            </details>
          ))}
        </div>
        <ToolFine>
          Typical market descriptions of lender types, updated {map.updated}. Ranges marked typical or commonly are
          illustrative, not survey data. Not offers, quotes or advice; individual lenders vary widely. No specific
          lenders are named or endorsed.
        </ToolFine>
        <div style={{ marginTop: 48 }}>
          <SendPanel
            slug={SLUG}
            toolName={NAME}
            answers={`Need selected on the map: ${needLabel ?? "all"}`}
            result={`${NAME}: looking at ${shown.map((l) => l.name).join(", ")}.`}
            body="Optional. Tell us what you are funding and a Zenith partner will reply with the two or three lender types we would approach first. Nothing above is gated."
          />
        </div>
      </Block>

      <MethodBlock
        title="How to read the map."
        diagram={
          <FlowDiagram
            title="How a borrower narrows twelve lender types to the two or three worth approaching."
            steps={[
              { k: "01", title: "Use of funds", text: "Working capital, equipment, an acquisition, growth, a loan book, fund liquidity or a complex situation." },
              { k: "02", title: "What backs repayment", text: "Cash flow, receivables and inventory, a hard asset, a pool of loans or a fund portfolio." },
              { k: "03", title: "Lender types that fit", text: "The map filters to the types whose typical uses include your need." },
              { k: "04", title: "Screen on size and needs", text: "Drop types whose typical ticket or entry requirements you do not meet." },
              { k: "05", title: "Approach in order", text: "Two or three types, one pack, one timeline, terms compared side by side." },
            ]}
          />
        }
        how={
          <>
            <p>
              Each of the twelve lender types carries a list of the needs it typically funds. When you pick a need, the
              map keeps the types whose list includes it, highlights them in the lender map and opens their full
              profiles below: what each funds, its typical ticket and tenor, the structures it uses, what it needs to
              see and what to watch for.
            </p>
            <p>
              The chart orders the types from lower to higher cost of capital and spans each bar across its typical
              ticket on a log scale, so you can see at a glance which types are both a fit for the need and a fit for
              the size.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">Lender types that fit = all types whose typical uses include your need, then screened by typical ticket and entry requirements</span>
            <p>
              For asset-based lenders, the size of the line follows a borrowing base:
            </p>
            <span className="f">Availability = eligible receivables × advance rate + eligible inventory × inventory advance rate − reserves</span>
          </>
        }
        example={
          <>
            <p>
              A profitable US distributor needs working capital. Picking "Working capital" leaves four lender types:
              banks, SBA lenders, asset-based lenders and revenue-based financing.
            </p>
            <p>
              It has US$20M of receivables, of which US$17M are eligible (current and not concentrated), and US$6M of
              eligible inventory. At an illustrative 85% advance rate on receivables and 50% on inventory, with US$1M of
              reserves, availability is 17 × 0.85 + 6 × 0.5 − 1 = US$16.45M. That is above the SBA 7(a) maximum of
              US$5M and small for revenue-based financing, so the first calls are a bank and two or three asset-based
              lenders.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The map describes lender types, not named lenders, and the ranges are typical descriptions of market
              practice. Individual lenders sit well outside them, and terms move with rates, sector and the cycle.
            </p>
            <p>
              The cost ordering is relative and illustrative: a family office or a direct lender can price below a
              bank for the right deal, and an asset-based line can cost more than expected once fees and reserves are
              counted. Use the map to choose who to approach first; the terms only come from lenders.
            </p>
          </>
        }
      />

      <HowZenithHelps to="/investment-management/private-credit" linkLabel="Private Credit at Zenith">
        <p>
          Zenith arranges and structures private credit with lending partners: which lender types to approach,
          in what order, with what pack, and how to compare the terms that come back.
        </p>
        <p className="t-mute">
          Zenith is not running a fund and does not lend its own balance sheet. Terms and availability
          depend on diligence and each lending partner's requirements.
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={SOURCES}
        note="Ranges marked typical or commonly, and the cost ordering in the lender map, are illustrative descriptions of US market practice by Zenith, not survey data."
      />

      <ToolCTA
        toolName={NAME}
        title="Start with the right lender type."
        body="Send us the use of funds, the size and the timetable. We will tell you which lender types fit and which to skip."
      />
    </ToolPage>
  );
}
