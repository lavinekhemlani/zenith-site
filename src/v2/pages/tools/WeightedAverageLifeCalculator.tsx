import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AboutCards,
  BigFigure,
  Block,
  BookStep,
  Chips,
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
  type ToolFaq,
} from "@/v2/components/toolkit";
import { weightedAverageLife } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/weighted-average-life-calculator";
const SLUG = "weighted-average-life-calculator";
const NAME = "Weighted Average Life Calculator";

/* Figures: user input only.
   Maths (weightedAverageLife in toolMath.ts): each repayment at the end of its period.
     weighted average life = Σ (period x principal) / total principal, in years
     interest at a fixed rate on opening balances = rate x weighted average life x principal */

const FAQ: ToolFaq[] = [
  {
    question: "What is the weighted average life of a loan?",
    answer:
      "The average time each dollar of principal stays outstanding. A US$10.0M loan repaid US$1.0M, US$1.5M, US$2.0M, US$2.5M and US$3.0M over five years has a weighted average life of 3.5 years.",
  },
  {
    question: "How do you calculate weighted average life?",
    answer:
      "Multiply each principal repayment by the time until it is paid, add the results and divide by total principal. In the example the products add up to US$35.0M and the principal is US$10.0M, which gives 3.5 years.",
  },
  {
    question: "Is weighted average life the same as maturity?",
    answer:
      "No. Maturity is the date of the last payment. The example loan matures in five years, but because principal is repaid along the way its weighted average life is 3.5 years. Only a loan repaid in one amount at the end has the two equal.",
  },
  {
    question: "Does interest count in weighted average life?",
    answer:
      "No. Only principal repayments count. Interest does depend on it: at a fixed 9% the example loan pays 9% × 3.5 × US$10.0M = US$3,150,000 of interest over its life.",
  },
  {
    question: "What is the weighted average life of a pool of loans?",
    answer:
      "The same sum on the pool's total principal collections in each period, prepayments included. Faster prepayments shorten it.",
  },
];

const PERIODS = ["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8"] as const;
const UNIT: Record<string, string> = { "1": "year", "4": "quarter", "12": "month" };

export default function WeightedAverageLifeCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ p1: 1000000, p2: 1500000, p3: 2000000, p4: 2500000, p5: 3000000, p6: 0, p7: 0, p8: 0, ratePct: 9 });
  const [freq, setFreq] = useState<"1" | "4" | "12">("1");
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const unit = UNIT[freq];
  const r = weightedAverageLife({ principal: PERIODS.map((k) => v[k]), perYear: Number(freq), ratePct: v.ratePct });
  const problem = r.total <= 0 ? "Enter the principal repaid in at least one period." : null;
  const yrs = (x: number) => `${x.toFixed(2)} years`;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Weighted Average Life Calculator for Loans | Zenith"
      description="Work out the weighted average life of a loan or pool from its principal repayments by period, with final maturity and the interest a fixed rate implies."
      eyebrow="Free tool / Lenders"
      h1="Weighted average life calculator for loans"
      intro="Enter the principal repaid in each period and choose whether periods are years, quarters or months. The calculator returns the weighted average life in years."
      answer="Weighted average life is the average time each dollar of principal stays outstanding. A US$10.0M loan repaid US$1.0M, US$1.5M, US$2.0M, US$2.5M and US$3.0M at the end of years one to five has a weighted average life of 3.5 years, against a final maturity of five years."
      meta={["Up to 8 periods", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is the weighted average life of this loan or pool?">
        <div style={{ marginBottom: 18 }}>
          <Chips
            label="Each period is a"
            value={freq}
            options={[
              { value: "1", label: "Year" },
              { value: "4", label: "Quarter" },
              { value: "12", label: "Month" },
            ]}
            onChange={(f) => { setTouched(true); setFreq(f); }}
          />
        </div>
        <div className="t-fields">
          {PERIODS.map((k, i) => (
            <NumField key={k} label={`Principal repaid in ${unit} ${i + 1}`} prefix="US$" step={100000} value={v[k]} onChange={set(k)} note={i === 0 ? "Principal only. Leave unused periods at zero." : undefined} />
          ))}
          <NumField label="Interest rate" suffix="% a year" step={0.25} value={v.ratePct} onChange={set("ratePct")} note="Optional. Fixed rate, to size total interest." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Weighted average life</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{yrs(r.wal)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                On {money(r.total)} of principal with a final maturity of {yrs(r.finalYears)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Final maturity is ${yrs(r.finalYears)}`,
                    text: `The average dollar is outstanding for ${pct(r.finalYears > 0 ? (r.wal / r.finalYears) * 100 : 0, 0)} of that time. Repaid in one amount at the end, the average life would be ${yrs(r.bulletWal)}.`,
                  },
                  {
                    title: `Half the principal is back after ${yrs(r.halfYears)}`,
                    text: `Counting each repayment at the end of its ${unit}.`,
                  },
                  {
                    title: `Equal repayments would give ${yrs(r.levelWal)}`,
                    text: `The same principal repaid in equal amounts over the same periods. ${Math.abs(r.wal - r.levelWal) < 0.005 ? "Your schedule matches it." : r.wal > r.levelWal ? "Your schedule repays later than that." : "Your schedule repays sooner than that."}`,
                  },
                  v.ratePct > 0
                    ? {
                        title: `Interest over the life is ${usd(r.interest)}`,
                        text: `${pct(v.ratePct, 2)} a year × ${r.wal.toFixed(2)} years × ${money(r.total)}, with interest charged on the balance at the start of each ${unit}.`,
                      }
                    : {
                        title: "Enter a rate to see total interest",
                        text: "Interest at a fixed rate equals the rate times the average life times the principal.",
                      },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th style={{ textTransform: "capitalize" }}>{unit}</th>
                      <th className="num">Principal</th>
                      <th className="num">{unit} × principal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.rows.map((x) => (
                      <tr key={x.period}>
                        <td>{x.period}</td>
                        <td className="num">{money(x.principal)}</td>
                        <td className="num">{money(x.weight)}</td>
                      </tr>
                    ))}
                    <tr className="total">
                      <td>Total</td>
                      <td className="num">{money(r.total)}</td>
                      <td className="num">{money(r.rows.reduce((s, x) => s + x.weight, 0))}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this repayment profile reviewed by a Zenith partner before it goes into a term sheet." />
          <IndicativeFine kind="credit">Each repayment is counted at the end of its period. Prepayments and defaults are only included if you enter them.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The weighted average life of a loan, facility or pool from the principal you expect to be repaid in each period."
        who="Lenders, borrowers and finance heads comparing repayment profiles, or matching the life of a loan book to the facility that funds it."
        notFor="Bond investors who need duration, which also weights interest payments and discounts them. Pools with more than eight periods, which need a spreadsheet."
      />

      <MethodBlock
        title="How weighted average life is worked out"
        how={
          <>
            <p>
              The calculator multiplies the principal repaid in each period by the number of that period, adds the
              products and divides by total principal. It then converts periods to years.
            </p>
            <p>
              It also shows two reference points on the same principal and final maturity: one repayment at the end,
              and equal repayments in every period.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Weighted average life = Σ (period × principal repaid) ÷ total principal"}</span>
            <span className="f">{"In years = that figure ÷ periods in a year"}</span>
            <span className="f">{"Interest at a fixed rate = rate × weighted average life × principal"}</span>
          </>
        }
        example={
          <>
            <p>
              A US$10,000,000 loan repays US$1.0M, US$1.5M, US$2.0M, US$2.5M and US$3.0M at the end of years one to
              five.
            </p>
            <p>
              Year times principal is 1.0M + 3.0M + 6.0M + 10.0M + 15.0M = 35.0M. Divided by US$10.0M of principal,
              the weighted average life is 3.5 years.
            </p>
            <p>
              The same loan repaid in one amount in year five would have an average life of 5.0 years. Repaid
              US$2.0M a year it would be 3.0 years.
            </p>
            <p>
              At 9% a year, interest on opening balances of US$10.0M, US$9.0M, US$7.5M, US$5.5M and US$3.0M comes to
              US$3,150,000, which is 9% × 3.5 × US$10.0M.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Repayments are placed at the end of each period. If principal arrives evenly through a period, the true
              figure is about half a period shorter.
            </p>
            <p>
              The schedule is the one you enter. On a pool of loans, actual prepayments and defaults change the
              principal collected in each period and so change the average life.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith structures credit facilities and takes them to lenders. The repayment profile is one of the terms we
          set out for lenders, alongside amount, security and covenants.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/business-loan-repayment-calculator">
            Next: build the full payment schedule for a loan →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Set a repayment profile lenders can fund"
        body="Bring your cash flow forecast and the amount you want to raise. We will tell you which repayment profiles fit the cash flow and which kinds of lender offer them."
      />
    </ToolPage>
  );
}
