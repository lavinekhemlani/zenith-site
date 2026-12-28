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
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { cashConversionCycle } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/cash-conversion-cycle-calculator";
const SLUG = "cash-conversion-cycle-calculator";
const NAME = "Cash Conversion Cycle Calculator";

/* Figures: user input only. No outside benchmark is used.
   Maths (all in the browser), on a 365-day year:
     receivable days (DSO) = receivables / revenue x 365
     inventory days (DIO) = inventory / cost of sales x 365
     payable days (DPO) = payables / cost of sales x 365
     cash conversion cycle = DSO + DIO - DPO */

const d1 = (n: number) => `${n.toFixed(1)} days`;

const FAQ: ToolFaq[] = [
  {
    question: "What is the cash conversion cycle?",
    answer:
      "The cash conversion cycle is the number of days between paying suppliers and collecting from customers. It is receivable days plus inventory days, less payable days. A business with 60.8 receivable days, 45.6 inventory days and 31.9 payable days has a cycle of 74.5 days.",
  },
  {
    question: "How do you calculate the cash conversion cycle?",
    answer:
      "Divide receivables by revenue and multiply by 365 for receivable days. Divide inventory by cost of sales and multiply by 365 for inventory days. Do the same with payables for payable days. Add the first two and subtract the third.",
  },
  {
    question: "What is a good cash conversion cycle?",
    answer:
      "It varies widely by sector, so there is no single figure. A grocer is paid before it pays suppliers and can run a negative cycle. A manufacturer with long production runs cannot. Compare yourself with your own past quarters and with direct competitors that publish accounts.",
  },
  {
    question: "Can the cash conversion cycle be negative?",
    answer:
      "Yes. When payable days are longer than receivable and inventory days together, customers pay before suppliers are due. The business is then funded by its suppliers, and growth brings cash in.",
  },
  {
    question: "How much cash does one day free up?",
    answer:
      "One day of receivables is revenue divided by 365. One day of inventory or payables is cost of sales divided by 365. For a business with US$12M of revenue and US$8M of cost of sales, that is about US$33K and US$22K.",
  },
];

export default function CashConversionCycleCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ revenue: 12000000, cogs: 8000000, receivables: 2000000, inventory: 1000000, payables: 700000 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = cashConversionCycle(v);
  const problem = v.revenue <= 0 ? "Enter annual revenue above zero." : v.cogs <= 0 ? "Enter annual cost of sales above zero." : null;
  const longest = [
    { name: "Collecting from customers", days: r.dso },
    { name: "Holding inventory", days: r.dio },
  ].sort((a, b) => b.days - a.days)[0];
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Cash Conversion Cycle Calculator (DSO, DIO, DPO) | Zenith"
      description="Work out the cash conversion cycle from revenue, cost of sales, receivables, inventory and payables. See DSO, DIO, DPO and what one day is worth."
      eyebrow="Free tool / Office of the CFO"
      h1="Cash conversion cycle calculator for finance teams"
      intro="Enter revenue, cost of sales and three balances from your balance sheet. The calculator returns receivable days, inventory days and payable days, the cycle in days, and the cash one day frees."
      answer="The cash conversion cycle is receivable days plus inventory days, less payable days. A business with US$12M of revenue, US$8M of cost of sales, US$2.0M of receivables, US$1.0M of inventory and US$700K of payables has 60.8 receivable days, 45.6 inventory days and 31.9 payable days: a cycle of 74.5 days."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How long is your cash conversion cycle?">
        <div className="t-fields">
          <NumField label="Annual revenue" prefix="US$" step={100000} value={v.revenue} onChange={set("revenue")} />
          <NumField label="Annual cost of sales" prefix="US$" step={100000} value={v.cogs} onChange={set("cogs")} />
          <NumField label="Receivables" prefix="US$" step={50000} value={v.receivables} onChange={set("receivables")} note="Trade receivables on the balance sheet." />
          <NumField label="Inventory" prefix="US$" step={50000} value={v.inventory} onChange={set("inventory")} />
          <NumField label="Payables" prefix="US$" step={50000} value={v.payables} onChange={set("payables")} note="Trade payables on the balance sheet." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Cash conversion cycle</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{d1(r.cycle)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {r.cycle >= 0
                  ? `Cash is out of the business for ${d1(r.cycle)} between paying suppliers and collecting from customers. ${money(r.tiedUp)} is tied up.`
                  : "Customers pay before suppliers are due. Your suppliers fund the cycle."}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only. Year-end balances can sit above or below the yearly average.</strong>
              </p>
              <ResultRows
                rows={[
                  { title: `Receivable days (DSO): ${d1(r.dso)}`, text: `${money(v.receivables)} of receivables on ${money(v.revenue)} of revenue. One day is worth ${money(r.perReceivableDay)}.` },
                  { title: `Inventory days (DIO): ${d1(r.dio)}`, text: `${money(v.inventory)} of inventory on ${money(v.cogs)} of cost of sales. One day is worth ${money(r.perCostDay)}.` },
                  { title: `Payable days (DPO): ${d1(r.dpo)}`, text: `${money(v.payables)} of payables on ${money(v.cogs)} of cost of sales. One day is worth ${money(r.perCostDay)}.` },
                  { title: `Longest leg: ${longest.name.toLowerCase()}`, text: `${d1(longest.days)}, the longer of the two legs that tie up cash.` },
                ]}
              />
              <div style={{ maxWidth: 440 }}>
                <BarChart
                  title="The three legs of the cycle, in days."
                  format={(n) => n.toFixed(1)}
                  rows={[
                    { label: "Receivable days", value: r.dso },
                    { label: "Inventory days", value: r.dio },
                    { label: "Payable days (subtracted)", value: r.dpo },
                    { label: "Cash conversion cycle", value: Math.max(0, r.cycle), highlight: true },
                  ]}
                />
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this cycle reviewed by a Zenith partner." />
          <IndicativeFine>The days are worked out on a 365-day year from the balances you enter.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A measure of how long cash is out of the business, built from three balance sheet lines and split into its three legs."
        who="CFOs, controllers and finance teams in product, distribution and manufacturing businesses who report or manage working capital."
        notFor="Businesses with no inventory and payment upfront. Their cycle is close to zero or negative, and the measure tells them little."
      />

      <MethodBlock
        title="How the cycle is worked out"
        how={
          <>
            <p>
              The calculator divides each balance by the yearly flow that creates it and multiplies by 365. Receivables
              are set against revenue. Inventory and payables are set against cost of sales.
            </p>
            <p>
              The cycle is receivable days plus inventory days, less payable days. The value of one day is the yearly
              flow divided by 365.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Receivable days = receivables ÷ revenue × 365"}</span>
            <span className="f">{"Inventory days = inventory ÷ cost of sales × 365"}</span>
            <span className="f">{"Payable days = payables ÷ cost of sales × 365"}</span>
            <span className="f">{"Cash conversion cycle = receivable days + inventory days − payable days"}</span>
          </>
        }
        example={
          <>
            <p>
              A distributor has US$12M of revenue and US$8M of cost of sales. Receivables of US$2.0M are 60.8 days.
              Inventory of US$1.0M is 45.6 days. Payables of US$700K are 31.9 days.
            </p>
            <p>
              The cycle is 60.8 plus 45.6 less 31.9, which is 74.5 days, and US$2.3M is tied up. One receivable day is
              worth US$33K. One inventory or payable day is worth US$22K.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Balances on one date can mislead. A year end timed after a busy month overstates receivables, and one
              timed before a supplier run overstates payables. Use an average of month-end balances if you have them.
            </p>
            <p>
              Some analysts set payables against purchases, which differ from cost of sales when inventory is rising or
              falling. Keep to one method when you compare periods. If invoices carry VAT or sales tax and revenue does not,
              receivable days are overstated.
            </p>
          </>
        }
      />

      <HowZenithHelps title="The Office of the CFO at Zenith" to="/office-of-the-cfo/finance-operations-and-bookkeeping" linkLabel="How Finance Operations and Bookkeeping works">
        <p>
          Zenith's Office of the CFO runs the close, the receivables and payables ledgers and the cash forecast, so the
          days on this page are measured every month and managed.
        </p>
        <p className="t-mute">
          When the cycle needs funding, our credit placement team runs the lender process with lending partners. Zenith
          does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/working-capital-calculator">
            Next: turn the days into a working capital need →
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
        title="Shorten the cycle or fund it"
        body="Bring your balance sheet and ageing reports. We will tell you where the days can come down and which facility fits what is left."
      />
    </ToolPage>
  );
}
