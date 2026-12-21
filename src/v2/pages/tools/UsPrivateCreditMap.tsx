import { useState } from "react";
import {
  Block,
  Chips,
  FaqBlock,
  HowZenithHelps,
  SendPanel,
  ToolCTA,
  ToolFine,
  ToolPage,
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
          <dd style={{ margin: 0, fontSize: 15.5 }}>{v}</dd>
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
      title="Who Lends to What: US Private Credit Map | Zenith"
      description="A free guide to US lender types: banks, SBA, asset-based, equipment finance, direct lenders, mezzanine, venture debt, revenue-based, specialty finance, family offices, special situations and fund finance."
      eyebrow="Free guide / Credit"
      h1="Who Lends to What: US Private Credit Map"
      intro="Different US lenders fund different things: banks and SBA lenders for steady profitable businesses, asset-based lenders against receivables and inventory, private credit funds for acquisitions, and specialists for loan books, funds and complex situations. Pick what you need to fund to see which lender types fit, with typical ticket sizes, tenors, structures and what each needs to see."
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
        <div className="t-cards" style={{ marginTop: 28 }}>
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
          Typical market descriptions of lender types, updated {map.updated}. Not offers, quotes or advice;
          individual lenders vary widely. No specific lenders are named or endorsed.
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

      <HowZenithHelps to="/investment-management/private-credit" linkLabel="Private Credit at Zenith">
        <p>
          Zenith arranges and structures private credit with lending partners: which lender types to approach,
          in what order, with what pack, and how to compare the terms that come back.
        </p>
        <p className="t-mute">
          Zenith is not currently running a fund and does not lend its own balance sheet. Terms and availability
          depend on diligence and each lending partner's requirements.
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <ToolCTA
        toolName={NAME}
        title="The right lender type first, not the first lender."
        body="Send us the use of funds, the size and the timetable. We will tell you which lender types fit and which to skip."
      />
    </ToolPage>
  );
}
