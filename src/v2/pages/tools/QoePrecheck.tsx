import { useState } from "react";
import {
  BarChart,
  Block,
  FaqBlock,
  MethodBlock,
  SourcesBlock,
  HowZenithHelps,
  QuestionList,
  SendPanel,
  ToolCTA,
  ToolFine,
  ToolPage,
  answerLines,
  useExample,
  type Question,
  type ToolFaq,
} from "@/v2/components/toolkit";

export const TOOL_PATH = "/quality-of-earnings-precheck";
const SLUG = "quality-of-earnings-precheck";
const NAME = "Quality of Earnings Pre-check";

type Area = "revenue" | "addbacks" | "wc" | "concentration" | "close";
/** sev: 0 clean, 1 watch, 2 likely finding */
type Opt = { label: string; sev: 0 | 1 | 2 };
type Q = Question & { area: Area; options: Opt[]; finding: string; fix: string };

const AREAS: Record<Area, string> = {
  revenue: "Revenue quality",
  addbacks: "Add-backs",
  wc: "Working capital",
  concentration: "Customer concentration",
  close: "Close discipline",
};

const QUESTIONS: Q[] = [
  {
    id: "recognition",
    area: "revenue",
    text: "How do you recognize revenue?",
    options: [
      { label: "Accrual basis, US GAAP, with a written policy", sev: 0 },
      { label: "Accrual basis, but the policy is not written down", sev: 1 },
      { label: "Cash basis, or it varies by contract", sev: 2 },
      { label: "Not sure", sev: 2 },
    ],
    finding: "The QoE provider restates revenue to accrual and tests cut-off. Deferred revenue, unbilled work and timing differences move EBITDA between periods, and sometimes out of the trailing twelve months the price is based on.",
    fix: "Move to accrual reporting now and write a one-page revenue recognition policy. Restate the last 24 months on the same basis so the trend a buyer sees is the one you report.",
  },
  {
    id: "recurring",
    area: "revenue",
    text: "What share of revenue is recurring or under contract?",
    options: [
      { label: "More than 70%", sev: 0 },
      { label: "40% to 70%", sev: 0 },
      { label: "10% to 40%", sev: 1 },
      { label: "Under 10%: mostly one-off projects or orders", sev: 2 },
    ],
    finding: "With little recurring revenue, diligence leans on backlog, win rates and repeat-customer history to judge whether trailing earnings will repeat. Weak evidence becomes a lower multiple or an earnout.",
    fix: "Build a revenue bridge by customer and by type (recurring, repeat, one-off) for 36 months. Convert repeat buyers to framework agreements or contracts where you can.",
  },
  {
    id: "oneoffs",
    area: "revenue",
    text: "Have one-off events lifted revenue or margin in the last three years?",
    help: "Large one-time projects, price spikes, a lost competitor, pandemic-era demand, insurance or grant income.",
    options: [
      { label: "No", sev: 0 },
      { label: "Yes, one, and it is documented and easy to separate", sev: 1 },
      { label: "Yes, several", sev: 2 },
      { label: "Possibly; we have never separated them", sev: 2 },
    ],
    finding: "Diligence strips non-recurring income out of adjusted EBITDA. If the trailing twelve months include a spike, the earnings the buyer prices fall, often late in the process.",
    fix: "Identify and quantify non-recurring items yourself, both income and costs, so your adjusted EBITDA already excludes them and the buyer's number matches yours.",
  },
  {
    id: "addbacks",
    area: "addbacks",
    text: "How are your EBITDA add-backs supported?",
    options: [
      { label: "None, or a few, each backed by invoices and a clear rationale", sev: 0 },
      { label: "Several, mostly documented", sev: 1 },
      { label: "Many, based on our own judgment", sev: 2 },
      { label: "We have not built an adjusted EBITDA yet", sev: 1 },
    ],
    finding: "Every add-back is tested for evidence and for whether the cost really goes away under new ownership. Unsupported add-backs are rejected, and each rejected dollar comes off the price at the full multiple.",
    fix: "Build an add-back schedule with the amount, period, evidence and reason for each item. Drop the ones you cannot prove; they cost credibility on the ones you can.",
  },
  {
    id: "ownerpay",
    area: "addbacks",
    text: "How does owner compensation compare with what you would pay a hired CEO?",
    options: [
      { label: "At market, on payroll", sev: 0 },
      { label: "Below market: we pay ourselves less than a replacement would cost", sev: 2 },
      { label: "Above market, or personal expenses run through the business", sev: 1 },
      { label: "A mix of salary, distributions and perks; not clear", sev: 2 },
    ],
    finding: "Buyers normalize owner pay to the cost of a replacement. Below-market pay is a negative adjustment: EBITDA falls by the gap. Personal expenses can be added back only with evidence.",
    fix: "Benchmark a market salary for each owner role, put owners on payroll at that level for the trailing twelve months, and stop running personal costs through the company.",
  },
  {
    id: "related",
    area: "addbacks",
    text: "Do you have related-party arrangements?",
    help: "Rent paid to an owner's property company, family members on payroll, shared services with another business you own.",
    options: [
      { label: "None", sev: 0 },
      { label: "Yes, small, documented and priced at market", sev: 0 },
      { label: "Yes, but not documented or not at market", sev: 2 },
      { label: "Yes, large in size, documented and priced at market", sev: 1 },
    ],
    finding: "Diligence reprices related-party costs to market and asks whether they continue after closing. Below-market rent from an owner's property is the classic negative adjustment.",
    fix: "Paper every related-party arrangement at market terms now, with a lease or service agreement that can survive the sale.",
  },
  {
    id: "nwc",
    area: "wc",
    text: "Do you track net working capital monthly?",
    help: "Receivables plus inventory, minus payables and accrued costs.",
    options: [
      { label: "Yes, monthly, with a trailing 12-month average", sev: 0 },
      { label: "Quarterly", sev: 1 },
      { label: "Only at year-end", sev: 2 },
      { label: "No", sev: 2 },
    ],
    finding: "Most deals include a working capital peg: a target level you must deliver at closing. Without monthly history, the buyer sets the peg from their own analysis, and a high peg is a price cut by another name.",
    fix: "Build 24 months of month-end net working capital, explain seasonality, and propose your own peg with the analysis behind it.",
  },
  {
    id: "ar",
    area: "wc",
    text: "What share of receivables is more than 90 days past due?",
    options: [
      { label: "Under 5%", sev: 0 },
      { label: "5% to 15%", sev: 1 },
      { label: "Over 15%", sev: 2 },
      { label: "We do not track aging", sev: 2 },
    ],
    finding: "Old receivables are tested for collectability. Uncollectable balances are reserved, which cuts both EBITDA and the working capital you are credited with at closing.",
    fix: "Run a monthly AR aging, chase or write off balances over 90 days, and record a bad-debt reserve you can defend.",
  },
  {
    id: "topcustomer",
    area: "concentration",
    text: "What share of revenue comes from your largest customer?",
    options: [
      { label: "Under 10%", sev: 0 },
      { label: "10% to 20%", sev: 1 },
      { label: "20% to 35%", sev: 2 },
      { label: "Over 35%", sev: 2 },
    ],
    finding: "Concentration is a standard section of a QoE report. Buyers respond with a lower multiple, an earnout tied to the customer staying, or a customer call before signing.",
    fix: "Show contract length, renewal history and relationship depth for top customers. Every point of share you move to new customers before the sale reduces the discount.",
  },
  {
    id: "contracts",
    area: "concentration",
    text: "Are your top five customers under written contracts?",
    options: [
      { label: "Yes, multi-year, and assignable or with no change-of-control clause", sev: 0 },
      { label: "Some are", sev: 1 },
      { label: "Mostly purchase orders", sev: 2 },
      { label: "No written contracts", sev: 2 },
    ],
    finding: "Diligence reviews each key contract for term, termination rights and change-of-control consent. A top customer who can walk on a sale is priced as a risk.",
    fix: "Put top customers on written agreements before the sale process, and check whether a change of control needs their consent.",
  },
  {
    id: "closespeed",
    area: "close",
    text: "How quickly do you close the books each month?",
    options: [
      { label: "Within 10 business days, fully reconciled", sev: 0 },
      { label: "Within 15 to 30 days", sev: 1 },
      { label: "Quarterly", sev: 2 },
      { label: "Only at year-end, with a catch-up", sev: 2 },
    ],
    finding: "Without a monthly close, the QoE provider rebuilds monthly numbers from source data. That costs weeks and fees, and anything it cannot reconcile becomes a reason to adjust price or terms.",
    fix: "Move to a monthly close with bank, credit card and balance sheet reconciliations, and keep a close checklist. Twelve clean monthly closes before going to market is the goal.",
  },
  {
    id: "tieout",
    area: "close",
    text: "Do your monthly financials tie to tax returns and bank statements?",
    options: [
      { label: "Yes, and the annuals are reviewed or audited by a CPA", sev: 0 },
      { label: "Yes, but no outside review", sev: 1 },
      { label: "There are differences we have not reconciled", sev: 2 },
      { label: "We have never checked", sev: 2 },
    ],
    finding: "A proof of cash ties reported revenue to bank deposits, and the books to tax returns. Unexplained differences are among the fastest ways to lose a buyer's trust.",
    fix: "Reconcile 24 to 36 months of books to bank statements and tax returns, document every difference, and consider a CPA review of the latest year.",
  },
];

const FAQ: ToolFaq[] = [
  {
    question: "What is a quality of earnings report?",
    answer:
      "A quality of earnings (QoE) report is an independent review of a company's earnings, usually commissioned by a buyer or lender in a sale. It tests revenue, adjusts EBITDA for non-recurring and owner items, analyzes working capital and customer concentration, and checks that the books tie to the bank and tax returns.",
  },
  {
    question: "When should an owner start preparing for a QoE?",
    answer:
      "Twelve to 24 months before a sale. Most findings come from how the business has been reported, and fixing them needs time for a clean trailing twelve months to build up.",
  },
  {
    question: "Should a seller commission their own QoE?",
    answer:
      "Many sellers commission a sell-side QoE before going to market so findings surface on the seller's timetable. This pre-check helps you see what such a review would likely flag first.",
  },
  {
    question: "Is this pre-check a substitute for a QoE?",
    answer:
      "No. It is a self-assessment that points to likely diligence findings based on your answers. A real QoE is performed by an accounting firm on your actual records.",
  },
  {
    question: "How much can a QoE finding cost me?",
    answer:
      "Each dollar removed from adjusted EBITDA comes off the price at the deal multiple. GF Data reports an average of 7.2x trailing adjusted EBITDA for US deals of US$10M to US$500M in 2025, so at that average a rejected US$100,000 add-back is about US$720,000 of enterprise value.",
  },
  {
    question: "What is a working capital peg?",
    answer:
      "A target level of net working capital the seller must deliver at closing, usually based on a trailing average. If working capital at closing falls short of the peg, the price is reduced by the difference.",
  },
];

const EXAMPLE: Record<string, number> = {
  recognition: 1, recurring: 2, oneoffs: 1, addbacks: 2, ownerpay: 1, related: 2, nwc: 2, ar: 1, topcustomer: 2, contracts: 2, closespeed: 1, tieout: 1,
};

const SEV_LABEL = ["Clean", "Watch", "Likely finding"] as const;

/** Illustrative EBITDA bridge: how diligence moves adjusted EBITDA, and what that does to price at the GF Data 2025 average. */
const BRIDGE: { label: string; v: number; kind: "total" | "down" }[] = [
  { label: "Your adjusted EBITDA", v: 3.0, kind: "total" },
  { label: "Revenue cut-off restated", v: -0.12, kind: "down" },
  { label: "Unsupported add-backs", v: -0.18, kind: "down" },
  { label: "Owner pay to market", v: -0.15, kind: "down" },
  { label: "Related-party rent", v: -0.05, kind: "down" },
  { label: "After diligence", v: 2.5, kind: "total" },
];

function EbitdaBridge() {
  const X0 = 168;
  const BASE = 2.0; // axis starts at US$2.0M so the adjustments are visible
  const S = 180; // px per US$1M above the base
  const px = (v: number) => X0 + (v - BASE) * S;
  const rowH = 46;
  let run = 0;
  const H = BRIDGE.length * rowH + 64;
  return (
    <figure style={{ maxWidth: 620 }}>
      <svg viewBox={`0 0 360 ${H}`} role="img" aria-labelledby="qoe-bridge-t" style={{ width: "100%", height: "auto", display: "block" }}>
        <title id="qoe-bridge-t">
          Illustrative EBITDA bridge: US$3.0M adjusted EBITDA falls to US$2.5M after four diligence adjustments, about US$3.6M of price at 7.2x.
        </title>
        {BRIDGE.map((r, i) => {
          const y = i * rowH + 8;
          let x: number, w: number;
          if (r.kind === "total") {
            x = X0;
            w = px(r.v) - X0;
            run = r.v;
          } else {
            const next = run + r.v;
            x = px(next);
            w = -r.v * S;
            run = next;
          }
          const total = r.kind === "total";
          return (
            <g key={r.label}>
              <text x="0" y={y + 15} fontSize="13" fontWeight={total ? 500 : 400} fill="#161616">
                {r.label}
              </text>
              <text x="0" y={y + 32} fontSize="12" fill="#6b6b6b">
                {total ? `US$${r.v.toFixed(2)}M` : `minus US$${(-r.v).toFixed(2)}M`}
              </text>
              <rect x={x} y={y + 6} width={Math.max(2, w)} height="22" fill={total ? "#161616" : "#c4c2bc"} />
              {i < BRIDGE.length - 1 && (
                <line x1={px(run)} x2={px(run)} y1={y + 28} y2={y + rowH + 6} stroke="#9a9893" strokeDasharray="2 3" />
              )}
            </g>
          );
        })}
        <line x1="0" x2="360" y1={BRIDGE.length * rowH + 14} y2={BRIDGE.length * rowH + 14} stroke="#161616" strokeWidth="2" />
        <text x="0" y={BRIDGE.length * rowH + 36} fontSize="13" fontWeight={500} fill="#161616">
          US$0.50M less EBITDA x 7.2 = about US$3.6M less price
        </text>
        <text x="0" y={BRIDGE.length * rowH + 54} fontSize="12" fill="#6b6b6b">
          Illustrative. Bars start at US$2.0M. 7.2x = GF Data 2025.
        </text>
      </svg>
      <figcaption className="t-note">
        How a quality of earnings review moves price: each finding lowers the EBITDA a buyer prices, and the multiple
        applies to every dollar. Illustrative figures; the multiple is the GF Data 2025 average for US deals of US$10M
        to US$500M.
      </figcaption>
    </figure>
  );
}


export default function QoePrecheck() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const example = () => setAnswers(EXAMPLE);
  useExample(example);
  const complete = QUESTIONS.every((q) => answers[q.id] !== undefined);
  const sev = (q: Q) => (answers[q.id] !== undefined ? q.options[answers[q.id]].sev : 0);

  const areaSev = (a: Area) => {
    const qs = QUESTIONS.filter((q) => q.area === a);
    const total = qs.reduce((s, q) => s + sev(q), 0);
    return qs.some((q) => sev(q) === 2) ? 2 : total > 0 ? 1 : 0;
  };
  const findings = QUESTIONS.filter((q) => sev(q) > 0).sort((a, b) => sev(b) - sev(a));
  const likely = findings.filter((q) => sev(q) === 2).length;
  const watch = findings.length - likely;
  const headline =
    findings.length === 0
      ? "Diligence-ready on these answers"
      : likely === 0 && watch <= 2
      ? "Diligence-ready, with small items"
      : likely === 0
        ? "Several items to tidy before a sale"
        : likely <= 3
        ? "A few findings to fix before going to market"
        : "Expect a heavy diligence process";

  const resultText = [
    `${NAME}: ${likely} likely findings, ${watch} to watch (${headline}).`,
    (Object.keys(AREAS) as Area[]).map((a) => `${AREAS[a]}: ${SEV_LABEL[areaSev(a)]}`).join("; ") + ".",
  ].join("\n");

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Quality of Earnings Checklist and Pre-check | Zenith"
      description="Free 12-question quality of earnings checklist for owners selling in 12 to 24 months: the likely diligence findings by area and what to fix first."
      eyebrow="Free tool / Sell-side readiness"
      h1="Quality of Earnings Checklist: the 12-question Pre-check"
      answer="To prepare for a quality of earnings review, move to accrual accounting, close the books monthly, back every EBITDA add-back with evidence, pay owners at market, document related-party deals, track net working capital monthly and put top customers on contracts. Start 12 to 24 months before a sale, because a buyer prices the trailing twelve months."
      intro="A quality of earnings pre-check shows what a buyer's accountants are likely to find before they find it. Answer 12 questions to see the likely diligence findings across revenue quality, add-backs, working capital, customer concentration and close discipline, with what to fix first."
      meta={["12 questions", "For owners 12 to 24 months from a sale", "No sign-up"]}
    >
      <Block narrow label="The pre-check" title="Answer for the last twelve months.">
        <QuestionList
          questions={QUESTIONS}
          answers={answers}
          onAnswer={(id, i) => setAnswers((a) => ({ ...a, [id]: i }))}
          onExample={example}
          onReset={() => setAnswers({})}
        />

        <div id="result" style={{ marginTop: 56 }}>
          {!complete ? (
            <div className="t-result">
              <p className="t-label">Your likely findings</p>
              <p className="t-mute" style={{ marginTop: 10 }}>
                Answer all {QUESTIONS.length} questions to see the findings a buyer's QoE would likely raise.
              </p>
            </div>
          ) : (
            <div className="t-result">
              <p className="t-label">Likely diligence findings</p>
              <p className="t-score" style={{ marginTop: 12 }}>
                {likely}
                <small>likely / {watch} watch</small>
              </p>
              <span className="t-band solid">{headline}</span>

              <div className="t-cards" style={{ marginTop: 40, gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 20 }}>
                {(Object.keys(AREAS) as Area[]).map((a) => (
                  <div className="t-card" key={a} style={{ paddingTop: 14 }}>
                    <p className="t-label">{AREAS[a]}</p>
                    <p style={{ marginTop: 8, fontWeight: areaSev(a) === 2 ? 500 : 300 }}>
                      {SEV_LABEL[areaSev(a)]}
                    </p>
                  </div>
                ))}
              </div>

              <BarChart
                title="Diligence risk points by area: 2 per likely finding, 1 per watch item. Dark bars carry a likely finding."
                max={6}
                format={(n) => `${n} pts`}
                rows={(Object.keys(AREAS) as Area[]).map((a) => ({
                  label: AREAS[a],
                  value: QUESTIONS.filter((q) => q.area === a).reduce((t, q) => t + sev(q), 0),
                  highlight: areaSev(a) === 2,
                }))}
              />

              <div style={{ marginTop: 48 }}>
                <p className="t-label" style={{ marginBottom: 14 }}>
                  What diligence will likely find, and what to fix
                </p>
                {findings.length === 0 ? (
                  <div className="t-rows">
                    <div className="t-row">
                      <span className="n">--</span>
                      <div>
                        <h3>No likely findings from your answers</h3>
                        <p>Keep the monthly close tight and document everything; a sell-side QoE would confirm the position before you go to market.</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="t-rows">
                    {findings.map((q, i) => (
                      <div className="t-row" key={q.id}>
                        <span className="n">{String(i + 1).padStart(2, "0")}</span>
                        <div>
                          <h3>
                            {AREAS[q.area]}
                            <span className={`t-tag${sev(q) === 2 ? " solid" : ""}`}>{SEV_LABEL[sev(q)]}</span>
                          </h3>
                          <p className="t-small" style={{ color: "var(--t-ink)" }}>
                            {q.text} {q.options[answers[q.id]].label}.
                          </p>
                          <p>
                            <strong>Likely finding.</strong> {q.finding}
                          </p>
                          <p>
                            <strong>Fix in the next 12 months.</strong> {q.fix}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ marginTop: 48 }}>
                <SendPanel slug={SLUG} toolName={NAME} answers={answerLines(QUESTIONS, answers)} result={resultText} />
              </div>
              <ToolFine>
                A self-assessment based on your answers, not a quality of earnings report, audit or valuation.
              </ToolFine>
            </div>
          )}
        </div>
      </Block>

      <Block tone="panel" label="What a QoE tests" title="Five places price moves in diligence.">
        <div className="t-cards">
          {[
            ["Revenue quality", "Is revenue recognized correctly, and will the trailing twelve months repeat?"],
            ["Add-backs", "Does each adjustment to EBITDA have evidence, and does the cost really go away?"],
            ["Working capital", "What level must be delivered at closing, and is the history there to set it fairly?"],
            ["Customer concentration", "How much of the business walks out if one customer leaves?"],
            ["Close discipline", "Do the books close monthly and tie to the bank and the tax returns?"],
          ].map(([t, d], i) => (
            <div className="t-card" key={t}>
              <p className="t-label">{String(i + 1).padStart(2, "0")}</p>
              <h3 style={{ marginTop: 10 }}>{t}</h3>
              <p className="t-mute t-small" style={{ marginTop: 8 }}>
                {d}
              </p>
            </div>
          ))}
        </div>
      </Block>

      <MethodBlock
        title="How the pre-check scores your answers."
        diagram={<EbitdaBridge />}
        how={
          <>
            <p>
              Each of the 12 questions maps to one of the five areas a quality of earnings (QoE) provider tests: revenue
              quality, add-backs, working capital, customer concentration and close discipline. Every answer is graded
              Clean, Watch or Likely finding, based on how accounting firms commonly treat that fact pattern in
              buy-side diligence.
            </p>
            <p>
              The result lists each likely finding with what the reviewer is expected to do with it and the fix to make
              in the next 12 months, ordered from most to least severe. The chart adds up the points in each area so
              you can see where diligence will spend its time.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Points per answer: Clean = 0, Watch = 1, Likely finding = 2\nArea status: any Likely finding = Likely; else any Watch = Watch; else Clean\nHeadline: 0 findings = Diligence-ready; 0 likely and up to 2 watch = small items;\n0 likely and 3 or more watch = several items to tidy;\n1 to 3 likely = a few findings to fix; 4 or more likely = heavy diligence"}</span>
            <p>Price effect of a finding = EBITDA removed x deal multiple.</p>
          </>
        }
        example={
          <>
            <p>
              The built-in example is a services company with accrual books but no written policy, 10% to 40% recurring
              revenue, many judgment-based add-backs, owners paid below market, undocumented related-party rent,
              working capital tracked only at year-end and a largest customer at 20% to 35% of revenue on purchase
              orders.
            </p>
            <p>
              It scores 6 likely findings and 6 watch items: add-backs 6 points (Likely), customer concentration 4
              (Likely), working capital 3 (Likely), revenue quality 3 (Watch) and close discipline 2 (Watch). The
              headline is "Expect a heavy diligence process". The first three fixes listed are the add-back schedule, owner pay at
              market and market-rate paperwork for the related-party rent.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The pre-check grades what you tell it. It does not read your ledger, so it cannot find a cut-off error or
              an unrecorded liability, and it does not size each adjustment in dollars.
            </p>
            <p>
              Severity follows common practice in US lower middle market deals. A buyer, lender or sector (for example
              a regulated healthcare business) can weigh items differently. A real QoE is performed by an accounting
              firm on your records.
            </p>
          </>
        }
      />

      <SourcesBlock
        sources={[
          { label: "GF Data Q4 2025 M&A report, via ACG: average 7.2x trailing adjusted EBITDA, US$10M to US$500M deals", url: "https://www.acg.org/news-trends/news/gf-data-releases-q4-2025-ma-and-leverage-reports", year: "2026" },
          { label: "CBIZ, Sell-Side Quality of Earnings: A Critical Part of Due Diligence", url: "https://www.cbiz.com/insights/article/sell-side-quality-of-earnings-a-critical-part-of-due-diligence", year: "2023" },
          { label: "Eide Bailly, Understanding Quality of Earnings When Selling a Business", url: "https://www.eidebailly.com/insights/articles/2019/2/quality-of-earnings-when-selling-a-business", year: "first published 2019, updated October 2026" },
        ]}
        note="The bridge figures are illustrative. Answer thresholds (for example receivables over 90 days, largest customer share) are screening bands chosen for this tool."
      />

      <HowZenithHelps to="/investment-banking/transaction-advisory" linkLabel="M&A at Zenith">
        <p>
          Zenith prepares owners for a sale twelve to 24 months out: a clean monthly close, an adjusted EBITDA with
          evidence behind every add-back, a working capital analysis that supports your own peg, and a data room
          that answers diligence before it is asked.
        </p>
        <p className="t-mute">
          When the business is ready, the same team runs the sale process, so nothing learned in preparation is
          lost.
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <ToolCTA
        toolName={NAME}
        title="Fix the findings before a buyer finds them."
        body="Send us your pre-check and your target sale window. We will tell you which findings matter most for your price and how long each takes to fix."
      />
    </ToolPage>
  );
}
