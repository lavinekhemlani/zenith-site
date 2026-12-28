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
import { blendedRate } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/blended-interest-rate-calculator";
const SLUG = "blended-interest-rate-calculator";
const NAME = "Blended Rate Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, blendedRate in toolMath.ts):
     interest on each loan = balance x rate
     blended rate = total interest / total balance
     blended rate without the dearest loan = (total interest − its interest) / (total balance − its balance) */

const FAQ: ToolFaq[] = [
  {
    question: "How do you calculate a blended interest rate?",
    answer:
      "Multiply each loan's balance by its rate to get a year's interest, add the results, and divide by the total balance. US$531,250 of interest on US$6.0M of loans is a blended rate of 8.85%.",
  },
  {
    question: "Is a blended rate the same as a weighted average interest rate?",
    answer:
      "Yes. The weights are the balances. A loan that makes up half of what you owe counts for half of the blended rate.",
  },
  {
    question: "Why not take the plain average of the rates?",
    answer:
      "A plain average treats a small loan like a large one. The four rates in the example average 9.88%, but the dearest loan is only 8.3% of the balance, so the true blended rate is 8.85%.",
  },
  {
    question: "How do loans with different terms affect the blended rate?",
    answer:
      "The blended rate is a reading of today's balances. As amortising loans repay, loans repaid at maturity take a larger share. If they carry the higher rates, the blended rate rises. Run it again each quarter with the new balances.",
  },
  {
    question: "Does the blended rate include fees?",
    answer:
      "No. It uses the interest rate on each loan and nothing else. Arrangement fees, unused-line fees, prepayment fees and warrants sit on top. Use the term sheet decoder to put fees into an all-in cost for one loan.",
  },
];

type Loan = { balance: number; rate: number };

export default function BlendedRateCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [loans, setLoans] = useState<Loan[]>([
    { balance: 3000000, rate: 8.5 },
    { balance: 1500000, rate: 7.25 },
    { balance: 1000000, rate: 9.75 },
    { balance: 500000, rate: 14 },
  ]);
  const [touched, setTouched] = useState(false);
  const set = (i: number, k: keyof Loan) => (n: number) => {
    setTouched(true);
    setLoans((p) => p.map((l, j) => (j === i ? { ...l, [k]: n } : l)));
  };
  const r = blendedRate(loans.map((l, i) => ({ name: `Loan ${i + 1}`, ...l })));
  const problem = r.rows.length === 0 ? "Enter the balance and rate of at least one loan." : null;
  const several = r.rows.length > 1 && r.dearest !== null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Blended Rate Calculator for Multiple Business Loans | Zenith"
      description="Work out the blended interest rate across up to four loans: weighted average rate, yearly interest, the loan that costs most and the rate a refinancing has to beat."
      eyebrow="Free tool / Credit"
      h1="Blended rate calculator for multi-loan borrowers"
      intro="Enter the balance and rate of each loan. The calculator returns the weighted average rate, the interest you pay in a year, and the loan that costs you the most."
      answer="A blended rate is the yearly interest on all your loans divided by the total balance. Loans of US$3.0M at 8.50%, US$1.5M at 7.25%, US$1.0M at 9.75% and US$0.5M at 14.00% cost US$531,250 a year on US$6.0M, a blended rate of 8.85%. The 14.00% loan is 8.3% of the balance and 13.2% of the interest."
      meta={["Up to 4 loans", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my blended cost across several loans?">
        <div style={{ display: "grid", gap: 18 }}>
          {loans.map((l, i) => (
            <div key={i} className="t-fields" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
              <NumField label={`Loan ${i + 1} balance`} prefix="US$" step={50000} value={l.balance} onChange={set(i, "balance")} />
              <NumField label="Rate" suffix="%" step={0.25} value={l.rate} onChange={set(i, "rate")} />
            </div>
          ))}
        </div>
        <p className="t-note" style={{ marginTop: 12 }}>Leave a balance at 0 for a loan you do not have.</p>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Blended rate</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.blended, 2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {usd(r.interest)} of interest a year on {money(r.total)} across {r.rows.length} {r.rows.length === 1 ? "loan" : "loans"}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  ...(several && r.dearest
                    ? [
                        {
                          title: `${r.dearest.name} costs the most at ${pct(r.dearest.rate, 2)}`,
                          text: `It is ${pct(r.dearestBalanceShare)} of what you owe and ${pct(r.dearestInterestShare)} of the interest: ${usd(r.dearest.interest)} a year.`,
                        },
                        {
                          title: `Without it the blended rate is ${pct(r.blendedWithoutDearest, 2)}`,
                          text: `Repricing ${r.dearest.name} at that rate would save ${usd(r.savingIfRepriced)} a year.`,
                        },
                      ]
                    : []),
                  {
                    title: `One replacement loan has to price below ${pct(r.blended, 2)}`,
                    text: "Rolling every loan into a single facility saves interest only below this rate, before fees and prepayment charges.",
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Loan</th>
                      <th className="num">Rate</th>
                      <th className="num">Interest a year</th>
                      <th className="num">Share</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.rows.map((f) => (
                      <tr key={f.name}>
                        <td style={{ whiteSpace: "nowrap" }}>{f.name}</td>
                        <td className="num">{pct(f.rate, 2)}</td>
                        <td className="num">{usd(f.interest)}</td>
                        <td className="num">{pct(f.interestShare)}</td>
                      </tr>
                    ))}
                    <tr className="total">
                      <td style={{ whiteSpace: "nowrap" }}>All loans</td>
                      <td className="num">{pct(r.blended, 2)}</td>
                      <td className="num">{usd(r.interest)}</td>
                      <td className="num">100.0%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this blended rate reviewed by a Zenith partner before you refinance." />
          <IndicativeFine>Rates are taken as they stand today, and fees are left out.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A weighted average of the interest rates on your business loans, with each loan weighted by its balance."
        who="CFOs and owners with two or more facilities who want one number for the cost of borrowing, or who are weighing a refinancing offer against what they pay now."
        notFor="Home buyers blending an old mortgage rate with a new one, which is a different product. It also leaves out fees, so it is not the all-in cost of any single loan."
      />

      <MethodBlock
        title="How the blended rate is worked out"
        how={
          <>
            <p>
              For each loan the calculator multiplies the balance by the rate to get a year of interest. It adds the
              interest, adds the balances, and divides one by the other.
            </p>
            <p>
              It then picks the loan with the highest rate and shows how much of the balance and of the interest that
              loan accounts for, and what the blended rate would be on the remaining loans.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Interest on a loan = balance × rate"}</span>
            <span className="f">{"Blended rate = total interest ÷ total balance"}</span>
            <span className="f">{"Saving if repriced = dearest loan's interest − its balance × blended rate of the others"}</span>
          </>
        }
        example={
          <>
            <p>
              A company has a US$3.0M term loan at 8.50%, US$1.5M drawn on a revolving line at 7.25%, a US$1.0M
              equipment loan at 9.75% and a US$0.5M mezzanine loan at 14.00%.
            </p>
            <p>
              Interest is US$255,000 + US$108,750 + US$97,500 + US$70,000 = US$531,250 a year. Divided by US$6.0M,
              the blended rate is 8.85%.
            </p>
            <p>
              Take the mezzanine loan out and the other three cost US$461,250 on US$5.5M, or 8.39%. Repricing the
              US$0.5M at 8.39% would cost US$41,932 in place of US$70,000, a saving of US$28,068 a year.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The blended rate describes one day. Floating rates move with the reference rate, and balances change as
              loans amortise or a credit line is drawn and repaid.
            </p>
            <p>
              It says nothing about term, covenants or security. A dear loan may be the one with no covenants, and a
              cheap one may fall due first.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith reviews the whole set of facilities a company carries: what each costs, when each falls due, and which
          could be replaced on better terms. Where a refinancing makes sense we run the lender process.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/refinance-calculator">
            Next: test whether refinancing pays after the fees →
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
        title="Find out which of your loans could be replaced"
        body="Bring a list of your facilities with balances, rates and maturity dates. We will tell you which are worth refinancing and what kind of lender to ask."
      />
    </ToolPage>
  );
}
