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
import { earnOut } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/earn-out-calculator";
const SLUG = "earn-out-calculator";
const NAME = "Earn-Out Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, earnOut in toolMath.ts):
     payout = 0 at or below the threshold, the maximum at or above the target, a straight line between
     expected payout = sum of probability x payout over three cases
     value today = expected payout / (1 + discount rate)^years to payment */

const FAQ: ToolFaq[] = [
  {
    question: "What is an earn-out?",
    answer:
      "Part of the price of a business that is paid after closing, and only if the business reaches agreed results under its new owner. The sale agreement sets the measure, the period, the threshold and the maximum.",
  },
  {
    question: "How do you value an earn-out?",
    answer:
      "Work out the payout at each result you think is possible, weight each by its probability, and discount the total back to today. In the example a US$2.0M earn-out has an expected payout of US$1.0M and is worth US$797,194 today at 12% over two years.",
  },
  {
    question: "What discount rate should a seller use?",
    answer:
      "A rate that reflects the wait and the chance that the buyer does not pay. The earn-out is an unsecured claim on the buyer unless the agreement says otherwise, so the rate should reflect the buyer's credit as well as the wait. The risk of missing the target belongs in the probabilities. The rate is your own input here.",
  },
  {
    question: "Is an earn-out on revenue or on EBITDA better for the seller?",
    answer:
      "Revenue is not affected by the buyer's cost and overhead decisions, so there is less to argue about. It can still move with pricing, with how sales are booked across the buyer's group and with revenue recognition policy. Whichever measure is used, the agreement should define how it is calculated.",
  },
  {
    question: "What does this calculator leave out?",
    answer:
      "Tax, escrows, interest on late payment, several earn-out periods and payouts that step up in tiers. It uses three cases, where a full valuation would use a range of outcomes.",
  },
];

export default function EarnOutCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ upfront: 8000000, max: 2000000, threshold: 1600000, target: 2000000, low: 1500000, base: 1800000, high: 2100000, pLow: 25, pHigh: 25, years: 2, rate: 12 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const pBase = 100 - v.pLow - v.pHigh;
  const r = earnOut({
    upfront: v.upfront,
    max: v.max,
    threshold: v.threshold,
    target: v.target,
    cases: [
      { result: v.low, prob: v.pLow },
      { result: v.base, prob: Math.max(0, pBase) },
      { result: v.high, prob: v.pHigh },
    ],
    years: v.years,
    rate: v.rate,
  });
  const problem =
    v.max <= 0
      ? "Enter the maximum earn-out."
      : v.target <= v.threshold
        ? "The target has to be above the threshold."
        : pBase < 0
          ? "The low and high probabilities add up to more than 100%."
          : null;
  const labels = ["Low case", "Middle case", "High case"];
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Earn-Out Calculator: What Is My Earn-Out Worth? | Zenith"
      description="Value an earn-out on a business sale: the payout at three results, the probability-weighted payout, its value today and the deal value against the headline price."
      eyebrow="Free tool / M&A"
      h1="Earn-out calculator for business sellers"
      intro="Enter the cash at closing, the earn-out terms and three results you think are possible. The calculator returns the payout in each case, the expected payout and what the earn-out is worth today."
      answer="An earn-out is worth its expected payout, discounted for the wait and for the risk that the buyer does not pay. On a sale with US$8.0M at closing and up to US$2.0M on year-two EBITDA, a 25% chance of nothing, 50% of US$1.0M and 25% of US$2.0M gives an expected US$1.0M, worth US$797,194 today at 12%. The US$10.0M headline is worth US$8,797,194."
      meta={["11 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my earn-out worth?">
        <div className="t-fields">
          <NumField label="Cash at closing" prefix="US$" step={250000} value={v.upfront} onChange={set("upfront")} />
          <NumField label="Maximum earn-out" prefix="US$" step={100000} value={v.max} onChange={set("max")} />
          <NumField label="Threshold" prefix="US$" step={50000} value={v.threshold} onChange={set("threshold")} note="Result at or below which nothing is paid." />
          <NumField label="Target" prefix="US$" step={50000} value={v.target} onChange={set("target")} note="Result at which the maximum is paid." />
          <NumField label="Low case result" prefix="US$" step={50000} value={v.low} onChange={set("low")} note="EBITDA or revenue, whichever the earn-out is measured on." />
          <NumField label="Chance of the low case" suffix="%" step={5} value={v.pLow} onChange={set("pLow")} />
          <NumField label="Middle case result" prefix="US$" step={50000} value={v.base} onChange={set("base")} note={`Chance: ${Math.max(0, pBase)}%, the remainder.`} />
          <NumField label="High case result" prefix="US$" step={50000} value={v.high} onChange={set("high")} />
          <NumField label="Chance of the high case" suffix="%" step={5} value={v.pHigh} onChange={set("pHigh")} />
          <NumField label="Years until it is paid" suffix="years" step={0.5} value={v.years} onChange={set("years")} />
          <NumField label="Discount rate" suffix="%" step={0.5} value={v.rate} onChange={set("rate")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">The earn-out is worth today</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.pv)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {pct(r.pvPctOfMax)} of the {money(v.max)} maximum, at {pct(v.rate, 1)} over {v.years} {v.years === 1 ? "year" : "years"}. Before tax.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `The expected payout is ${usd(r.expected)}`,
                    text: `That is each case's payout weighted by its chance. The earn-out pays its maximum only at a result of ${usd(v.target)} or more.`,
                  },
                  {
                    title: `The deal is worth ${usd(r.valueToday)} today`,
                    text: `${usd(v.upfront)} at closing plus the earn-out's value today. That is ${pct(r.valuePct)} of the ${money(r.headline)} headline price.`,
                  },
                  {
                    title: `${pct(r.earnOutPct)} of the headline price is deferred`,
                    text: `You collect it only if the business performs under the buyer, and only if the buyer can pay in ${v.years} ${v.years === 1 ? "year" : "years"}.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Case</th>
                      <th className="num">Result</th>
                      <th className="num">Chance</th>
                      <th className="num">Payout</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.cases.map((c, i) => (
                      <tr key={i}>
                        <td>{labels[i]}</td>
                        <td className="num">{money(c.result)}</td>
                        <td className="num">{pct(c.prob, 0)}</td>
                        <td className="num">{usd(c.payout)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this earn-out reviewed by a Zenith partner before you sign the offer." />
          <IndicativeFine kind="advice">The payout rises in a straight line between the threshold and the target, and is paid in one amount.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A value today for the part of a sale price that depends on results after closing."
        who="Owners who have received an offer with an earn-out and want to compare it with an all-cash offer."
        notFor="Seller notes, where the later payments are fixed. Use the seller financing calculator for those. It does not handle tiered or multi-year earn-outs."
      />

      <MethodBlock
        title="How the earn-out is valued"
        how={
          <>
            <p>
              The calculator works out what the earn-out pays at each of your three results. Below the threshold it
              pays nothing. At the target or above it pays the maximum. Between the two the payout rises in a straight
              line.
            </p>
            <p>
              It weights each payout by the chance you give that case and adds them up. That expected payout is then
              discounted at your rate for the years you wait.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Payout = maximum × (result − threshold) ÷ (target − threshold), between 0 and the maximum"}</span>
            <span className="f">{"Expected payout = sum of chance × payout"}</span>
            <span className="f">{"Value today = expected payout ÷ (1 + discount rate)^years"}</span>
            <span className="f">{"Deal value today = cash at closing + value today"}</span>
          </>
        }
        example={
          <>
            <p>
              A buyer offers US$10.0M for a business: US$8.0M at closing and up to US$2.0M on EBITDA in the second
              year. Nothing is paid at US$1.6M of EBITDA or less, and the full US$2.0M is paid if EBITDA reaches US$2.0M or more.
            </p>
            <p>
              The owner sees a 25% chance of US$1.5M, which pays nothing, a 50% chance of US$1.8M, which pays
              US$1,000,000, and a 25% chance of US$2.1M, which pays US$2,000,000. The expected payout is US$1,000,000.
            </p>
            <p>
              Discounted at 12% for two years that is US$797,194. The offer is worth US$8,797,194 today, 88.0% of the
              headline.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The probabilities are your own judgement, and the answer moves with them. Test a second set before you
              rely on one figure.
            </p>
            <p>
              After closing the buyer controls the business. Changes to pricing, costs or accounting can move the
              result the earn-out is measured on, and the calculator cannot price that. The protections in the sale
              agreement decide how much of it you carry.
            </p>
          </>
        }
      />

      <HowZenithHelps title="M&A at Zenith" to="/investment-banking/transaction-advisory" linkLabel="How M&A at Zenith works">
        <p>
          Zenith advises owners through a sale: valuation, buyer outreach and the structure of the price, including
          how much is paid at closing and what any earn-out is measured on.
        </p>
        <p className="t-mute">We act as adviser. Legal drafting of the earn-out sits with your lawyers.</p>
        <p>
          <Link className="t-link" to="/seller-financing-calculator">
            Next: price a seller note, where the later payments are fixed →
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
        title="Compare the earn-out offer with an all-cash price"
        body="Bring the offer letter and your forecast. We will tell you what the earn-out is worth and which terms to ask the buyer to change."
      />
    </ToolPage>
  );
}
