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
import { revenueBasedFinancing } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/revenue-based-financing-calculator";
const SLUG = "revenue-based-financing-calculator";
const NAME = "Revenue-Based Financing Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, revenueBasedFinancing in toolMath.ts):
     total to repay = amount x repayment cap
     payment in a month = that month's revenue x revenue share, until the total is repaid
     revenue grows by the monthly growth rate from month 2
     annual rate = the monthly rate at which the payments are worth the amount, x 12 (no compounding) */

const FAQ: ToolFaq[] = [
  {
    question: "How does revenue-based financing work?",
    answer:
      "A funder advances a sum and takes a fixed share of your monthly revenue until it has been paid a set multiple of that sum, called the repayment cap. There is no fixed payment, and often no fixed term. Payments rise and fall with revenue.",
  },
  {
    question: "What does revenue-based financing cost?",
    answer:
      "The cost in dollars is the amount times the cap, less the amount. US$500,000 at a 1.40x cap costs US$200,000. The cost as an annual rate depends on how fast you repay. Repaid over 19 months it is about 42% a year.",
  },
  {
    question: "How long does it take to repay?",
    answer:
      "Divide the total owed by your monthly payment, allowing for growth. With US$700,000 to repay, an 8% share and US$400,000 of monthly revenue growing 2% a month, payments start at US$32,000 and the balance clears in month 19.",
  },
  {
    question: "Does faster growth make it cheaper?",
    answer:
      "No. The total you repay is fixed by the cap, so faster growth repays the same dollars sooner and the annual rate goes up. In the example, 2% monthly growth gives 19 months and 42.2%. With no growth it takes 22 months at 37.9%.",
  },
  {
    question: "How is it different from a term loan?",
    answer:
      "A term loan has a rate, a fixed payment and usually covenants and security. Revenue-based financing has a fixed total cost and a payment that moves with sales, which gives more room in a weak month. Put both on the same annual rate before you choose.",
  },
];

export default function RevenueBasedFinancingCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ amount: 500000, cap: 1.4, sharePct: 8, revenue: 400000, growthPct: 2 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = revenueBasedFinancing(v);
  const flat = revenueBasedFinancing({ ...v, growthPct: 0 });
  const problem =
    v.amount <= 0
      ? "Enter the amount of funding."
      : v.cap < 1
        ? "A repayment cap is at or above 1.00x. Enter the figure from the offer, such as 1.40."
        : v.revenue <= 0 || v.sharePct <= 0
          ? "Enter your monthly revenue and the share that goes to the funder."
          : !Number.isFinite(r.months)
            ? "At this revenue and share the total would take more than 20 years to repay. Check the figures."
            : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Revenue-Based Financing Calculator: Cost and Payback | Zenith"
      description="Work out what revenue-based financing costs: months to repay from your revenue share and growth, the total cost under the cap, and the annual rate."
      eyebrow="Free tool / Credit"
      h1="Revenue-based financing calculator for founders"
      intro="Enter the amount, the repayment cap, the revenue share and your monthly revenue. The calculator returns the months it takes to repay, the total cost, and the cost as an annual rate."
      answer="Revenue-based financing costs the amount times the repayment cap, paid as a share of monthly revenue. US$500,000 at a 1.40x cap is US$700,000 to repay. At 8% of US$400,000 in monthly revenue growing 2% a month, that takes 19 months, an annual rate of about 42%."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What does revenue-based financing cost?">
        <div className="t-fields">
          <NumField label="Amount of funding" prefix="US$" step={25000} value={v.amount} onChange={set("amount")} />
          <NumField label="Repayment cap" suffix="x" step={0.05} value={v.cap} onChange={set("cap")} note="Total repaid as a multiple of the amount." />
          <NumField label="Revenue share" suffix="% of revenue" step={0.5} value={v.sharePct} onChange={set("sharePct")} />
          <NumField label="Monthly revenue now" prefix="US$" step={10000} value={v.revenue} onChange={set("revenue")} />
          <NumField label="Revenue growth" suffix="% a month" step={0.5} min={-50} value={v.growthPct} onChange={set("growthPct")} note="Enter 0 for flat revenue." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Time to repay</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{r.months} months</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {money(r.total)} repaid on {money(v.amount)}, an annual rate of {pct(r.apr)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Total cost: ${usd(r.cost)}`,
                    text: `A cap of ${v.cap.toFixed(2)}x on ${money(v.amount)}. The cost is fixed in dollars. How fast you repay sets the annual rate.`,
                  },
                  {
                    title: `Annual rate: ${pct(r.apr)}`,
                    text: `The monthly rate at which your ${r.months} payments are worth ${money(v.amount)} today, times 12.`,
                  },
                  {
                    title: `Payments start at ${usd(r.firstPayment)} a month`,
                    text:
                      v.growthPct !== 0
                        ? `${pct(v.sharePct, 1)} of ${money(v.revenue)} in revenue, moving ${pct(v.growthPct, 1)} a month with sales. The last payment is ${usd(r.lastPayment)}.`
                        : `${pct(v.sharePct, 1)} of ${money(v.revenue)} in revenue. The last payment is ${usd(r.lastPayment)}.`,
                  },
                  ...(v.growthPct > 0 && Number.isFinite(flat.months)
                    ? [
                        {
                          title: `With no growth: ${flat.months} months at ${pct(flat.apr)}`,
                          text: "Slower revenue stretches the repayment and lowers the annual rate. The dollars you pay stay the same.",
                        },
                      ]
                    : []),
                ]}
              />
            </>
          )}
          <BookStep slug={SLUG} line="Get this offer reviewed by a Zenith partner, and see what a term loan would cost against it." />
          <IndicativeFine>Revenue is assumed to grow at the same rate every month.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A translation of a revenue-based financing offer, quoted as a cap and a revenue share, into months to repay and an annual rate."
        who="Founders of software, e-commerce and other recurring-revenue companies who are weighing a revenue share against a loan or an equity round."
        notFor="Companies with no revenue yet, since there is nothing to share. Also advances repaid from daily card sales. Use the merchant cash advance calculator for those."
      />

      <MethodBlock
        title="How the cost of a revenue share is worked out"
        how={
          <>
            <p>
              The calculator multiplies the amount by the cap to get the total you repay. Each month it takes the
              revenue share from that month's revenue, then grows revenue by the rate you enter.
            </p>
            <p>
              It stops in the month the total is reached and trims the last payment to fit. The annual rate is the
              monthly rate at which that run of payments is worth the amount you received, times 12.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Total to repay = amount × repayment cap"}</span>
            <span className="f">{"Payment in month n = revenue in month n × revenue share"}</span>
            <span className="f">{"Revenue in month n = revenue now × (1 + monthly growth)^(n − 1)"}</span>
            <span className="f">{"Annual rate = monthly rate of the payments × 12"}</span>
          </>
        }
        example={
          <>
            <p>
              A software company takes US$500,000 at a 1.40x cap, so it repays US$700,000 and the cost is US$200,000. It
              pays 8% of revenue. Revenue is US$400,000 a month, which makes the first payment US$32,000.
            </p>
            <p>
              Revenue grows 2% a month. After 18 payments the company has repaid US$685,194, and month 19 clears the
              last US$14,806. The monthly rate that prices those 19 payments at US$500,000 is 3.52%, an annual rate of
              42.2%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Growth is never this even. A flat quarter pushes the end date out, and a strong one pulls it in. Some
              agreements also set a latest date by which the cap must be paid in full, which the calculator does not
              model.
            </p>
            <p>
              The annual rate is the monthly rate times 12, with no compounding. Upfront fees and any warrants are left
              out. If your offer has them, the true cost is higher than shown.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges credit for growing companies and runs the lender process: the lender pack, a shortlist across
          banks, private credit funds and family offices, one timeline, and a comparison of every offer on the same
          annual rate.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/cash-runway-calculator">
            Next: see what the payments do to your runway →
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
        title="Put the offer beside a loan before you sign"
        body="Bring the offer and your last 12 months of revenue. We will tell you whether a term loan or a line is within reach and what it would cost."
      />
    </ToolPage>
  );
}
