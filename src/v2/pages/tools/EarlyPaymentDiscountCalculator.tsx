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
  pct,
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { earlyPaymentDiscount } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/early-payment-discount-calculator";
const SLUG = "early-payment-discount-calculator";
const NAME = "Early Payment Discount Calculator";

/* Figures: user input only. No outside figure is used on this page; 2/10 net 30 is the example term, and the
   borrowing rate is the visitor's own.
   Maths (all in the browser, earlyPaymentDiscount in toolMath.ts):
     annual rate = discount / (100 − discount) x 365 / (net days − discount days)
     compound rate = (1 + discount / (100 − discount))^(365 / days) − 1
     cost of borrowing to pay early = amount paid x borrowing rate x days / 365 */

const cents = (n: number) => `US$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const FAQ: ToolFaq[] = [
  {
    question: "What does 2/10 net 30 mean?",
    answer:
      "The supplier offers a 2% discount if the invoice is paid within 10 days. If not, the full amount is due in 30 days. On a US$100,000 invoice the buyer can pay US$98,000 on day 10 or US$100,000 on day 30.",
  },
  {
    question: "What is the annual rate of a 2/10 net 30 discount?",
    answer:
      "37.24% as a simple rate. Paying 20 days early earns 2 on every 98 paid, which is 2.04%. There are 18.25 periods of 20 days in a year, and 2.04% × 18.25 = 37.24%. Compounded, it is 44.59%.",
  },
  {
    question: "Should you take an early payment discount?",
    answer:
      "Take it when the annual rate of the discount is higher than what it costs you to find the cash early. At 37.24% against a credit line at 9%, borrowing to pay on day 10 saves US$2,000 and costs US$483.29 in interest, a net gain of US$1,516.71 on a US$100,000 invoice.",
  },
  {
    question: "When is it better to skip the discount?",
    answer:
      "When you have no cash and no credit to draw on, or when the cash is needed for something that earns more. A discount of 0.5% for paying 20 days early works out at 9.17% a year. Against a credit line at 9% that is close to break-even.",
  },
  {
    question: "What does offering 2/10 net 30 cost a supplier?",
    answer:
      "The same rate, seen from the other side. A supplier that offers 2% for payment 20 days early is paying 37.24% a year to be paid sooner. If the supplier can borrow against its invoices for less, the discount is an expensive way to collect.",
  },
];

export default function EarlyPaymentDiscountCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ discountPct: 2, discountDays: 10, netDays: 30, invoice: 100000, borrowPct: 9 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = earlyPaymentDiscount(v);
  const problem =
    v.discountPct <= 0 || v.discountPct >= 100
      ? "Enter a discount between 0% and 100%."
      : v.netDays <= v.discountDays
        ? "The net days have to be more than the discount days."
        : v.invoice <= 0
          ? "Enter the invoice amount."
          : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Early Payment Discount Calculator: 2/10 Net 30 | Zenith"
      description="Work out the annual rate of an early payment discount such as 2/10 net 30, and whether taking it beats your cost of borrowing on one invoice."
      eyebrow="Free tool / CFO"
      h1="Early payment discount calculator for finance teams"
      intro="Enter the discount, the discount days, the net days, the invoice amount and your cost of borrowing. The calculator returns the annual rate of the discount and what you gain or lose by taking it."
      answer="A 2/10 net 30 discount is worth 37.24% a year as a simple rate: 2 ÷ 98 × 365 ÷ 20. On a US$100,000 invoice, paying US$98,000 on day 10 saves US$2,000. Borrowing the US$98,000 for 20 days at 9% costs US$483.29, so taking the discount leaves you US$1,516.71 ahead."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is the annual rate of this discount?">
        <div className="t-fields">
          <NumField label="Discount" suffix="%" step={0.25} value={v.discountPct} onChange={set("discountPct")} note="The 2 in 2/10 net 30." />
          <NumField label="Discount days" suffix="days" step={1} value={v.discountDays} onChange={set("discountDays")} note="Pay within this many days to earn the discount." />
          <NumField label="Net days" suffix="days" step={1} value={v.netDays} onChange={set("netDays")} note="When the full amount is due." />
          <NumField label="Invoice amount" prefix="US$" step={5000} value={v.invoice} onChange={set("invoice")} />
          <NumField label="Your cost of borrowing" suffix="%" step={0.25} value={v.borrowPct} onChange={set("borrowPct")} note="The rate on your credit line, or what your cash earns." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Annual rate of the discount</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.simple, 2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                Simple rate, for paying {r.days} days early. Compounded it is {pct(r.compound, 2)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: r.take ? `The discount beats your ${pct(v.borrowPct, 2)} cost of borrowing` : `The discount pays less than your cash costs`,
                    text: r.take
                      ? `The discount pays ${pct(r.simple, 2)} a year. Any source of cash that costs less than that makes paying early worth it.`
                      : `The discount pays ${pct(r.simple, 2)} a year and your cash costs ${pct(v.borrowPct, 2)}.`,
                  },
                  {
                    title: `Paying on day ${v.discountDays} saves ${cents(r.saved)}`,
                    text: `You pay ${cents(r.paid)} in place of ${cents(v.invoice)}, ${r.days} days sooner.`,
                  },
                  {
                    title: r.net >= 0 ? `After the cost of the cash you are ${cents(r.net)} ahead` : `After the cost of the cash you are ${cents(-r.net)} behind`,
                    text: `Finding ${cents(r.paid)} for ${r.days} days at ${pct(v.borrowPct, 2)} costs ${cents(r.borrowCost)}.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Choice</th>
                      <th className="num">Pay</th>
                      <th className="num">On day</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className={r.take ? "is-on" : undefined}>
                      <td>Take the discount</td>
                      <td className="num">{cents(r.paid)}</td>
                      <td className="num">{v.discountDays}</td>
                    </tr>
                    <tr className={r.take ? undefined : "is-on"}>
                      <td>Pay in full</td>
                      <td className="num">{cents(v.invoice)}</td>
                      <td className="num">{v.netDays}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this discount reviewed by a Zenith partner before you set a payment policy." />
          <IndicativeFine kind="advice">Rates use a 365-day year and assume you would otherwise pay on the due date.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The annual rate of an early payment discount, and the gain or loss from taking it on one invoice at your cost of borrowing."
        who="Finance teams deciding which supplier discounts to take, and suppliers working out what a discount costs them to offer."
        notFor="Buyers who already pay late. If you would have paid on day 60, taking the discount means giving up 50 days of credit, and the rate is lower than shown. Enter the day you would really pay as the net days."
      />

      <MethodBlock
        title="How the rate is worked out"
        how={
          <>
            <p>
              Paying early means paying the invoice less the discount. The discount as a share of that smaller amount
              is the return for one period, and the period is the number of days between the discount date and the
              due date.
            </p>
            <p>
              The calculator scales that return to a year, as a simple rate and as a compound rate. It then works out
              the interest on the early payment at your cost of borrowing for the same days and compares it with the
              discount.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Days = net days − discount days"}</span>
            <span className="f">{"Return for the period = discount ÷ (100 − discount)"}</span>
            <span className="f">{"Annual rate = return for the period × 365 ÷ days"}</span>
            <span className="f">{"Compound rate = (1 + return for the period)^(365 ÷ days) − 1"}</span>
            <span className="f">{"Cost of the cash = amount paid × cost of borrowing × days ÷ 365"}</span>
          </>
        }
        example={
          <>
            <p>
              A supplier invoices US$100,000 on terms of 2/10 net 30. Paying on day 10 costs US$98,000 and saves
              US$2,000. The payment is made 20 days early.
            </p>
            <p>
              The return for the period is 2,000 ÷ 98,000 = 2.04%. A year holds 365 ÷ 20 = 18.25 such periods, so the
              simple annual rate is 37.24%. The compound rate is 44.59%.
            </p>
            <p>
              The buyer draws on a credit line at 9% to pay early. Interest on US$98,000 for 20 days is 98,000 × 9% ×
              20 ÷ 365 = US$483.29. The net gain is 2,000 − 483.29 = US$1,516.71.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The rate assumes you can repeat the trade all year. One invoice earns only the discount on that invoice.
            </p>
            <p>
              It does not count the effect on your working capital. Paying every supplier 20 days sooner raises the
              cash tied up in the business, and a credit line used for this is no longer available for anything else.
            </p>
          </>
        }
      />

      <HowZenithHelps title="The Office of the CFO at Zenith" to="/office-of-the-cfo/finance-operations-and-bookkeeping" linkLabel="How Finance Operations and Bookkeeping works">
        <p>
          Zenith's Office of the CFO runs the payables ledger and the cash forecast, so each supplier discount is
          taken or skipped on the numbers.
        </p>
        <p className="t-mute">
          When paying early needs a facility, our credit placement team runs the lender process with lending partners.
          Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/line-of-credit-cost-calculator">
            Next: work out what your credit line really costs a year →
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
        title="Find out which supplier discounts are worth funding"
        body="Bring your payables ledger and your facility terms. We will tell you which discounts pay for themselves and how to fund them."
      />
    </ToolPage>
  );
}
