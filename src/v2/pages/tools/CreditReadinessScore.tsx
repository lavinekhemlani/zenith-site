import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Block,
  SourcesBlock,
  type Source,
  FaqBlock,
  HowZenithHelps,
  MethodBlock,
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

export const TOOL_PATH = "/credit-readiness-score";

/** Links to the Term Sheet Decoder only when that tool ships in the same build. */
const HAS_DECODER = Object.keys(import.meta.glob("./TermSheetDecoder.tsx")).length > 0;
const SLUG = "credit-readiness-score";
const NAME = "Credit Readiness Score";

type Lender = "pcf" | "abl" | "bank" | "fo";
type Opt = { label: string; pts?: number; fit?: Partial<Record<Lender, number>> };
type Q = Question & {
  options: Opt[];
  scored: boolean;
  /** "lender" = one of the 8 areas a lender tests (the score); "process" = how you run the raise (shown on its own). */
  area?: "lender" | "process";
  short?: string;
  fix?: { title: string; push: string; act: string };
};

/* Scoring: 8 lender areas x 10 points = 80, scaled to 0-100. Two process questions (20 points) are shown on their own.
   Two profile questions (use, size) only drive lender fit. */
/* ---------------- the documents a lender will ask for ---------------- */

const CHECKLIST_FILE = "/downloads/zenith-business-loan-document-checklist.xlsx";

const DOC_SOURCES: Record<string, Source> = {
  chase: { label: "JPMorgan Chase, Business loan application checklist (proposal, three years of tax returns, financial statements, bank statements, credit reports, legal and collateral documents)", url: "https://www.chase.com/business/knowledge-center/start/business-loan-application-checklist", year: "page read December 2026" },
  f1919: { label: "U.S. Small Business Administration, SBA Form 1919 Borrower Information Form (applicant, owners, loan request and existing indebtedness)", url: "https://www.sba.gov/document/sba-form-1919-borrower-information-form", year: "effective 19 March 2025" },
  f413: { label: "U.S. Small Business Administration, SBA Form 413 Personal Financial Statement (repayment ability and creditworthiness of applicants)", url: "https://www.sba.gov/document/sba-form-413-personal-financial-statement", year: "effective 13 February 2025" },
  cfr: { label: "13 CFR 120.160: holders of at least 20% ownership generally must guarantee an SBA loan (Cornell LII)", url: "https://www.law.cornell.edu/cfr/text/13/120.160", year: "2026" },
  sba7a: { label: "U.S. Small Business Administration, 7(a) loans: the application contents vary with loan size and the lender's processing method", url: "https://www.sba.gov/loans/7a-loans/", year: "page read December 2026" },
};

/** The lender pack. src = the public source that lists the item; "practice" = common lender request, not from a published list. */
const DOCS: { doc: string; detail: string; area: string; src: (keyof typeof DOC_SOURCES | "practice")[] }[] = [
  { doc: "Loan proposal", detail: "Amount, use of funds, how and when it is repaid, and expected cash in and out.", area: "Tenor match, coverage", src: ["chase"] },
  { doc: "Business tax returns, last three years", detail: "Signed federal returns. Most loan programs ask for three years.", area: "Reporting", src: ["chase"] },
  { doc: "Personal tax returns for each principal, last three years", detail: "For you and the other principals of the business.", area: "Reporting", src: ["chase"] },
  { doc: "Year-end financial statements", detail: "Income statement and balance sheet for each of the last three years, reviewed or audited if you have them.", area: "Reporting", src: ["chase"] },
  { doc: "Current year-to-date profit and loss and balance sheet", detail: "Dated to the same month-end, so the lender sees this year as well as last year.", area: "Reporting, coverage", src: ["chase"] },
  { doc: "Bank statements", detail: "Business accounts, plus personal statements for owners with more than a 20% stake.", area: "Coverage", src: ["chase"] },
  { doc: "Schedule of existing borrowings", detail: "Each lender, balance, rate, payment, maturity, security and covenant headroom.", area: "Existing borrowings", src: ["f1919", "practice"] },
  { doc: "Personal financial statement for each major owner", detail: "Assets, liabilities and income. Owners of 20% or more generally guarantee an SBA loan.", area: "Existing borrowings", src: ["f413", "cfr"] },
  { doc: "Business and personal credit reports", detail: "Pull your own first, so nothing in them surprises you in credit committee.", area: "Existing borrowings", src: ["chase"] },
  { doc: "Legal documents", detail: "Articles of incorporation, operating or partnership agreement, licenses and registrations, and the lease or deed for your premises.", area: "Not scored: every lender asks", src: ["chase"] },
  { doc: "Collateral documents", detail: "What secures the loan: property details, equipment lists, and receivables and inventory reports for an asset-based lender.", area: "Coverage", src: ["chase", "practice"] },
  { doc: "Receivables and payables aging, and top customer contracts", detail: "Asked for by asset-based and cash-flow lenders to test collateral, concentration and contracted revenue.", area: "Contracted revenue, concentration", src: ["practice"] },
  { doc: "Financial projections", detail: "At least the next 12 months, monthly, with the loan payments in them and a downside case.", area: "Coverage, tenor match", src: ["chase", "practice"] },
];

const docSrcLabel = (k: keyof typeof DOC_SOURCES | "practice") =>
  k === "practice" ? "Common lender request" : k === "chase" ? "Chase" : k === "f1919" ? "SBA Form 1919" : k === "f413" ? "SBA Form 413" : k === "cfr" ? "13 CFR 120.160" : "SBA";

function DocumentsBlock() {
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": "https://zenithglobal.io/credit-readiness-score#documents",
    name: "Documents a lender will ask for in a business loan application",
    numberOfItems: DOCS.length,
    itemListElement: DOCS.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.doc, description: d.detail })),
  };
  return (
    <Block
      id="documents"
      label="The checklist"
      title="The documents a lender will ask for."
      lead="Have these ready before the first lender call. The list follows Chase's published checklist and the SBA's 7(a) forms; each row shows where the item comes from. Every lender adds its own requests, and the SBA says the contents vary with loan size and the lender's process."
    >
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(list)}</script>
      </Helmet>
      <div className="t-table-wrap">
        <table className="t-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Document</th>
              <th>What it shows the lender</th>
            </tr>
          </thead>
          <tbody>
            {DOCS.map((d, i) => (
              <tr key={d.doc}>
                <td className="num">{String(i + 1).padStart(2, "0")}</td>
                <td>
                  <strong style={{ fontWeight: 500 }}>{d.doc}</strong>
                  <div className="t-note" style={{ marginTop: 4 }}>Score area: {d.area}</div>
                </td>
                <td>
                  {d.detail}
                  <div className="t-note" style={{ marginTop: 4 }}>
                    Source:{" "}
                    {d.src.map((k, j) => (
                      <span key={k}>
                        {j > 0 && ", "}
                        {k === "practice" ? docSrcLabel(k).toLowerCase() : <a href={DOC_SOURCES[k].url} target="_blank" rel="noopener noreferrer">{docSrcLabel(k)}</a>}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="t-btns" style={{ marginTop: 28 }}>
        <a className="t-btn" href={CHECKLIST_FILE} download>
          Download the checklist (.xlsx) →
        </a>
      </div>
      <p className="t-note" style={{ marginTop: 12 }}>
        Free, no sign-up. One row per document with a status column, the period to cover and notes, for Excel, Google
        Sheets or Numbers. The score below then tests whether those documents show a loan that gets repaid.
      </p>
    </Block>
  );
}

const QUESTIONS: Q[] = [
  {
    id: "use",
    scored: false,
    text: "What will the capital fund?",
    options: [
      { label: "Working capital: receivables or inventory", fit: { abl: 3, bank: 1 } },
      { label: "Equipment, real estate or other hard assets", fit: { bank: 2, abl: 1, fo: 1 } },
      { label: "An acquisition, buyout or growth plan backed by cash flow", fit: { pcf: 3, fo: 1, bank: 1 } },
      { label: "Runway: covering operating losses until we break even", fit: { fo: 2, pcf: 1, bank: -2 } },
    ],
  },
  {
    id: "size",
    scored: false,
    text: "Roughly how much are you looking to raise?",
    options: [
      { label: "Under US$2M", fit: { bank: 2, fo: 1 } },
      { label: "US$2M to US$10M", fit: { bank: 1, abl: 2, fo: 2, pcf: 1 } },
      { label: "US$10M to US$50M", fit: { pcf: 2, abl: 2, fo: 1, bank: 1 } },
      { label: "Over US$50M", fit: { pcf: 3, abl: 1, bank: 1 } },
    ],
  },
  {
    id: "tenor",
    scored: true,
    area: "lender",
    short: "Tenor match",
    text: "How does the repayment term you want compare with the life of what it funds?",
    options: [
      { label: "Matched: short money for receivables, longer money for equipment or an acquisition", pts: 10 },
      { label: "We have not thought about the term yet", pts: 5 },
      { label: "Shorter than the asset life, such as a 12-month line for a multi-year project", pts: 2 },
      { label: "Longer than the asset life, such as a five-year loan for seasonal inventory", pts: 4 },
    ],
    fix: {
      title: "Match tenor to asset life",
      push: "A lender will ask how a short facility gets repaid before the asset it funds has paid for itself, or why long money is funding something that turns into cash in months. A mismatch reads as a refinancing risk.",
      act: "Map each use of funds to how fast it turns back into cash. Revolving or short facilities for receivables and inventory; amortizing term money for equipment and acquisitions.",
    },
  },
  {
    id: "process",
    scored: true,
    area: "process",
    short: "Lender process",
    text: "How many lenders will see this deal?",
    options: [
      { label: "Only our current bank", pts: 2 },
      { label: "Two or three, approached informally", pts: 5 },
      { label: "A structured process: several lender types, in parallel, on one timeline", pts: 10 },
      { label: "We have not started", pts: 4 },
    ],
    fix: {
      title: "Run a multi-lender process",
      push: "With one lender at the table there is no tension on terms. Whatever comes back first becomes the deal, and the lender knows it.",
      act: "Put several lender types on the same timeline with the same pack, so term sheets arrive together and can be compared line by line.",
    },
  },
  {
    id: "terms",
    scored: true,
    area: "process",
    short: "Terms read",
    text: "When you compare offers, what do you read first?",
    options: [
      { label: "The interest rate", pts: 2 },
      { label: "The rate and the upfront fees", pts: 5 },
      { label: "The full term sheet: covenants, amortization, security, guarantees, prepayment, reporting, then rate", pts: 10 },
      { label: "We have not seen an offer yet", pts: 5 },
    ],
    fix: {
      title: "Read terms before rate",
      push: "The cheapest rate often carries the tightest covenants, a personal guarantee or a prepayment penalty. Lenders know founders anchor on rate and price the rest of the document accordingly.",
      act: "Build a side-by-side of every term: covenants and headroom, amortization, security, guarantees, fees, prepayment, reporting. Compare the all-in cost and the flexibility, then the rate.",
    },
  },
  {
    id: "contracts",
    scored: true,
    area: "lender",
    short: "Contracted revenue",
    text: "What backs your revenue forecast?",
    options: [
      { label: "Signed contracts, or recurring revenue with a track record", pts: 10 },
      { label: "A mix of contracts and weighted pipeline", pts: 6 },
      { label: "Mostly pipeline, LOIs and verbal commitments", pts: 2 },
      { label: "Projections only", pts: 0 },
    ],
    fix: {
      title: "Lead with signed contracts",
      push: "A lender sizes the loan on cash it can see. Pipeline is equity language; a credit committee haircuts it to near zero and sizes the facility on what is signed.",
      act: "Lead the lender pack with signed contracts, renewal history and backlog. Show pipeline separately, as upside, never as the repayment source.",
    },
  },
  {
    id: "deposits",
    scored: true,
    area: "lender",
    short: "Customer deposits",
    text: "Do customers pay you before you deliver?",
    options: [
      { label: "Yes: deposits, prepayments or annual upfront billing are standard", pts: 10 },
      { label: "Sometimes, on larger orders", pts: 6 },
      { label: "No, but some customers would if asked", pts: 4 },
      { label: "No, and we wait 60 days or more to be paid", pts: 1 },
    ],
    fix: {
      title: "Customer deposits are the cheapest capital",
      push: "If customers fund their own orders, the lender asks why you need to borrow as much. If they pay you late, the lender asks why you are financing your customers.",
      act: "Before sizing the facility, test deposits, milestone billing, annual upfront plans and shorter payment terms. Every dollar collected early is a dollar you do not borrow.",
    },
  },
  {
    id: "concentration",
    scored: true,
    area: "lender",
    short: "Concentration",
    text: "What share of revenue comes from your largest customer?",
    options: [
      { label: "Under 10%", pts: 10 },
      { label: "10% to 25%", pts: 7, fit: {} },
      { label: "25% to 50%", pts: 3, fit: { bank: -1 } },
      { label: "Over 50%", pts: 0, fit: { bank: -1, abl: -1 } },
    ],
    fix: {
      title: "Check concentration",
      push: "One large customer is one point of failure. Lenders cap exposure to it, exclude part of its receivables from the borrowing base, or ask for tighter covenants.",
      act: "Show the contract term, renewal history and credit quality of your largest customers, and a plan that brings the largest one under 25% of revenue.",
    },
  },
  {
    id: "timing",
    scored: true,
    area: "lender",
    short: "Timing and relationships",
    text: "When do you need the money, and do you already know lenders?",
    options: [
      { label: "Six months or more away, and we already talk to lenders", pts: 10 },
      { label: "Six months or more away, but no lender relationships yet", pts: 6 },
      { label: "Within 90 days", pts: 3, fit: { bank: -1, fo: 1 } },
      { label: "We needed it last month", pts: 0, fit: { bank: -1, fo: 1 } },
    ],
    fix: {
      title: "Meet lenders before you need them",
      push: "Urgency is visible. A lender meeting you for the first time, on a deadline, prices in the risk and the leverage that deadline gives them.",
      act: "Start lender conversations six to twelve months ahead. Send quarterly updates so the credit file is warm when you ask.",
    },
  },
  {
    id: "reporting",
    scored: true,
    area: "lender",
    short: "Reporting",
    text: "What financials could you send a lender this week?",
    options: [
      { label: "Reviewed or audited annuals, plus monthly accounts closed within 15 days", pts: 10, fit: { bank: 1, pcf: 1 } },
      { label: "CPA-prepared annuals and monthly management accounts", pts: 7 },
      { label: "Tax returns and exports from our bookkeeping software", pts: 3 },
      { label: "Nothing current", pts: 0, fit: { bank: -1, abl: -1 } },
    ],
    fix: {
      title: "Lender-grade reporting",
      push: "Lenders underwrite the numbers they can verify. Late or unreviewed accounts slow credit approval and lead to tighter covenants and more frequent reporting.",
      act: "Close the books monthly within 15 days, reconcile to the bank, and get annuals reviewed or audited before the process starts.",
    },
  },
  {
    id: "coverage",
    scored: true,
    area: "lender",
    short: "Cash flow coverage",
    text: "How does trailing 12-month cash flow (EBITDA) compare with the new loan payments?",
    options: [
      { label: "Covers them comfortably, 1.5 times or more", pts: 10, fit: { bank: 2, pcf: 1 } },
      { label: "Covers them, but thinly", pts: 6, fit: { abl: 1, pcf: 1 } },
      { label: "Around breakeven", pts: 3, fit: { abl: 1, fo: 1, bank: -1 } },
      { label: "We are burning cash", pts: 1, fit: { abl: 1, fo: 1, bank: -2, pcf: -1 } },
    ],
    fix: {
      title: "Show how the loan gets repaid",
      push: "Cash-flow lenders size the loan on coverage. With thin or negative cash flow, they fall back to collateral, structure, or a no.",
      act: "Model repayments against a downside case. If coverage is thin, borrow against collateral (receivables, inventory, equipment) rather than enterprise value, or borrow less.",
    },
  },
  {
    id: "existing",
    scored: true,
    area: "lender",
    short: "Existing borrowings",
    text: "What do your existing borrowings look like?",
    options: [
      { label: "None, or small and in good standing", pts: 10 },
      { label: "Meaningful, in good standing, with covenant headroom", pts: 7 },
      { label: "Tight on covenants, or a recent waiver", pts: 2, fit: { bank: -1 } },
      { label: "Not sure of the terms, or personal guarantees on most of it", pts: 3 },
    ],
    fix: {
      title: "Know your existing borrowings",
      push: "A new lender reads every existing lien, guarantee and covenant first. Tight headroom or unclear terms is the first thing a credit committee asks about.",
      act: "Build a one-page schedule of borrowings: lender, balance, rate, maturity, security, covenants and headroom, guarantees. Fix or refinance any covenant problem before going out.",
    },
  },
];

const LENDERS: Record<Lender, { name: string; looks: string }> = {
  pcf: {
    name: "Private credit funds",
    looks: "Fund acquisitions, growth and refinancings against cash flow. Faster and more flexible on structure than banks, at a higher price. Want stable EBITDA, clean reporting and often a quality of earnings report.",
  },
  abl: {
    name: "Asset-based lenders",
    looks: "Lend against receivables, inventory and equipment through a borrowing base. Care more about collateral quality than profit, so they can work with thin or negative cash flow. Want regular collateral reporting and field exams.",
  },
  bank: {
    name: "Banks",
    looks: "Usually the lowest cost. Want a profitable history, steady coverage, clean financials and often the wider banking relationship. Expect covenants and, for smaller companies, personal guarantees.",
  },
  fo: {
    name: "Family offices",
    looks: "Relationship-led and flexible on structure and timing. Can move on situations institutions find awkward, but each one has its own mandate. Introductions and trust matter more than a template.",
  },
};

const BANDS = [
  { min: 75, label: "Lender-ready", sub: "A lender will find little to push back on. The work now is running a process that turns that into the best terms." },
  { min: 50, label: "Fundable, with pushback", sub: "You can get credit, but the gaps below are where a lender will tighten terms, shrink the facility or slow the process." },
  { min: 0, label: "Not lender-ready yet", sub: "Going out today invites a no, or terms you would regret. Fix the top items below first; most take weeks." },
];

const FAQ: ToolFaq[] = [
  {
    question: "What documents do I need for a business loan?",
    answer:
      "Usually a loan proposal, three years of business and personal tax returns, year-end financial statements plus a current profit and loss and balance sheet, bank statements, a schedule of existing borrowings, a personal financial statement for each major owner, credit reports, and legal and collateral documents. Chase and the SBA publish lists along these lines; each lender adds its own requests.",
  },
  {
    question: "What is a credit readiness score?",
    answer:
      "It is a 0 to 100 read of how a lender will see your business before you ask for money. This one scores the eight areas a credit committee tests: tenor match, contracted revenue, customer deposits, concentration, timing, reporting, cash flow coverage and existing borrowings. How you run the raise is scored separately, out of 20.",
  },
  {
    question: "Which lenders fit a business that is not yet profitable?",
    answer:
      "Cash-flow lenders such as banks usually need profit and coverage. Asset-based lenders lend against receivables, inventory or equipment and care more about collateral than profit. Some family offices and specialist credit funds also fund earlier-stage situations, usually at a higher cost.",
  },
  {
    question: "Why does the score reward talking to several lenders?",
    answer:
      "Terms are set by competition. When several lender types review the same pack on the same timeline, term sheets can be compared line by line, and the borrower keeps the leverage instead of the first lender to reply.",
  },
  {
    question: "Is the score an offer or a credit decision?",
    answer:
      "No. It is a self-assessment based on your answers and general market practice. Every lender has its own credit policy, and any facility depends on diligence. Zenith arranges credit with lending partners and does not lend its own balance sheet.",
  },
  {
    question: "Does Zenith charge for the score?",
    answer: "No. The tool and the full report are free, with no sign-up. The send form is optional.",
  },
];

const EXAMPLE: Record<string, number> = {
  use: 2, size: 2, tenor: 0, process: 1, terms: 1, contracts: 0, deposits: 2, concentration: 2, timing: 2, reporting: 1, coverage: 0, existing: 1,
};

export default function CreditReadinessScore() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const example = () => setAnswers(EXAMPLE);
  useExample(example);
  const complete = QUESTIONS.every((q) => answers[q.id] !== undefined);

  const opt = (q: Q) => (answers[q.id] !== undefined ? q.options[answers[q.id]] : undefined);
  const lenderQs = QUESTIONS.filter((q) => q.area === "lender");
  const processQs = QUESTIONS.filter((q) => q.area === "process");
  const lenderPts = lenderQs.reduce((s, q) => s + (opt(q)?.pts ?? 0), 0);
  const processPts = processQs.reduce((s, q) => s + (opt(q)?.pts ?? 0), 0);
  const score = Math.round((lenderPts / (lenderQs.length * 10)) * 100);
  const band = BANDS.find((b) => score >= b.min) ?? BANDS[BANDS.length - 1];

  const fit: Record<Lender, number> = { pcf: 0, abl: 0, bank: 0, fo: 0 };
  QUESTIONS.forEach((q) => {
    const f = opt(q)?.fit;
    if (f) (Object.keys(f) as Lender[]).forEach((k) => (fit[k] += f[k] ?? 0));
  });
  const ranked = (Object.keys(LENDERS) as Lender[]).sort((a, b) => fit[b] - fit[a]);
  const fitLabel = (k: Lender, i: number) =>
    i === 0 && fit[k] >= 1 ? "Best fit" : fit[k] >= 3 ? "Strong fit" : fit[k] >= 1 ? "Possible" : "Less likely";

  const pushbacks = lenderQs.filter((q) => (opt(q)?.pts ?? 10) < 7).sort(
    (a, b) => (opt(a)?.pts ?? 0) - (opt(b)?.pts ?? 0),
  );
  const processFixes = processQs.filter((q) => (opt(q)?.pts ?? 10) < 7);

  const resultText = [
    `${NAME}: ${score}/100 (${band.label}).`,
    `Lender fit: ${ranked.map((k, i) => `${LENDERS[k].name} (${fitLabel(k, i)})`).join(", ")}.`,
    pushbacks.length ? `Pushback: ${pushbacks.map((p) => p.fix!.title).join("; ")}.` : "No major pushback flagged.",
    `Your process: ${processPts}/20${processFixes.length ? ` (fix before going out: ${processFixes.map((p) => p.fix!.title).join("; ")})` : ""}.`,
  ].join("\n");

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Business Loan Readiness Checklist and Score | Zenith"
      description="Business loan readiness checklist: the 13 documents a lender asks for (free .xlsx), then a 0 to 100 score with lender pushback and the lenders that fit."
      eyebrow="Free tool / Credit"
      h1="Credit Readiness Score: a business loan readiness check"
      intro="Start with the 13 documents a lender will ask for, sourced to Chase and the SBA, as a free checklist download. Then answer 12 questions for a 0 to 100 score of how a credit committee will read those documents, the points it will push back on, and the lender types that fit."
      answer="A lender will ask for a loan proposal, three years of business and personal tax returns, year-end and year-to-date financial statements, bank statements, a schedule of existing borrowings, a personal financial statement for each major owner, credit reports, and legal and collateral documents. Being ready means those papers show how the loan gets repaid."
      meta={["13-document checklist (.xlsx)", "12-question score", "No sign-up", "Full report on screen"]}
    >
      <DocumentsBlock />

      <Block narrow tone="panel" label="The assessment" title="Then score yourself as a credit committee would.">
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
              <p className="t-label">Your score</p>
              <p className="t-mute" style={{ marginTop: 10 }}>
                Answer all {QUESTIONS.length} questions to see your score, the pushback list, your process and your lender fit.
              </p>
            </div>
          ) : (
            <div className="t-result">
              <p className="t-label">Your Credit Readiness Score</p>
              <p className="t-score" style={{ marginTop: 12 }}>
                {score}
                <small>/ 100</small>
              </p>
              <div className="t-meter" aria-hidden>
                <span style={{ width: `${score}%` }} />
              </div>
              <span className="t-band solid">{band.label}</span>
              <p style={{ marginTop: 16 }}>{band.sub}</p>

              <div style={{ marginTop: 48 }}>
                <p className="t-label" style={{ marginBottom: 14 }}>
                  What a lender will push back on
                </p>
                {pushbacks.length === 0 ? (
                  <div className="t-rows">
                    <div className="t-row">
                      <span className="n">--</span>
                      <div>
                        <h3>No major pushback</h3>
                        <p>Every lender area scored 7 or more out of 10. Your leverage now comes from the process: several lender types, one timeline, full terms compared.</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="t-rows">
                    {pushbacks.map((q, i) => (
                      <div className="t-row" key={q.id}>
                        <span className="n">{String(i + 1).padStart(2, "0")}</span>
                        <div>
                          <h3>
                            {q.fix!.title}
                            <span className="t-tag">{opt(q)?.pts}/10</span>
                          </h3>
                          <p>
                            <strong>Pushback.</strong> {q.fix!.push}
                          </p>
                          <p>
                            <strong>What to do.</strong> {q.fix!.act}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ marginTop: 48 }}>
                <p className="t-label" style={{ marginBottom: 14 }}>
                  Which lender types fit
                </p>
                <div className="t-rows">
                  {ranked.map((k, i) => (
                    <div className="t-row" key={k}>
                      <span className="n">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <h3>
                          {LENDERS[k].name}
                          <span className={`t-tag${fitLabel(k, i) === "Best fit" ? " solid" : ""}`}>{fitLabel(k, i)}</span>
                        </h3>
                        <p>{LENDERS[k].looks}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 48 }}>
                <p className="t-label" style={{ marginBottom: 14 }}>
                  Points by lender area
                </p>
                <AreaChart rows={lenderQs.map((q) => ({ label: q.short!, value: opt(q)?.pts ?? 0 }))} />
              </div>

              <div style={{ marginTop: 48 }}>
                <p className="t-label" style={{ marginBottom: 14 }}>
                  Your process: {processPts} / 20
                </p>
                <p className="t-mute t-small" style={{ marginBottom: 14 }}>
                  Not part of the score above. A lender does not test this; it decides the terms you end up with.
                </p>
                {processFixes.length === 0 ? (
                  <div className="t-rows">
                    <div className="t-row">
                      <span className="n">--</span>
                      <div>
                        <h3>Your process is set up well</h3>
                        <p>Several lender types on one timeline, with full terms compared. Keep it that way through closing.</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="t-rows">
                    {processFixes.map((q, i) => (
                      <div className="t-row" key={q.id}>
                        <span className="n">{String(i + 1).padStart(2, "0")}</span>
                        <div>
                          <h3>
                            {q.fix!.title}
                            <span className="t-tag">{opt(q)?.pts}/10</span>
                          </h3>
                          <p>
                            <strong>Why it matters.</strong> {q.fix!.push}
                          </p>
                          <p>
                            <strong>What to fix before you go out.</strong> {q.fix!.act}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ marginTop: 48 }}>
                <SendPanel
                  slug={SLUG}
                  toolName={NAME}
                  answers={answerLines(QUESTIONS, answers)}
                  result={resultText}
                />
              </div>
              {HAS_DECODER && (
                <p style={{ marginTop: 28 }}>
                  <Link className="t-link" to="/term-sheet-decoder">
                    Have a term sheet? Decode it and get the all-in cost →
                  </Link>
                </p>
              )}
              <ToolFine>
                A self-assessment, not an offer of credit or a credit decision. Lender fit reflects general market
                practice; each lender has its own policy.
              </ToolFine>
            </div>
          )}
        </div>
      </Block>

      <MethodBlock
        title="How the score works."
        diagram={<ScoreMap />}
        how={
          <>
            <p>
              You answer 12 questions. Eight cover what a credit committee tests: tenor match, contracted revenue,
              customer deposits, customer concentration, timing and lender relationships, reporting, cash flow coverage
              and existing borrowings. Each scores 0 to 10.
            </p>
            <p>
              Two more cover how you run the raise: how many lenders see the deal and how you compare offers. They are
              scored out of 20 and shown on their own, because a lender does not test them. They decide the terms you
              end up with. The last two, use of funds and size, only feed lender fit.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Score = (points across the 8 lender areas ÷ 80) × 100, rounded"}</span>
            <span className="f">{"Bands: 75 to 100 lender-ready · 50 to 74 fundable, with pushback · 0 to 49 not lender-ready yet"}</span>
            <span className="f">{"Pushback = any lender area under 7 of 10, lowest first"}</span>
            <span className="f">{"Lender fit = fit points from your answers per lender type; Best fit needs a total of 1 or more"}</span>
          </>
        }
        example={
          <>
            <p>
              A company raising US$10M to US$50M for an acquisition. Tenor matched, signed contracts, cash flow covering
              repayments 1.5 times or more (10 each). CPA-prepared accounts and meaningful borrowings with headroom (7
              each). No deposits but some customers would pay early (4). Largest customer at 25% to 50% and money
              needed within 90 days (3 each).
            </p>
            <p>
              That is 54 of 80 points, a score of 68: fundable, with pushback on concentration, timing and deposits. Two
              or three lenders approached informally and rate plus fees read first gives a process score of 10 of 20.
              Lender fit: private credit funds 6 (best fit), family offices 3, asset-based lenders 2, banks 2.
            </p>
          </>
        }
        limits={
          <>
            <p>
              It is a self-assessment on your own answers. The eight areas carry equal weight, while a real credit
              committee weights them by lender type and sector.
            </p>
            <p>
              Thresholds such as 1.5 times coverage, a 15-day month-end close and a 25% customer share are typical
              working benchmarks, illustrative and not any lender's policy. The score does not see collateral values,
              owners' credit history or sector risk, and lender fit reflects general market practice.
            </p>
          </>
        }
      />

      <Block tone="panel" label="Behind the score" title="Seven rules lenders reward.">
        <div className="t-cards">
          {[
            ["Match tenor to asset life", "Short money for things that turn into cash fast; long money for things that pay back slowly."],
            ["Run a multi-lender process", "Several lender types, one timeline, one pack. Competition sets terms."],
            ["Read terms before rate", "Covenants, guarantees, amortization and prepayment cost more than a few basis points."],
            ["Lead with signed contracts", "Lenders size on cash they can see. Pipeline is upside only."],
            ["Customer deposits are cheapest capital", "Every dollar collected early is a dollar you do not borrow."],
            ["Check concentration", "One large customer is one point of failure, and lenders price it."],
            ["Meet lenders before you need them", "Urgency is visible and it costs terms."],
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

      <HowZenithHelps to="/investment-banking/debt-placement" linkLabel="Credit placement at Zenith">
        <p>
          Zenith arranges credit facilities and runs the lender process for founders, sponsors and owners: the
          lender pack, a shortlist across banks, asset-based lenders, private credit funds and family offices, one
          timeline, and a line-by-line comparison of term sheets.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. We do not lend our own balance sheet.
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={Object.values(DOC_SOURCES)}
        note="The document list follows the published sources above; rows marked common lender request are standard asks in practice, not from a published list. Score thresholds are illustrative working benchmarks."
      />

      <ToolCTA
        toolName={NAME}
        title="Take the score to a lender process."
        body="Send us your result and the use of funds. We will tell you which lender types to approach first, and if credit is the wrong answer, we will say so."
      />
    </ToolPage>
  );
}

/* ---------------- visuals ---------------- */

const INK = "#161616";
const MUTE = "#6b6b6b";
const RULE = "#CFCDC7";
const PANEL = "#F4F3F0";

/** Results chart: points per lender area, redrawn from the answers. Dark bars are under 7, where a lender pushes back. */
function AreaChart({ rows }: { rows: { label: string; value: number }[] }) {
  const rowH = 38;
  const H = rows.length * rowH + 4;
  return (
    <figure style={{ maxWidth: 480 }}>
      <svg viewBox={`-1 0 362 ${H}`} width="100%" role="img" aria-labelledby="crs-chart-t">
        <title id="crs-chart-t">{`Points by lender area: ${rows.map((r) => `${r.label} ${r.value} of 10`).join("; ")}`}</title>
        {rows.map((r, i) => {
          const y = i * rowH;
          const w = (r.value / 10) * 300;
          const weak = r.value < 7;
          return (
            <g key={r.label}>
              <text x="0" y={y + 13} fontSize="12" fill={MUTE}>{r.label}</text>
              <rect x="0" y={y + 19} width="300" height="10" fill={PANEL} />
              <rect x="0" y={y + 19} width={Math.max(2, w)} height="10" fill={weak ? INK : "#9a9893"} />
              <line x1={210} x2={210} y1={y + 16} y2={y + 32} stroke={RULE} />
              <text x="360" y={y + 29} fontSize="12" fontWeight="500" fill={INK} textAnchor="end">{`${r.value}/10`}</text>
            </g>
          );
        })}
      </svg>
      <figcaption className="t-note">Dark bars are under 7 of 10, where a lender will push back. The tick marks 7.</figcaption>
    </figure>
  );
}

/** Method diagram: 8 lender areas into one score and three bands; process and lender fit shown alongside. */
function ScoreMap() {
  const areas = ["Tenor match", "Contracted revenue", "Customer deposits", "Concentration", "Timing", "Reporting", "Cash flow coverage", "Existing borrowings"];
  const arrow = (y: number) => (
    <g>
      <line x1="180" x2="180" y1={y} y2={y + 18} stroke={INK} strokeWidth="1.25" />
      <path d={`M175 ${y + 13} L180 ${y + 19} L185 ${y + 13}`} fill="none" stroke={INK} strokeWidth="1.25" />
    </g>
  );
  return (
    <figure style={{ maxWidth: 560, margin: "0 auto" }}>
      <svg viewBox="-1 -1 362 522" width="100%" role="img" aria-labelledby="crs-map-t">
        <title id="crs-map-t">How the Credit Readiness Score is built: eight lender areas of 10 points each become a 0 to 100 score and a band; your process is scored separately out of 20; your answers also rank four lender types.</title>
        <text x="0" y="14" fontSize="12" fontWeight="500" fill={MUTE} letterSpacing="1.2">8 LENDER AREAS · 10 POINTS EACH</text>
        {areas.map((a, i) => {
          const x = (i % 2) * 184;
          const y = 26 + Math.floor(i / 2) * 40;
          return (
            <g key={a}>
              <rect x={x} y={y} width="176" height="32" fill="#fff" stroke={INK} />
              <text x={x + 10} y={y + 21} fontSize="13" fill={INK}>{a}</text>
            </g>
          );
        })}
        {arrow(188)}
        <rect x="0" y="212" width="360" height="52" fill={INK} />
        <text x="16" y="235" fontSize="15" fontWeight="500" fill="#fff">Score = points ÷ 80 × 100</text>
        <text x="16" y="254" fontSize="12" fill="#c4c2bc">Any area under 7 becomes a pushback point</text>
        {arrow(268)}
        {[
          ["75 to 100", "Lender-ready"],
          ["50 to 74", "With pushback"],
          ["0 to 49", "Not ready yet"],
        ].map(([r, l], i) => (
          <g key={r}>
            <rect x={i * 122} y="292" width="116" height="52" fill={i === 0 ? PANEL : "#fff"} stroke={INK} />
            <text x={i * 122 + 10} y="313" fontSize="13" fontWeight="500" fill={INK}>{r}</text>
            <text x={i * 122 + 10} y="332" fontSize="12" fill={MUTE}>{l}</text>
          </g>
        ))}
        <line x1="0" x2="360" y1="366" y2="366" stroke={RULE} />
        <rect x="0" y="380" width="360" height="52" fill="#fff" stroke={INK} strokeDasharray="4 3" />
        <text x="16" y="402" fontSize="13" fontWeight="500" fill={INK}>Your process · 20 points, shown apart</text>
        <text x="16" y="421" fontSize="12" fill={MUTE}>Lenders approached · how offers are compared</text>
        <rect x="0" y="444" width="360" height="72" fill={PANEL} stroke={INK} />
        <text x="16" y="466" fontSize="13" fontWeight="500" fill={INK}>Lender fit · from use, size and answers</text>
        <text x="16" y="486" fontSize="12" fill={MUTE}>Private credit funds · Asset-based lenders</text>
        <text x="16" y="504" fontSize="12" fill={MUTE}>Banks · Family offices</text>
      </svg>
      <figcaption className="t-note">The score is the lender's view only. Process and lender fit sit beside it.</figcaption>
    </figure>
  );
}
