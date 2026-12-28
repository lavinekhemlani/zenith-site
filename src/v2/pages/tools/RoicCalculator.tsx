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
import { roic } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/roic-calculator";
const SLUG = "roic-calculator";
const NAME = "ROIC Calculator";

/* Figures: user input only. No outside figure is used on this page; the cost of capital is the visitor's own.
   Maths (all in the browser, roic in toolMath.ts):
     NOPAT = EBIT x (1 − tax rate)
     invested capital = borrowings + equity − cash
     ROIC = NOPAT / invested capital
     economic profit = NOPAT − cost of capital x invested capital */

const FAQ: ToolFaq[] = [
  {
    question: "What is ROIC?",
    answer:
      "Return on invested capital: the after-tax operating profit a business earns on the money its lenders and shareholders have put into it. It is operating profit after tax divided by invested capital.",
  },
  {
    question: "How do you calculate ROIC?",
    answer:
      "Take EBIT, deduct tax at your tax rate to get net operating profit after tax, and divide by borrowings plus equity less cash. EBIT of US$3.0M at a 25% tax rate is US$2.25M. On US$20.0M of invested capital, ROIC is 11.25%.",
  },
  {
    question: "What is the difference between ROIC and return on equity?",
    answer:
      "Return on equity measures profit after interest against shareholders' money only, so it rises when a company borrows more. ROIC measures operating profit against all the capital in the business, so the mix of borrowings and equity does not change it.",
  },
  {
    question: "What should ROIC be compared with?",
    answer:
      "Your cost of capital. A business that earns more than its capital costs adds value as it grows, and one that earns less loses value as it grows. In the example ROIC of 11.25% against a 9% cost of capital leaves US$450,000 a year after the capital charge.",
  },
  {
    question: "Why is cash deducted from invested capital?",
    answer:
      "Cash that the business does not need to operate earns interest and no operating profit. Deducting it keeps the numerator and the denominator on the same footing. If part of your cash is needed for day-to-day trading, deduct only the surplus.",
  },
];

export default function RoicCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ ebit: 3000000, taxPct: 25, borrowings: 8000000, equity: 14000000, cash: 2000000, costPct: 9 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = roic(v);
  const problem = r.capital <= 0 ? "Borrowings plus equity have to be more than cash." : v.taxPct >= 100 ? "The tax rate has to be below 100%." : null;
  const above = r.spread >= 0;
  const neg = (n: number) => (n < 0 ? `-${usd(-n)}` : usd(n));
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="ROIC Calculator: Return on Invested Capital | Zenith"
      description="Work out return on invested capital from EBIT, tax rate, borrowings, equity and cash, and the spread over a cost of capital you enter."
      eyebrow="Free tool / CFO"
      h1="ROIC calculator for owners and CFOs"
      intro="Enter your EBIT, tax rate, borrowings, equity and cash, and the cost of capital you want to test against. The calculator returns ROIC, the spread over that cost and the profit left after a charge for capital."
      answer="ROIC is operating profit after tax divided by invested capital. A business with US$3.0M of EBIT and a 25% tax rate earns US$2.25M after tax. With US$8.0M of borrowings, US$14.0M of equity and US$2.0M of cash, invested capital is US$20.0M and ROIC is 11.25%. Against a 9% cost of capital the spread is 2.25 points."
      meta={["6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my return on invested capital?">
        <div className="t-fields">
          <NumField label="EBIT, last 12 months" prefix="US$" step={100000} min={-1e12} value={v.ebit} onChange={set("ebit")} note="Operating profit before interest and tax." />
          <NumField label="Tax rate" suffix="%" step={1} value={v.taxPct} onChange={set("taxPct")} />
          <NumField label="Borrowings" prefix="US$" step={250000} value={v.borrowings} onChange={set("borrowings")} note="Interest-bearing loans and leases." />
          <NumField label="Equity" prefix="US$" step={250000} value={v.equity} onChange={set("equity")} note="Book value from the balance sheet." />
          <NumField label="Cash" prefix="US$" step={100000} value={v.cash} onChange={set("cash")} note="Cash the business does not need to operate." />
          <NumField label="Cost of capital" suffix="%" step={0.25} value={v.costPct} onChange={set("costPct")} note="Your WACC or the return your investors expect." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Return on invested capital</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.roic, 2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {neg(r.nopat)} of operating profit after tax on {money(r.capital)} of invested capital.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: above ? `ROIC is ${r.spread.toFixed(2)} points above your cost of capital` : `ROIC is ${Math.abs(r.spread).toFixed(2)} points below your cost of capital`,
                    text: `${pct(r.roic, 2)} against ${pct(v.costPct, 2)}. ${above ? "Each dollar reinvested at this return adds value." : "Each dollar reinvested at this return loses value."}`,
                  },
                  {
                    title: above ? `${usd(r.economicProfit)} is left after a charge for capital` : `Profit falls ${usd(-r.economicProfit)} short of the charge for capital`,
                    text: `Capital of ${money(r.capital)} at ${pct(v.costPct, 2)} costs ${usd(r.charge)} a year. Operating profit after tax is ${neg(r.nopat)}.`,
                  },
                  above
                    ? {
                        title: `EBIT can fall ${pct(r.ebitRoomPct)} before the spread is gone`,
                        text: `At EBIT of ${usd(r.ebitAtCost)} the business earns exactly its cost of capital, on the same invested capital.`,
                      }
                    : {
                        title: `EBIT of ${usd(r.ebitAtCost)} would earn the cost of capital`,
                        text: `That is ${usd(-r.ebitRoom)} more than today, on the same invested capital.`,
                      },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Line</th>
                      <th className="num">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>EBIT</td>
                      <td className="num">{neg(v.ebit)}</td>
                    </tr>
                    <tr>
                      <td>Tax at {pct(v.taxPct, 0)}</td>
                      <td className="num">{neg(r.nopat - v.ebit)}</td>
                    </tr>
                    <tr className="total">
                      <td>Operating profit after tax</td>
                      <td className="num">{neg(r.nopat)}</td>
                    </tr>
                    <tr>
                      <td>Borrowings plus equity</td>
                      <td className="num">{usd(v.borrowings + v.equity)}</td>
                    </tr>
                    <tr>
                      <td>Less cash</td>
                      <td className="num">{neg(-v.cash)}</td>
                    </tr>
                    <tr className="total">
                      <td>Invested capital</td>
                      <td className="num">{usd(r.capital)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this return reviewed by a Zenith partner before you put it in front of investors." />
          <IndicativeFine kind="advice">The result uses book values at one date and one year of profit.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="Return on invested capital from six inputs, with the spread over a cost of capital you choose and the profit left after a capital charge."
        who="Owners and CFOs who want to know whether the business earns more than its capital costs, before a valuation, a board review or a decision to reinvest."
        notFor="Banks and lending businesses, where borrowings fund the product and return on equity is the usual measure. Early-stage companies with operating losses, where ROIC is negative and says little."
      />

      <MethodBlock
        title="How ROIC is worked out"
        how={
          <>
            <p>
              The calculator deducts tax from EBIT at your tax rate, as if the business had no borrowings. The result
              is net operating profit after tax.
            </p>
            <p>
              Invested capital is borrowings plus equity, less cash. ROIC is the first figure divided by the second.
              The capital charge is invested capital times your cost of capital, and what is left of profit after that
              charge is economic profit.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Operating profit after tax = EBIT × (1 − tax rate)"}</span>
            <span className="f">{"Invested capital = borrowings + equity − cash"}</span>
            <span className="f">{"ROIC = operating profit after tax ÷ invested capital"}</span>
            <span className="f">{"Economic profit = operating profit after tax − cost of capital × invested capital"}</span>
          </>
        }
        example={
          <>
            <p>
              A manufacturer has EBIT of US$3,000,000 and pays tax at 25%. Operating profit after tax is 3,000,000 ×
              0.75 = US$2,250,000.
            </p>
            <p>
              It has US$8,000,000 of borrowings, US$14,000,000 of equity and US$2,000,000 of cash. Invested capital is
              8,000,000 + 14,000,000 − 2,000,000 = US$20,000,000. ROIC is 2,250,000 ÷ 20,000,000 = 11.25%.
            </p>
            <p>
              Its cost of capital is 9%, a charge of US$1,800,000 a year. Economic profit is US$450,000. EBIT could
              fall to US$2,400,000, a drop of 20%, before ROIC equals the cost of capital.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Book values can be far from what the assets would cost today. A business with old, fully depreciated
              equipment shows a high ROIC that new investment will not match.
            </p>
            <p>
              Year-end capital can flatter or punish the figure if the balance sheet changed during the year. Where it
              did, enter the average of the opening and closing balances.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Valuation Services at Zenith" to="/investment-banking/valuation-services" linkLabel="How Valuation Services works">
        <p>
          Zenith values owner-led businesses and reviews the quality of their earnings. You get a valuation range,
          the earnings figure we think a buyer or lender would accept, and what we can do to help improve your
          valuation.
        </p>
        <p>
          <Link className="t-link" to="/wacc-calculator">
            Next: work out the cost of capital to compare this return with →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="User inputs only. No outside figures are used, and the formulas are set out under Method."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out what this return means for your valuation"
        body="Bring your last three years of accounts. We will tell you how a buyer is likely to read your return on capital and where it can be improved."
      />
    </ToolPage>
  );
}
