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
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { workingCapital } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/working-capital-calculator";
const SLUG = "working-capital-calculator";
const NAME = "Working Capital Calculator";

/* Figures: user input only. No outside benchmark is used.
   Maths (all in the browser):
     receivables = revenue x receivable days / 365
     inventory = cost of sales x inventory days / 365
     payables = cost of sales x payable days / 365
     working capital need = receivables + inventory - payables
     extra need from growth = need x growth %, with the same days and margin */

const FAQ: ToolFaq[] = [
  {
    question: "How much working capital does a business need?",
    answer:
      "Enough to fund receivables and inventory after the credit suppliers give you. A business with US$12M of revenue, US$8M of cost of sales, 60 receivable days, 45 inventory days and 30 payable days needs about US$2.3M, or 19% of revenue.",
  },
  {
    question: "How do you calculate working capital need from days?",
    answer:
      "Multiply revenue by receivable days over 365 for receivables. Multiply cost of sales by inventory days over 365 for inventory, and by payable days over 365 for payables. Add receivables and inventory, then subtract payables.",
  },
  {
    question: "Why does growth use up cash?",
    answer:
      "Receivables and inventory grow with sales, and you pay for them before customers pay you. If the days stay the same, 25% more revenue needs 25% more working capital. On a US$2.3M need that is about US$575K of extra cash.",
  },
  {
    question: "How can I reduce the working capital I need?",
    answer:
      "Collect faster, hold less inventory, or take longer to pay suppliers. The calculator shows what one day is worth. For a business with US$12M of revenue, each day cut from receivable days frees about US$33K.",
  },
  {
    question: "How is this different from the cash conversion cycle?",
    answer:
      "They use the same three measures. The cash conversion cycle turns balances into days. This calculator goes the other way: it turns days into the cash you need, and shows what growth adds.",
  },
];

export default function WorkingCapitalCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ revenue: 12000000, cogs: 8000000, receivableDays: 60, inventoryDays: 45, payableDays: 30, growthPct: 25 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = workingCapital(v);
  const problem = v.revenue <= 0 ? "Enter annual revenue above zero." : v.cogs > v.revenue ? "Cost of sales is above revenue. Check the two figures." : null;
  const negative = r.need < 0;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Working Capital Calculator: How Much You Need | Zenith"
      description="Work out the working capital your business needs from revenue, cost of sales and receivable, inventory and payable days, and what growth adds."
      eyebrow="Free tool / Office of the CFO"
      h1="Working capital calculator for growing companies"
      intro="Enter revenue, cost of sales and how many days you take to collect, hold stock and pay suppliers. The calculator returns the cash your trading cycle ties up, what your growth plan adds to it, and what one day is worth."
      answer="Working capital need is receivables plus inventory less payables. A business with US$12M of revenue, US$8M of cost of sales, 60 receivable days, 45 inventory days and 30 payable days needs about US$2.3M, or 19% of revenue. Growing 25% on the same terms adds about US$575K."
      meta={["6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How much working capital do you need?">
        <div className="t-fields">
          <NumField label="Annual revenue" prefix="US$" step={100000} value={v.revenue} onChange={set("revenue")} />
          <NumField label="Annual cost of sales" prefix="US$" step={100000} value={v.cogs} onChange={set("cogs")} />
          <NumField label="Receivable days" suffix="days" step={1} value={v.receivableDays} onChange={set("receivableDays")} note="Invoice to cash." />
          <NumField label="Inventory days" suffix="days" step={1} value={v.inventoryDays} onChange={set("inventoryDays")} note="Enter 0 if you hold none." />
          <NumField label="Payable days" suffix="days" step={1} value={v.payableDays} onChange={set("payableDays")} note="Supplier invoice to payment." />
          <NumField label="Planned revenue growth" suffix="%" step={5} value={v.growthPct} onChange={set("growthPct")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">{negative ? "Suppliers fund your cycle by" : "Working capital need"}</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{money(Math.abs(r.need))}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {negative
                  ? "You are paid before you pay suppliers, so the trading cycle brings in cash."
                  : `${pct(r.pctOfRevenue)} of revenue is tied up in the trading cycle.`}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: negative
                      ? `Growing ${pct(v.growthPct, 0)} releases ${money(-r.growthNeed)} more`
                      : `Growing ${pct(v.growthPct, 0)} needs ${money(r.growthNeed)} more`,
                    text: "With the same days and margin, working capital moves in line with revenue.",
                  },
                  { title: `One receivable day is worth ${money(r.perReceivableDay)}`, text: "Each day cut from collection frees this much cash, once." },
                  { title: `One inventory or payable day is worth ${money(r.perCostDay)}`, text: "A day less of stock, or a day more to pay suppliers, frees this much." },
                ]}
              />
              <div style={{ maxWidth: 440 }}>
                <BarChart
                  title="What the cycle ties up, and what suppliers fund."
                  format={money}
                  rows={[
                    { label: `Receivables (${v.receivableDays} days)`, value: r.receivables },
                    { label: `Inventory (${v.inventoryDays} days)`, value: r.inventory },
                    { label: `Funded by suppliers (${v.payableDays} days)`, value: r.payables },
                    { label: "Working capital need", value: Math.max(0, r.need), highlight: true },
                  ]}
                />
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this working capital need matched to the right facility." />
          <IndicativeFine>Seasonal businesses need more at their peak than a yearly average shows.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A sizing of the cash tied up between paying suppliers and being paid by customers, in dollars, with the extra a growth plan will ask for."
        who="Owners and CFOs of product, distribution and services businesses planning growth, a new contract or a working capital facility."
        notFor="Businesses paid upfront, such as subscriptions billed in advance. Their trading cycle brings in cash, so there is no need to size."
      />

      <MethodBlock
        title="How the working capital need is worked out"
        how={
          <>
            <p>
              The calculator turns each set of days into a balance. Receivable days apply to revenue. Inventory and
              payable days apply to cost of sales, because stock and supplier bills are carried at cost.
            </p>
            <p>
              The need is receivables plus inventory, less payables. For growth, it scales the need by your planned
              revenue growth, with days and margin held where they are.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Receivables = revenue × receivable days ÷ 365"}</span>
            <span className="f">{"Inventory = cost of sales × inventory days ÷ 365"}</span>
            <span className="f">{"Payables = cost of sales × payable days ÷ 365"}</span>
            <span className="f">{"Working capital need = receivables + inventory − payables"}</span>
          </>
        }
        example={
          <>
            <p>
              A distributor has US$12M of revenue and US$8M of cost of sales. At 60 receivable days it carries US$1.97M
              of receivables. At 45 inventory days it holds US$986K of stock. At 30 payable days suppliers fund US$658K.
            </p>
            <p>
              The need is US$2.30M, 19.2% of revenue. A plan to grow 25% adds US$575K. Each day cut from receivable days
              frees US$33K.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The calculator uses yearly averages. A seasonal business needs more at its peak, and a business with a few
              large customers swings with their payment dates. A 13-week cash flow shows both.
            </p>
            <p>
              It leaves out other working capital items such as customer deposits, accrued payroll and tax. Add those if
              they are large in your business. If your invoices carry VAT or sales tax, receivables and payables will be
              higher than the calculator shows.
            </p>
          </>
        }
      />

      <HowZenithHelps title="The Office of the CFO at Zenith" to="/office-of-the-cfo/fractional-cfo" linkLabel="How the Fractional CFO service works">
        <p>
          Zenith's Office of the CFO builds the cash forecast, speeds up collections, renegotiates supplier terms, and
          prepares the numbers a working capital lender asks for.
        </p>
        <p className="t-mute">
          When the need calls for a facility, our credit placement team runs the lender process with lending partners.
          Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/borrowing-base-calculator">
            Next: see what your receivables and inventory let you draw →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="No outside figures are used. Every number on this page is one you enter, and the formulas are set out under Method."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Fund the growth plan before it uses up your cash"
        body="Bring your numbers and the growth plan. We will tell you which working capital facilities fit, and whether better terms with customers and suppliers would do the job."
      />
    </ToolPage>
  );
}
