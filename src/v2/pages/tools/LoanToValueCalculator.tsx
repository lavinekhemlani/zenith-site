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
import { loanToValue } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/loan-to-value-calculator";
const SLUG = "loan-to-value-calculator";
const NAME = "Loan-to-Value Calculator";

/* Figures: user input only. No outside figure is used; the target LTV is the visitor's own.
   Maths (all in the browser, loanToValue in toolMath.ts):
     LTV = loan / asset value
     combined LTV = (loan + prior charges) / asset value
     largest loan at target = target x asset value − prior charges
     value at which the target is reached = (loan + prior charges) / target */

const FAQ: ToolFaq[] = [
  {
    question: "What is loan-to-value?",
    answer:
      "The loan as a percentage of the value of the asset that secures it. A US$6.0M loan against an asset worth US$10.0M has a loan-to-value of 60%.",
  },
  {
    question: "What is combined loan-to-value?",
    answer:
      "The new loan plus the prior charges on the asset, divided by its value. A US$6.0M loan with US$1.0M of prior charges on a US$10.0M asset has a combined loan-to-value of 70%.",
  },
  {
    question: "How do you work out the largest loan at a target LTV?",
    answer:
      "Multiply the asset value by the target and deduct any prior charges. At 75% on a US$10.0M asset the total that can be secured is US$7.5M. With US$1.0M of prior charges the largest new loan is US$6.5M.",
  },
  {
    question: "Which value should be used?",
    answer:
      "A lender may use an independent valuation, the purchase price or the lower of the two. A forced-sale value may be lower than an open-market value, and the ratio rises if it is. Check which one the term sheet means.",
  },
  {
    question: "What happens to LTV when the asset value falls?",
    answer:
      "It rises, though the loan has not changed. In the example a 6.67% fall in value takes combined loan-to-value from 70% to 75%. Where a loan agreement sets a maximum, crossing it may mean a partial repayment or more security.",
  },
];

export default function LoanToValueCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ value: 10000000, loan: 6000000, prior: 1000000, targetPct: 75 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = loanToValue(v);
  const problem =
    v.value <= 0
      ? "Enter the value of the asset."
      : v.loan <= 0
        ? "Enter the loan amount."
        : v.targetPct <= 0
          ? "Enter a target loan-to-value above zero."
          : null;
  const inside = r.room >= 0;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Loan-to-Value Calculator: LTV and Combined LTV | Zenith"
      description="Work out loan-to-value and combined loan-to-value on a secured loan, the largest loan at a target LTV and how far the asset value can fall."
      eyebrow="Free tool / Credit"
      h1="Loan-to-value calculator for lenders and borrowers"
      intro="Enter the asset value, the loan, any prior charges on the asset and a target loan-to-value. The calculator returns LTV, combined LTV and the largest loan that fits the target."
      answer="Loan-to-value is the loan divided by the value of the asset that secures it. A US$6.0M loan on a US$10.0M asset is 60%. With US$1.0M of prior charges on the same asset, combined loan-to-value is 70%. At a 75% target the largest new loan would be US$6.5M."
      meta={["4 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is the loan-to-value on this loan?">
        <div className="t-fields">
          <NumField label="Asset value" prefix="US$" step={250000} value={v.value} onChange={set("value")} note="The valuation the lender will use." />
          <NumField label="Loan" prefix="US$" step={250000} value={v.loan} onChange={set("loan")} />
          <NumField label="Prior charges" prefix="US$" step={100000} value={v.prior} onChange={set("prior")} note="Loans that rank ahead on the same asset." />
          <NumField label="Target loan-to-value" suffix="%" step={1} value={v.targetPct} onChange={set("targetPct")} note="Your own limit, or the one in a term sheet." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Loan-to-value</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.ltv, 1)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                A loan of {money(v.loan)} against an asset valued at {money(v.value)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  v.prior > 0
                    ? {
                        title: `Combined loan-to-value is ${pct(r.cltv, 1)}`,
                        text: `${usd(v.prior)} of prior charges sits on the same asset, so ${usd(r.total)} in total is secured on it.`,
                      }
                    : {
                        title: "There are no prior charges",
                        text: `This loan is the only one secured on the asset, so combined loan-to-value is also ${pct(r.cltv, 1)}.`,
                      },
                  inside
                    ? {
                        title: `The largest loan at ${pct(v.targetPct, 0)} is ${usd(r.maxLoan)}`,
                        text: `That is ${usd(r.room)} more than the loan entered${v.prior > 0 ? ", after the prior charges" : ""}.`,
                      }
                    : {
                        title: `The loan is ${usd(-r.room)} above a ${pct(v.targetPct, 0)} target`,
                        text: `The largest loan at that target is ${usd(r.maxLoan)}${v.prior > 0 ? ", after the prior charges" : ""}.`,
                      },
                  inside
                    ? {
                        title: `The asset can lose ${pct(r.fallPct, 1)} of its value before ${pct(v.targetPct, 0)} is reached`,
                        text: `At a value of ${usd(r.valueAtTarget)} the ${usd(r.total)} secured on it equals the target.`,
                      }
                    : {
                        title: `The asset would need to be worth ${usd(r.valueAtTarget)}`,
                        text: `That is the value at which the ${usd(r.total)} secured on it equals ${pct(v.targetPct, 0)}.`,
                      },
                  r.cushion >= 0
                    ? {
                        title: `${usd(r.cushion)} of value sits behind the loans`,
                        text: `That is ${pct(r.cushionPct, 1)} of the asset value. It absorbs a fall in price or the costs of a sale before the lenders lose money.`,
                      }
                    : {
                        title: `The loans are ${usd(-r.cushion)} more than the asset is worth`,
                        text: "A sale at this value would not repay them in full.",
                      },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Line</th>
                      <th className="num">Amount</th>
                      <th className="num">% of value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Loan</td>
                      <td className="num">{usd(v.loan)}</td>
                      <td className="num">{pct(r.ltv, 1)}</td>
                    </tr>
                    <tr>
                      <td>Prior charges</td>
                      <td className="num">{usd(v.prior)}</td>
                      <td className="num">{pct(r.cltv - r.ltv, 1)}</td>
                    </tr>
                    <tr className="total">
                      <td>Total secured</td>
                      <td className="num">{usd(r.total)}</td>
                      <td className="num">{pct(r.cltv, 1)}</td>
                    </tr>
                    <tr>
                      <td>Largest loan at target</td>
                      <td className="num">{usd(r.maxLoan)}</td>
                      <td className="num">{pct((r.maxLoan / v.value) * 100, 1)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this loan-to-value reviewed by a Zenith partner before you approach lenders." />
          <IndicativeFine kind="credit">The result rests on one valuation at one date. A lender may set its own limit.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="Loan-to-value and combined loan-to-value from four inputs, with the largest loan at a target you set and the fall in value that would reach it."
        who="Borrowers sizing a loan against property, equipment, vessels or a portfolio, and lenders checking a request against their own limit."
        notFor="Home buyers comparing mortgage products, which this tool does not cover. Loans made against cash flow with no asset as security."
      />

      <MethodBlock
        title="How loan-to-value is worked out"
        how={
          <>
            <p>
              The calculator divides the loan by the asset value. It then adds any prior charges to the loan and
              divides again, which gives combined loan-to-value.
            </p>
            <p>
              For the largest loan it multiplies the asset value by your target and deducts the prior charges. For the
              fall in value it divides the total secured by the target, which gives the value at which the target is
              reached.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"LTV = loan ÷ asset value"}</span>
            <span className="f">{"Combined LTV = (loan + prior charges) ÷ asset value"}</span>
            <span className="f">{"Largest loan = target LTV × asset value − prior charges"}</span>
            <span className="f">{"Value at target = (loan + prior charges) ÷ target LTV"}</span>
          </>
        }
        example={
          <>
            <p>
              A company wants a US$6,000,000 loan against a warehouse valued at US$10,000,000. LTV is 6,000,000 ÷
              10,000,000 = 60%.
            </p>
            <p>
              An existing lender already holds a US$1,000,000 charge on the building. Combined LTV is 7,000,000 ÷
              10,000,000 = 70%.
            </p>
            <p>
              The new lender's term sheet caps combined LTV at 75%. The largest loan is 7,500,000 − 1,000,000 =
              US$6,500,000, which leaves US$500,000 of room. The value could fall to 7,000,000 ÷ 0.75 = US$9,333,333,
              a drop of 6.67%, before the cap is reached.
            </p>
          </>
        }
        limits={
          <>
            <p>
              A valuation is an opinion at one date. Two valuers can differ, and a sale under pressure may fetch less
              than either figure.
            </p>
            <p>
              The ratio says nothing about whether the borrower can make the payments. A lender may look at repayment
              cover alongside it.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith runs the lender process for companies raising secured credit: the valuation evidence, the lender
          materials and the approach to banks and private credit funds.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/dscr-calculator">
            Next: check whether cash flow covers the repayments on this loan →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out what lenders would advance against your asset"
        body="Bring the latest valuation and details of any existing charges. We will tell you which lenders fit the asset and what they are likely to ask for."
      />
    </ToolPage>
  );
}
