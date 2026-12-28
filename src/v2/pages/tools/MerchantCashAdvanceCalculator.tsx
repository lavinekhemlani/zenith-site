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
  pct,
  usd,
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { merchantCashAdvance } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/merchant-cash-advance-calculator";
const SLUG = "merchant-cash-advance-calculator";
const NAME = "Merchant Cash Advance Cost Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, merchantCashAdvance in toolMath.ts):
     payback = advance x factor rate
     cash received = advance − upfront fee
     daily payment = average daily sales x holdback
     days to repay = payback / daily payment
     annual rate = the daily rate at which the daily payments are worth the cash received, x 365 (no compounding)
     simple rate = (payback − cash received) / cash received x 365 / days */

const FAQ: ToolFaq[] = [
  {
    question: "What is a factor rate?",
    answer:
      "A factor rate is the multiple of the advance you agree to pay back. A factor of 1.35 on a US$100,000 advance means US$135,000 is owed, whenever it is paid. It is a fixed charge in dollars. It says nothing about the cost per year until you know how long repayment takes.",
  },
  {
    question: "How do you turn a factor rate into an APR?",
    answer:
      "Work out how many days the payback takes at your daily sales and holdback. Then find the daily rate at which those payments are worth the cash you received, and multiply by 365. A 1.35 factor repaid at US$750 a day over 180 days, with US$98,000 received, is an annual rate of about 137%.",
  },
  {
    question: "Why is the APR so much higher than the factor rate suggests?",
    answer:
      "Two reasons. The charge is earned in months and an APR is stated per year. And you repay a little every day, so on average you hold only about half of the money over the period while paying the full charge.",
  },
  {
    question: "Does repaying faster save money?",
    answer:
      "On a standard advance, no. The payback amount is fixed, so stronger sales repay it sooner and push the annual rate up. Some funders offer a discount for early payoff. Ask for it in writing before you sign.",
  },
  {
    question: "What is a holdback?",
    answer:
      "The share of each day's card or bank receipts the funder takes until the payback amount is cleared. With a 15% holdback on US$5,000 of daily sales, US$750 leaves your account every day.",
  },
];

export default function MerchantCashAdvanceCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ advance: 100000, factor: 1.35, holdbackPct: 15, dailySales: 5000, feePct: 2 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = merchantCashAdvance(v);
  const problem =
    v.advance <= 0
      ? "Enter the advance amount."
      : v.factor < 1
        ? "A factor rate is at or above 1.00. Enter the figure from the offer, such as 1.35."
        : r.daily <= 0
          ? "Enter your average daily sales and the holdback."
          : r.days > 3650
            ? "At these sales the payback would take more than 10 years. Check the daily sales and the holdback."
            : null;
  const days = Math.ceil(r.days - 1e-9);
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Merchant Cash Advance Calculator: Factor Rate to APR | Zenith"
      description="Turn a merchant cash advance factor rate into an annual rate. Enter the advance, factor, holdback, daily sales and fees to see payback, days to repay and APR."
      eyebrow="Free tool / Credit"
      h1="Merchant cash advance cost calculator for owners"
      intro="Enter the advance, the factor rate, the holdback and your daily sales. The calculator returns the total payback, the days it takes to clear, and the cost as an annual rate you can set beside a loan."
      answer="The annual rate on a merchant cash advance depends on how fast you repay. A US$100,000 advance at a 1.35 factor means US$135,000 back. With a 15% holdback on US$5,000 of daily sales that takes 180 days. After a 2% fee the annual rate is about 137%."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is the APR on a merchant cash advance?">
        <div className="t-fields">
          <NumField label="Advance" prefix="US$" step={5000} value={v.advance} onChange={set("advance")} />
          <NumField label="Factor rate" step={0.01} value={v.factor} onChange={set("factor")} note="From the offer, such as 1.35." />
          <NumField label="Holdback" suffix="% of daily sales" step={1} value={v.holdbackPct} onChange={set("holdbackPct")} />
          <NumField label="Average daily sales" prefix="US$" step={250} value={v.dailySales} onChange={set("dailySales")} note="Averaged over all seven days of the week." />
          <NumField label="Upfront fee" suffix="% of advance" step={0.5} value={v.feePct} onChange={set("feePct")} note="Taken out of the advance before it reaches you." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Annual rate (APR, no compounding)</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.apr)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {usd(r.payback)} repaid over {days} days on {usd(r.received)} received.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Total payback: ${usd(r.payback)}`,
                    text: `${usd(v.advance)} times a factor rate of ${v.factor.toFixed(2)}. The ${usd(r.payback - v.advance)} charge is fixed. Stronger sales repay it sooner and do not reduce it.`,
                  },
                  {
                    title: `${days} days to repay`,
                    text: `${pct(v.holdbackPct, 0)} of ${usd(v.dailySales)} in daily sales is ${usd(r.daily)} a day.`,
                  },
                  {
                    title: `Cost: ${r.centsPerDollar.toFixed(1)} cents for each dollar received`,
                    text: `${usd(r.cost)} in all: the ${usd(r.payback - v.advance)} charge plus a ${usd(r.fee)} fee, on ${usd(r.received)} that reached your account.`,
                  },
                  {
                    title: `Simple annual rate: ${pct(r.simplePct)}`,
                    text: `This divides the cost by the cash received and scales ${days} days to a year. It understates the rate, because you repay every day and on average hold about half of the money.`,
                  },
                ]}
              />
            </>
          )}
          <BookStep slug={SLUG} line="Get this advance reviewed by a Zenith partner before you sign, and see what a loan would cost instead." />
          <IndicativeFine>Sales are assumed to arrive evenly every day until the payback is cleared.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A translation of a merchant cash advance offer, which is quoted as a factor rate, into days to repay and an annual rate that can be compared with a loan."
        who="Owners of restaurants, shops and other card-based businesses who have an advance offer in hand or are already repaying one."
        notFor="Advances repaid in fixed weekly amounts not tied to sales. Enter those as a loan in the loan repayment calculator. Also loans and credit lines that are quoted with an interest rate."
      />

      <MethodBlock
        title="How the cost of an advance is worked out"
        how={
          <>
            <p>
              The calculator multiplies the advance by the factor rate to get the payback. It takes the upfront fee off
              the advance to get the cash that reaches you.
            </p>
            <p>
              The holdback times your average daily sales is the daily payment, and the payback divided by that is the
              days to repay. The annual rate is the daily rate at which that stream of payments is worth the cash you
              received, times 365.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Payback = advance × factor rate"}</span>
            <span className="f">{"Days to repay = payback ÷ (daily sales × holdback)"}</span>
            <span className="f">{"Cash received = daily payment × (1 − (1 + daily rate)^−days) ÷ daily rate"}</span>
            <span className="f">{"Annual rate = daily rate × 365"}</span>
          </>
        }
        example={
          <>
            <p>
              A restaurant is offered US$100,000 at a factor rate of 1.35, so it owes US$135,000. A 2% fee is taken off
              first and US$98,000 arrives. The cost is US$37,000.
            </p>
            <p>
              Sales average US$5,000 a day and the holdback is 15%, so US$750 a day goes to the funder for 180 days. The
              daily rate that prices 180 payments of US$750 at US$98,000 is 0.3755%. Times 365, the annual rate is
              137.1%. The simple method gives 76.6%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Real sales are uneven. A slow month stretches the repayment and lowers the annual rate, while the dollars
              paid stay the same. The calculator uses one average for every day.
            </p>
            <p>
              The annual rate here is the daily rate times 365, with no compounding. Compounded daily it would be
              higher. An advance is usually written as a purchase of future sales, so the offer may not show an annual rate
              at all.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges credit facilities for established businesses: revolving lines, asset-based facilities and
          term loans from banks, private credit funds and family offices. Set the annual rate above beside the rate on
          any of those before you sign.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. Zenith does not lend its own money and does not offer
          merchant cash advances.
        </p>
        <p>
          <Link className="t-link" to="/business-loan-repayment-calculator">
            Next: see what the same money costs as a loan →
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
        title="See what a lender would offer instead"
        body="Bring the advance offer and your last 12 months of sales. We will tell you whether a line or a term loan is within reach."
      />
    </ToolPage>
  );
}
