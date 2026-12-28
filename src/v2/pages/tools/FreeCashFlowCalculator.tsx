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
import { freeCashFlow } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/free-cash-flow-calculator";
const SLUG = "free-cash-flow-calculator";
const NAME = "Free Cash Flow Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, freeCashFlow in toolMath.ts):
     free cash flow before interest = EBITDA − cash taxes − capital spending − increase in working capital
     free cash flow = that − interest paid
     cash left = free cash flow − scheduled loan repayments
     cover = free cash flow before interest / (interest + repayments) */

const FAQ: ToolFaq[] = [
  {
    question: "What is free cash flow?",
    answer:
      "The cash a business produces after paying its taxes, funding its working capital and paying for capital spending. It is what is left for lenders and shareholders. This calculator shows it before interest and after interest.",
  },
  {
    question: "How do you calculate free cash flow from EBITDA?",
    answer:
      "Deduct cash taxes, capital spending and the increase in working capital. With US$5.0M of EBITDA, US$0.8M of tax, US$1.2M of capital spending and a US$0.4M rise in working capital, free cash flow before interest is US$2.6M. Deduct US$0.6M of interest and it is US$2.0M.",
  },
  {
    question: "Why is free cash flow lower than EBITDA?",
    answer:
      "EBITDA is measured before tax, before capital spending and before the cash tied up in receivables and inventory. A growing business can report rising EBITDA while its free cash flow falls, because growth needs more working capital and more equipment.",
  },
  {
    question: "What is cash conversion?",
    answer:
      "Free cash flow before interest as a share of EBITDA. In the example it is 52%: of each dollar of EBITDA, 52 cents is available to pay lenders and shareholders.",
  },
  {
    question: "Is free cash flow the same as operating cash flow?",
    answer:
      "No. Operating cash flow in a cash flow statement is before capital spending. Free cash flow is operating cash flow less capital spending. In the example, with interest counted in operating cash flow, operating cash flow is US$3.2M and free cash flow is US$2.0M.",
  },
];

export default function FreeCashFlowCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ revenue: 25000000, ebitda: 5000000, tax: 800000, capex: 1200000, wcIncrease: 400000, interest: 600000, principal: 1000000 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = freeCashFlow(v);
  const problem = v.ebitda === 0 && v.revenue === 0 ? "Enter EBITDA for the year." : null;
  const neg = (n: number) => (n < 0 ? `-${usd(-n)}` : usd(n));
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Free Cash Flow Calculator: FCF from EBITDA | Zenith"
      description="Work out free cash flow from EBITDA, cash taxes, capital spending and working capital, before and after interest, with cash conversion and cover of loan repayments."
      eyebrow="Free tool / CFO"
      h1="Free cash flow calculator for CFOs and founders"
      intro="Enter EBITDA, cash taxes, capital spending, the change in working capital, interest and loan repayments for one year. The calculator returns free cash flow before and after interest and what is left once lenders are paid."
      answer="Free cash flow is EBITDA less cash taxes, capital spending and the increase in working capital, then less interest. A business with US$5.0M of EBITDA, US$0.8M of tax, US$1.2M of capital spending and US$0.4M more working capital produces US$2.6M before interest. After US$0.6M of interest, free cash flow is US$2.0M, 8% of US$25.0M revenue."
      meta={["7 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my free cash flow?">
        <div className="t-fields">
          <NumField label="Revenue" prefix="US$" step={500000} value={v.revenue} onChange={set("revenue")} note="For the same 12 months." />
          <NumField label="EBITDA" prefix="US$" step={100000} min={-1e12} value={v.ebitda} onChange={set("ebitda")} />
          <NumField label="Cash taxes paid" prefix="US$" step={50000} value={v.tax} onChange={set("tax")} />
          <NumField label="Capital spending" prefix="US$" step={50000} value={v.capex} onChange={set("capex")} note="Equipment, property and capitalised software." />
          <NumField label="Increase in working capital" prefix="US$" step={50000} min={-1e12} value={v.wcIncrease} onChange={set("wcIncrease")} note="Enter a negative figure if it fell." />
          <NumField label="Interest paid" prefix="US$" step={50000} value={v.interest} onChange={set("interest")} />
          <NumField label="Scheduled loan repayments" prefix="US$" step={50000} value={v.principal} onChange={set("principal")} note="Principal due in the year." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Free cash flow after interest</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{neg(r.afterInterest)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                Before loan repayments{v.revenue > 0 ? `. That is ${pct(r.margin)} of ${money(v.revenue)} revenue.` : "."}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Before interest the business produces ${neg(r.beforeInterest)}`,
                    text: `${pct(r.conversion, 0)} of EBITDA turns into cash once tax, capital spending and working capital are paid for.`,
                  },
                  {
                    title: Number.isFinite(r.cover) ? `That covers interest and repayments ${times(r.cover)}` : "There is no interest or repayment to cover",
                    text: Number.isFinite(r.cover)
                      ? `${neg(r.beforeInterest)} against ${usd(r.service)} due to lenders in the year.`
                      : "Enter interest and scheduled repayments to see how many times cash flow covers them.",
                  },
                  {
                    title: r.left >= 0 ? `${usd(r.left)} is left after lenders are paid` : `The business is ${usd(-r.left)} short after lenders are paid`,
                    text:
                      r.left >= 0
                        ? "Available for dividends, acquisitions, extra repayments or the cash balance."
                        : "The gap has to come from cash in the bank, new borrowing or new equity.",
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Line</th>
                      <th className="num">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>EBITDA</td>
                      <td className="num">{neg(v.ebitda)}</td>
                    </tr>
                    <tr>
                      <td>Cash taxes</td>
                      <td className="num">{neg(-v.tax)}</td>
                    </tr>
                    <tr>
                      <td>Capital spending</td>
                      <td className="num">{neg(-v.capex)}</td>
                    </tr>
                    <tr>
                      <td>Increase in working capital</td>
                      <td className="num">{neg(-v.wcIncrease)}</td>
                    </tr>
                    <tr className="total">
                      <td>Free cash flow before interest</td>
                      <td className="num">{neg(r.beforeInterest)}</td>
                    </tr>
                    <tr>
                      <td>Interest paid</td>
                      <td className="num">{neg(-v.interest)}</td>
                    </tr>
                    <tr className="total">
                      <td>Free cash flow</td>
                      <td className="num">{neg(r.afterInterest)}</td>
                    </tr>
                    <tr>
                      <td>Loan repayments</td>
                      <td className="num">{neg(-v.principal)}</td>
                    </tr>
                    <tr className="total">
                      <td>Cash left</td>
                      <td className="num">{neg(r.left)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this cash flow reviewed by a Zenith partner before you take it to a lender." />
          <IndicativeFine kind="advice">Taxes are the cash taxes you paid, so the figure before interest already includes the tax relief on your interest.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="One year of free cash flow built up from EBITDA, before and after interest, with the cash left once loan repayments are made."
        who="CFOs and founders preparing for a lender, a buyer or a board, who need to show how much of EBITDA turns into cash."
        notFor="Banks and lending businesses, whose cash flows are not measured from EBITDA. It is not a multi-year forecast or a valuation."
      />

      <MethodBlock
        title="How free cash flow is worked out"
        how={
          <>
            <p>
              The calculator starts from EBITDA and deducts the cash that has to be spent to keep the business
              running: taxes, capital spending and any increase in working capital. That is free cash flow before
              interest.
            </p>
            <p>
              It then deducts interest to give free cash flow, and scheduled loan repayments to give the cash left.
              Cover is the figure before interest divided by interest and repayments together.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Free cash flow before interest = EBITDA − cash taxes − capital spending − increase in working capital"}</span>
            <span className="f">{"Free cash flow = free cash flow before interest − interest paid"}</span>
            <span className="f">{"Cash left = free cash flow − loan repayments"}</span>
            <span className="f">{"Cash conversion = free cash flow before interest ÷ EBITDA"}</span>
          </>
        }
        example={
          <>
            <p>
              A distributor has US$25.0M of revenue and US$5.0M of EBITDA. In the year it paid US$800,000 of tax,
              spent US$1,200,000 on equipment, and its receivables and inventory grew by US$400,000 more than its
              payables.
            </p>
            <p>
              Free cash flow before interest is US$5,000,000 − US$800,000 − US$1,200,000 − US$400,000 = US$2,600,000,
              which is 52% of EBITDA. Interest of US$600,000 leaves free cash flow of US$2,000,000, 8% of revenue.
            </p>
            <p>
              Loan repayments of US$1,000,000 leave US$1,000,000. Cash flow before interest covers the US$1,600,000
              due to lenders 1.63 times.
            </p>
          </>
        }
        limits={
          <>
            <p>
              One year can mislead. A large order, a delayed tax payment or a postponed purchase of equipment moves
              the figure. Look at three years, and separate the capital spending that maintains the business from
              the part that grows it.
            </p>
            <p>
              A valuation uses free cash flow before interest with tax worked out as if the company had no
              borrowings. This calculator uses the tax you paid, so its figure before interest is slightly higher
              than that measure when you pay interest.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Fractional CFO at Zenith" to="/office-of-the-cfo/fractional-cfo" linkLabel="How a fractional CFO engagement works">
        <p>
          A Zenith fractional CFO owns the model, the monthly close, and cash and covenant management, so the cash
          flow a lender sees ties back to your accounts.
        </p>
        <p className="t-mute">
          Where the business needs credit, our credit placement team runs the lender process with lending partners.
          Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/dscr-calculator">
            Next: test repayment cover against a lender's minimum →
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
        title="Find out how much credit your free cash flow supports"
        body="Bring three years of accounts and this year's forecast. We will tell you what a lender is likely to size against your cash flow."
      />
    </ToolPage>
  );
}
