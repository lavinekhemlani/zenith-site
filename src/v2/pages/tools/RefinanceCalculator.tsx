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
import { refinance } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/refinance-calculator";
const SLUG = "refinance-calculator";
const NAME = "Business Loan Refinance Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, refinance in toolMath.ts). Both loans repay in equal monthly payments over the months left:
     payment = balance x monthly rate / (1 − (1 + monthly rate)^−months)
     monthly saving = payment at the current rate − payment at the new rate
     costs = balance x prepayment fee + balance x fees on the new loan (paid in cash on day one)
     break-even month = costs / monthly saving, rounded up
     net saving = monthly saving x months − costs */

const FAQ: ToolFaq[] = [
  {
    question: "When is refinancing a business loan worth it?",
    answer:
      "When the payments you save over the time you will keep the new loan exceed the cost of switching. The cost is the prepayment fee on the old loan plus the fees on the new one. Divide that cost by the monthly saving to get the month in which you break even.",
  },
  {
    question: "What is a prepayment fee?",
    answer:
      "A charge for repaying a loan before its term ends, set in the loan agreement. It is often a percentage of the balance that steps down each year. Some loans use a formula that makes up the interest the lender loses. Ask your lender for a payoff letter with the exact figure.",
  },
  {
    question: "How is the break-even month worked out?",
    answer:
      "Add the prepayment fee and the new loan's fees, then divide by the monthly saving. With US$60,000 of costs and a saving of US$1,968 a month, the payments saved cover the costs in month 31. If you repay early, the lower balance on the new loan counts too, and the switch is ahead from month 21.",
  },
  {
    question: "Should I refinance to a longer term?",
    answer:
      "A longer term cuts the monthly payment and raises the total interest. This calculator keeps the term the same so the saving it shows comes from the rate alone. To test a longer term, compare the two loans in the loan repayment calculator.",
  },
  {
    question: "What else changes when I refinance?",
    answer:
      "The covenants, the security, any personal guarantee, and whether the rate is fixed or floating. A lower rate with a tighter covenant or a new guarantee can be the worse loan. Read the term sheet as a whole.",
  },
];

export default function RefinanceCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ balance: 2000000, currentRate: 11, newRate: 9, years: 5, prepayPct: 2, newFeePct: 1 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = refinance(v);
  const problem = v.balance <= 0 ? "Enter the balance still owed on the loan." : r.months <= 0 ? "Enter the years left on the loan." : null;
  const noSaving = r.saving <= 0;
  const worth = !noSaving && r.net > 0;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Business Loan Refinance Calculator with Prepayment Fee | Zenith"
      description="See whether refinancing a business loan pays after the prepayment fee and new loan fees: monthly saving, break-even month and net saving over the term."
      eyebrow="Free tool / Credit"
      h1="Business loan refinance calculator for CFOs"
      intro="Enter the balance, the current rate, the new rate and the cost of switching. The calculator returns the monthly saving, the month in which the fees are paid back, and the net saving over the rest of the term."
      answer="Refinancing pays when the lower payments recover the prepayment fee and the new loan's fees before you repay or sell. Moving US$2.0M with 5 years left from 11% to 9% saves US$1,968 a month. With US$60,000 of fees, the payments saved cover the fees in month 31 and the net saving over the term is US$58,088."
      meta={["6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="Does refinancing pay after the fees?">
        <div className="t-fields">
          <NumField label="Balance still owed" prefix="US$" step={50000} value={v.balance} onChange={set("balance")} />
          <NumField label="Years left on the loan" suffix="years" step={1} value={v.years} onChange={set("years")} note="The new loan is run over the same time." />
          <NumField label="Current rate" suffix="%" step={0.25} value={v.currentRate} onChange={set("currentRate")} />
          <NumField label="New rate" suffix="%" step={0.25} value={v.newRate} onChange={set("newRate")} />
          <NumField label="Prepayment fee on the old loan" suffix="% of balance" step={0.25} value={v.prepayPct} onChange={set("prepayPct")} note="From your loan agreement or payoff letter." />
          <NumField label="Fees on the new loan" suffix="% of balance" step={0.25} value={v.newFeePct} onChange={set("newFeePct")} note="Arrangement, legal and valuation costs." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">{problem || worth ? "Net saving over the term" : "Net cost of refinancing"}</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(Math.abs(r.net))}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {noSaving
                  ? `The new rate is not below the current one, so there is no saving to set against ${usd(r.cost)} of fees.`
                  : worth
                    ? `${usd(r.interestSaved)} less interest over ${r.months} months, after ${usd(r.cost)} of fees.`
                    : `${usd(r.interestSaved)} less interest over ${r.months} months does not cover ${usd(r.cost)} of fees.`}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: noSaving ? `Monthly payment rises by ${usd(-r.saving)}` : `Monthly payment falls by ${usd(r.saving)}`,
                    text: `From ${usd(r.oldPayment)} at ${pct(v.currentRate, 2)} to ${usd(r.newPayment)} at ${pct(v.newRate, 2)}, on ${money(v.balance)} over ${r.months} months.`,
                  },
                  {
                    title: `Switching costs ${usd(r.cost)}`,
                    text: `${usd(r.prepayFee)} to prepay the old loan and ${usd(r.newFee)} of fees on the new one, paid on day one.`,
                  },
                  {
                    title: noSaving
                      ? "The fees are never paid back"
                      : r.breakEvenMonth > r.months
                        ? `The fees would take ${r.breakEvenMonth} months to pay back`
                        : `Payments saved cover the fees in month ${r.breakEvenMonth}`,
                    text: noSaving
                      ? "Refinancing at this rate makes sense only if you need different terms, such as a longer term or a released guarantee."
                      : r.breakEvenMonth > r.months
                        ? `That is longer than the ${r.months} months left on the loan.`
                        : `On an early exit you also owe less on the new loan. Counting that, the switch is ahead from month ${r.exitMonth}. Repay or sell before then and refinancing loses money.`,
                  },
                ]}
              />
            </>
          )}
          <BookStep
            slug={SLUG}
            line={
              !problem && !worth
                ? "The fees outweigh the saving on these terms. Talk through the options with a Zenith partner before you switch."
                : "Get this refinancing reviewed by a Zenith partner before you give notice to your lender."
            }
          />
          <IndicativeFine>Both loans are assumed to repay in equal monthly payments at a rate that does not change.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A check of whether a lower rate pays for the cost of leaving your current loan, and how long you must keep the new loan for it to do so."
        who="CFOs and owners with a term loan priced above what they could get today, or with a refinancing offer on the desk."
        notFor="Revolving credit lines, where you can usually repay and redraw at no charge. Also loans with a large final payment, which need the full schedule. Use the loan repayment calculator for those."
      />

      <MethodBlock
        title="How the refinancing saving is worked out"
        how={
          <>
            <p>
              The calculator works out the level monthly payment on your balance over the months left, first at the
              current rate and then at the new one. The gap is the monthly saving.
            </p>
            <p>
              It adds the prepayment fee and the new loan's fees, both as a share of the balance, and divides by the
              monthly saving to find the month in which the payments saved cover the fees. Net saving is the saving over the whole term less those costs.</p><p>The lower rate also repays the balance faster. For an early exit the calculator adds the gap between the two balances to the payments saved, and reports the first month in which the total exceeds the fees.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Payment = balance × monthly rate ÷ (1 − (1 + monthly rate)^−months)"}</span>
            <span className="f">{"Monthly saving = payment at current rate − payment at new rate"}</span>
            <span className="f">{"Fees covered by payments = (prepayment fee + new loan fees) ÷ monthly saving"}</span>
            <span className="f">{"Gain on exit in month m = monthly saving × m + balance on old loan − balance on new loan − fees"}</span>
            <span className="f">{"Net saving = monthly saving × months − fees"}</span>
          </>
        }
        example={
          <>
            <p>
              A company owes US$2.0M with 5 years to run at 11%. Its payment is US$43,485 a month. A new lender offers
              9%, which brings the payment down to US$41,517.
            </p>
            <p>
              The old loan carries a 2% prepayment fee, US$40,000, and the new one costs 1% in fees, US$20,000. The
              US$60,000 is recovered at US$1,968 a month in month 31. Over all 60 months the company pays US$118,088 less interest and keeps US$58,088 after fees.</p><p>If it repays in month 21, it has saved US$41,331 of payments and owes US$21,138 less on the 9% loan. That is US$2,469 more than the fees, so month 21 is the first in which leaving early does not lose money.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The fees are treated as cash paid on day one. If you add them to the new loan instead, the payment is
              higher and the break-even later. The calculator ignores the interest that cash could have earned and
              any tax effect of the fees.
            </p>
            <p>
              It assumes both rates are fixed. If either loan floats, the saving moves with the reference rate. It also
              compares cost only. Covenants, security and guarantees can matter more than two points of rate.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith runs refinancings for founders, sponsors and owners: the lender pack, a shortlist across banks,
          private credit funds and family offices, one timeline, and a line-by-line comparison of term sheets against
          the loan you have.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/term-sheet-decoder">
            Next: read the new term sheet line by line →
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
        title="Find out what rate the market would give you"
        body="Bring your current loan agreement and last year's accounts. We will tell you whether a refinancing is likely to pay and which lenders to ask."
      />
    </ToolPage>
  );
}
