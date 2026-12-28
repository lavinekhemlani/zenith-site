import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AboutCards,
  BigFigure,
  Block,
  BookStep,
  ExampleNote,
  FaqBlock,
  HowZenithHelps,
  IndicativeFine,
  MethodBlock,
  NumField,
  ResultRows,
  SourcesBlock,
  ToolCTA,
  ToolPage,
  BOOK_URL,
  money,
  pct,
  usd,
  useCompleted,
  type Source,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { prepaymentRates } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/cpr-cdr-calculator";
const SLUG = "cpr-cdr-calculator";
const NAME = "CPR, CDR and SMM Calculator";

/* Figures: user input only. Definitions from The Bond Market Association, Standard Formulas for the Analysis of
   Mortgage-Backed Securities and Other Related Securities, 1 February 1999, sections B.2 and C.2-C.4 (hosted by SIFMA,
   fetched 28 Dec 2026): SMM on the balance after scheduled principal; 1 − SMM = (1 − CPR)^(1/12);
   monthly default rate on the prior month's performing balance before scheduled amortisation;
   MDR = 1 − (1 − annual default rate)^(1/12).
   Maths: prepaymentRates in toolMath.ts. */

const SRC: Source[] = [
  { label: "The Bond Market Association, Standard Formulas for the Analysis of Mortgage-Backed Securities and Other Related Securities (hosted by SIFMA)", url: "https://www.sifma.org/wp-content/uploads/2017/08/chsf.pdf", year: "1 February 1999" },
];

const FAQ: ToolFaq[] = [
  {
    question: "What is the difference between SMM and CPR?",
    answer:
      "SMM is the share of a pool that prepays in one month. CPR is the same rate compounded over a year. An SMM of 1.00% is a CPR of 11.36%.",
  },
  {
    question: "How do you convert SMM to CPR?",
    answer:
      "CPR = 1 − (1 − SMM)^12. For an SMM of 1.00%, 0.99 to the power of 12 is 0.8864, so CPR is 11.36%. Multiplying by 12 would give 12.00%, which overstates it.",
  },
  {
    question: "How do you convert CPR to SMM?",
    answer:
      "SMM = 1 − (1 − CPR)^(1/12). A CPR of 10% is an SMM of 0.8742% a month.",
  },
  {
    question: "How is SMM calculated from pool data?",
    answer:
      "Divide the month's prepayments by the opening balance less scheduled principal. On a US$100.0M pool with US$1.0M of scheduled principal and US$990,000 of prepayments, SMM is 990,000 ÷ 99,000,000 = 1.00%.",
  },
  {
    question: "What is CDR?",
    answer:
      "The constant default rate: the share of a pool that defaults over a year, compounded from a monthly default rate in the same way as CPR. Defaults of US$200,000 on US$100.0M are 0.20% for the month, a CDR of 2.37%.",
  },
];

export default function CprCdrCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ opening: 100000000, scheduled: 1000000, prepaid: 990000, defaults: 200000, cprPct: 10, cdrPct: 3 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = prepaymentRates(v);
  const problem =
    v.opening <= 0
      ? "Enter the pool balance at the start of the month."
      : r.base <= 0
        ? "Scheduled principal has to be less than the opening balance."
        : v.prepaid > r.base
          ? "Prepayments cannot be more than the balance left after scheduled principal."
          : v.defaults > v.opening
            ? "Defaults cannot be more than the opening balance."
            : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="CPR, CDR and SMM Calculator for Loan Pools | Zenith"
      description="Work out SMM, CPR and CDR from one month of prepayments and defaults on a loan pool, and convert between monthly and annual rates."
      eyebrow="Free tool / Originators and lenders"
      h1="CPR, CDR and SMM calculator for loan pools"
      intro="Enter a month's opening balance, scheduled principal, prepayments and new defaults. The calculator returns SMM, CPR and CDR, and converts an annual rate back to a monthly one."
      answer="SMM (single monthly mortality) is one month's prepayments as a share of the pool. CPR (conditional prepayment rate) is that rate compounded over a year: CPR = 1 − (1 − SMM)^12. A US$100.0M pool with US$1.0M of scheduled principal and US$990,000 of prepayments has an SMM of 1.00% and a CPR of 11.36%. Defaults of US$200,000 are a monthly default rate (MDR) of 0.20% and a CDR of 2.37%."
      meta={["6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How do I convert between SMM, CPR and CDR?">
        <div className="t-fields">
          <NumField label="Pool balance at the start of the month" prefix="US$" step={1000000} value={v.opening} onChange={set("opening")} note="Performing loans." />
          <NumField label="Scheduled principal in the month" prefix="US$" step={50000} value={v.scheduled} onChange={set("scheduled")} />
          <NumField label="Prepayments in the month" prefix="US$" step={10000} value={v.prepaid} onChange={set("prepaid")} note="Principal repaid ahead of schedule." />
          <NumField label="New defaults in the month" prefix="US$" step={10000} value={v.defaults} onChange={set("defaults")} note="Balance of loans that defaulted." />
          <NumField label="A CPR to convert" suffix="% a year" step={0.5} value={v.cprPct} onChange={set("cprPct")} note="Returns the monthly SMM." />
          <NumField label="A CDR to convert" suffix="% a year" step={0.5} value={v.cdrPct} onChange={set("cdrPct")} note="Returns the monthly default rate." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">CPR, annualised from this month's SMM</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.cprPct, 2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                A year, from an SMM of {pct(r.smmPct, 2)}. CDR is {pct(r.cdrPct, 2)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `SMM is ${pct(r.smmPct, 4)}`,
                    text: `${usd(v.prepaid)} of prepayments on ${usd(r.base)}, the opening balance less scheduled principal. Multiplied by 12 it would read ${pct(r.smmTimes12Pct, 2)}; compounded, CPR is ${pct(r.cprPct, 2)}.`,
                  },
                  {
                    title: `CDR is ${pct(r.cdrPct, 2)}`,
                    text: `${usd(v.defaults)} of new defaults on ${usd(v.opening)} is ${pct(r.mdrPct, 4)} for the month, compounded over 12 months.`,
                  },
                  {
                    title: `A CPR of ${pct(v.cprPct, 2)} is an SMM of ${pct(r.smmFromCprPct, 4)}`,
                    text: `A CDR of ${pct(v.cdrPct, 2)} is a monthly default rate of ${pct(r.mdrFromCdrPct, 4)}. Use the monthly rates in a month-by-month cash flow model.`,
                  },
                  {
                    title: `The pool closes the month at ${usd(r.closing)}`,
                    text: `After scheduled principal, prepayments and defaults. At this SMM alone, ${pct(100 - r.leftAfterYearPct, 1)} of a balance prepays within a year.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Rate</th>
                      <th className="num">Monthly</th>
                      <th className="num">Annual</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Prepayment (SMM, CPR)</td>
                      <td className="num">{pct(r.smmPct, 4)}</td>
                      <td className="num">{pct(r.cprPct, 2)}</td>
                    </tr>
                    <tr>
                      <td>Default (MDR, CDR)</td>
                      <td className="num">{pct(r.mdrPct, 4)}</td>
                      <td className="num">{pct(r.cdrPct, 2)}</td>
                    </tr>
                    <tr>
                      <td>Your CPR, converted</td>
                      <td className="num">{pct(r.smmFromCprPct, 4)}</td>
                      <td className="num">{pct(v.cprPct, 2)}</td>
                    </tr>
                    <tr>
                      <td>Your CDR, converted</td>
                      <td className="num">{pct(r.mdrFromCdrPct, 4)}</td>
                      <td className="num">{pct(v.cdrPct, 2)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this pool performance reviewed by a Zenith partner before it goes to a funder." />
          <IndicativeFine kind="advice">One month of data can be unrepresentative. The annual rates assume the month repeats for a year.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="SMM, CPR and CDR from one month of pool data, with the conversion between monthly and annual rates in both directions."
        who="Originators and lenders reporting on a loan pool to a warehouse lender or investors, and analysts building a pool cash flow model."
        notFor="Loss forecasts, which also need loss severity and timing. Mortgage pools quoted on PSA or SDA curves, which change the rate by loan age."
      />

      <MethodBlock
        title="How SMM, CPR and CDR are worked out"
        how={
          <>
            <p>
              The calculator divides the month's prepayments by the balance left after scheduled principal. That is
              SMM. It compounds SMM over 12 months to get CPR.
            </p>
            <p>
              It divides the month's new defaults by the opening balance to get a monthly default rate, and
              compounds it the same way to get CDR. The two fields at the end run the conversion backwards.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"SMM = prepayments ÷ (opening balance − scheduled principal)"}</span>
            <span className="f">{"CPR = 1 − (1 − SMM)^12"}</span>
            <span className="f">{"MDR = new defaults ÷ opening balance"}</span>
            <span className="f">{"CDR = 1 − (1 − MDR)^12"}</span>
            <span className="f">{"Monthly rate = 1 − (1 − annual rate)^(1 ÷ 12)"}</span>
          </>
        }
        example={
          <>
            <p>
              A pool starts the month at US$100,000,000. Scheduled principal is US$1,000,000, prepayments are
              US$990,000 and loans with a balance of US$200,000 default.
            </p>
            <p>
              SMM is 990,000 ÷ 99,000,000 = 1.00%. CPR is 1 − 0.99^12 = 1 − 0.8864 = 11.36%.
            </p>
            <p>
              The monthly default rate is 200,000 ÷ 100,000,000 = 0.20%. CDR is 1 − 0.998^12 = 1 − 0.9763 = 2.37%.
            </p>
            <p>
              Going the other way, a CPR of 10% is an SMM of 1 − 0.9^(1/12) = 0.8742%, and a CDR of 3% is a monthly
              default rate of 0.2535%. The pool closes the month at US$97,810,000.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The definitions follow the Standard Formulas cited below, which were written for mortgage pools. Deal
              documents for other assets can define prepayments, defaults and the balances they are measured on
              differently, and the document governs.
            </p>
            <p>
              A single month is noisy. A report may show one-month, three-month and lifetime rates side by side.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith works with lending businesses on the funding of their loan books. We prepare the portfolio reporting
          a funder may ask for, with definitions that match the loan tape.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/weighted-average-life-calculator">
            Next: work out the weighted average life of the pool →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={SRC} note="The SMM, CPR and default rate formulas are from the Standard Formulas. Every number on this page is one you enter." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Report your pool the way a funder reads it"
        body="Bring your loan tape and monthly collections. We will tell you which funders fit the book and what they are likely to ask for."
      />
    </ToolPage>
  );
}
