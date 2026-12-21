import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Block,
  FaqBlock,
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

export const TOOL_PATH = "/credit-readiness-score";

/** Links to the Term Sheet Decoder only when that tool ships in the same build. */
const HAS_DECODER = Object.keys(import.meta.glob("./TermSheetDecoder.tsx")).length > 0;
const SLUG = "credit-readiness-score";
const NAME = "Credit Readiness Score";

type Lender = "pcf" | "abl" | "bank" | "fo";
type Opt = { label: string; pts?: number; fit?: Partial<Record<Lender, number>> };
type Q = Question & { options: Opt[]; scored: boolean; fix?: { title: string; push: string; act: string } };

/* Scoring: 10 scored questions x 10 points = 100. Two profile questions (use, size) only drive lender fit. */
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
    text: "What backs your revenue forecast?",
    options: [
      { label: "Signed contracts, or recurring revenue with a track record", pts: 10 },
      { label: "A mix of contracts and weighted pipeline", pts: 6 },
      { label: "Mostly pipeline, LOIs and verbal commitments", pts: 2 },
      { label: "Projections only", pts: 0 },
    ],
    fix: {
      title: "Bring contracts, not a pipeline",
      push: "A lender sizes the loan on cash it can see. Pipeline is equity language; a credit committee will haircut it to near zero and size the facility on what is signed.",
      act: "Lead the lender pack with signed contracts, renewal history and backlog. Show pipeline separately, as upside, never as the repayment source.",
    },
  },
  {
    id: "deposits",
    scored: true,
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
      act: "Model debt service against a downside case. If coverage is thin, borrow against collateral (receivables, inventory, equipment) rather than enterprise value, or borrow less.",
    },
  },
  {
    id: "existing",
    scored: true,
    text: "What does your existing debt look like?",
    options: [
      { label: "None, or small and in good standing", pts: 10 },
      { label: "Meaningful, in good standing, with covenant headroom", pts: 7 },
      { label: "Tight on covenants, or a recent waiver", pts: 2, fit: { bank: -1 } },
      { label: "Not sure of the terms, or personal guarantees on most of it", pts: 3 },
    ],
    fix: {
      title: "Know your existing debt",
      push: "A new lender reads every existing lien, guarantee and covenant first. Tight headroom or unclear terms is the first thing a credit committee asks about.",
      act: "Build a one-page debt schedule: lender, balance, rate, maturity, security, covenants and headroom, guarantees. Fix or refinance any covenant problem before going out.",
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
  { min: 0, label: "Not lender-ready yet", sub: "Going out today invites a no, or terms you would regret. Fix the top items below first; most of them take weeks, not years." },
];

const FAQ: ToolFaq[] = [
  {
    question: "What is a credit readiness score?",
    answer:
      "It is a 0 to 100 read of how a lender will see your business before you ask for money. This one scores ten areas lenders test: tenor match, lender process, terms, contracted revenue, customer deposits, concentration, timing, reporting, cash flow coverage and existing debt.",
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
  const score = QUESTIONS.filter((q) => q.scored).reduce((s, q) => s + (opt(q)?.pts ?? 0), 0);
  const band = BANDS.find((b) => score >= b.min) ?? BANDS[BANDS.length - 1];

  const fit: Record<Lender, number> = { pcf: 0, abl: 0, bank: 0, fo: 0 };
  QUESTIONS.forEach((q) => {
    const f = opt(q)?.fit;
    if (f) (Object.keys(f) as Lender[]).forEach((k) => (fit[k] += f[k] ?? 0));
  });
  const ranked = (Object.keys(LENDERS) as Lender[]).sort((a, b) => fit[b] - fit[a]);
  const fitLabel = (k: Lender, i: number) =>
    i === 0 ? "Best fit" : fit[k] >= 3 ? "Strong fit" : fit[k] >= 1 ? "Possible" : "Less likely";

  const pushbacks = QUESTIONS.filter((q) => q.scored && (opt(q)?.pts ?? 10) < 7).sort(
    (a, b) => (opt(a)?.pts ?? 0) - (opt(b)?.pts ?? 0),
  );

  const resultText = [
    `${NAME}: ${score}/100 (${band.label}).`,
    `Lender fit: ${ranked.map((k, i) => `${LENDERS[k].name} (${fitLabel(k, i)})`).join(", ")}.`,
    pushbacks.length ? `Pushback: ${pushbacks.map((p) => p.fix!.title).join("; ")}.` : "No major pushback flagged.",
  ].join("\n");

  return (
    <ToolPage
      title="Credit Readiness Score: How Will a Lender See You? | Zenith"
      description="Free 12-question credit readiness score for US founders and owners. Get a 0-100 score, what a lender will push back on, and which lender types fit."
      eyebrow="Free tool / Credit"
      h1="Credit Readiness Score"
      intro="A credit readiness score shows how a lender will read your business before you ask for money. Answer 12 questions to get a 0 to 100 score, the points a lender will push back on, and the lender types that fit."
      meta={["12 questions", "About 4 minutes", "No sign-up", "Full report on screen"]}
    >
      <Block narrow label="The assessment" title="Answer as you would to a credit committee.">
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
                Answer all {QUESTIONS.length} questions to see your score, the pushback list and your lender fit.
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
                        <p>Every area scored 7 or more out of 10. Your leverage now comes from the process: several lender types, one timeline, full terms compared.</p>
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
                          <span className={`t-tag${i === 0 ? " solid" : ""}`}>{fitLabel(k, i)}</span>
                        </h3>
                        <p>{LENDERS[k].looks}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 48 }}>
                <p className="t-label" style={{ marginBottom: 14 }}>
                  Score by area
                </p>
                <div className="t-table-wrap">
                  <table className="t-table">
                    <tbody>
                      {QUESTIONS.filter((q) => q.scored).map((q) => (
                        <tr key={q.id}>
                          <td>{q.fix!.title}</td>
                          <td className="num">{opt(q)?.pts}/10</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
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

      <Block tone="panel" label="Behind the score" title="Seven rules lenders reward.">
        <div className="t-cards">
          {[
            ["Match tenor to asset life", "Short money for things that turn into cash fast; long money for things that pay back slowly."],
            ["Run a multi-lender process", "Several lender types, one timeline, one pack. Competition sets terms."],
            ["Read terms before rate", "Covenants, guarantees, amortization and prepayment cost more than a few basis points."],
            ["Bring contracts, not a pipeline", "Lenders size on cash they can see. Pipeline is upside, not repayment."],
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

      <HowZenithHelps to="/investment-banking/debt-placement" linkLabel="Debt Capital Markets at Zenith">
        <p>
          Zenith structures credit facilities and runs the lender process for founders, sponsors and owners: the
          lender pack, a shortlist across banks, asset-based lenders, private credit funds and family offices, one
          timeline, and a line-by-line comparison of term sheets.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. We do not lend our own balance sheet.
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <ToolCTA
        toolName={NAME}
        title="Take the score to a lender process."
        body="Send us your result and the use of funds. We will tell you which lender types to approach first, and if credit is the wrong answer, we will say so."
      />
    </ToolPage>
  );
}
