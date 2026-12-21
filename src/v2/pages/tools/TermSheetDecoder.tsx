import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Block,
  FaqBlock,
  HowZenithHelps,
  NumField,
  QuestionList,
  SendPanel,
  ToolCTA,
  ToolFine,
  ToolPage,
  answerLines,
  usd,
  useExample,
  type Question,
  type ToolFaq,
} from "@/v2/components/toolkit";

export const TOOL_PATH = "/term-sheet-decoder";
const SLUG = "term-sheet-decoder";
const NAME = "Private Credit Term Sheet Decoder";

/** Links to the Credit Readiness Score only when that tool ships in the same build. */
const HAS_CREDIT_SCORE = Object.keys(import.meta.glob("./CreditReadinessScore.tsx")).length > 0;

type Rag = "g" | "a" | "r";
type Opt = { label: string; rag: Rag; note: string };
type Term = Question & {
  options: Opt[];
  title: string;
  means: string;
  typical: string;
  aggressive: string;
  negotiate: string;
};

const TERMS: Term[] = [
  {
    id: "rate",
    title: "Rate type",
    text: "How is the interest rate set?",
    means: "Floating rates move with a base rate (in the US, usually SOFR) plus a fixed spread. Fixed rates do not move. PIK interest is added to the loan balance instead of paid in cash.",
    typical: "Private credit to companies is commonly floating: SOFR plus a spread, with a floor on SOFR.",
    aggressive: "A high SOFR floor, a large PIK portion you did not ask for, or spread step-ups if leverage rises.",
    negotiate: "A lower floor, a leverage-based margin grid that steps the spread down as you de-lever, and PIK only as an option you control.",
    options: [
      { label: "Floating: SOFR plus a spread, low or no floor", rag: "g", note: "Standard structure." },
      { label: "Floating with a SOFR floor above 1%", rag: "a", note: "A high floor keeps the rate up if base rates fall." },
      { label: "Fixed rate", rag: "g", note: "Certainty on cost; check the prepayment terms, which are often stiffer on fixed-rate debt." },
      { label: "Part or all of the interest is PIK", rag: "r", note: "PIK compounds onto the balance; the debt grows if it is not paid in cash." },
    ],
  },
  {
    id: "oid",
    title: "OID and upfront fees",
    text: "What is charged at closing (OID plus upfront or arrangement fees)?",
    means: "OID (original issue discount) means you receive less than the face amount, for example 98 cents per dollar, but repay 100. Upfront fees are charged at closing. Both raise the real cost above the headline rate.",
    typical: "Combined OID and upfront fees commonly run in the low single digits as a percentage of the facility.",
    aggressive: "Several points of OID plus separate arrangement, structuring and closing fees on top.",
    negotiate: "One all-in fee figure, OID in exchange for a lower spread (or the reverse), and fees on the delayed-draw portion only when drawn.",
    options: [
      { label: "2% or less in total", rag: "g", note: "At the lower end." },
      { label: "Between 2% and 3.5%", rag: "a", note: "Worth testing against a second lender." },
      { label: "More than 3.5%", rag: "r", note: "High; it adds materially to the all-in cost over a short hold." },
      { label: "Not sure: several separate fees", rag: "a", note: "Ask for a single fee schedule before comparing offers." },
    ],
  },
  {
    id: "amort",
    title: "Amortization",
    text: "How much principal must be repaid each year before maturity?",
    means: "Amortization is scheduled repayment of principal. A bullet means everything is repaid at maturity.",
    typical: "Direct lending term loans commonly carry low amortization, around 1% a year, with the balance due at maturity.",
    aggressive: "Heavy amortization that eats the cash the business needs to grow, especially when combined with a cash sweep.",
    negotiate: "A schedule matched to the asset life and your cash flow forecast, with low amortization in the first years.",
    options: [
      { label: "None, or around 1% a year", rag: "g", note: "Common for direct lending term loans." },
      { label: "About 5% a year", rag: "g", note: "Manageable if the cash flow forecast supports it." },
      { label: "About 10% a year", rag: "a", note: "Check the forecast in a downside case." },
      { label: "More than 10% a year", rag: "r", note: "Heavy; it competes with growth for cash." },
    ],
  },
  {
    id: "call",
    title: "Call protection and prepayment",
    text: "What does it cost to repay or refinance early?",
    means: "Call protection compensates the lender if you repay early: a premium such as 102 or 101 (2% or 1% of the amount repaid), or a make-whole that pays the lender the interest it would have earned.",
    typical: "Private credit commonly carries step-down premiums, such as 2% in year one and 1% in year two, then none.",
    aggressive: "A make-whole or a non-call period of two years or more, which makes refinancing expensive if you improve.",
    negotiate: "Shorter, lower step-downs, and carve-outs so a sale of the company or an IPO can repay at par or a reduced premium.",
    options: [
      { label: "None, or a small soft call for six to 12 months", rag: "g", note: "Borrower-friendly." },
      { label: "Step-downs such as 102 then 101", rag: "g", note: "Common in private credit." },
      { label: "Higher premiums, such as 103 or more in year one", rag: "a", note: "Costly if you refinance early." },
      { label: "Make-whole or a non-call period of two years or more", rag: "r", note: "Locks you in; refinancing early becomes expensive." },
    ],
  },
  {
    id: "covenants",
    title: "Covenants",
    text: "What financial covenants are in the document?",
    means: "Maintenance covenants are tested regularly (often quarterly), for example maximum leverage. Incurrence covenants are tested only when you take an action, such as borrowing more or paying a dividend.",
    typical: "Middle-market private credit commonly has one or two maintenance covenants, with a cushion of roughly 25% to 35% to the base-case model.",
    aggressive: "Several maintenance covenants set tight to the model, so a weak quarter becomes a default.",
    negotiate: "Fewer tests, more cushion, an equity cure right, and an EBITDA definition that keeps your legitimate add-backs.",
    options: [
      { label: "Incurrence only (covenant-lite)", rag: "g", note: "Most flexible; more common in larger deals." },
      { label: "One maintenance covenant with a healthy cushion", rag: "g", note: "Common middle-market structure." },
      { label: "Two or more maintenance covenants, set tight", rag: "r", note: "A weak quarter could trip a default." },
      { label: "Not sure how they are tested", rag: "a", note: "Model every test against your downside case before signing." },
    ],
  },
  {
    id: "security",
    title: "Security package",
    text: "What security and guarantees does the lender take?",
    means: "Security is what the lender can enforce against if you default: a first lien on company assets, a pledge of the shares, and sometimes guarantees from owners.",
    typical: "Senior private credit commonly takes a first lien on all company assets and a pledge of the shares, with guarantees from subsidiaries.",
    aggressive: "Personal guarantees from owners, or liens on assets outside the company.",
    negotiate: "No personal guarantees, or a capped guarantee that falls away once leverage or performance targets are met.",
    options: [
      { label: "First lien on company assets", rag: "g", note: "Standard for senior debt." },
      { label: "First lien plus a share pledge and subsidiary guarantees", rag: "g", note: "Standard package." },
      { label: "Plus a personal guarantee from an owner", rag: "a", note: "Puts personal assets at risk; negotiate a cap and a fall-away." },
      { label: "Plus liens on owners' personal or other assets", rag: "r", note: "Unusual for corporate private credit; push back." },
    ],
  },
  {
    id: "warrants",
    title: "Warrants and equity kickers",
    text: "Does the lender get any equity?",
    means: "Warrants give the lender the right to buy shares at a set price. Equity kickers raise the lender's return if the company does well.",
    typical: "Senior private credit commonly has no equity. Warrants are more common in venture debt and junior or mezzanine capital.",
    aggressive: "Meaningful equity on top of a full cash rate, or governance rights such as a board seat for a senior lender.",
    negotiate: "Remove equity in exchange for price, cap the coverage, or swap warrants for an exit fee.",
    options: [
      { label: "None", rag: "g", note: "Normal for senior debt." },
      { label: "Small warrant coverage", rag: "a", note: "Common in venture debt; question it in senior debt." },
      { label: "Meaningful warrants or equity", rag: "r", note: "Real dilution on top of interest; price it as equity." },
      { label: "Board seat or other governance rights", rag: "r", note: "Unusual for a senior lender; push back." },
    ],
  },
  {
    id: "reporting",
    title: "Reporting",
    text: "What reporting does the lender require?",
    means: "Ongoing information you must deliver: financial statements, compliance certificates, budgets and sometimes cash forecasts.",
    typical: "Commonly monthly or quarterly financials, an annual audit and a quarterly compliance certificate.",
    aggressive: "Weekly reporting, frequent lender calls or board observer rights that consume management time.",
    negotiate: "Quarterly reporting with monthly only where justified, deadlines your close can meet, and fewer bespoke reports.",
    options: [
      { label: "Quarterly financials, annual audit, compliance certificate", rag: "g", note: "Standard." },
      { label: "Monthly financials as well", rag: "g", note: "Common; make sure the close can deliver on time." },
      { label: "Monthly plus a 13-week cash flow and lender calls", rag: "a", note: "Heavier; usual where liquidity is tight." },
      { label: "Weekly reporting or board observer rights", rag: "r", note: "Heavy oversight; push back unless the situation demands it." },
    ],
  },
  {
    id: "sweep",
    title: "Excess cash flow sweep",
    text: "Must excess cash flow be used to repay the loan?",
    means: "A cash sweep requires a share of excess cash flow each year to repay principal, reducing the cash you keep.",
    typical: "Commonly a share of excess cash flow, such as 50%, stepping down as leverage falls.",
    aggressive: "A high sweep with no step-downs, or one tested more often than annually.",
    negotiate: "Step-downs tied to leverage, a minimum amount before the sweep applies, and deductions for capex and acquisitions.",
    options: [
      { label: "None", rag: "g", note: "Keeps cash in the business." },
      { label: "A share such as 50%, stepping down with leverage", rag: "g", note: "Common structure." },
      { label: "50% or more with no step-downs", rag: "a", note: "Ask for step-downs as leverage falls." },
      { label: "75% to 100%", rag: "r", note: "Takes most of your free cash; push back." },
    ],
  },
  {
    id: "crossdefault",
    title: "Cross-default",
    text: "Does a default on other debt trigger a default on this loan?",
    means: "Cross-default makes a default on another debt a default here. Cross-acceleration triggers only if the other lender actually accelerates its debt.",
    typical: "Commonly limited to other debt above a dollar threshold.",
    aggressive: "Any default on any obligation, with no threshold, or defaults of owners or affiliates outside the company.",
    negotiate: "Cross-acceleration instead of cross-default, a meaningful dollar threshold, and only debt of the borrower group.",
    options: [
      { label: "Cross-acceleration only, above a dollar threshold", rag: "g", note: "Borrower-friendly." },
      { label: "Cross-default above a dollar threshold", rag: "g", note: "Common." },
      { label: "Cross-default to any debt, no threshold", rag: "a", note: "A small dispute could trigger a default; ask for a threshold." },
      { label: "Includes owners, affiliates or personal obligations", rag: "r", note: "Reaches outside the company; push back." },
    ],
  },
];

const GLOSSARY: { term: string; def: string }[] = [
  { term: "SOFR", def: "Secured Overnight Financing Rate: the main US base rate for floating-rate loans, replacing LIBOR." },
  { term: "Spread (margin)", def: "The fixed percentage added to the base rate, set by the lender's view of risk." },
  { term: "SOFR floor", def: "A minimum base rate used to calculate interest, even if SOFR falls below it." },
  { term: "OID (original issue discount)", def: "Lending less than face value, for example 98 cents per dollar, while the borrower repays 100." },
  { term: "Upfront or arrangement fee", def: "A fee paid at closing for structuring and committing to the loan." },
  { term: "Commitment (unused) fee", def: "A fee on the undrawn part of a revolver or delayed-draw facility." },
  { term: "Delayed-draw term loan (DDTL)", def: "A term loan that can be drawn later, often for acquisitions, within a set period." },
  { term: "PIK (payment in kind)", def: "Interest added to the loan balance instead of paid in cash; it compounds." },
  { term: "All-in yield", def: "The lender's total return, combining base rate, spread and fees spread over the expected life of the loan." },
  { term: "Amortization", def: "Scheduled repayment of principal before maturity." },
  { term: "Bullet", def: "Repayment of all principal in one payment at maturity." },
  { term: "Call protection", def: "Terms that compensate the lender if the loan is repaid early." },
  { term: "Prepayment premium", def: "A percentage of the amount repaid early, often stepping down each year, such as 102 then 101." },
  { term: "Make-whole", def: "A prepayment payment equal to the interest the lender would have earned over a set period." },
  { term: "Maintenance covenant", def: "A financial test checked regularly, often quarterly, such as maximum leverage." },
  { term: "Incurrence covenant", def: "A test checked only when the borrower takes an action, such as borrowing more or paying a dividend." },
  { term: "Covenant-lite", def: "A loan with incurrence covenants only and no regular maintenance tests." },
  { term: "Leverage ratio", def: "Debt divided by EBITDA; the most common private credit covenant." },
  { term: "Fixed charge coverage ratio", def: "Cash flow divided by fixed charges such as interest, scheduled principal and leases." },
  { term: "Covenant cushion (headroom)", def: "How far performance can fall from the base-case model before a covenant is breached." },
  { term: "EBITDA add-backs", def: "Adjustments added to EBITDA in the loan definition; they decide how covenants are measured." },
  { term: "Equity cure", def: "The right to fix a covenant breach by injecting equity, treated as if it were EBITDA." },
  { term: "Excess cash flow sweep", def: "A required repayment of a share of each year's excess cash flow." },
  { term: "First lien", def: "The most senior claim on the borrower's assets in an enforcement." },
  { term: "Unitranche", def: "A single loan combining senior and junior debt at one blended rate." },
  { term: "Intercreditor agreement", def: "The contract that sets priority and rights between lenders to the same borrower." },
  { term: "Cross-default", def: "A clause making a default on other debt a default on this loan." },
  { term: "Cross-acceleration", def: "A narrower version: triggered only if another lender actually demands early repayment." },
  { term: "Warrants", def: "Rights for the lender to buy shares at a set price, adding equity upside to the loan." },
  { term: "Personal guarantee", def: "An owner's personal promise to repay if the company cannot." },
];

const FAQ: ToolFaq[] = [
  {
    question: "What should I look at first in a private credit term sheet?",
    answer:
      "The all-in cost, then the terms that decide flexibility: covenants and their cushion, call protection, amortization and any cash sweep, security and guarantees, and equity. The headline rate is rarely where the real cost of a loan sits.",
  },
  {
    question: "How do I calculate the all-in cost of a loan?",
    answer:
      "A common shortcut: the cash interest rate (base rate or floor, plus the spread) plus any annual fees, plus OID and upfront fees divided by the number of years you expect to hold the loan. Fees weigh more if you repay early. This decoder uses that shortcut; a lender's yield calculation will differ slightly.",
  },
  {
    question: "What is the difference between maintenance and incurrence covenants?",
    answer:
      "Maintenance covenants are tested regularly whether or not you do anything, so a weak quarter can cause a breach. Incurrence covenants are tested only when you take an action, such as borrowing more or paying a dividend.",
  },
  {
    question: "Are the typical and aggressive ranges market data?",
    answer:
      "No. They are general descriptions of how terms commonly look in US private credit. Terms vary by lender, size, sector, leverage and market conditions. Use them to know which questions to ask.",
  },
  {
    question: "Is this legal advice?",
    answer: "No. It is a plain-English guide. Have counsel review the credit agreement before signing.",
  },
];

const RAG_LABEL: Record<Rag, string> = { g: "Green", a: "Amber", r: "Red" };
const RAG_ORDER: Record<Rag, number> = { r: 0, a: 1, g: 2 };

const EXAMPLE: Record<string, number> = { rate: 1, oid: 1, amort: 1, call: 3, covenants: 2, security: 2, warrants: 0, reporting: 1, sweep: 2, crossdefault: 2 };

export default function TermSheetDecoder() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [amount, setAmount] = useState(25000000);
  const [base, setBase] = useState(4);
  const [spread, setSpread] = useState(6);
  const [floor, setFloor] = useState(1);
  const [fixedRate, setFixedRate] = useState(10);
  const [oid, setOid] = useState(2);
  const [fee, setFee] = useState(1);
  const [annualFee, setAnnualFee] = useState(0.25);
  const [hold, setHold] = useState(3);

  const example = () => {
    setAnswers(EXAMPLE);
    setFloor(1.5);
    setOid(2);
    setFee(1);
  };
  useExample(example);

  const picked = (t: Term) => (answers[t.id] !== undefined ? t.options[answers[t.id]] : undefined);
  const done = TERMS.filter((t) => picked(t)).length;
  const isFixed = answers.rate === 2;

  const cashRate = isFixed ? fixedRate : Math.max(base, floor) + spread;
  const years = Math.max(0.5, hold);
  const upfront = oid + fee;
  const feeDrag = upfront / years;
  const allIn = cashRate + feeDrag + annualFee;
  const yearlyCost = (amount * allIn) / 100;
  const totalCost = yearlyCost * years;
  const fmtPct = (n: number) => `${n.toFixed(2)}%`;

  const decoded = TERMS.filter((t) => picked(t)).sort((a, b) => RAG_ORDER[picked(a)!.rag] - RAG_ORDER[picked(b)!.rag]);
  const counts = { r: 0, a: 0, g: 0 } as Record<Rag, number>;
  decoded.forEach((t) => (counts[picked(t)!.rag] += 1));

  const resultText = [
    `${NAME}: all-in cost about ${fmtPct(allIn)} a year (cash rate ${fmtPct(cashRate)}, fees ${fmtPct(feeDrag + annualFee)}), about ${usd(yearlyCost)} a year on ${usd(amount)}.`,
    decoded.length ? `Red ${counts.r}, amber ${counts.a}, green ${counts.g}. Red: ${decoded.filter((t) => picked(t)!.rag === "r").map((t) => t.title).join(", ") || "none"}.` : "",
  ]
    .filter(Boolean)
    .join("\n");
  const answerText = [
    `Facility ${usd(amount)}; ${isFixed ? `fixed ${fixedRate}%` : `base ${base}% (floor ${floor}%) + spread ${spread}%`}; OID ${oid}%; upfront fee ${fee}%; annual fees ${annualFee}%; expected hold ${hold} years.`,
    answerLines(TERMS, answers),
  ].join("\n");

  const termSet = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": "https://zenithglobal.io/term-sheet-decoder#glossary",
    name: "Private credit term sheet glossary",
    hasDefinedTerm: GLOSSARY.map((g) => ({
      "@type": "DefinedTerm",
      name: g.term,
      description: g.def,
      inDefinedTermSet: "https://zenithglobal.io/term-sheet-decoder#glossary",
    })),
  };

  return (
    <ToolPage
      title="Private Credit Term Sheet Decoder: All-in Cost and Red Flags | Zenith"
      description="Decode a private credit term sheet: rate, OID and fees, amortization, call protection, covenants, security, warrants, reporting, cash sweep and cross-default. All-in cost and a red, amber, green summary."
      eyebrow="Free tool / Credit"
      h1="Private Credit Term Sheet Decoder"
      intro="A private credit term sheet costs more than its headline rate once OID, fees and structure are counted, and the terms that matter most are often not the rate. Pick what your term sheet says on ten terms to get an all-in cost estimate, a red, amber and green summary, and what to negotiate on each."
      meta={["10 terms", "All-in cost", "Glossary of 30 terms", "No sign-up"]}
    >
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(termSet)}</script>
      </Helmet>

      <Block narrow label="Step 1" title="What does your term sheet say?" lead="Pick the closest option for each term. Skip any that are not in your document.">
        <QuestionList
          questions={TERMS}
          answers={answers}
          onAnswer={(id, i) => setAnswers((a) => ({ ...a, [id]: i }))}
          onExample={example}
          onReset={() => setAnswers({})}
        />
      </Block>

      <Block tone="panel" label="Step 2" title="The all-in cost." lead="Example inputs, not market quotes. Replace them with the numbers in your term sheet.">
        <div className="t-split">
          <div style={{ display: "grid", gap: 20, alignContent: "start" }}>
            <NumField label="Facility amount" prefix="US$" step={1000000} value={amount} onChange={setAmount} />
            {isFixed ? (
              <NumField label="Fixed interest rate" suffix="%" step={0.25} value={fixedRate} onChange={setFixedRate} />
            ) : (
              <div className="t-fields">
                <NumField label="Base rate (SOFR)" suffix="%" step={0.05} value={base} onChange={setBase} note="Assumption: enter today's rate" />
                <NumField label="SOFR floor" suffix="%" step={0.25} value={floor} onChange={setFloor} />
                <NumField label="Spread" suffix="%" step={0.25} value={spread} onChange={setSpread} />
              </div>
            )}
            <div className="t-fields">
              <NumField label="OID" suffix="%" step={0.25} value={oid} onChange={setOid} />
              <NumField label="Upfront fees" suffix="%" step={0.25} value={fee} onChange={setFee} />
            </div>
            <div className="t-fields">
              <NumField label="Annual fees (agency, unused)" suffix="%" step={0.05} value={annualFee} onChange={setAnnualFee} />
              <NumField label="Expected hold" suffix="years" step={0.5} value={hold} onChange={setHold} note="Loans are often repaid before maturity." />
            </div>
          </div>
          <div className="t-result" style={{ alignSelf: "start" }}>
            <p className="t-label">Estimated all-in cost</p>
            <p className="t-score" style={{ marginTop: 10, fontSize: "clamp(72px, 12vw, 120px)" }}>
              {allIn.toFixed(2)}
              <small>% a year</small>
            </p>
            <div className="t-table-wrap" style={{ marginTop: 24 }}>
              <table className="t-table">
                <tbody>
                  <tr>
                    <td>{isFixed ? "Fixed rate" : `Cash rate: ${Math.max(base, floor) > base ? "floor" : "base"} ${fmtPct(Math.max(base, floor))} + spread ${fmtPct(spread)}`}</td>
                    <td className="num">{fmtPct(cashRate)}</td>
                  </tr>
                  <tr>
                    <td>
                      OID and upfront fees ({fmtPct(upfront)}) spread over {years} years
                    </td>
                    <td className="num">{fmtPct(feeDrag)}</td>
                  </tr>
                  <tr>
                    <td>Annual fees</td>
                    <td className="num">{fmtPct(annualFee)}</td>
                  </tr>
                  <tr className="total">
                    <td>All-in, per year</td>
                    <td className="num">{fmtPct(allIn)}</td>
                  </tr>
                  <tr>
                    <td>In dollars, per year</td>
                    <td className="num">{usd(yearlyCost)}</td>
                  </tr>
                  <tr>
                    <td>Over the expected hold</td>
                    <td className="num">{usd(totalCost)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {answers.rate === 3 && (
              <p className="t-small" style={{ marginTop: 14 }}>
                <strong>PIK.</strong> Any PIK portion compounds onto the balance, so the true cost is higher than this simple estimate.
              </p>
            )}
            <ToolFine>A simple estimate: rate plus fees spread over the hold, not a yield-to-maturity calculation.</ToolFine>
          </div>
        </div>
      </Block>

      <Block narrow id="result" label="Step 3" title="Your pushback points.">
        {done === 0 ? (
          <div className="t-result">
            <p className="t-mute">Pick at least one term above to see your red, amber and green summary.</p>
          </div>
        ) : (
          <div className="t-result">
            <div className="t-cards" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 16 }}>
              {(["r", "a", "g"] as Rag[]).map((k) => (
                <div className="t-card" key={k} style={{ paddingTop: 14 }}>
                  <p className="t-label">{RAG_LABEL[k]}</p>
                  <p className="t-big" style={{ fontSize: "clamp(40px, 8vw, 56px)" }}>
                    {counts[k]}
                  </p>
                </div>
              ))}
            </div>
            <p className="t-note" style={{ marginTop: 10 }}>
              {done} of {TERMS.length} terms decoded. Red: push back. Amber: test against a second lender. Green: commonly seen.
            </p>

            <div className="t-rows" style={{ marginTop: 32 }}>
              {decoded.map((t, i) => {
                const p = picked(t)!;
                return (
                  <div className="t-row" key={t.id}>
                    <span className="n">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>
                        {t.title}
                        <span className={`t-tag${p.rag === "r" ? " solid" : ""}`}>{RAG_LABEL[p.rag]}</span>
                      </h3>
                      <p className="t-small" style={{ color: "var(--t-ink)" }}>
                        Your term sheet: {p.label}. {p.note}
                      </p>
                      <p>
                        <strong>What it means.</strong> {t.means}
                      </p>
                      <p>
                        <strong>Commonly.</strong> {t.typical}
                      </p>
                      <p>
                        <strong>Aggressive.</strong> {t.aggressive}
                      </p>
                      <p>
                        <strong>What to negotiate.</strong> {t.negotiate}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: 48 }}>
              <SendPanel slug={SLUG} toolName={NAME} answers={answerText} result={resultText} />
            </div>
            {HAS_CREDIT_SCORE && (
              <p style={{ marginTop: 28 }}>
                <Link className="t-link" to="/credit-readiness-score">
                  Before the term sheet: check your Credit Readiness Score →
                </Link>
              </p>
            )}
            <ToolFine>
              General descriptions of how terms commonly look in US private credit, not market data, legal advice or
              an offer. Have counsel review the credit agreement.
            </ToolFine>
          </div>
        )}
      </Block>

      <HowZenithHelps to="/investment-banking/debt-placement" linkLabel="Credit placement at Zenith">
        <p>
          Zenith runs credit placements: the lender pack, a parallel process across lender types, and a
          line-by-line comparison of term sheets so you negotiate covenants, call protection, security and fees
          together, not just the rate.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. We do not lend our own balance sheet.</p>
      </HowZenithHelps>

      <Block label="Glossary" title="Thirty private credit terms, in plain English." narrow>
        <div className="t-faq">
          {GLOSSARY.map((g) => (
            <details key={g.term}>
              <summary>
                <h3>{g.term}</h3>
                <span className="t-plus" aria-hidden>
                  +
                </span>
              </summary>
              <p>{g.def}</p>
            </details>
          ))}
        </div>
      </Block>

      <FaqBlock faq={FAQ} />

      <ToolCTA
        toolName={NAME}
        title="Negotiate the whole document, not the rate."
        body="Send us the term sheet summary. We will tell you which points are worth pushing on and what a competing lender would likely offer."
      />
    </ToolPage>
  );
}
