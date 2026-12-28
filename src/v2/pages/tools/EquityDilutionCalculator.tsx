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
import { creditOrEquity } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/equity-dilution-calculator";
const SLUG = "equity-dilution-calculator";
const NAME = "Equity Dilution Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, creditOrEquity in toolMath.ts):
     ownership sold = raise / (pre-money valuation + raise)
     value given up at exit = ownership sold x exit value; cost of equity = that − raise
     investor's yearly return = (value given up / raise)^(1 / years to exit) − 1
     loan: payment = raise x monthly rate / (1 − (1 + monthly rate)^−months); interest = payment x months − raise
     break-even exit value = (raise + loan interest) / ownership sold */

const FAQ: ToolFaq[] = [
  {
    question: "How do you calculate equity dilution?",
    answer:
      "Divide the money raised by the post-money valuation, which is the pre-money valuation plus the raise. US$5.0M raised at US$20.0M pre-money is 5 ÷ 25, so the new investor owns 20% and every existing holder is diluted by a fifth.",
  },
  {
    question: "How do I compare the cost of equity with the cost of a loan?",
    answer:
      "Price the share you sell at the value you expect the company to reach, and subtract the money you received. Set that against the interest on a loan for the same amount. In the example the equity costs US$15.0M at a US$100M exit and the loan costs US$1,320,120.",
  },
  {
    question: "When is equity the cheaper money?",
    answer:
      "When the company ends up worth little. In the example, 20% of the company is worth less than the raise plus the loan's interest at any exit value below US$31.6M. Equity also has no repayments, so it suits a business that has no cash flow to service a loan.",
  },
  {
    question: "What does the calculator leave out?",
    answer:
      "Later funding rounds, option pools, liquidation preferences, and any warrants or fees a lender asks for. It also assumes the loan can be serviced. If the payments would put the business at risk, the lower cost of the loan does not help you.",
  },
  {
    question: "Can a company use both?",
    answer:
      "Yes. A company can raise a smaller equity round and borrow the rest, which sells less ownership and keeps the repayments within what cash flow can carry. Run the calculator on the two amounts separately.",
  },
];

export default function EquityDilutionCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ raise: 5000000, preMoney: 20000000, loanRate: 12, loanYears: 4, exitValue: 100000000, exitYears: 5 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = creditOrEquity(v);
  const problem =
    v.raise <= 0 ? "Enter the amount you want to raise." : v.preMoney <= 0 ? "Enter the pre-money valuation." : v.loanYears <= 0 ? "Enter the loan term in years." : v.exitYears <= 0 ? "Enter the years until an exit." : null;
  const loanCheaper = r.difference > 0;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Equity Dilution Calculator: Equity Cost vs a Loan | Zenith"
      description="Work out the ownership you sell in an equity round, what that share is worth at exit, and how it compares with the interest on a loan for the same amount."
      eyebrow="Free tool / Credit"
      h1="Equity dilution calculator for founders weighing a loan"
      intro="Enter the raise, the valuation, the terms of a loan for the same amount and the value you expect at exit. The calculator returns the ownership sold, what it is worth at exit, and the interest on the loan."
      answer="Raising US$5.0M at a US$20.0M pre-money valuation sells 20% of the company. At a US$100M exit that share is worth US$20.0M, which is US$15.0M more than the money raised. A US$5.0M loan at 12% over 4 years costs US$1,320,120 of interest. Equity is the cheaper money only if the exit is below US$31.6M."
      meta={["6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What does raising equity cost me against a loan?">
        <div className="t-fields">
          <NumField label="Amount to raise" prefix="US$" step={250000} value={v.raise} onChange={set("raise")} />
          <NumField label="Pre-money valuation" prefix="US$" step={1000000} value={v.preMoney} onChange={set("preMoney")} />
          <NumField label="Loan rate" suffix="%" step={0.25} value={v.loanRate} onChange={set("loanRate")} />
          <NumField label="Loan term" suffix="years" step={1} value={v.loanYears} onChange={set("loanYears")} note="Repaid in equal monthly payments." />
          <NumField label="Exit value you expect" prefix="US$" step={5000000} value={v.exitValue} onChange={set("exitValue")} note="What the whole company sells for." />
          <NumField label="Years until exit" suffix="years" step={1} value={v.exitYears} onChange={set("exitYears")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Ownership sold in the equity round</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.soldPct)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {money(v.raise)} into a post-money valuation of {money(r.post)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `That share is worth ${usd(r.givenUp)} at a ${money(v.exitValue)} exit`,
                    text: `${usd(Math.abs(r.equityCost))} ${r.equityCost >= 0 ? "more" : "less"} than the ${money(v.raise)} raised. The investor makes ${r.investorMultiple.toFixed(1)}x, or ${pct(r.investorReturnPct)} a year over ${v.exitYears} years.`,
                  },
                  {
                    title: `A loan for the same amount costs ${usd(r.interest)} of interest`,
                    text: `${pct(v.loanRate, 2)} over ${v.loanYears} years in payments of ${usd(r.payment)} a month. The loan has to be repaid whatever the company is worth.`,
                  },
                  {
                    title: `The two cost the same at an exit of ${money(r.breakEvenExit)}`,
                    text: `At that value ${pct(r.soldPct)} of the company is worth the raise plus the loan's interest. Below it equity costs less. Above it the loan does.`,
                  },
                  {
                    title: loanCheaper ? `At your exit value the loan costs ${usd(r.difference)} less` : `At your exit value equity costs ${usd(-r.difference)} less`,
                    text: loanCheaper
                      ? "That holds only if cash flow covers the monthly payments for the whole term."
                      : "At this exit value the investor's share is worth less than the raise plus the interest on the loan.",
                  },
                ]}
              />
            </>
          )}
          <BookStep slug={SLUG} line="Get this credit or equity choice reviewed by a Zenith partner before you sign a term sheet." />
          <IndicativeFine>Later rounds, option pools, preferences, warrants and lender fees are left out.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A comparison of two prices for the same money: the share of the company an equity investor takes, valued at exit, and the interest a lender charges."
        who="Founders and CFOs of companies with revenue who are deciding whether to fund growth with a new equity round, a loan, or some of each."
        notFor="Companies with no revenue or no route to covering loan payments. The comparison assumes the loan can be serviced, so it does not apply to them."
      />

      <MethodBlock
        title="How the two costs are worked out"
        how={
          <>
            <p>
              For equity, the calculator divides the raise by the post-money valuation to get the share sold. It
              multiplies that share by your exit value and subtracts the money you received. The remainder is what
              the equity cost you.
            </p>
            <p>
              For the loan, it works out the level monthly payment and totals the interest over the term. It then
              finds the exit value at which the two costs are equal.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Ownership sold = raise ÷ (pre-money valuation + raise)"}</span>
            <span className="f">{"Cost of equity = ownership sold × exit value − raise"}</span>
            <span className="f">{"Loan interest = monthly payment × months − raise"}</span>
            <span className="f">{"Break-even exit value = (raise + loan interest) ÷ ownership sold"}</span>
          </>
        }
        example={
          <>
            <p>
              A software company needs US$5.0M. An investor offers it at a US$20.0M pre-money valuation, which is
              US$25.0M post-money and 20% of the company.
            </p>
            <p>
              The founders expect to sell for US$100M in 5 years. The investor's 20% would then be worth US$20.0M:
              4.0x the investment, or 32.0% a year. The founders would have paid US$15.0M for the use of US$5.0M.
            </p>
            <p>
              A lender offers US$5.0M at 12% over 4 years. The payment is US$131,669 a month and the interest
              US$1,320,120. At a US$100M exit the loan costs US$13,679,880 less. The two are level at an exit of
              (US$5,000,000 + US$1,320,120) ÷ 20% = US$31.6M.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The loan payments start next month and the equity cost arrives at exit. The calculator adds each up as
              it falls and does not discount one against the other. The loan is also repaid over the term, so it does not
              give the same use of the money as equity, and the tax deduction for interest is left out.
            </p>
            <p>
              Equity investors may bring a preference that pays them first, and lenders may ask for warrants. Both
              change the sums. Use the exit proceeds calculator and the venture credit calculator for those terms.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith sizes the credit a growing company can carry before it sets the size of an equity round: what
          lenders would offer on its revenue and cash flow, at what cost, and with which covenants.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/dscr-calculator">
            Next: check that cash flow covers the loan payments →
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
        title="Find out how much of the round a loan could replace"
        body="Bring your last 12 months of revenue, your forecast and the equity terms on offer. We will tell you what lenders are likely to offer."
      />
    </ToolPage>
  );
}
