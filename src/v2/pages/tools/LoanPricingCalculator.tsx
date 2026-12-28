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
  type ToolFaq,
} from "@/v2/components/toolkit";
import { loanPricing } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/loan-pricing-calculator";
const SLUG = "loan-pricing-calculator";
const NAME = "Loan Pricing Calculator";

/* Figures: user input only. No outside rate or benchmark is used.
   Maths (all in the browser, loanPricing in toolMath.ts), per year, before tax:
     funding cost = (1 − capital %) x cost of funds
     break-even rate = funding cost + operating cost + expected loss
     target rate = break-even + capital % x target return on capital
     return on capital at a rate = (rate − break-even) / capital % */

const FAQ: ToolFaq[] = [
  {
    question: "How is a loan rate built up?",
    answer:
      "This calculator adds four parts: the cost of the borrowed money that funds the loan, operating cost, expected loss and a return on the lender's own capital. In the example they are 5.95%, 2.00%, 1.50% and 2.70%, which gives 12.15%.",
  },
  {
    question: "What is the break-even rate on a loan?",
    answer:
      "The rate at which interest income covers funding cost, operating cost and expected loss, with nothing left for the lender's capital. In the example it is 9.45%.",
  },
  {
    question: "What is expected loss in loan pricing?",
    answer:
      "The share of the balance a lender expects to lose in a year: the chance of default multiplied by the share lost when a loan defaults. A 3% chance of default and a 50% loss on default give 1.5% a year.",
  },
  {
    question: "Why does the amount of capital change the rate?",
    answer:
      "Capital carries no interest cost, but in the example its target return of 18% is above the 7% cost of borrowing. Raising capital from 15% to 20% lowers funding cost to 5.60% and raises the return charge to 3.60 points. The rate moves from 12.15% to 12.70%.",
  },
  {
    question: "Does the rate include fees?",
    answer:
      "No. An origination fee adds to what a loan earns, so a loan with a fee can carry a lower rate for the same return. Spread the fee over the expected life of the loan and deduct the yearly figure from the rate.",
  },
];

export default function LoanPricingCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ loan: 1000000, fundsPct: 7, opexPct: 2, lossPct: 1.5, capitalPct: 15, targetPct: 18, ratePct: 11 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = loanPricing(v);
  const problem =
    v.loan <= 0
      ? "Enter the loan amount."
      : v.capitalPct <= 0
        ? "Enter the share of the loan funded with your own capital. It has to be above zero."
        : v.capitalPct > 100
          ? "Capital cannot be more than 100% of the loan."
          : null;
  const short = r.gap > 0;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Loan Pricing Calculator for Lenders | Zenith"
      description="Work out the break-even rate on a loan and the rate that hits a target return on capital, from cost of funds, operating cost, expected loss and capital."
      eyebrow="Free tool / Lenders"
      h1="Loan pricing calculator for lenders"
      intro="Enter your cost of funds, operating cost, expected loss, the capital you hold against the loan and the return you want on it. The calculator returns the break-even rate and the rate for your target."
      answer="A loan rate has to cover funding, operating cost and expected loss, then pay a return on the lender's own capital. With 15% capital and 85% borrowed at 7%, funding costs 5.95%. Add 2% of operating cost and 1.5% of expected loss and break-even is 9.45%. An 18% return on capital adds 2.70 points, so the rate is 12.15%."
      meta={["7 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What rate should I charge to hit my return?">
        <div className="t-fields">
          <NumField label="Loan amount" prefix="US$" step={100000} value={v.loan} onChange={set("loan")} />
          <NumField label="Cost of funds" suffix="%" step={0.25} value={v.fundsPct} onChange={set("fundsPct")} note="Rate you pay on the money you borrow to lend." />
          <NumField label="Operating cost" suffix="% of loan" step={0.25} value={v.opexPct} onChange={set("opexPct")} note="Origination, servicing and overheads, a year." />
          <NumField label="Expected loss" suffix="% of loan" step={0.25} value={v.lossPct} onChange={set("lossPct")} note="Chance of default times loss on default, a year." />
          <NumField label="Capital held against the loan" suffix="%" step={1} value={v.capitalPct} onChange={set("capitalPct")} note="Share funded with your own equity." />
          <NumField label="Target return on capital" suffix="%" step={1} value={v.targetPct} onChange={set("targetPct")} note="Before tax." />
          <NumField label="Rate you plan to charge" suffix="%" step={0.25} value={v.ratePct} onChange={set("ratePct")} note="To see the return it gives." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Rate for your target return</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.targetRate, 2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                A year, before fees and tax, for a {pct(v.targetPct, 0)} return on {money(r.equity)} of capital.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Break-even is ${pct(r.breakEven, 2)}`,
                    text: `Funding ${pct(r.funding, 2)}, operating cost ${pct(v.opexPct, 2)} and expected loss ${pct(v.lossPct, 2)}. At this rate the loan earns nothing on your capital.`,
                  },
                  {
                    title: `Your target return adds ${(r.targetRate - r.breakEven).toFixed(2)} points`,
                    text: `${pct(v.targetPct, 0)} on the ${pct(v.capitalPct, 0)} of the loan funded with your own capital. On this loan that is ${usd(r.profit)} a year on ${usd(r.equity)}.`,
                  },
                  short
                    ? {
                        title: `At ${pct(v.ratePct, 2)} the return on capital is ${pct(r.roeAtRate, 2)}`,
                        text: `The rate you plan to charge is ${r.gap.toFixed(2)} points under the rate for your target. Profit before tax is ${r.profitAtRate < 0 ? `-${usd(-r.profitAtRate)}` : usd(r.profitAtRate)} a year.`,
                      }
                    : {
                        title: `At ${pct(v.ratePct, 2)} the return on capital is ${pct(r.roeAtRate, 2)}`,
                        text: `The rate you plan to charge ${Math.abs(r.gap) < 0.005 ? "equals" : `is ${(-r.gap).toFixed(2)} points over`} the rate for your target. Profit before tax is ${usd(r.profitAtRate)} a year.`,
                      },
                  {
                    title: `The rate is ${r.spread.toFixed(2)} points over your cost of funds`,
                    text: `Each extra point of expected loss adds a full point to the rate. Each extra point on cost of funds adds ${(1 - v.capitalPct / 100).toFixed(2)}.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>A year</th>
                      <th className="num">% of loan</th>
                      <th className="num">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Interest at the target rate</td>
                      <td className="num">{pct(r.targetRate, 2)}</td>
                      <td className="num">{usd(r.income)}</td>
                    </tr>
                    <tr>
                      <td>Funding cost</td>
                      <td className="num">-{pct(r.funding, 2)}</td>
                      <td className="num">-{usd(r.fundingCost)}</td>
                    </tr>
                    <tr>
                      <td>Operating cost</td>
                      <td className="num">-{pct(v.opexPct, 2)}</td>
                      <td className="num">-{usd(r.opex)}</td>
                    </tr>
                    <tr>
                      <td>Expected loss</td>
                      <td className="num">-{pct(v.lossPct, 2)}</td>
                      <td className="num">-{usd(r.loss)}</td>
                    </tr>
                    <tr className="total">
                      <td>Profit before tax</td>
                      <td className="num">{pct(r.targetRate - r.breakEven, 2)}</td>
                      <td className="num">{usd(r.profit)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this loan pricing reviewed by a Zenith partner before you set your rates." />
          <IndicativeFine kind="credit">Figures are for one year on a fully drawn loan, before fees and tax.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The break-even rate on a loan and the rate that gives a target return on capital, built from four costs you enter."
        who="Founders and finance heads of lending businesses who set rates on a product or check whether a product earns its capital."
        notFor="Borrowers working out their own repayments. Banks pricing against regulatory capital rules, which this model does not apply."
      />

      <MethodBlock
        title="How the loan rate is built"
        how={
          <>
            <p>
              The calculator treats the loan as funded in two parts: your own capital, and borrowed money at your cost
              of funds. Only the borrowed part carries interest.
            </p>
            <p>
              It adds operating cost and expected loss to that funding cost to get the break-even rate. It then adds
              the return you want on the capital part. For the rate you plan to charge, it works the same sum
              backwards to a return on capital.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Funding cost = (1 − capital %) × cost of funds"}</span>
            <span className="f">{"Break-even rate = funding cost + operating cost + expected loss"}</span>
            <span className="f">{"Target rate = break-even rate + capital % × target return"}</span>
            <span className="f">{"Return on capital = (rate − break-even rate) ÷ capital %"}</span>
          </>
        }
        example={
          <>
            <p>
              A lender funds a US$1,000,000 loan with US$150,000 of its own capital and US$850,000 borrowed at 7%.
              Funding cost is 0.85 × 7% = 5.95% of the loan.
            </p>
            <p>
              Operating cost is 2% and expected loss is 1.5%. Break-even is 5.95 + 2.00 + 1.50 = 9.45%.
            </p>
            <p>
              The lender wants 18% on its capital before tax. That adds 0.15 × 18% = 2.70 points, so the rate is
              12.15%. The loan earns US$121,500, costs US$94,500 and leaves US$27,000, which is 18% of US$150,000.
            </p>
            <p>
              If the market will only bear 11%, profit is US$15,500 and the return on capital is 10.33%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Interest is counted on the full balance, including loans that go on to default. Expected loss is an
              average. Losses arrive unevenly, and a single bad year can take more than the
              return charge.
            </p>
            <p>
              The model looks at one year of a fully drawn loan. Prepayments, amortisation and the time it takes to
              deploy funds all change what a product earns over its life.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith works with lending businesses on the funding of their loan books: warehouse and onward-lending
          facilities, and the reporting a funder asks for. In the example, funding is the largest part of the rate.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/net-interest-margin-calculator">
            Next: work out the margin your whole book earns →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out what your loan book could be funded at"
        body="Bring your loan tape, loss history and current funding terms. We will tell you which funders fit the book and what they are likely to ask for."
      />
    </ToolPage>
  );
}
