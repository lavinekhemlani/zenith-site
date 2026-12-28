import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AboutCards,
  BarChart,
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
import { breakEven } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/break-even-calculator";
const SLUG = "break-even-calculator";
const NAME = "Break-Even Calculator";

/* Figures: user input only. The formula is the one the US Small Business Administration publishes (read 28 Dec 2026):
   "Fixed Costs ÷ (Price – Variable Costs) = Break-Even Point in Units",
   https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs/break-even-point
   This page adds one step: a monthly loan repayment is treated as a further fixed cost. */
const SRC: Source = {
  label: "US Small Business Administration, Break-even point (the formula for break-even in units)",
  url: "https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs/break-even-point",
  year: "page read December 2026",
};

const units = (n: number) => Math.ceil(n - 1e-9).toLocaleString("en-US");

const FAQ: ToolFaq[] = [
  {
    question: "How do you calculate the break-even point?",
    answer:
      "Divide fixed costs by the price of a unit less its variable cost. With US$80,000 of monthly fixed costs, a US$50 price and a US$30 variable cost, each unit contributes US$20 and break-even is 4,000 units a month, or US$200,000 of sales.",
  },
  {
    question: "What counts as a fixed cost?",
    answer:
      "A cost you pay whatever you sell in the month: rent, salaried payroll, insurance, software, and interest on loans you already have. Variable costs move with each sale: materials, shipping, sales commission and payment fees.",
  },
  {
    question: "How does a loan change break-even?",
    answer:
      "The repayment has to be met every month, so the calculator treats it as a further fixed cost. A US$10,000 monthly repayment on top of US$80,000 of fixed costs, at US$20 a unit, lifts break-even from 4,000 to 4,500 units. Principal is not an expense in the accounts, but it is cash you must find.",
  },
  {
    question: "What is margin of safety?",
    answer:
      "Margin of safety is how far sales can fall before you stop covering your costs. A business selling 5,500 units with a break-even of 4,500 has a margin of safety of 18.2%.",
  },
  {
    question: "What if I sell more than one product?",
    answer:
      "Use the average price and average variable cost per unit across your usual mix, or work in sales dollars with your overall contribution margin. The answer holds only while the mix holds.",
  },
];

export default function BreakEvenCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ fixed: 80000, price: 50, variable: 30, repayment: 10000, units: 5500 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = breakEven(v);
  const problem =
    v.price <= 0
      ? "Enter the price of one unit."
      : r.margin <= 0
        ? "The variable cost is at or above the price, so each sale loses money and there is no break-even. Raise the price or cut the cost of a unit first."
        : null;
  const below = v.units > 0 && v.units < r.unitsWithLoan;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Break-Even Calculator with Loan Repayments | Zenith"
      description="Work out break-even in units and sales from fixed costs, price and variable cost, then add a loan repayment to see the new break-even and your margin of safety."
      eyebrow="Free tool / Office of the CFO"
      h1="Break-even calculator for business owners"
      intro="Enter monthly fixed costs, the price and variable cost of a unit, and a loan repayment if you plan one. The calculator returns break-even in units and in sales, what the repayment adds, and how far your current sales sit above it."
      answer="Break-even is fixed costs divided by the price of a unit less its variable cost. With US$80,000 of monthly fixed costs, a US$50 price and a US$30 variable cost, break-even is 4,000 units, or US$200,000 of sales. A US$10,000 monthly loan repayment lifts it to 4,500 units."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How much do you need to sell to break even?">
        <div className="t-fields">
          <NumField label="Fixed costs, per month" prefix="US$" step={1000} value={v.fixed} onChange={set("fixed")} note="Leave out the new loan. It goes in the repayment box." />
          <NumField label="Price per unit" prefix="US$" step={1} value={v.price} onChange={set("price")} />
          <NumField label="Variable cost per unit" prefix="US$" step={1} value={v.variable} onChange={set("variable")} />
          <NumField label="Loan repayment, per month" prefix="US$" step={500} value={v.repayment} onChange={set("repayment")} note="Interest and principal. Enter 0 if none." />
          <NumField label="Units you sell now, per month" step={100} value={v.units} onChange={set("units")} note="Enter 0 to skip the margin of safety." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">{v.repayment > 0 ? "Break-even with the loan repayment" : "Break-even"}</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{units(r.unitsWithLoan)} units a month</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {money(r.revenueWithLoan)} of monthly sales. Each unit contributes {usd(r.margin)}, a contribution
                margin of {pct(r.marginPct)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  ...(v.repayment > 0
                    ? [
                        {
                          title: `Before the loan: ${units(r.units)} units`,
                          text: `${money(r.revenue)} of sales covers ${money(v.fixed)} of fixed costs. The repayment adds ${units(r.unitsWithLoan - r.units)} units a month.`,
                        },
                      ]
                    : []),
                  ...(v.units > 0
                    ? [
                        {
                          title: below ? `Current sales are ${pct(-r.safetyPct)} below break-even` : `Margin of safety: ${pct(r.safetyPct)}`,
                          text: below
                            ? `At ${v.units.toLocaleString("en-US")} units you are ${money(-r.profit)} a month short after the repayment.`
                            : `At ${v.units.toLocaleString("en-US")} units, sales can fall this far before costs and the repayment are no longer covered. ${money(r.profit)} a month is left over.`,
                        },
                      ]
                    : []),
                  { title: `Every US$1 of sales leaves ${Math.round(r.marginPct)} cents`, text: "That is what is left after variable costs to pay fixed costs and repayments." },
                ]}
              />
              <div style={{ maxWidth: 440 }}>
                <BarChart
                  title="Units a month: break-even against what you sell now."
                  format={(n) => Math.round(n).toLocaleString("en-US")}
                  rows={[
                    { label: "Break-even before the loan", value: r.units },
                    { label: "Break-even with the repayment", value: r.unitsWithLoan, highlight: true },
                    ...(v.units > 0 ? [{ label: "Units you sell now", value: v.units }] : []),
                  ]}
                />
              </div>
            </>
          )}
          <BookStep
            slug={SLUG}
            line={
              !problem && below
                ? "Sales do not yet cover the repayment. Talk through the loan size with a Zenith partner before you sign."
                : "Get this break-even reviewed by a Zenith partner before you take on repayments."
            }
          />
          <IndicativeFine>Fixed costs and the price are held steady at every level of sales.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The monthly sales at which a business covers its fixed costs, worked out again with a loan repayment added, and set against what it sells today."
        who="Owners and CFOs pricing a product, planning a new site or line, or deciding how large a loan the business can carry."
        notFor="Businesses that do not sell a countable unit at a set price, such as project work priced job by job. Work in sales dollars with your overall contribution margin instead."
      />

      <MethodBlock
        title="How break-even is worked out"
        how={
          <>
            <p>
              The calculator subtracts the variable cost of a unit from its price to get the contribution of each sale.
              It divides monthly fixed costs by that contribution to get break-even in units, and multiplies by the
              price to get break-even in sales.
            </p>
            <p>
              It then adds the monthly loan repayment to fixed costs and repeats the sum. Margin of safety is the gap
              between what you sell now and the new break-even, as a share of what you sell now.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Contribution per unit = price − variable cost"}</span>
            <span className="f">{"Break-even in units = fixed costs ÷ contribution per unit"}</span>
            <span className="f">{"With a loan = (fixed costs + monthly repayment) ÷ contribution per unit"}</span>
            <span className="f">{"Margin of safety = (units sold − break-even units) ÷ units sold"}</span>
          </>
        }
        example={
          <>
            <p>
              A business has US$80,000 of monthly fixed costs and sells a unit for US$50 that costs US$30 to make and
              ship. Each unit contributes US$20, a 40% margin. Break-even is 4,000 units, or US$200,000 of sales.
            </p>
            <p>
              A loan with a US$10,000 monthly repayment lifts break-even to 4,500 units, or US$225,000. The business
              sells 5,500 units, so its margin of safety is 18.2% and US$20,000 a month is left over.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Break-even assumes the price and the variable cost stay the same at every volume, and that fixed costs do
              not step up. In practice discounts, overtime and a second shift or site all move the line.
            </p>
            <p>
              The loan step counts the whole repayment, principal included. That is a cash view. Your profit and loss
              account will show only the interest. The calculator ignores tax. Principal is repaid from profit after tax,
              so a taxpaying business needs more sales than shown to cover the repayment.
            </p>
          </>
        }
      />

      <HowZenithHelps title="The Office of the CFO at Zenith" to="/office-of-the-cfo/fractional-cfo" linkLabel="How the Fractional CFO service works">
        <p>
          Zenith's Office of the CFO builds the cost and margin picture by product and customer, the cash forecast, and
          the numbers a lender asks for before it sizes a loan.
        </p>
        <p className="t-mute">
          When the plan calls for credit, our credit placement team runs the lender process with lending partners. Zenith
          does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/business-loan-repayment-calculator">
            Next: work out the repayment on a loan →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[SRC]}
        note="The break-even formula is the one the SBA publishes. Treating a loan repayment as a fixed cost is our addition. Every number on this page is one you enter."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Size the loan to what the business can carry"
        body="Bring your costs, prices and the use of funds. We will tell you what repayment your sales support and which lenders fit, and if the loan is too large, we will say so."
      />
    </ToolPage>
  );
}
