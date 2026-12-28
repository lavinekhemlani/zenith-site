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
import { evToEquity } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/enterprise-value-calculator";
const SLUG = "enterprise-value-calculator";
const NAME = "Enterprise to Equity Value Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, evToEquity in toolMath.ts):
     equity price = enterprise value − borrowings + cash + (working capital at closing − target working capital)
     proceeds = equity price − transaction costs
     your share = proceeds x your ownership */

const FAQ: ToolFaq[] = [
  {
    question: "What is the difference between enterprise value and equity value?",
    answer:
      "Enterprise value is the price of the business itself, before looking at how it is financed. Equity value is what is left for shareholders after the borrowings are repaid and the cash is counted. An offer for a private business may be stated as an enterprise value.",
  },
  {
    question: "How do you get from enterprise value to equity value?",
    answer:
      "Deduct borrowings, add cash, and adjust for working capital against the agreed target. An enterprise value of US$30.0M less US$6.0M of borrowings plus US$1.5M of cash, less a US$0.4M working capital shortfall, gives an equity price of US$25.1M.",
  },
  {
    question: "What does cash-free, debt-free mean?",
    answer:
      "It is common wording for an offer made on an enterprise value basis. The buyer prices the business as if it had no cash and no borrowings. At closing the seller keeps the cash, or is paid for it, and repays the borrowings out of the price.",
  },
  {
    question: "What is a working capital adjustment?",
    answer:
      "The sale agreement sets a target level of working capital the business should have at closing. If the actual figure is lower, the price is reduced dollar for dollar. If it is higher, the price goes up. In the example working capital of US$3.6M against a US$4.0M target takes US$400,000 off the price.",
  },
  {
    question: "What counts as borrowings in the calculation?",
    answer:
      "Bank loans, credit lines, leases and shareholder loans. A buyer may ask to add other items, such as unpaid tax, deferred payments for past acquisitions and bonuses triggered by the sale. Which of these are deducted is negotiated in the sale agreement.",
  },
];

export default function EnterpriseValueCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ ev: 30000000, borrowings: 6000000, cash: 1500000, workingCapital: 3600000, target: 4000000, costs: 900000, ownPct: 60 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = evToEquity(v);
  const problem = v.ev <= 0 ? "Enter the enterprise value." : v.ownPct > 100 ? "Ownership cannot be more than 100%." : r.proceeds <= 0 ? "Borrowings and costs are larger than the enterprise value, so nothing is left for shareholders." : null;
  const neg = (n: number) => (n < 0 ? `-${usd(-n)}` : usd(n));
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Enterprise Value to Equity Value Calculator | Zenith"
      description="Work out what shareholders receive from an enterprise value: less borrowings, plus cash, the working capital adjustment and transaction costs, and your own share."
      eyebrow="Free tool / M&A"
      h1="Enterprise to equity value calculator for sellers"
      intro="Enter the enterprise value in the offer, your borrowings and cash, working capital against the target, and the costs of the sale. The calculator returns what shareholders receive and your own share."
      answer="Equity value is enterprise value less borrowings, plus cash, adjusted for working capital. On a US$30.0M enterprise value with US$6.0M of borrowings, US$1.5M of cash and working capital US$0.4M under target, the equity price is US$25.1M. After US$0.9M of transaction costs shareholders receive US$24.2M, and a 60% holder receives US$14.52M before tax."
      meta={["7 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What do shareholders receive from this enterprise value?">
        <div className="t-fields">
          <NumField label="Enterprise value" prefix="US$" step={500000} value={v.ev} onChange={set("ev")} note="The headline price in the offer." />
          <NumField label="Borrowings" prefix="US$" step={250000} value={v.borrowings} onChange={set("borrowings")} note="Loans, credit lines, leases and shareholder loans to be repaid at closing." />
          <NumField label="Cash" prefix="US$" step={100000} value={v.cash} onChange={set("cash")} />
          <NumField label="Working capital at closing" prefix="US$" step={100000} min={-1e12} value={v.workingCapital} onChange={set("workingCapital")} note="Your estimate, on the definition in the offer." />
          <NumField label="Target working capital" prefix="US$" step={100000} min={-1e12} value={v.target} onChange={set("target")} note="The level the buyer expects. Enter the same figure if there is no target yet." />
          <NumField label="Transaction costs" prefix="US$" step={50000} value={v.costs} onChange={set("costs")} note="Advisers, lawyers and sale bonuses not already counted in borrowings." />
          <NumField label="Your ownership" suffix="%" step={1} value={v.ownPct} onChange={set("ownPct")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Shareholders receive</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.proceeds)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {pct(r.proceedsPct)} of the {money(v.ev)} enterprise value. Your {pct(v.ownPct, 0)} is {usd(r.share)}, before tax.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: r.netBorrowings >= 0 ? `Net borrowings take ${usd(r.netBorrowings)} off the price` : `Net cash adds ${usd(-r.netBorrowings)} to the price`,
                    text: `${money(v.borrowings)} of borrowings less ${money(v.cash)} of cash. Every dollar of net borrowings at closing comes off the equity price.`,
                  },
                  {
                    title:
                      r.wcAdjustment === 0
                        ? "Working capital is on target"
                        : r.wcAdjustment < 0
                          ? `Working capital is ${usd(-r.wcAdjustment)} under target`
                          : `Working capital is ${usd(r.wcAdjustment)} over target`,
                    text:
                      r.wcAdjustment === 0
                        ? "No adjustment is made to the price."
                        : r.wcAdjustment < 0
                          ? "The shortfall comes off the price dollar for dollar."
                          : "The excess is added to the price dollar for dollar.",
                  },
                  {
                    title: `Costs are ${pct(r.costsPct)} of the enterprise value`,
                    text: `${usd(v.costs)} is paid out of the equity price of ${usd(r.equityPrice)} before shareholders are paid.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Step</th>
                      <th className="num">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Enterprise value</td>
                      <td className="num">{usd(v.ev)}</td>
                    </tr>
                    <tr>
                      <td>Less borrowings</td>
                      <td className="num">{neg(-v.borrowings)}</td>
                    </tr>
                    <tr>
                      <td>Plus cash</td>
                      <td className="num">{usd(v.cash)}</td>
                    </tr>
                    <tr>
                      <td>Working capital adjustment</td>
                      <td className="num">{neg(r.wcAdjustment)}</td>
                    </tr>
                    <tr className="total">
                      <td>Equity price</td>
                      <td className="num">{usd(r.equityPrice)}</td>
                    </tr>
                    <tr>
                      <td>Less transaction costs</td>
                      <td className="num">{neg(-v.costs)}</td>
                    </tr>
                    <tr className="total">
                      <td>Shareholders receive</td>
                      <td className="num">{usd(r.proceeds)}</td>
                    </tr>
                    <tr>
                      <td>Your {pct(v.ownPct, 0)}</td>
                      <td className="num">{usd(r.share)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this bridge reviewed by a Zenith partner before you answer the offer." />
          <IndicativeFine kind="advice">Proceeds are shared in proportion to ownership, with no preference shares, escrow or tax.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The bridge from an enterprise value in an offer to the cash shareholders receive, with your own share."
        who="Owners who have an offer or a valuation stated as an enterprise value and want to know what it means for them."
        notFor="Companies with preference shares or convertible notes, where investors are paid before ordinary shareholders. Use the exit proceeds calculator for those. It also leaves out tax, escrows and earn-outs."
      />

      <MethodBlock
        title="How the bridge is worked out"
        how={
          <>
            <p>
              The calculator starts from the enterprise value. It deducts borrowings and adds cash. It then compares
              working capital at closing with the target and adds or deducts the difference.
            </p>
            <p>
              The result is the equity price. Transaction costs are paid out of it, and what remains is divided among
              shareholders in proportion to their ownership.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Equity price = enterprise value − borrowings + cash + (working capital − target)"}</span>
            <span className="f">{"Shareholders receive = equity price − transaction costs"}</span>
            <span className="f">{"Your share = shareholders receive × your ownership"}</span>
          </>
        }
        example={
          <>
            <p>
              A buyer offers an enterprise value of US$30,000,000 for a business. The
              business has US$6,000,000 of borrowings and US$1,500,000 of cash.
            </p>
            <p>
              The offer sets target working capital at US$4,000,000. The owner expects US$3,600,000 at closing, a
              shortfall of US$400,000. The equity price is 30,000,000 − 6,000,000 + 1,500,000 − 400,000 =
              US$25,100,000.
            </p>
            <p>
              Advisers, lawyers and sale bonuses cost US$900,000. Shareholders receive US$24,200,000, which is 80.7%
              of the enterprise value. The founder owns 60% and receives US$14,520,000 before tax.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The definitions decide the numbers. What counts as borrowings, what counts as cash and how working
              capital is measured are each negotiated, and a change in one definition can move the price by more than
              a change in the headline.
            </p>
            <p>
              Where the price is adjusted at closing, the final figures come from accounts drawn up as at the closing date and agreed afterwards. Your estimate today will differ from them.
            </p>
          </>
        }
      />

      <HowZenithHelps title="M&A at Zenith" to="/investment-banking/transaction-advisory" linkLabel="How M&A at Zenith works">
        <p>
          Zenith advises owners through a sale: valuation, buyer outreach and the structure of the price, including
          the definitions of borrowings, cash and working capital that turn a headline into proceeds.
        </p>
        <p className="t-mute">We act as adviser. Legal drafting of the sale agreement sits with your lawyers.</p>
        <p>
          <Link className="t-link" to="/exit-waterfall-calculator">
            Next: split the proceeds where investors hold preference shares →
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
        title="Know what the offer pays you before you reply"
        body="Bring the offer letter and your latest balance sheet. We will tell you which deductions to expect and which definitions to negotiate."
      />
    </ToolPage>
  );
}
