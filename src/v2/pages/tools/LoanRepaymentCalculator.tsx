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
import { loanSchedule, type LoanKind } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/business-loan-repayment-calculator";
const SLUG = "business-loan-repayment-calculator";
const NAME = "Business Loan Repayment Calculator";

/* Figures: user input only. No outside rate or fee is used.
   Maths (all in the browser), monthly payments in arrears:
     payment = (amount - final payment x (1 + r)^-n) x r / (1 - (1 + r)^-n), r = yearly rate / 12, n = months
     interest-only: final payment = the whole amount; balloon: final payment = amount x balloon %
     each month: interest = balance x r, principal = payment - interest */

const KINDS: { value: LoanKind; label: string }[] = [
  { value: "amortising", label: "Equal payments" },
  { value: "balloon", label: "With a final balloon" },
  { value: "interest-only", label: "Interest only" },
];

const FAQ: ToolFaq[] = [
  {
    question: "How is a business loan repayment calculated?",
    answer:
      "For a loan repaid in equal monthly payments, the payment is the amount times the monthly rate, divided by one minus (1 + monthly rate) to the power of minus the number of months. US$1.0M over 5 years at 9% is US$20,758 a month.",
  },
  {
    question: "How much interest will I pay in total?",
    answer:
      "Add up the payments and subtract the amount borrowed. US$1.0M over 5 years at 9% in equal monthly payments costs US$245,501 of interest. The same loan on interest-only terms costs US$450,000, because the balance never falls.",
  },
  {
    question: "What is a balloon payment?",
    answer:
      "A balloon is a part of the loan left unpaid until the last day. Monthly payments are lower because they repay less of the principal, total interest is higher, and the balloon has to be paid or refinanced at maturity.",
  },
  {
    question: "Does the calculator include fees?",
    answer:
      "It adds an upfront fee, entered as a percentage of the loan, to the total cost. It does not turn fees into an annual rate. For a private credit term sheet with several fees, use the term sheet decoder.",
  },
  {
    question: "Is the rate fixed for the whole term?",
    answer:
      "The calculator holds the rate you enter for the whole term. If your loan is floating, the payment moves with the reference rate. Run it again at a higher rate to see what a rise would cost.",
  },
];

export default function LoanRepaymentCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ amount: 1000000, ratePct: 9, years: 5, balloonPct: 30, feePct: 1 });
  const [kind, setKind] = useState<LoanKind>("amortising");
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = loanSchedule({ ...v, kind });
  const problem =
    v.amount <= 0
      ? "Enter the loan amount."
      : v.years <= 0 || v.years > 40
        ? "Enter a term between 1 and 40 years."
        : kind === "balloon" && (v.balloonPct < 0 || v.balloonPct >= 100)
          ? "Enter a balloon between 0% and 99% of the loan."
          : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Business Loan Repayment Calculator with Schedule | Zenith"
      description="Monthly payment, total interest and a year-by-year schedule for a business loan: equal payments, interest-only or with a balloon. Runs in your browser."
      eyebrow="Free tool / Credit"
      h1="Business loan repayment calculator for owners"
      intro="Enter the amount, rate and term, and choose how the loan repays. The calculator returns the monthly payment, the total interest, the cost with fees, and a schedule of interest and principal for each year."
      answer="The monthly payment on a loan repaid in equal payments is the amount times the monthly rate, divided by one minus (1 + monthly rate) to the power of minus the number of months. US$1.0M over 5 years at 9% is US$20,758 a month and US$245,501 of interest in total. On interest-only terms the same loan costs US$450,000 of interest."
      meta={["Up to 6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What will the loan cost each month?">
        <div className="t-fields">
          <NumField label="Loan amount" prefix="US$" step={50000} value={v.amount} onChange={set("amount")} />
          <NumField label="Interest rate, per year" suffix="%" step={0.25} value={v.ratePct} onChange={set("ratePct")} />
          <NumField label="Term" suffix="years" step={1} value={v.years} onChange={set("years")} />
          <NumField label="Upfront fee" suffix="% of loan" step={0.25} value={v.feePct} onChange={set("feePct")} />
          {kind === "balloon" && <NumField label="Final balloon" suffix="% of loan" step={5} value={v.balloonPct} onChange={set("balloonPct")} />}
        </div>
        <div style={{ marginTop: 24 }}>
          <Chips
            label="How it repays"
            value={kind}
            options={KINDS}
            onChange={(k) => {
              setTouched(true);
              setKind(k);
            }}
          />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Monthly payment</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.payment)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {r.months} monthly payments on {money(v.amount)} at {pct(v.ratePct, 2)}
                {r.balloon > 0 ? `, then ${money(r.balloon)} due on the last day.` : "."}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  { title: `Total interest: ${usd(r.totalInterest)}`, text: `${pct((r.totalInterest / v.amount) * 100, 1)} of the amount borrowed, over ${v.years} years.` },
                  { title: `Total cost with the fee: ${usd(r.totalCost)}`, text: `Interest plus an upfront fee of ${usd(r.fee)}.` },
                  { title: `Payments in the first year: ${usd(r.firstYear)}`, text: "Set this against your cash flow to see repayment cover." },
                  ...(r.balloon > 0
                    ? [{ title: `Due at maturity: ${usd(r.balloon)}`, text: "This has to be repaid or refinanced on the last day of the term." }]
                    : []),
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th className="num">Interest</th>
                      <th className="num">Principal</th>
                      <th className="num">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.years.map((y) => (
                      <tr key={y.year}>
                        <td>{y.year}</td>
                        <td className="num">{usd(y.interest)}</td>
                        <td className="num">{usd(y.principal)}</td>
                        <td className="num">{usd(y.closing)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this loan compared with what lenders would offer your business." />
          <IndicativeFine>The rate is held for the whole term and payments are monthly.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A repayment schedule for a business term loan: the monthly payment, the split between interest and principal each year, and what is left to pay at the end."
        who="Owners and CFOs comparing loan offers, planning a purchase, or checking what a new loan does to monthly cash flow."
        notFor="Revolving credit lines, where you draw and repay as you go. For loans priced with several fees and a floating margin, use the term sheet decoder."
      />

      <MethodBlock
        title="How the repayment is worked out"
        how={
          <>
            <p>
              The calculator turns the yearly rate into a monthly rate and the term into a number of months. For equal
              payments it solves for the level payment that brings the balance to zero on the last month.
            </p>
            <p>
              With a balloon, the payment brings the balance down to the balloon. On interest-only terms the balance
              never moves and the payment is one month of interest. Each month, interest is the balance times the monthly
              rate and the rest of the payment is principal.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Monthly rate r = yearly rate ÷ 12 · Months n = years × 12"}</span>
            <span className="f">{"Payment = (amount − final payment × (1 + r)^−n) × r ÷ (1 − (1 + r)^−n)"}</span>
            <span className="f">{"Interest for a month = opening balance × r"}</span>
            <span className="f">{"Total cost = total interest + amount × upfront fee"}</span>
          </>
        }
        example={
          <>
            <p>
              US$1.0M over 5 years at 9%, in equal payments. The monthly rate is 0.75% and there are 60 payments of
              US$20,758. Total interest is US$245,501. A 1% upfront fee adds US$10,000, so the total cost is US$255,501.
            </p>
            <p>
              With a 30% balloon the payment falls to US$16,781 and US$300,000 is due at the end. Total interest rises
              to US$306,851. Interest only, the payment is US$7,500 and the interest is US$450,000.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The calculator assumes one drawdown, monthly payments and a fixed rate. Quarterly payments, a floating
              rate, a grace period or a stepped schedule will give different figures.
            </p>
            <p>
              It shows what a loan costs. It does not say whether a lender will offer it. That depends on your cash flow,
              security and track record.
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
          <Link className="t-link" to="/dscr-calculator">
            Next: check your cash flow covers these payments →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="No outside figures are used. The amount, rate, term and fee are yours, and the formula is set out under Method."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Compare this loan with the market"
        body="Bring the offer you have and your numbers. We will tell you which kinds of lender would compete for it, and if the offer in hand is a good one, we will say so."
      />
    </ToolPage>
  );
}
