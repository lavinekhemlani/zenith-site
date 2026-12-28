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
  type Source,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { SBA_7A_MAX, sbaLoan } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/sba-loan-calculator";
const SLUG = "sba-loan-calculator";
const NAME = "SBA 7(a) Loan Calculator";

/* Figures and where each comes from (all read 28 Dec 2026; see src/v2/lib/toolMath.ts, sbaLoan):
   - Maximum variable rate over the base rate by loan size, guaranteed share, US$5M maximum, maturities:
     SBA, "Terms, conditions, and eligibility" and "7(a) loans".
   - Upfront guaranty fee for loans approved 1 Oct 2026 to 30 Sep 2027: SBA Information Notice 5000-881797.
   - Who pays the fee: 13 CFR 120.220.
   - Prime rate 7.25% on 22 Dec 2026: Federal Reserve H.15, release of 23 Dec 2026 ("Bank prime loan").
   Scope: standard 7(a) loans. 504, SBA Express, Export Working Capital and Working Capital Pilot loans are not covered. */
const SOURCES: Source[] = [
  {
    label: "US Small Business Administration, Terms, conditions, and eligibility (maximum rates, guaranteed share, maturities)",
    url: "https://www.sba.gov/partners/lenders/7a-loan-program/terms-conditions-eligibility",
    year: "page read December 2026",
  },
  {
    label: "US Small Business Administration, Information Notice 5000-881797, 7(a) Fees Effective October 1, 2026 for Fiscal Year 2027",
    url: "https://www.sba.gov/document/information-notice-5000-881797-fy-2027-7a-program-fees/",
    year: "published 3 September 2026",
  },
  {
    label: "Code of Federal Regulations, 13 CFR 120.220, Fees that Lender pays SBA",
    url: "https://www.law.cornell.edu/cfr/text/13/120.220",
    year: "page read December 2026",
  },
  {
    label: "Federal Reserve, H.15 Selected Interest Rates (bank prime loan rate)",
    url: "https://www.federalreserve.gov/releases/h15/",
    year: "release of 23 December 2026",
  },
];

const RELIEF: { value: "standard" | "relief"; label: string }[] = [
  { value: "standard", label: "Standard fee" },
  { value: "relief", label: "Manufacturer, food supply chain or rural" },
];

const RATE_ROWS: [string, string][] = [
  ["US$50,000 or less", "Base rate + 6.5%"],
  ["US$50,001 to US$250,000", "Base rate + 6.0%"],
  ["US$250,001 to US$350,000", "Base rate + 4.5%"],
  ["Over US$350,000", "Base rate + 3.0%"],
];
const FEE_ROWS: [string, string][] = [
  ["US$150,000 or less", "2% of the guaranteed portion"],
  ["US$150,001 to US$700,000", "3% of the guaranteed portion"],
  ["US$700,001 to US$5,000,000", "3.5% of the guaranteed portion up to US$1,000,000, plus 3.75% of the rest"],
  ["Any size, 12 months or less", "0.25% of the guaranteed portion"],
];

const FAQ: ToolFaq[] = [
  {
    question: "What is the maximum interest rate on an SBA 7(a) loan?",
    answer:
      "For a variable-rate 7(a) loan the SBA caps the lender's spread over the base rate by loan size: 6.5 points up to US$50,000, 6.0 points up to US$250,000, 4.5 points up to US$350,000 and 3.0 points above that. With prime at 7.25%, a loan over US$350,000 can carry at most 10.25%.",
  },
  {
    question: "How is the SBA guaranty fee calculated?",
    answer:
      "The fee is a percentage of the guaranteed portion, set by the size of the whole loan. For loans approved from 1 October 2026 to 30 September 2027 with a term over 12 months it is 2% up to US$150,000, 3% up to US$700,000, and above that 3.5% of the first US$1,000,000 guaranteed plus 3.75% of the rest.",
  },
  {
    question: "What is the guaranty fee on a US$2 million 7(a) loan?",
    answer:
      "The SBA guarantees 75% of a US$2,000,000 loan, which is US$1,500,000. The fee is 3.5% of the first US$1,000,000, US$35,000, plus 3.75% of the remaining US$500,000, US$18,750. The total is US$53,750.",
  },
  {
    question: "Who pays the guaranty fee?",
    answer:
      "The lender pays it to the SBA. Federal rules let the lender charge it to the borrower once the first disbursement has been made on a loan longer than 12 months, so ask for it in writing with the rest of the closing costs.",
  },
  {
    question: "Which 7(a) loans pay no upfront fee in fiscal year 2027?",
    answer:
      "Loans of US$700,000 or less to manufacturers in NAICS sectors 31 to 33, to the food supply chain industries the SBA lists, and to businesses in a rural area. SBA Express loans to veteran-owned businesses also carry no upfront fee.",
  },
];

export default function SbaLoanCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ amount: 1000000, years: 10, prime: 7.25, spread: 2.75 });
  const [relief, setRelief] = useState<"standard" | "relief">("standard");
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = sbaLoan({ ...v, relief: relief === "relief" });
  const problem =
    v.amount <= 0
      ? "Enter the loan amount."
      : v.amount > SBA_7A_MAX
        ? "The largest 7(a) loan is US$5,000,000. Enter that or less."
        : r.months <= 0
          ? "Enter the term in years."
          : null;
  const reliefApplies = relief === "relief" && v.amount <= 700000 && r.months > 12;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="SBA 7(a) Loan Calculator with Guaranty Fee | Zenith"
      description="Monthly payment, the SBA's maximum rate for your loan size, the fiscal year 2027 guaranty fee and the total cost of an SBA 7(a) loan. Indicative only."
      eyebrow="Free tool / Credit"
      h1="SBA 7(a) loan calculator for US small businesses"
      intro="Enter the amount, the term and the spread your lender has quoted over prime. The calculator returns the monthly payment, the most the SBA lets a lender charge on a loan of that size, the upfront guaranty fee and the total cost."
      answer="A US$1.0M SBA 7(a) loan over 10 years at prime plus 2.75%, which is 10.00% with prime at 7.25%, costs US$13,215 a month and US$585,809 of interest. The SBA guarantees 75%, and the upfront guaranty fee for fiscal year 2027 is 3.5% of that US$750,000, or US$26,250."
      meta={["5 inputs", "FY 2027 fee schedule", "Runs in your browser", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What will an SBA 7(a) loan cost?">
        <div className="t-fields">
          <NumField label="Loan amount" prefix="US$" step={25000} value={v.amount} onChange={set("amount")} note="The whole loan, up to US$5,000,000." />
          <NumField label="Term" suffix="years" step={1} value={v.years} onChange={set("years")} />
          <NumField label="Prime rate" suffix="%" step={0.25} value={v.prime} onChange={set("prime")} note="7.25% on 22 December 2026, Federal Reserve H.15." />
          <NumField label="Lender's spread over prime" suffix="points" step={0.25} value={v.spread} onChange={set("spread")} note="From your lender's quote." />
        </div>
        <div style={{ marginTop: 24 }}>
          <Chips
            label="Upfront fee"
            value={relief}
            options={RELIEF}
            onChange={(k) => {
              setTouched(true);
              setRelief(k);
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
                {r.months} monthly payments on {money(v.amount)} at {pct(r.rate, 2)}, with prime held at {pct(v.prime, 2)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: r.overMax
                      ? `Your rate of ${pct(r.rate, 2)} is above the SBA maximum of ${pct(r.maxRate, 2)}`
                      : `Your rate of ${pct(r.rate, 2)} is under the SBA's variable-rate maximum of ${pct(r.maxRate, 2)}`,
                    text: `On a variable-rate loan of this size a lender may add up to ${r.maxSpread.toFixed(1)} points to the base rate. At the maximum the payment would be ${usd(r.paymentAtMax)}.`,
                  },
                  {
                    title: `Upfront guaranty fee: ${usd(r.fee)}`,
                    text: reliefApplies
                      ? `The SBA guarantees ${r.guaranteedPct}% of the loan, ${money(r.guaranteed)}. Loans of US$700,000 or less to manufacturers, the listed food supply chain industries and rural businesses pay no upfront fee in fiscal year 2027.`
                      : `The SBA guarantees ${r.guaranteedPct}% of the loan, ${money(r.guaranteed)}. The fee is charged on that portion at the fiscal year 2027 rate for a loan of this size and term.`,
                  },
                  { title: `Total interest: ${usd(r.totalInterest)}`, text: `${pct((r.totalInterest / v.amount) * 100, 1)} of the amount borrowed over ${v.years} years, if prime does not move.` },
                  { title: `Total cost with the fee: ${usd(r.totalCost)}`, text: "Interest plus the guaranty fee. Your lender's own closing costs come on top." },
                ]}
              />
            </>
          )}
          <BookStep
            slug={SLUG}
            line={
              !problem && r.overMax
                ? "The quoted spread is above the SBA maximum. Get this quote reviewed by a Zenith partner before you sign."
                : "Get this loan reviewed by a Zenith partner before you apply."
            }
          />
          <IndicativeFine>Rates and fees are the SBA's published figures for standard 7(a) loans and can change.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The payment, the SBA's rate ceiling, the guaranty fee and the total cost of a standard 7(a) loan, on the fee schedule for loans approved from 1 October 2026 to 30 September 2027."
        who="US small business owners who have a 7(a) quote in hand, or want to know what one should look like before they talk to a lender."
        notFor="Borrowers on 504, SBA Express, Export Working Capital or Working Capital Pilot loans, which have their own rates and fees. Fixed-rate 7(a) loans have different rate ceilings from the ones shown here."
      />

      <Block label="The SBA's figures" title="Rate ceilings and fees on a 7(a) loan">
        <div className="t-split">
          <div>
            <h3>Most a lender may charge, variable rate</h3>
            <div className="t-table-wrap" style={{ marginTop: 16 }}>
              <table className="t-table">
                <thead>
                  <tr>
                    <th>Loan amount</th>
                    <th>Maximum rate</th>
                  </tr>
                </thead>
                <tbody>
                  {RATE_ROWS.map((row) => (
                    <tr key={row[0]} className={!problem && row[1].endsWith(`${r.maxSpread.toFixed(1)}%`) ? "is-on" : undefined}>
                      <td>{row[0]}</td>
                      <td>{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h3>Upfront guaranty fee, fiscal year 2027</h3>
            <div className="t-table-wrap" style={{ marginTop: 16 }}>
              <table className="t-table">
                <thead>
                  <tr>
                    <th>Loan amount</th>
                    <th>Fee</th>
                  </tr>
                </thead>
                <tbody>
                  {FEE_ROWS.map((row) => (
                    <tr key={row[0]}>
                      <td>{row[0]}</td>
                      <td>{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <p className="t-fine">
          The SBA guarantees 85% of loans up to US$150,000 and 75% of larger loans. Fees apply to loans approved from
          1 October 2026 to 30 September 2027. Sources are listed at the foot of the page.
        </p>
      </Block>

      <MethodBlock
        title="How the SBA loan cost is worked out"
        how={
          <>
            <p>
              The calculator adds your lender's spread to the prime rate and works out a level monthly payment over the
              term. It reads the SBA's ceiling for a loan of your size and tells you whether the quote sits inside it.
            </p>
            <p>
              It then takes the share of the loan the SBA guarantees and applies the upfront fee for the current fiscal
              year. Total cost is the interest over the term plus that fee.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Rate = prime rate + lender's spread"}</span>
            <span className="f">{"Payment = amount × monthly rate ÷ (1 − (1 + monthly rate)^−months)"}</span>
            <span className="f">{"Guaranteed portion = amount × 85% (up to US$150,000) or 75%"}</span>
            <span className="f">{"Total cost = payment × months − amount + guaranty fee"}</span>
          </>
        }
        example={
          <>
            <p>
              A business borrows US$1,000,000 over 10 years at prime plus 2.75 points. Prime is 7.25%, so the rate is
              10.00%, a quarter point under the 10.25% ceiling. The payment is US$13,215 a month and interest over the
              term comes to US$585,809.
            </p>
            <p>
              Three quarters of the loan is guaranteed, US$750,000. At 3.5% the fee is US$26,250, which takes the total
              cost to US$612,059.
            </p>
          </>
        }
        limits={
          <>
            <p>
              On a variable-rate loan the payment moves when prime moves. The calculator holds prime where you set it
              for the whole term.
            </p>
            <p>
              It leaves out the lender's packaging and closing costs, any prepayment charge, and the rule that treats two
              7(a) loans approved within 90 days as one loan for the fee. The SBA resets the fee schedule each fiscal
              year.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          A 7(a) loan stops at US$5,000,000. When a business needs more, or needs it on different terms, Zenith runs
          the lender process across banks, asset-based lenders, private credit funds and family offices.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. Zenith does not lend its own money and is not an SBA
          lender.
        </p>
        <p>
          <Link className="t-link" to="/dscr-calculator">
            Next: check the repayment cover a lender will test →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={SOURCES}
        note="Rate ceilings, the guaranteed share and the fee schedule are the SBA's published figures. The prime rate shown on load is the Federal Reserve's for 22 December 2026. Every other number is one you enter."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Need more than a 7(a) loan allows?"
        body="Bring the amount, the use of funds and your last two years of accounts. We will tell you which kinds of lender fit."
      />
    </ToolPage>
  );
}
