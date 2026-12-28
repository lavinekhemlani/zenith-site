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
import { rollRates } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/roll-rate-calculator";
const SLUG = "roll-rate-calculator";
const NAME = "Roll Rate Calculator";

/* Figures: user input only. No outside benchmark is used.
   Maths (all in the browser, rollRates in toolMath.ts):
     roll rate = this month's balance in a bucket / last month's balance one bucket earlier
     flow to over 90 days from a bucket = the product of the roll rates from that bucket onward
     amount = this month's balance in the bucket x its flow */

const STEPS = ["Current to 1-30", "1-30 to 31-60", "31-60 to 61-90", "61-90 to over 90"];
const STEP_LONG = ["current to 1 to 30 days late", "1 to 30 days late to 31 to 60", "31 to 60 days late to 61 to 90", "61 to 90 days late to over 90"];
const FROM = ["current loans", "loans 1 to 30 days late", "loans 31 to 60 days late", "loans 61 to 90 days late"];

const FAQ: ToolFaq[] = [
  {
    question: "What is a roll rate?",
    answer:
      "The share of the balance in one delinquency bucket that has moved to the next bucket a month later. In the example 30% of the 1 to 30 day balance moved on.",
  },
  {
    question: "How do you calculate roll rates?",
    answer:
      "Take this month's balance in a bucket and divide it by last month's balance in the bucket before it. Do the same for each step, from current loans to loans over 90 days late.",
  },
  {
    question: "How do roll rates give a loss forecast?",
    answer:
      "Multiply the rates along the chain. In the example 5% × 30% × 40% × 60% is 0.36%, the share of current loans expected to pass 90 days late if the rates hold. Multiply by the share lost on default to get a loss after recoveries. This covers loans on the book today over the next four months. Loans that stay current can still roll in later months.",
  },
  {
    question: "Can a roll rate be above 100%?",
    answer:
      "On this method, yes. The balance in a bucket can include loans that did not come from the bucket before it, such as a loan that made a partial payment and moved back. A rate above 100% is a reason to check the data.",
  },
  {
    question: "How many months of data should be used?",
    answer:
      "Two month ends give one set of rates, which is what this calculator works out. Rates move with the season and with collections effort, so run it for several pairs of months and compare the results before relying on one.",
  },
];

export default function RollRateCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [prev, setPrev] = useState({ current: 9000000, d1to30: 500000, d31to60: 200000, d61to90: 100000 });
  const [now, setNow] = useState({ current: 9100000, d1to30: 450000, d31to60: 150000, d61to90: 80000, over90New: 60000 });
  const [touched, setTouched] = useState(false);
  const setP = (k: keyof typeof prev) => (n: number) => {
    setTouched(true);
    setPrev((p) => ({ ...p, [k]: n }));
  };
  const setN = (k: keyof typeof now) => (n: number) => {
    setTouched(true);
    setNow((p) => ({ ...p, [k]: n }));
  };
  const r = rollRates({ prev, now });
  const problem =
    prev.current <= 0 || prev.d1to30 <= 0 || prev.d31to60 <= 0 || prev.d61to90 <= 0
      ? "Enter last month's balance in all four buckets. Each roll rate divides by one of them."
      : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Roll Rate Calculator for Loan Portfolios | Zenith"
      description="Work out roll rates between delinquency buckets from two month-end balances, and the share of each bucket on course to pass 90 days late."
      eyebrow="Free tool / Lenders"
      h1="Roll rate calculator for lenders"
      intro="Enter your loan balances by delinquency bucket for last month and this month. The calculator returns the roll rate at each step and the balance on course to pass 90 days late."
      answer="A roll rate is the share of one delinquency bucket that moves to the next bucket a month later. If US$500,000 was 1 to 30 days late last month and US$150,000 is 31 to 60 days late now, the roll rate is 30%. Multiplying the rates along the chain, 5% × 30% × 40% × 60%, gives 0.36% of current loans reaching more than 90 days late."
      meta={["9 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What are my roll rates between delinquency buckets?">
        <p className="t-label" style={{ marginBottom: 10 }}>Last month end</p>
        <div className="t-fields">
          <NumField label="Current" prefix="US$" step={100000} value={prev.current} onChange={setP("current")} />
          <NumField label="1 to 30 days late" prefix="US$" step={10000} value={prev.d1to30} onChange={setP("d1to30")} />
          <NumField label="31 to 60 days late" prefix="US$" step={10000} value={prev.d31to60} onChange={setP("d31to60")} />
          <NumField label="61 to 90 days late" prefix="US$" step={10000} value={prev.d61to90} onChange={setP("d61to90")} />
        </div>
        <p className="t-label" style={{ margin: "28px 0 10px" }}>This month end</p>
        <div className="t-fields">
          <NumField label="Current" prefix="US$" step={100000} value={now.current} onChange={setN("current")} />
          <NumField label="1 to 30 days late" prefix="US$" step={10000} value={now.d1to30} onChange={setN("d1to30")} />
          <NumField label="31 to 60 days late" prefix="US$" step={10000} value={now.d31to60} onChange={setN("d31to60")} />
          <NumField label="61 to 90 days late" prefix="US$" step={10000} value={now.d61to90} onChange={setN("d61to90")} />
          <NumField label="Passed 90 days this month" prefix="US$" step={10000} value={now.over90New} onChange={setN("over90New")} note="Balance that crossed 90 days late in the month." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Balance on course to pass 90 days late</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.total)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {pct(r.totalPct, 2)} of the {money(r.book)} not yet 90 days late, over the next four months, if this month's roll rates hold.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `${pct(r.flowPct[0], 2)} of current loans go on to pass 90 days`,
                    text: `${r.ratesPct.map((x) => pct(x, 1)).join(" × ")}. On ${money(now.current)} of current loans that is ${usd(r.amounts[0])}.`,
                  },
                  {
                    title: `The highest roll rate is ${pct(r.ratesPct[r.worst], 1)}, from ${STEP_LONG[r.worst]}`,
                    text: "That is the step where the largest share of the balance moved on and the smallest share was cured or collected.",
                  },
                  {
                    title: `${pct(r.flowPct[1], 1)} of ${FROM[1]} go on to pass 90 days`,
                    text: `${usd(r.amounts[1])} of the ${usd(now.d1to30)} in that bucket today.`,
                  },
                  {
                    title: `${pct(r.flowPct[3], 1)} of ${FROM[3]} do the same`,
                    text: `${usd(r.amounts[3])} of the ${usd(now.d61to90)} in that bucket today. This is the last bucket before 90 days.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Step</th>
                      <th className="num">Roll rate</th>
                      <th className="num">To 90+</th>
                      <th className="num">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {STEPS.map((s, k) => (
                      <tr key={s}>
                        <td>{s}</td>
                        <td className="num">{pct(r.ratesPct[k], 1)}</td>
                        <td className="num">{pct(r.flowPct[k], k === 0 ? 2 : 1)}</td>
                        <td className="num">{usd(r.amounts[k])}</td>
                      </tr>
                    ))}
                    <tr className="total">
                      <td>Book</td>
                      <td className="num"></td>
                      <td className="num">{pct(r.totalPct, 2)}</td>
                      <td className="num">{usd(r.total)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get these roll rates reviewed by a Zenith partner before you forecast losses for a funder." />
          <IndicativeFine kind="advice">Rates come from two month ends. The amounts are balances passing 90 days late, before any recovery.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The roll rate at each step from current to over 90 days late, and the balance in each bucket that reaches 90 days if those rates hold."
        who="Founders and finance heads of lending businesses with monthly instalment loans who forecast losses or report to a funder."
        notFor="Small books, where one borrower can swing a rate. Loans repaid in a single payment at maturity, which do not pass through monthly buckets."
      />

      <MethodBlock
        title="How roll rates are worked out"
        how={
          <>
            <p>
              For each step the calculator divides this month's balance in a bucket by last month's balance in the
              bucket before it. A loan that was current and is now 1 to 30 days late has rolled one step.
            </p>
            <p>
              It then multiplies the rates from each bucket to the end of the chain. That gives the share of the
              bucket expected to pass 90 days late, which it applies to this month's balance. A current loan takes four
              months to get there, so the total is a four-month figure for loans on the book today.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Roll rate = this month's balance in a bucket ÷ last month's balance one bucket earlier"}</span>
            <span className="f">{"Share reaching 90+ = product of the roll rates from that bucket onward"}</span>
            <span className="f">{"Amount = this month's balance × share reaching 90+"}</span>
          </>
        }
        example={
          <>
            <p>
              Last month a lender had US$9,000,000 current, US$500,000 at 1 to 30 days late, US$200,000 at 31 to 60
              and US$100,000 at 61 to 90. This month US$450,000 is 1 to 30 days late, US$150,000 is 31 to 60,
              US$80,000 is 61 to 90 and US$60,000 passed 90 days.
            </p>
            <p>
              The roll rates are 450,000 ÷ 9,000,000 = 5%, 150,000 ÷ 500,000 = 30%, 80,000 ÷ 200,000 = 40% and
              60,000 ÷ 100,000 = 60%.
            </p>
            <p>
              From current, 5% × 30% × 40% × 60% = 0.36% reaches 90 days. From 1 to 30 days it is 7.2%, from 31 to 60
              it is 24% and from 61 to 90 it is 60%. Applied to this month's balances of US$9,100,000, US$450,000,
              US$150,000 and US$80,000, that is US$32,760 + US$32,400 + US$36,000 + US$48,000 = US$149,160.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The method compares bucket totals. It does not follow single loans, so cures, prepayments and loans
              that skip a bucket are netted inside each rate.
            </p>
            <p>
              One month can be unusual. A holiday or a payroll delay can move a rate for one month.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith works with lending businesses on the funding of their loan books. Roll rates and loss curves by
          vintage are part of the data pack we build before a funder sees the book.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/expected-credit-loss-calculator">
            Next: turn default and loss rates into an expected loss for the book →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out what your delinquency data says to a funder"
        body="Bring 12 months of ageing reports. We will work out roll rates by month and tell you what a funder is likely to ask about them."
      />
    </ToolPage>
  );
}
