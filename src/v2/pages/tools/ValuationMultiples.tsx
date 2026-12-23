import { useState } from "react";
import {
  Block,
  Chips,
  FaqBlock,
  HowZenithHelps,
  NumField,
  SendPanel,
  ToolCTA,
  ToolFine,
  ToolPage,
  usdShort,
  useExample,
  type ToolFaq,
} from "@/v2/components/toolkit";

export const TOOL_PATH = "/valuation-multiples";
const SLUG = "valuation-multiples";
const NAME = "Valuation Multiples by Industry";

/** Source for every multiple on this page. No other multiples are used. */
const SOURCE = {
  title: "Business Valuation Multiples by Industry (2026)",
  href: "/v1/blog/business-valuation-multiples-by-industry-2026",
  date: "July 12, 2026",
};

type Basis = "sde" | "ebitda" | "revenue" | "saas";
const BASES: Record<Basis, { who: string; metric: string; lo: number; hi: number | null; range: string; note: string }> = {
  sde: {
    who: "Small, owner-operated businesses",
    metric: "SDE (seller's discretionary earnings)",
    lo: 1.5,
    hi: 3,
    range: "1.5x to 3x SDE",
    note: "Adds the owner's salary and perks back to profit, because a new owner could take that compensation.",
  },
  ebitda: {
    who: "Larger, professionally managed companies (lower middle market)",
    metric: "EBITDA",
    lo: 3,
    hi: 5,
    range: "3x to 5x EBITDA",
    note: "Used when a management team runs the business. Higher for scale, sector leadership and growth.",
  },
  revenue: {
    who: "Asset-light or high-growth businesses reinvesting profit",
    metric: "Revenue",
    lo: 0.5,
    hi: 2,
    range: "0.5x to 2x revenue",
    note: "Used when profit is deliberately reinvested into growth, so earnings understate the business.",
  },
  saas: {
    who: "Recurring-revenue software with high retention",
    metric: "Revenue",
    lo: 8,
    hi: null,
    range: "8x revenue or more",
    note: "Predictable, scalable subscription revenue: buyers pay for future cash flows, not current profit.",
  },
};

type Sector = "software" | "healthcare" | "capital" | "cyclical" | "other";
const SECTORS: { value: Sector; label: string; tilt: number; read: string }[] = [
  { value: "software", label: "Software and SaaS", tilt: 0.15, read: "Tends to command a premium for recurring revenue and defensibility." },
  { value: "healthcare", label: "Healthcare services", tilt: 0.15, read: "Tends to command a premium for recurring revenue and defensibility." },
  { value: "capital", label: "Capital-intensive", tilt: -0.15, read: "Tends to trade lower, because of how buyers perceive durability and margin." },
  { value: "cyclical", label: "Highly cyclical", tilt: -0.15, read: "Tends to trade lower, because of how buyers perceive durability and margin." },
  { value: "other", label: "Other sectors", tilt: 0, read: "Position within the range is set mostly by earnings quality and size." },
];

const FACTORS: { id: string; yes: string; drag: string }[] = [
  { id: "recurring", yes: "Recurring revenue with high retention", drag: "Revenue is mostly one-off" },
  { id: "concentration", yes: "No single customer that could sink the business", drag: "Customer or supplier concentration" },
  { id: "financials", yes: "Clean, diligence-ready financials", drag: "Messy or inconsistent financials" },
  { id: "team", yes: "A management team that runs it without the founder", drag: "Founder dependence" },
  { id: "growth", yes: "Steady growth with documented levers a buyer can pull", drag: "Declining or lumpy revenue" },
];

const FAQ: ToolFaq[] = [
  {
    question: "What multiple is my business worth?",
    answer:
      "As a rough 2026 guide from Zenith's published guide: small owner-run businesses around 1.5x to 3x SDE; larger, professionally managed companies around 3x to 5x EBITDA; asset-light or high-growth businesses around 0.5x to 2x revenue; and high-retention recurring-revenue software 8x revenue or more. Your actual multiple is set by the quality of your earnings.",
  },
  {
    question: "Should my business be valued on SDE, EBITDA or revenue?",
    answer:
      "SDE for smaller owner-operated businesses, EBITDA for larger businesses run by a management team, and revenue when profit is deliberately reinvested into growth, as in much of software.",
  },
  {
    question: "What moves a multiple up or down?",
    answer:
      "Premiums go to recurring revenue, low customer concentration, clean diligence-ready financials, a management team that runs the business without the founder, and credible growth levers. Founder dependence, messy financials, concentration and declining or lumpy revenue drag it down.",
  },
  {
    question: "Does industry matter more than preparation?",
    answer:
      "Industry matters: software and healthcare services tend to command premiums, while capital-intensive and highly cyclical businesses tend to trade lower. But within any sector the spread between a diligence-ready company and a messy one is wide, often wider than the spread between sectors.",
  },
  {
    question: "Is the estimator a valuation?",
    answer:
      "No. It places your business within the published ranges based on your answers. A real valuation depends on your financials, the buyer universe and market conditions.",
  },
];

export default function ValuationMultiples() {
  const [sector, setSector] = useState<Sector>("other");
  const [runBy, setRunBy] = useState<"owner" | "team">("owner");
  const [model, setModel] = useState<"profit" | "reinvest" | "saas">("profit");
  const [earnings, setEarnings] = useState(1500000);
  const [factors, setFactors] = useState<Record<string, boolean>>({});
  useExample(() => {
    setSector("healthcare");
    setRunBy("team");
    setEarnings(2400000);
    setFactors({ recurring: true, financials: true, team: true });
  });

  const basis: Basis = model === "saas" ? "saas" : model === "reinvest" ? "revenue" : runBy === "owner" ? "sde" : "ebitda";
  const b = BASES[basis];
  const sec = SECTORS.find((s) => s.value === sector)!;
  const yes = FACTORS.filter((f) => factors[f.id]).length;
  const q = Math.min(1, Math.max(0, yes / FACTORS.length + sec.tilt));

  let low: number, high: number | null, mid: number;
  if (b.hi === null) {
    low = b.lo;
    high = null;
    mid = b.lo;
  } else {
    const span = b.hi - b.lo;
    const c = b.lo + span * q;
    low = Math.max(b.lo, c - span * 0.2);
    high = Math.min(b.hi, c + span * 0.2);
    mid = (low + high) / 2;
  }
  const fmtX = (x: number) => `${x.toFixed(1).replace(/\.0$/, "")}x`;
  const valueLow = earnings * low;
  const valueHigh = high === null ? null : earnings * high;
  const top = b.hi === null ? null : earnings * b.hi;
  const gap = top === null ? null : top - earnings * mid;
  const drags = FACTORS.filter((f) => !factors[f.id]);
  const metricShort = basis === "sde" ? "SDE" : basis === "ebitda" ? "EBITDA" : "revenue";

  const resultText =
    high === null
      ? `${NAME}: ${b.range}. On ${usdShort(earnings)} of revenue, from ${usdShort(valueLow)}.`
      : `${NAME}: ${fmtX(low)} to ${fmtX(high)} ${metricShort} (published range ${b.range}). On ${usdShort(earnings)} of ${metricShort}: ${usdShort(valueLow)} to ${usdShort(valueHigh!)}.`;
  const answers = [
    `Sector: ${sec.label}`,
    `Run by: ${runBy === "owner" ? "owner" : "management team"}`,
    `Model: ${model}`,
    `${metricShort}: ${usdShort(earnings)}`,
    `Value drivers present: ${FACTORS.filter((f) => factors[f.id]).map((f) => f.yes).join("; ") || "none"}`,
  ].join("\n");

  return (
    <ToolPage
      title="Valuation Multiples by Industry (2026) and Business Value Estimator | Zenith"
      description="Typical 2026 valuation multiples for private businesses: 1.5-3x SDE, 3-5x EBITDA, 0.5-2x revenue, 8x+ revenue for recurring software. Estimate what your business is worth."
      eyebrow="Free tool / Valuation"
      h1="Valuation Multiples by Industry"
      intro="Most private businesses sell for a multiple of earnings: roughly 1.5x to 3x SDE for small owner-run firms, 3x to 5x EBITDA for professionally managed companies, 0.5x to 2x revenue for high-growth businesses and 8x revenue or more for high-retention software. Pick your sector in the table, then use the estimator to place your business within its range."
      meta={["Ranges from Zenith's 2026 guide", "No sign-up"]}
    >
      <Block label="The table" title="Which multiple applies, and where you sit." lead="Choose a sector to see where businesses in it tend to sit within each range.">
        <Chips<Sector> value={sector} onChange={setSector} options={SECTORS.map((s) => ({ value: s.value, label: s.label }))} />
        <p className="t-mute" style={{ marginTop: 16 }}>
          <strong style={{ color: "var(--t-ink)" }}>{sec.label}.</strong> {sec.read}
        </p>
        <div className="t-table-wrap" style={{ marginTop: 24 }}>
          <table className="t-table">
            <thead>
              <tr>
                <th>Business</th>
                <th>Multiple of</th>
                <th className="num">Typical range</th>
                <th>Position: {sec.label}</th>
              </tr>
            </thead>
            <tbody>
              {(Object.keys(BASES) as Basis[]).map((k) => {
                const row = BASES[k];
                const where =
                  row.hi === null
                    ? sec.tilt > 0
                      ? "Strongest case for 8x and above"
                      : "Needs high-retention recurring revenue to qualify"
                    : sec.tilt > 0
                      ? "Upper part of the range"
                      : sec.tilt < 0
                        ? "Lower part of the range"
                        : "Set by earnings quality";
                return (
                  <tr key={k} className={k === basis ? "is-on" : undefined}>
                    <td>
                      {row.who}
                      <div className="t-note" style={{ marginTop: 4 }}>
                        {row.note}
                      </div>
                    </td>
                    <td>{row.metric}</td>
                    <td className="num">{row.range}</td>
                    <td>{where}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <ToolFine>
          Ranges from Zenith,{" "}
          <a href={SOURCE.href}>
            <em>{SOURCE.title}</em>
          </a>
          , published {SOURCE.date}. Starting points, not answers: within any sector, the spread between a
          diligence-ready company and a messy one is often wider than the spread between sectors.
        </ToolFine>
      </Block>

      <Block tone="panel" id="estimator" label="The estimator" title="What is my business worth?">
        <div className="t-split">
          <div style={{ display: "grid", gap: 26, alignContent: "start" }}>
            <Chips<"owner" | "team">
              label="Who runs the business day to day?"
              value={runBy}
              onChange={setRunBy}
              options={[
                { value: "owner", label: "The owner" },
                { value: "team", label: "A management team" },
              ]}
            />
            <Chips<"profit" | "reinvest" | "saas">
              label="How does it make money?"
              value={model}
              onChange={setModel}
              options={[
                { value: "profit", label: "Profitable, profit kept" },
                { value: "reinvest", label: "Reinvesting profit into growth" },
                { value: "saas", label: "Recurring software, high retention" },
              ]}
            />
            <NumField
              label={`Annual ${basis === "sde" ? "SDE" : basis === "ebitda" ? "EBITDA" : "revenue"} (US$)`}
              prefix="US$"
              step={50000}
              value={earnings}
              onChange={setEarnings}
              note={b.metric === "Revenue" ? "Trailing 12-month revenue." : `Trailing 12-month ${b.metric.split(" (")[0]}.`}
            />
            <div>
              <p className="t-label" style={{ marginBottom: 6 }}>
                Which of these are true today?
              </p>
              {FACTORS.map((f) => (
                <label className="t-checkrow" key={f.id}>
                  <input
                    type="checkbox"
                    className="t-check"
                    checked={!!factors[f.id]}
                    onChange={(e) => setFactors((x) => ({ ...x, [f.id]: e.target.checked }))}
                  />
                  <span>{f.yes}</span>
                </label>
              ))}
            </div>
          </div>

          <div id="result" className="t-result" style={{ alignSelf: "start" }}>
            <p className="t-label">Estimated value range</p>
            <p className="t-big" style={{ fontWeight: 300, fontSize: "clamp(40px, 6vw, 64px)", lineHeight: 1.05, letterSpacing: "-0.03em", marginTop: 12 }}>
              {high === null ? `From ${usdShort(valueLow)}` : `${usdShort(valueLow)} to ${usdShort(valueHigh!)}`}
            </p>
            <p className="t-mute" style={{ marginTop: 10 }}>
              {high === null
                ? `${b.range}, on ${usdShort(earnings)} of revenue.`
                : `${fmtX(low)} to ${fmtX(high)} ${metricShort}, within the typical ${b.range}.`}{" "}
              Basis: {b.who.toLowerCase()}.
            </p>
            <div className="t-meter" aria-hidden style={{ marginTop: 18 }}>
              <span style={{ width: `${Math.round(q * 100)}%` }} />
            </div>
            <p className="t-note" style={{ marginTop: 8 }}>
              Position in the range: {yes} of {FACTORS.length} value drivers{sec.tilt !== 0 ? `, ${sec.tilt > 0 ? "plus" : "less"} a sector tilt` : ""}.
            </p>

            {gap !== null && gap > 0 && (
              <div className="t-card" style={{ marginTop: 28 }}>
                <p className="t-label">Preparation gap</p>
                <p className="t-big" style={{ fontSize: "clamp(32px, 4.5vw, 48px)" }}>
                  {usdShort(gap)}
                </p>
                <p className="t-mute t-small">
                  The difference between the middle of your estimate and the top of the {b.range} range ({usdShort(top!)}).
                </p>
              </div>
            )}

            <div style={{ marginTop: 28 }}>
              <p className="t-label" style={{ marginBottom: 10 }}>
                {drags.length ? "What is holding the number down" : "What is holding it up"}
              </p>
              <ul className="t-list">
                {(drags.length ? drags.map((d) => d.drag) : FACTORS.map((f) => f.yes)).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {basis === "sde" && (
                <p className="t-small" style={{ marginTop: 14 }}>
                  <strong>Biggest unlock.</strong> Moving from an SDE multiple to an EBITDA multiple usually means
                  building a business that runs without you.
                </p>
              )}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 48 }}>
          <SendPanel slug={SLUG} toolName={NAME} answers={answers} result={resultText} />
        </div>
        <ToolFine>
          An estimate within published ranges, not a valuation or fairness opinion. Ranges from{" "}
          <a href={SOURCE.href}>{SOURCE.title}</a>.
        </ToolFine>
      </Block>

      <HowZenithHelps to="/investment-banking/transaction-advisory" linkLabel="M&A at Zenith">
        <p>
          Zenith pressure-tests your financials against how buyers value companies, then helps fix the
          multiple-killers before anyone else sees them: add-backs with evidence, concentration, founder
          dependence, a clean close and a data room. When you are ready, the same team runs the sale.
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <ToolCTA
        toolName={NAME}
        title="Know your number before a buyer sets it."
        body="Send us your estimate. We will tell you which drivers move your multiple most, and what it would take to reach the top of your range."
      />
    </ToolPage>
  );
}
