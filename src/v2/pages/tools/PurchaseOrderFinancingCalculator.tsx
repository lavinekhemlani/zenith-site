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
import { purchaseOrderFinance } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/purchase-order-financing-calculator";
const SLUG = "purchase-order-financing-calculator";
const NAME = "Purchase Order Financing Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, purchaseOrderFinance in toolMath.ts):
     funded = supplier cost x share funded
     blocks = days to payment / 30, rounded up
     fees = funded x fee per 30 days x blocks
     margin after financing = order value − supplier cost − fees
     annual rate = fees / funded x 365 / days (simple, no compounding) */

const FAQ: ToolFaq[] = [
  {
    question: "How does purchase order financing work?",
    answer:
      "A funder pays your supplier for the goods a customer has ordered. The goods ship, you invoice the customer, and the customer's payment repays the funder. You receive what is left after the funder's fees.",
  },
  {
    question: "How are purchase order financing fees charged?",
    answer:
      "This calculator uses a percentage of the amount funded for each 30 days, or part of 30 days, until the customer pays. At 3% per 30 days, US$350,000 outstanding for 75 days is three blocks and costs US$31,500.",
  },
  {
    question: "What is the annual rate on purchase order financing?",
    answer:
      "Divide the fees by the amount funded and scale the result to a year. US$31,500 on US$350,000 is 9% for 75 days, which is 43.8% a year. Compare that figure with a credit line or a term loan.",
  },
  {
    question: "What margin does an order need to carry the fees?",
    answer:
      "Enough that the fees leave a profit you would still take the order for. In the example a 30.0% gross margin becomes 23.7% after fees. On a US$500,000 order with a 10% margin, fees at the same rate would be US$40,500 of a US$50,000 margin.",
  },
  {
    question: "What happens if the customer pays late?",
    answer:
      "The fees keep running. In the example a fourth 30-day block starts on day 91 and adds US$10,500, which brings the total to US$42,000 and the margin down to 21.6%.",
  },
];

export default function PurchaseOrderFinancingCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ order: 500000, cost: 350000, fundedPct: 100, feePct: 3, days: 75 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = purchaseOrderFinance({ ...v, fundedPct: Math.min(100, v.fundedPct) });
  const problem =
    v.order <= 0 ? "Enter the value of the customer's order." : v.cost <= 0 ? "Enter what the supplier charges for the goods." : v.days <= 0 ? "Enter the days until the customer pays." : null;
  const loss = r.marginAfter < 0;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Purchase Order Financing Calculator: Fees and Rate | Zenith"
      description="Work out what purchase order financing costs on one order: fees per 30 days, the margin left after financing, the annual rate and the cost of a late-paying customer."
      eyebrow="Free tool / Credit"
      h1="Purchase order financing calculator for importers"
      intro="Enter the order value, the supplier cost, the fee and the days until your customer pays. The calculator returns the fees, the margin you keep and the fees as an annual rate."
      answer="Purchase order financing is priced as a fee on the amount funded for every 30 days it is outstanding. On a US$500,000 order with US$350,000 of supplier cost, 3% per 30 days over 75 days costs US$31,500. The margin falls from US$150,000 to US$118,500, and the fees equal 43.8% a year."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What does purchase order financing cost on one order?">
        <div className="t-fields">
          <NumField label="Order value" prefix="US$" step={10000} value={v.order} onChange={set("order")} note="What your customer will pay." />
          <NumField label="Supplier cost" prefix="US$" step={10000} value={v.cost} onChange={set("cost")} note="What you pay for the goods." />
          <NumField label="Share of supplier cost funded" suffix="%" step={5} value={v.fundedPct} onChange={set("fundedPct")} />
          <NumField label="Fee per 30 days" suffix="%" step={0.25} value={v.feePct} onChange={set("feePct")} note="Charged on the amount funded." />
          <NumField label="Days until the customer pays" suffix="days" step={5} value={v.days} onChange={set("days")} note="From the day the supplier is paid." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Financing fees on this order</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.fees)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {r.blocks} {r.blocks === 1 ? "block" : "blocks"} of 30 days at {pct(v.feePct, 2)} on {usd(r.funded)} funded.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: loss ? `The fees turn a ${usd(r.margin)} margin into a loss of ${usd(-r.marginAfter)}` : `Margin falls from ${usd(r.margin)} to ${usd(r.marginAfter)}`,
                    text: `${pct(r.marginPct)} of the order before financing and ${pct(r.marginAfterPct)} after. The fees take ${pct(r.feeShareOfMargin)} of the gross margin.`,
                  },
                  {
                    title: `The fees equal ${pct(r.apr)} a year`,
                    text: `${usd(r.fees)} on ${usd(r.funded)} for ${Math.round(v.days)} days, scaled to 365 days with no compounding.`,
                  },
                  {
                    title: `Another 30-day block starts on day ${r.nextBlockDay}`,
                    text: `If the customer pays ${r.nextBlockDay - Math.round(v.days)} days later than planned, the fees rise by ${usd(r.perBlock)}.`,
                  },
                  {
                    title: r.ownCash > 0 ? `You pay ${usd(r.ownCash)} of the supplier cost yourself` : "The funder pays the supplier in full",
                    text: r.ownCash > 0 ? `The funder covers ${usd(r.funded)} of the ${usd(v.cost)} the supplier charges.` : "You put in no cash for the goods on this order.",
                  },
                ]}
              />
            </>
          )}
          <BookStep slug={SLUG} line="Get this order's financing reviewed by a Zenith partner before you accept the purchase order." />
          <IndicativeFine>The fee is charged for each 30 days or part of 30 days, and other charges are left out.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The cost of having a funder pay your supplier on one confirmed order, shown in dollars, as a share of your margin and as an annual rate."
        who="Importers, distributors and resellers who have a purchase order from a business customer and not enough cash to pay the supplier."
        notFor="Service businesses and companies that make the goods themselves: this product pays a supplier for finished goods. If you have already shipped and invoiced, use the invoice factoring calculator."
      />

      <MethodBlock
        title="How the cost of the order is worked out"
        how={
          <>
            <p>
              The calculator takes the share of the supplier cost that the funder pays and charges the fee on it for
              each 30 days until your customer pays. Part of a block counts as a whole one.
            </p>
            <p>
              It subtracts the fees from the gross margin on the order, then turns the fees into a simple annual rate
              so you can set them against other credit.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Blocks = days until the customer pays ÷ 30, rounded up"}</span>
            <span className="f">{"Fees = supplier cost × share funded × fee per 30 days × blocks"}</span>
            <span className="f">{"Margin after financing = order value − supplier cost − fees"}</span>
            <span className="f">{"Annual rate = fees ÷ amount funded × 365 ÷ days"}</span>
          </>
        }
        example={
          <>
            <p>
              An importer wins a US$500,000 order. The factory wants US$350,000 before it ships. A funder pays the
              factory in full and charges 3% per 30 days.
            </p>
            <p>
              The goods take 45 days to arrive and the customer pays 30 days after delivery, 75 days in all. That is
              three blocks: 3 × 3% × US$350,000 = US$31,500.
            </p>
            <p>
              The importer's margin is US$150,000 before financing and US$118,500 after, 23.7% of the order. As an
              annual rate the fees are US$31,500 ÷ US$350,000 × 365 ÷ 75 = 43.8%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Funders price in different ways. Some charge by the day or in 10-day or 15-day blocks after the first
              month, and some add a set-up fee, a wire fee or the cost of a letter of credit. Enter the terms from your
              own offer.
            </p>
            <p>
              The annual rate is simple and does not compound. The calculator also assumes the customer pays the
              invoice in full. A dispute, a short payment or a cancelled order changes the result.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith helps trading businesses replace order-by-order funding with a standing facility where the volume
          supports it: a credit line on receivables and inventory, or trade finance from a bank or a private credit
          fund.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/borrowing-base-calculator">
            Next: see what a line on receivables and inventory would let you draw →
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
        title="Find out whether a standing facility would cost less"
        body="Bring your order book, your supplier terms and last year's accounts. We will tell you what kind of facility your volume supports."
      />
    </ToolPage>
  );
}
