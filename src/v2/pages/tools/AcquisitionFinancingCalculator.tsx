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
  times,
  usd,
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { acquisitionFinance } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/lbo-calculator";
const SLUG = "lbo-calculator";
const NAME = "Acquisition Financing Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, acquisitionFinance in toolMath.ts):
     price = EBITDA x purchase multiple; loan = EBITDA x loan multiple; equity = price − loan
     payment = loan x monthly rate / (1 − (1 + monthly rate)^−months); cover = EBITDA / (payment x 12)
     loan owed at exit = value today of the payments still to make
     exit value = EBITDA x (1 + growth)^years held x exit multiple; equity at exit = exit value − loan owed
     yearly return = (equity at exit / equity in)^(1 / years held) − 1 */

const FAQ: ToolFaq[] = [
  {
    question: "How much can I borrow to buy a business?",
    answer:
      "It depends on the target's EBITDA and on how well that EBITDA covers the repayments. Enter the loan as a multiple of EBITDA and the calculator shows both. At 3.0x EBITDA of US$2.0M, the loan is US$6.0M and EBITDA covers the repayments 1.67 times.",
  },
  {
    question: "What is an LBO?",
    answer:
      "A leveraged buyout is the purchase of a company paid for partly with a loan that the company's own cash flow repays. The buyer puts in equity for the rest. As the loan is repaid, more of the company's value belongs to the buyer.",
  },
  {
    question: "How is the return on equity worked out?",
    answer:
      "Take the value of the business at exit, subtract the loan still owed, and compare the result with the equity put in. In the example US$4.0M of equity becomes US$10,604,245 after 5 years, which is 2.65 times the money and 21.5% a year.",
  },
  {
    question: "Where does the return come from?",
    answer:
      "From three places: repaying the loan, growth in EBITDA, and any change in the multiple. In the example the multiple stays at 5.0x. With no growth at all, repaying the loan alone would still turn US$4.0M into US$7,841,429, a return of 14.4% a year.",
  },
  {
    question: "What does a simple model like this leave out?",
    answer:
      "Tax, capital spending, working capital, deal fees and any cash that builds up in the business. It also treats EBITDA as cash available for repayments. Use the repayment cover calculator to test cover after tax and capital spending.",
  },
];

export default function AcquisitionFinancingCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ ebitda: 2000000, buyMultiple: 5, loanMultiple: 3, rate: 10, loanYears: 7, growthPct: 5, exitMultiple: 5, holdYears: 5 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = acquisitionFinance(v);
  const problem =
    v.ebitda <= 0
      ? "Enter the EBITDA of the business you are buying."
      : v.buyMultiple <= 0
        ? "Enter the purchase multiple."
        : v.loanYears <= 0
          ? "Enter the loan term in years."
          : v.holdYears <= 0
            ? "Enter the years you plan to hold the business."
            : null;
  const thin = r.cover < 1;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="LBO Calculator: Acquisition Loan, Equity and Return | Zenith"
      description="A simple LBO calculator for business buyers: price from an EBITDA multiple, the loan and equity needed, repayment cover, and the return on equity at exit."
      eyebrow="Free tool / M&A"
      h1="Acquisition financing calculator for business buyers"
      intro="Enter the target's EBITDA, the multiple you would pay and the loan a lender would give. The calculator returns the equity you need, how well EBITDA covers the repayments, and the return on your equity at exit."
      answer="A business with US$2.0M of EBITDA bought at 5.0x costs US$10.0M. With a loan of 3.0x EBITDA, US$6.0M at 10% over 7 years, the buyer needs US$4.0M of equity and EBITDA covers the repayments 1.67 times. After 5 years of 5% growth and a sale at 5.0x, the equity is worth US$10,604,245, a return of 21.5% a year."
      meta={["8 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What equity and cover does this loan give me?">
        <div className="t-fields">
          <NumField label="Target's EBITDA" prefix="US$" step={100000} value={v.ebitda} onChange={set("ebitda")} note="Last 12 months, adjusted." />
          <NumField label="Purchase multiple" suffix="x EBITDA" step={0.25} value={v.buyMultiple} onChange={set("buyMultiple")} />
          <NumField label="Loan multiple" suffix="x EBITDA" step={0.25} value={v.loanMultiple} onChange={set("loanMultiple")} note="What a lender has indicated." />
          <NumField label="Loan rate" suffix="%" step={0.25} value={v.rate} onChange={set("rate")} />
          <NumField label="Loan term" suffix="years" step={1} value={v.loanYears} onChange={set("loanYears")} note="Repaid in equal monthly payments." />
          <NumField label="EBITDA growth a year" suffix="%" step={0.5} value={v.growthPct} onChange={set("growthPct")} />
          <NumField label="Exit multiple" suffix="x EBITDA" step={0.25} value={v.exitMultiple} onChange={set("exitMultiple")} />
          <NumField label="Years held" suffix="years" step={1} value={v.holdYears} onChange={set("holdYears")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Equity needed</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.equity)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {pct(r.equityPct)} of a {money(r.price)} price. The loan pays the other {money(r.loan)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: thin
                      ? `EBITDA does not cover repayments of ${usd(r.yearly)} a year`
                      : `Repayments of ${usd(r.yearly)} a year, covered ${times(r.cover)} by EBITDA`,
                    text: `${usd(r.payment)} a month at ${pct(v.rate, 2)} over ${v.loanYears} years. Cover here is EBITDA over repayments, before tax and capital spending.`,
                  },
                  {
                    title: `${usd(r.balance)} of the loan is still owed after ${v.holdYears} years`,
                    text: `${pct(r.repaidPct)} of the ${money(r.loan)} has been repaid from the cash flow of the business.`,
                  },
                  {
                    title: `The business is worth ${usd(r.exitValue)} at exit`,
                    text: `EBITDA of ${usd(r.exitEbitda)} after growing ${pct(v.growthPct, 2)} a year, at ${v.exitMultiple.toFixed(1)}x.`,
                  },
                  {
                    title: r.exitEquity > 0 ? `Your ${money(r.equity)} of equity becomes ${usd(r.exitEquity)}` : "The exit value does not repay the loan",
                    text:
                      r.exitEquity > 0 && Number.isFinite(r.returnPct)
                        ? `${times(r.multiple)} the money, a return of ${pct(r.returnPct)} a year, before fees and tax.`
                        : "On these inputs nothing is left for the equity after the loan is repaid.",
                  },
                ]}
              />
            </>
          )}
          <BookStep
            slug={SLUG}
            line="Get this acquisition structure reviewed by a Zenith partner before you make an offer."
          />
          <IndicativeFine>Tax, capital spending, working capital and deal fees are left out.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A one-page model of buying a business with a loan and equity: what you pay, what you borrow, what the repayments take from EBITDA, and what your equity is worth when you sell."
        who="Business buyers, search funds, independent sponsors and owners planning an acquisition who want a first read before they pay for a full model."
        notFor="Final bids, lender submissions or investment committee papers. Those need a monthly model with tax, capital spending and working capital, and a quality of earnings review."
      />

      <MethodBlock
        title="How the purchase and the return are worked out"
        how={
          <>
            <p>
              The calculator multiplies EBITDA by the purchase multiple to get the price and by the loan multiple to
              get the loan. The gap is the equity. It works out the level monthly payment on the loan and divides
              EBITDA by a year of payments to get cover.
            </p>
            <p>
              For the exit it grows EBITDA at your rate for the years held, applies the exit multiple, and subtracts
              the loan still owed on that date. The return is the yearly rate that turns the equity put in into the
              equity taken out.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Price = EBITDA × purchase multiple"}</span>
            <span className="f">{"Equity = price − EBITDA × loan multiple"}</span>
            <span className="f">{"Cover = EBITDA ÷ (monthly payment × 12)"}</span>
            <span className="f">{"Equity at exit = EBITDA × (1 + growth)^years × exit multiple − loan still owed"}</span>
            <span className="f">{"Return = (equity at exit ÷ equity)^(1 ÷ years) − 1"}</span>
          </>
        }
        example={
          <>
            <p>
              A buyer finds a distributor with US$2.0M of EBITDA and agrees 5.0x, a price of US$10.0M. A lender
              indicates 3.0x EBITDA, US$6.0M, at 10% over 7 years. The buyer needs US$4.0M of equity.
            </p>
            <p>
              The payment is US$99,607 a month, US$1,195,285 a year. EBITDA covers that 1.67 times. After 60 payments
              US$2,158,571 is still owed.
            </p>
            <p>
              EBITDA grows 5% a year to US$2,552,563. At 5.0x the business sells for US$12,762,816. After the loan the
              buyer keeps US$10,604,245, which is 2.65x the equity and 21.5% a year.
            </p>
          </>
        }
        limits={
          <>
            <p>
              EBITDA is not cash. Tax, capital spending and working capital come out before repayments, so true cover
              is lower than the figure shown. The model also assumes cash left after repayments is spent or paid out
              and does not build up.
            </p>
            <p>
              The return rests on the exit multiple and the growth rate, and both are guesses. Run it with the exit
              multiple one turn lower and with no growth before you rely on it.
            </p>
          </>
        }
      />

      <HowZenithHelps title="M&A at Zenith" to="/investment-banking/transaction-advisory" linkLabel="How M&A at Zenith works">
        <p>
          Zenith advises buyers through an acquisition: valuation, the financing structure, the lender process and
          diligence, with a finance team that can run the numbers on the target.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/dscr-calculator">
            Next: test repayment cover after tax and capital spending →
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
        title="Find out what lenders would put behind your offer"
        body="Bring the target's last three years of accounts and the price under discussion. We will tell you what loan the business is likely to support."
      />
    </ToolPage>
  );
}
