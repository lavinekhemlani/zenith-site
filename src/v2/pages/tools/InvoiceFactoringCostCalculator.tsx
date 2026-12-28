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
import { factoringCost } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/invoice-factoring-cost-calculator";
const SLUG = "invoice-factoring-cost-calculator";
const NAME = "Invoice Factoring Cost Calculator";

/* Figures: user input only. No outside fee or rate is used; the fees in the form are example inputs the visitor replaces.
   Maths (all in the browser):
     periodic fee = invoice x fee % x (days / 30), or x every started 30 days when the factor charges in blocks
     total fees = periodic fee + invoice x flat fee %
     cash advanced = invoice x advance rate
     annual rate, simple = total fees / cash advanced x 365 / days
     annual rate, compounded = (1 + total fees / cash advanced)^(365 / days) - 1 */

type Basis = "daily" | "block";
const BASIS: { value: Basis; label: string }[] = [
  { value: "daily", label: "Charged by the day" },
  { value: "block", label: "Charged per started 30 days" },
];

const FAQ: ToolFaq[] = [
  {
    question: "How much does invoice factoring cost?",
    answer:
      "It depends on the fee, how long your customer takes to pay and how much is advanced. On a US$100,000 invoice with 85% advanced, a fee of 2% per 30 days and a 0.5% flat fee, paid in 45 days, the fees are US$3,500. That is 3.5% of the invoice and an annual rate of about 33% on the cash advanced.",
  },
  {
    question: "Why is the annual rate so much higher than the fee?",
    answer:
      "For two reasons. The fee is charged on the full invoice, but you receive only the advance. And the fee covers weeks, so a year holds many such periods. A fee of 3.5% of the invoice for 45 days on an 85% advance is 4.1% of the cash, about eight times a year.",
  },
  {
    question: "What is the difference between factoring and invoice finance?",
    answer:
      "Invoice finance is the wider term for borrowing against unpaid invoices. In factoring, the funder buys the invoices and collects from your customers. In invoice discounting, you keep collecting and customers may not know. The cost works the same way in this calculator.",
  },
  {
    question: "What does charged per started 30 days mean?",
    answer:
      "Some factors charge the full periodic fee as soon as a new 30-day period starts. An invoice paid on day 45 is then charged for 60 days. In the example on this page, that raises the fees from US$3,500 to US$4,500 and the annual rate from about 33% to about 43%.",
  },
  {
    question: "Is factoring cheaper than a credit line?",
    answer:
      "It depends on the two rates. Work out the annual rate here and set it against the rate on the credit line you have been offered. Factoring is sized on your invoices, so the amount grows with sales.",
  },
];

export default function InvoiceFactoringCostCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ invoice: 100000, advancePct: 85, feePct: 2, days: 45, flatPct: 0.5 });
  const [basis, setBasis] = useState<Basis>("daily");
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = factoringCost({ ...v, basis });
  const problem =
    v.invoice <= 0
      ? "Enter the invoice amount."
      : v.advancePct <= 0 || v.advancePct > 100
        ? "Enter an advance rate between 1% and 100%."
        : v.days <= 0
          ? "Enter the days until your customer pays."
          : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Invoice Factoring Cost Calculator: Annual Rate | Zenith"
      description="Turn factoring and invoice finance fees into an annual rate. Enter the invoice, advance rate, fee and days to payment. Runs in your browser."
      eyebrow="Free tool / Credit"
      h1="Invoice factoring cost calculator for business owners"
      intro="Enter the invoice, the advance rate, the fees and how long your customer takes to pay. The calculator returns the fees in dollars, the annual rate you are paying on the cash you receive, and what changes if the factor charges in 30-day blocks."
      answer="The cost of factoring is the fees divided by the cash advanced, scaled to a year. On a US$100,000 invoice with 85% advanced, a fee of 2% per 30 days and a 0.5% flat fee, paid in 45 days, the fees are US$3,500. That is an annual rate of about 33% on the US$85,000 received."
      meta={["6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What does factoring an invoice cost?">
        <div className="t-fields">
          <NumField label="Invoice amount" prefix="US$" step={5000} value={v.invoice} onChange={set("invoice")} />
          <NumField label="Advance rate" suffix="%" step={1} value={v.advancePct} onChange={set("advancePct")} note="Share of the invoice paid to you upfront." />
          <NumField label="Fee per 30 days" suffix="% of invoice" step={0.1} value={v.feePct} onChange={set("feePct")} />
          <NumField label="Days until your customer pays" suffix="days" step={1} value={v.days} onChange={set("days")} />
          <NumField label="Flat fees" suffix="% of invoice" step={0.1} value={v.flatPct} onChange={set("flatPct")} note="Service, set-up or processing fees." />
        </div>
        <div style={{ marginTop: 24 }}>
          <Chips
            label="How the fee is charged"
            value={basis}
            options={BASIS}
            onChange={(b) => {
              setTouched(true);
              setBasis(b);
            }}
          />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Annual rate on the cash advanced</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.apr)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {usd(r.fees)} of fees to use {usd(r.advanced)} for {v.days} days.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  { title: `Total fees: ${usd(r.fees)}`, text: `${pct(r.feePctOfInvoice, 2)} of the invoice. The periodic fee is charged for ${r.periods.toFixed(basis === "block" ? 0 : 2)} periods of 30 days.` },
                  { title: `You keep ${usd(r.net)} of ${usd(v.invoice)}`, text: `${usd(r.advanced)} upfront, and the rest less fees when your customer pays.` },
                  { title: `Compounded annual rate: ${pct(r.compounded)}`, text: "The same cost if you factored one invoice after another all year and the fees compounded." },
                ]}
              />
            </>
          )}
          <BookStep slug={SLUG} line="Get this cost compared with a receivables facility for your business." />
          <IndicativeFine>Factors also charge for late payment, minimum volumes and early exit. Those are not included.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A conversion of factoring fees into the annual rate you pay on the cash you receive, so the offer can be set beside a loan or a credit line."
        who="Owners and finance leads who sell to businesses on credit terms and have a factoring or invoice finance offer in hand."
        notFor="Businesses paid at the point of sale, and merchant cash advances repaid from card takings. Those are priced another way."
      />

      <MethodBlock
        title="How the cost is worked out"
        how={
          <>
            <p>
              The calculator works out the periodic fee for the days your customer takes to pay, by the day or in
              30-day blocks, and adds any flat fee. Both are charged on the full invoice.
            </p>
            <p>
              It divides the fees by the cash you receive upfront, which is the invoice times the advance rate, and
              scales that to a year. The simple rate multiplies by the number of periods in a year. The compounded rate
              assumes you factor one invoice after another and the cost compounds.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Total fees = invoice × fee × (days ÷ 30) + invoice × flat fees"}</span>
            <span className="f">{"Cash advanced = invoice × advance rate"}</span>
            <span className="f">{"Annual rate = total fees ÷ cash advanced × 365 ÷ days"}</span>
            <span className="f">{"Compounded rate = (1 + total fees ÷ cash advanced)^(365 ÷ days) − 1"}</span>
          </>
        }
        example={
          <>
            <p>
              A US$100,000 invoice, 85% advanced, a fee of 2% per 30 days charged by the day, a 0.5% flat fee, paid in
              45 days. The periodic fee is 3% of the invoice, US$3,000. The flat fee is US$500. Total fees are US$3,500.
            </p>
            <p>
              US$3,500 on US$85,000 advanced is 4.12% for 45 days. Over a year that is 33.4%, or 38.7% compounded. If
              the factor charges per started 30 days, the fees are US$4,500 and the annual rate is 42.9%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The calculator prices one invoice. A real facility has minimum volumes, concentration limits per customer,
              and charges for late payment and early exit. Read the fee schedule, and add any fee that applies to you to
              the flat fees.
            </p>
            <p>
              The annual rate treats the advance as outstanding until your customer pays. If the factor releases the
              rest of the invoice late, your real cost is higher. The fee may also pay for collections and, in non-recourse
              factoring, cover against a customer not paying. A loan includes neither.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges credit facilities and runs the lender process for founders, sponsors and owners: the lender
          pack, a shortlist across banks, asset-based lenders, private credit funds and family offices, one timeline,
          and a line-by-line comparison of term sheets.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/borrowing-base-calculator">
            Next: see what a receivables facility would let you draw →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="No outside figures are used. The fees, advance rate and days are yours, and the formulas are set out under Method."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Set the factoring offer beside the alternatives"
        body="Bring the offer and your receivables ageing. We will tell you which receivables lenders would compete for it, and if the offer in hand is a fair one, we will say so."
      />
    </ToolPage>
  );
}
