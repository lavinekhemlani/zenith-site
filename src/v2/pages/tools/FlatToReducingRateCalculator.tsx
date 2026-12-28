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
import { flatToReducing } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/flat-to-reducing-rate-calculator";
const SLUG = "flat-to-reducing-rate-calculator";
const NAME = "Flat to Reducing Rate Calculator";

/* Figures: user input only. No outside rate is used.
   Maths (all in the browser, flatToReducing in toolMath.ts):
     flat interest = principal x flat rate x years
     payment = (principal + flat interest) / number of payments
     reducing-balance rate = the periodic rate at which those payments repay the principal, x payments a year (found by bisection)
     effective rate = (1 + periodic rate)^payments a year − 1 */

const FAQ: ToolFaq[] = [
  {
    question: "What is a flat interest rate?",
    answer:
      "A rate charged on the original loan amount for the whole term, however much has been repaid. US$100,000 at 10% flat for three years costs US$30,000 of interest: US$10,000 a year, every year.",
  },
  {
    question: "What is a reducing-balance rate?",
    answer:
      "A rate charged only on what is still owed. Each payment lowers the balance, so the interest part of the next payment is smaller. The repayment schedule on an amortising loan is built this way.",
  },
  {
    question: "How do you convert a flat rate to a reducing rate?",
    answer:
      "Work out the instalment under the flat rate, then find the rate at which those instalments repay the loan on a reducing balance. There is no exact shortcut, so the calculator finds it by trial. 10% flat over three years, paid monthly, is 17.92%.",
  },
  {
    question: "Why is the reducing rate nearly double the flat rate?",
    answer:
      "Because the borrower pays interest on the full loan while owing, on average, about half of it. The balance falls with every instalment and the flat interest charge does not.",
  },
  {
    question: "Does the term change the conversion?",
    answer:
      "Yes. With monthly payments, 10% flat is 17.97% on a reducing balance over one year, 17.92% over three years and 17.27% over five. Run the conversion for the actual term of the loan.",
  },
];

export default function FlatToReducingRateCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ principal: 100000, flatPct: 10, years: 3 });
  const [freq, setFreq] = useState<"12" | "4" | "1">("12");
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const perYear = Number(freq);
  const r = flatToReducing({ ...v, perYear });
  const problem =
    v.principal <= 0
      ? "Enter the loan amount."
      : v.flatPct <= 0
        ? "Enter a flat rate above zero."
        : r.n < 1
          ? "The term has to cover at least one payment."
          : Math.abs(v.years * perYear - r.n) > 1e-9
            ? "The term has to be a whole number of payment periods."
          : null;
  const cents = (n: number) => `US$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const period = perYear === 12 ? "monthly" : perYear === 4 ? "quarterly" : "yearly";
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Flat Rate to Reducing Rate Calculator | Zenith"
      description="Convert a flat interest rate to the equivalent reducing-balance rate for a loan's term and payment frequency, with total interest and the effective annual rate."
      eyebrow="Free tool / Credit"
      h1="Flat to reducing rate calculator for lenders and borrowers"
      intro="Enter the loan amount, the flat rate, the term and how often payments are made. The calculator returns the reducing-balance rate that gives the same payments, and the total interest."
      answer="A flat rate charges interest on the original loan for the whole term, so the rate on the falling balance is higher. US$100,000 at 10% flat over three years costs US$30,000 of interest, paid in 36 instalments of US$3,611.11. The same instalments on a reducing balance work out at 17.92% a year."
      meta={["4 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is the reducing-balance rate of a flat-rate loan?">
        <div className="t-fields">
          <NumField label="Loan amount" prefix="US$" step={5000} value={v.principal} onChange={set("principal")} />
          <NumField label="Flat rate, a year" suffix="%" step={0.25} value={v.flatPct} onChange={set("flatPct")} />
          <NumField label="Term" suffix="years" step={1} value={v.years} onChange={set("years")} />
        </div>
        <div style={{ marginTop: 18 }}>
          <Chips
            label="Payments"
            value={freq}
            options={[
              { value: "12", label: "Monthly" },
              { value: "4", label: "Quarterly" },
              { value: "1", label: "Yearly" },
            ]}
            onChange={(f) => { setTouched(true); setFreq(f); }}
          />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Equivalent reducing-balance rate</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.reducingPct, 2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                A year, for a {pct(v.flatPct, 2)} flat rate over {v.years} {v.years === 1 ? "year" : "years"} with {period} payments.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `The reducing rate is ${r.ratio.toFixed(2)} times the flat rate`,
                    text: `Flat interest is charged on the full ${usd(v.principal)} for the whole term, though the balance falls with each payment.`,
                  },
                  {
                    title: `Total interest is ${usd(r.interest)}`,
                    text: `${r.n} ${r.n === 1 ? "payment" : "payments"} of ${cents(r.payment)} repay ${usd(r.total)} in all.`,
                  },
                  {
                    title: `A reducing-balance loan at ${pct(v.flatPct, 2)} would cost ${usd(r.interestAtQuoted)} of interest`,
                    text: `Its payments would be ${cents(r.payAtQuoted)}. The flat loan costs ${usd(r.extraInterest)} more over the term.`,
                  },
                  {
                    title: `With compounding, the yearly rate is ${pct(r.effectivePct, 2)}`,
                    text:
                      perYear === 1
                        ? "With one payment a year the effective rate equals the reducing-balance rate."
                        : `${pct(r.reducingPct, 2)} is the rate per period multiplied by ${perYear}. The effective annual rate allows for interest being charged ${period}.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Basis</th>
                      <th className="num">Rate</th>
                      <th className="num">Payment</th>
                      <th className="num">Interest</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Flat, as quoted</td>
                      <td className="num">{pct(v.flatPct, 2)}</td>
                      <td className="num">{cents(r.payment)}</td>
                      <td className="num">{usd(r.interest)}</td>
                    </tr>
                    <tr className="total">
                      <td>Same loan, reducing</td>
                      <td className="num">{pct(r.reducingPct, 2)}</td>
                      <td className="num">{cents(r.payment)}</td>
                      <td className="num">{usd(r.interest)}</td>
                    </tr>
                    <tr>
                      <td>Reducing at the quoted figure</td>
                      <td className="num">{pct(v.flatPct, 2)}</td>
                      <td className="num">{cents(r.payAtQuoted)}</td>
                      <td className="num">{usd(r.interestAtQuoted)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this rate comparison reviewed by a Zenith partner before you sign or quote a loan." />
          <IndicativeFine kind="credit">Payments are equal and made at the end of each period. Fees are left out.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The reducing-balance rate that matches a flat-rate loan, with the instalment, total interest and the effective annual rate."
        who="Lenders who quote flat rates and need the reducing equivalent for a funder or a disclosure, and borrowers comparing a flat-rate offer with a bank loan."
        notFor="Loans with a balloon payment, a grace period or uneven instalments. Offers that carry fees, where a rate that includes the fees is the fairer comparison."
      />

      <MethodBlock
        title="How a flat rate is converted"
        how={
          <>
            <p>
              The calculator works out flat interest as the loan amount times the flat rate times the term in years.
              It adds that to the loan and divides by the number of payments to get the instalment.
            </p>
            <p>
              It then searches for the rate per period at which those instalments, on a reducing balance, repay the
              loan exactly. That rate times the number of payments a year is the reducing-balance rate.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Flat interest = loan × flat rate × years"}</span>
            <span className="f">{"Instalment = (loan + flat interest) ÷ number of payments"}</span>
            <span className="f">{"Loan = instalment × (1 − (1 + r)^−n) ÷ r, solved for r"}</span>
            <span className="f">{"Reducing-balance rate = r × payments a year"}</span>
            <span className="f">{"Effective annual rate = (1 + r)^payments a year − 1"}</span>
          </>
        }
        example={
          <>
            <p>
              A borrower takes US$100,000 at 10% flat for three years, paid monthly. Flat interest is 100,000 × 0.10 ×
              3 = US$30,000. The instalment is 130,000 ÷ 36 = US$3,611.11.
            </p>
            <p>
              On a reducing balance, 36 payments of US$3,611.11 repay US$100,000 at 1.4931% a month. Times 12, that
              is 17.92% a year. With monthly compounding the effective rate is 19.46%.
            </p>
            <p>
              A reducing-balance loan at 10% would have instalments of US$3,226.72 and total interest of US$16,162.
              The flat loan costs US$13,838 more.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The conversion assumes the loan runs to term. Where a flat-rate loan is repaid early and the lender
              keeps the unearned interest, the cost to the borrower is higher than the figure shown.
            </p>
            <p>
              Arrangement fees, insurance and other charges are outside the sum. Add them before comparing two
              offers.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges credit for companies and for lending businesses. Part of that work is putting every offer
          on the same basis, so that rates, fees and terms can be compared line by line.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/business-loan-repayment-calculator">
            Next: build the repayment schedule on a reducing balance →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out what your credit should cost on a like-for-like basis"
        body="Bring the offers you have or the rates you quote. We will put them on one basis and tell you where the terms may improve."
      />
    </ToolPage>
  );
}
