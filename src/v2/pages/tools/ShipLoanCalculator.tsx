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
import { shipLoan } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/ship-finance-calculator";
const SLUG = "ship-finance-calculator";
const NAME = "Ship Loan Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, shipLoan in toolMath.ts):
     quarterly instalment = loan / (profile years x 4)
     interest each quarter = balance x rate / 4
     balloon = loan − instalments paid over the term
     loan-to-value = balance / vessel value; minimum value = loan x clause percentage */

const FAQ: ToolFaq[] = [
  {
    question: "How are ship loan repayments calculated?",
    answer:
      "This calculator uses equal quarterly instalments of principal, with interest on the balance, and a balloon at maturity. The instalment is the loan divided by the number of quarters in the repayment profile. US$18.0M on a 15-year profile is US$300,000 a quarter.",
  },
  {
    question: "What is a repayment profile?",
    answer:
      "The number of years over which the loan would be repaid in full at the agreed instalment. When the profile is longer than the loan term, a balloon is left. A 5-year loan on a 15-year profile repays one third and leaves two thirds as a balloon.",
  },
  {
    question: "What is a minimum value clause?",
    answer:
      "A term that requires the vessel's market value to stay at or above a set percentage of the loan. At 130%, a US$18.0M loan needs a vessel worth US$23.4M. If the value falls below that, the loan agreement sets the remedy. It may require prepaying part of the loan or providing more security.",
  },
  {
    question: "What is loan-to-value on a ship?",
    answer:
      "The loan balance divided by the vessel's market value. US$18.0M against a US$30.0M vessel is 60%. A minimum value clause of 130% is the same test as a maximum loan-to-value of 76.9%.",
  },
  {
    question: "How is the balloon repaid?",
    answer:
      "From a sale of the vessel, from cash, or by refinancing. The lender will compare the balloon with what the vessel is likely to be worth at maturity, given its age then.",
  },
];

export default function ShipLoanCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ value: 30000000, loan: 18000000, rate: 7.5, term: 5, profile: 15, coverPct: 130, declinePct: 5 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const term = Math.min(20, Math.round(v.term));
  const r = shipLoan({ ...v, term });
  const problem =
    v.value <= 0
      ? "Enter the vessel's value."
      : v.loan <= 0
        ? "Enter the loan amount."
        : term <= 0
          ? "Enter the loan term in years."
          : v.profile < term
            ? "The repayment profile cannot be shorter than the loan term."
            : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Ship Finance Calculator: Payments, Balloon and LTV | Zenith"
      description="Work out a ship loan: quarterly instalments on a repayment profile, interest, the balloon, loan-to-value by year and the room under a minimum value clause."
      eyebrow="Free tool / Maritime"
      h1="Ship loan calculator for owners"
      intro="Enter the vessel's value, the loan, the rate, the term and the repayment profile. The calculator returns the quarterly payment, the balloon, loan-to-value by year and how far the vessel's value can fall before the minimum value clause is breached."
      answer="A ship loan on a repayment profile longer than its term leaves a balloon at maturity. US$18.0M against a US$30.0M vessel is 60% loan-to-value. At 7.5% over 5 years on a 15-year profile, the first quarterly payment is US$637,500 and the balloon is US$12.0M. With a 130% minimum value clause the vessel can lose 22% of its value before the clause is breached."
      meta={["7 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What are the payments and loan-to-value on a ship loan?">
        <div className="t-fields">
          <NumField label="Vessel value" prefix="US$" step={500000} value={v.value} onChange={set("value")} note="Market value from a broker's valuation." />
          <NumField label="Loan" prefix="US$" step={500000} value={v.loan} onChange={set("loan")} />
          <NumField label="Interest rate" suffix="% a year" step={0.25} value={v.rate} onChange={set("rate")} note="Reference rate plus margin." />
          <NumField label="Loan term" suffix="years" step={1} value={v.term} onChange={set("term")} />
          <NumField label="Repayment profile" suffix="years" step={1} value={v.profile} onChange={set("profile")} note="Same as the term for a loan with no balloon." />
          <NumField label="Minimum value clause" suffix="% of loan" step={5} value={v.coverPct} onChange={set("coverPct")} />
          <NumField label="Fall in vessel value" suffix="% a year" step={1} value={v.declinePct} onChange={set("declinePct")} note="Your own assumption, for the yearly table." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">First quarterly payment</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.firstPayment)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {usd(r.instalment)} of principal plus {usd(r.firstInterest)} of interest. The interest part falls each quarter as the loan is repaid.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Loan-to-value is ${pct(r.ltv)} on day one`,
                    text: `${money(v.loan)} against a vessel worth ${money(v.value)}. The vessel is worth ${pct(r.cover, 0)} of the loan.`,
                  },
                  {
                    title: `The balloon is ${usd(r.balloon)}`,
                    text: `${pct(r.balloonPct)} of the loan is still owed after ${term} years. It has to be repaid from a sale, from cash or by refinancing.`,
                  },
                  {
                    title: `The vessel can lose ${pct(r.roomPct)} of its value on day one before the clause is breached`,
                    text: `At ${pct(v.coverPct, 0)} of the loan the vessel has to be worth at least ${usd(r.minValue)} on day one. That is a maximum loan-to-value of ${pct(r.maxLtv)}.`,
                  },
                  {
                    title: r.firstBreach ? `On your assumption the clause is breached in year ${r.firstBreach}` : "On your assumption the clause holds every year",
                    text: `With the vessel losing ${pct(v.declinePct, 0)} of its value a year, loan-to-value is ${pct(r.years[term - 1].ltv)} at the end of year ${term}.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th className="num">Paid</th>
                      <th className="num">Loan at end</th>
                      <th className="num">LTV</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.years.map((y) => (
                      <tr key={y.year}>
                        <td>{y.year}</td>
                        <td className="num">{usd(y.paid)}</td>
                        <td className="num">{money(y.closing)}</td>
                        <td className="num">{pct(y.ltv)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="t-note" style={{ marginTop: 12 }}>
                Paid is principal plus interest for the year. Total interest over the term is {usd(r.totalInterest)}.
              </p>
            </>
          )}
          <BookStep slug={SLUG} line="Get this loan structure reviewed by a Zenith partner before you approach ship lenders." />
          <IndicativeFine kind="credit">The rate is held fixed, payments are quarterly and the balance is shown before the balloon is paid.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A repayment schedule for a loan secured on one vessel, with loan-to-value by year and the room under a minimum value clause."
        who="Shipowners and operators buying or refinancing a vessel, and comparing loan term sheets from banks and credit funds."
        notFor="Fleet facilities with several vessels and cross-security, or newbuilding loans drawn in stages. It does not test earnings against repayments; use the repayment cover calculator for that."
      />

      <MethodBlock
        title="How the ship loan is worked out"
        how={
          <>
            <p>
              The quarterly instalment is the loan divided by the number of quarters in the repayment profile.
              Interest each quarter is the balance times the yearly rate divided by four. The balloon is whatever is
              left at the end of the term.
            </p>
            <p>
              The calculator then reduces the vessel's value by your yearly percentage and compares it with the loan
              balance at each year end, as loan-to-value and against the minimum value clause.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Quarterly instalment = loan ÷ (profile years × 4)"}</span>
            <span className="f">{"Quarterly interest = balance × rate ÷ 4"}</span>
            <span className="f">{"Balloon = loan − instalment × term years × 4"}</span>
            <span className="f">{"Minimum vessel value = loan × clause percentage"}</span>
          </>
        }
        example={
          <>
            <p>
              An owner buys a vessel valued at US$30.0M with an US$18.0M loan, 60% loan-to-value. The loan runs for 5
              years at 7.5% on a 15-year profile, so the instalment is US$18.0M ÷ 60 quarters = US$300,000.
            </p>
            <p>
              The first quarter's interest is US$18.0M × 7.5% ÷ 4 = US$337,500, so the first payment is US$637,500.
              Over year 1 the owner pays US$1,200,000 of principal and US$1,316,250 of interest. After 20 instalments
              US$12.0M is left as the balloon.
            </p>
            <p>
              The minimum value clause is 130%, so the vessel has to be worth US$23.4M against the opening loan, a
              fall of 22% from today. If the vessel loses 5% a year it is worth US$28.5M after year 1 against a loan
              of US$16.8M, a loan-to-value of 58.9%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Vessel values move with freight markets and do not fall in a straight line. Test a sharper fall than
              you expect. The clause is tested on valuations from brokers named in the loan agreement, on the dates
              it sets.
            </p>
            <p>
              The rate is held fixed, while a floating-rate loan resets each period. Arrangement fees, commitment
              fees and the cost of interest rate hedging are left out.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith works with shipowners and operators on vessel finance: the lender pack, the structure of the loan
          and a process run across several lenders on one timeline.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/thesis/maritime">
            Read how we approach ship finance →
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
        title="Find out which lenders would fund your vessel"
        body="Bring the vessel's particulars, its valuation and its employment. We will tell you what loan-to-value and profile lenders are likely to offer."
      />
    </ToolPage>
  );
}
