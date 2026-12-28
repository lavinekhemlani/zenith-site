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
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { wacc } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/wacc-calculator";
const SLUG = "wacc-calculator";
const NAME = "WACC Calculator";

/* Figures: user input only. No outside figure is used on this page; the example rates are not benchmarks.
   Maths (all in the browser, wacc in toolMath.ts):
     cost of equity = risk-free rate + beta x equity risk premium
     after-tax cost of borrowing = borrowing rate x (1 − tax rate)
     WACC = equity share x cost of equity + borrowings share x after-tax cost of borrowing */

const FAQ: ToolFaq[] = [
  {
    question: "What is WACC?",
    answer:
      "Weighted average cost of capital: the return a company has to earn on its investments to satisfy both its shareholders and its lenders. It is the cost of equity and the after-tax cost of borrowing, weighted by how much of each the company uses.",
  },
  {
    question: "How do you calculate WACC?",
    answer:
      "Multiply the cost of equity by equity's share of total capital, multiply the after-tax cost of borrowing by the borrowings' share, and add the two. With 60% equity at 10% and 40% borrowings at 6% after tax, WACC is 8.4%.",
  },
  {
    question: "How is the cost of equity worked out?",
    answer:
      "This calculator uses the capital asset pricing model: the risk-free rate plus beta times the equity risk premium. With a 4% risk-free rate, a beta of 1.2 and a 5% premium, the cost of equity is 10%.",
  },
  {
    question: "Why is the cost of borrowing taken after tax?",
    answer:
      "Where interest is deductible for tax, each dollar of interest reduces the tax bill. At an 8% rate and a 25% tax rate the after-tax cost is 6%. If your interest is not deductible, enter a tax rate of 0.",
  },
  {
    question: "Should the weights use book values or market values?",
    answer:
      "Market values. Equity should be what the shares are worth today, which for a private company means a current valuation and not the figure in the balance sheet. For borrowings the book amount is a workable figure when the loans carry current market rates.",
  },
];

export default function WaccCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ equity: 60000000, borrowings: 40000000, riskFree: 4, beta: 1.2, premium: 5, borrowRate: 8, taxPct: 25 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = wacc(v);
  const problem = r.capital <= 0 ? "Enter the value of the equity, the borrowings or both." : v.taxPct > 100 ? "The tax rate cannot be more than 100%." : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="WACC Calculator: Weighted Average Cost of Capital | Zenith"
      description="Work out weighted average cost of capital from the value of equity and borrowings, a CAPM cost of equity, the borrowing rate and the tax rate."
      eyebrow="Free tool / CFO"
      h1="WACC calculator for private companies"
      intro="Enter the value of your equity and borrowings, the inputs to the cost of equity, your borrowing rate and your tax rate. The calculator returns WACC and what each source of capital adds to it."
      answer="WACC is the cost of equity and the after-tax cost of borrowing, weighted by their shares of capital. With US$60.0M of equity and US$40.0M of borrowings, a cost of equity of 10% (4% risk-free plus a beta of 1.2 times a 5% premium) and borrowing at 8% before 25% tax, WACC is 0.6 × 10% + 0.4 × 6% = 8.4%."
      meta={["7 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my weighted average cost of capital?">
        <div className="t-fields">
          <NumField label="Value of equity" prefix="US$" step={1000000} value={v.equity} onChange={set("equity")} note="Market value, from a current valuation." />
          <NumField label="Borrowings" prefix="US$" step={1000000} value={v.borrowings} onChange={set("borrowings")} note="Interest-bearing loans and leases, before deducting cash." />
          <NumField label="Risk-free rate" suffix="%" step={0.25} value={v.riskFree} onChange={set("riskFree")} note="Yield on a long government bond in your currency." />
          <NumField label="Beta" step={0.05} value={v.beta} onChange={set("beta")} note="1.0 means the shares move in line with the market." />
          <NumField label="Equity risk premium" suffix="%" step={0.25} value={v.premium} onChange={set("premium")} />
          <NumField label="Borrowing rate" suffix="%" step={0.25} value={v.borrowRate} onChange={set("borrowRate")} note="Before tax, on new borrowing today." />
          <NumField label="Tax rate" suffix="%" step={1} value={v.taxPct} onChange={set("taxPct")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Weighted average cost of capital</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.wacc, 2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                On {money(r.capital)} of capital: {pct(r.equityPct)} equity and {pct(r.borrowPct)} borrowings.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `The cost of equity is ${pct(r.costEquity, 2)}`,
                    text: `${pct(v.riskFree, 2)} risk-free plus a beta of ${v.beta} times a ${pct(v.premium, 2)} premium. Equity adds ${pct(r.equityPart, 2)} to WACC.`,
                  },
                  {
                    title: `Borrowing costs ${pct(r.afterTax, 2)} after tax`,
                    text: `${pct(v.borrowRate, 2)} less tax relief at ${pct(v.taxPct, 0)}. Borrowings add ${pct(r.borrowPart, 2)} to WACC.`,
                  },
                  {
                    title: `Tax relief on interest lowers WACC by ${pct(r.taxSaving, 2)}`,
                    text: `With no relief WACC would be ${pct(r.preTax, 2)}.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Source</th>
                      <th className="num">Share</th>
                      <th className="num">Cost</th>
                      <th className="num">Adds</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Equity</td>
                      <td className="num">{pct(r.equityPct)}</td>
                      <td className="num">{pct(r.costEquity, 2)}</td>
                      <td className="num">{pct(r.equityPart, 2)}</td>
                    </tr>
                    <tr>
                      <td>Borrowings</td>
                      <td className="num">{pct(r.borrowPct)}</td>
                      <td className="num">{pct(r.afterTax, 2)}</td>
                      <td className="num">{pct(r.borrowPart, 2)}</td>
                    </tr>
                    <tr className="total">
                      <td>WACC</td>
                      <td className="num">100.0%</td>
                      <td className="num"></td>
                      <td className="num">{pct(r.wacc, 2)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this cost of capital reviewed by a Zenith partner before you use it in a valuation." />
          <IndicativeFine kind="advice">The example rates are illustrations and not market benchmarks.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A weighted average cost of capital from seven inputs, with the cost of equity built from the capital asset pricing model."
        who="CFOs and owners who need a discount rate for a valuation, an investment decision or a board paper."
        notFor="Banks and lending businesses, where borrowings are the raw material of the business and a cost of equity is the better measure. It adds no size or private-company premium unless you put one in the inputs."
      />

      <MethodBlock
        title="How WACC is worked out"
        how={
          <>
            <p>
              The calculator adds the value of equity and borrowings to get total capital, and works out each one's
              share. The cost of equity is the risk-free rate plus beta times the equity risk premium.
            </p>
            <p>
              The borrowing rate is reduced by the tax rate, on the assumption that interest is deductible for tax. WACC is each
              cost times its share, added together.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Cost of equity = risk-free rate + beta × equity risk premium"}</span>
            <span className="f">{"After-tax cost of borrowing = borrowing rate × (1 − tax rate)"}</span>
            <span className="f">{"WACC = equity share × cost of equity + borrowings share × after-tax cost of borrowing"}</span>
          </>
        }
        example={
          <>
            <p>
              A company's equity is valued at US$60.0M and it has US$40.0M of borrowings, so capital is US$100.0M:
              60% equity and 40% borrowings.
            </p>
            <p>
              Its CFO uses a 4% risk-free rate, a beta of 1.2 and a 5% equity risk premium. The cost of equity is 4%
              + 1.2 × 5% = 10%. The company borrows at 8% and pays tax at 25%, so borrowing costs 8% × 0.75 = 6% after
              tax.
            </p>
            <p>
              WACC is 0.6 × 10% + 0.4 × 6% = 6.0% + 2.4% = 8.4%. Without tax relief on interest it would be 9.2%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Beta and the equity risk premium are estimates, and published figures differ by source and by date. A
              private company has no traded beta, so it borrows one from listed companies in its sector and adjusts
              for its own borrowings. Test a range.
            </p>
            <p>
              WACC assumes the mix of equity and borrowings stays the same. It suits a project with the same risk as
              the existing business, and understates the return a riskier project should earn.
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
          <Link className="t-link" to="/npv-irr-calculator">
            Next: use your WACC as the required return on an investment →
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
        title="Find out what your business is worth at this cost of capital"
        body="Bring your last three years of accounts and your forecast. We will tell you what range a buyer or lender is likely to accept."
      />
    </ToolPage>
  );
}
