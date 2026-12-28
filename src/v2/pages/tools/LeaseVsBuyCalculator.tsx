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
import { leaseVsBuy } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/lease-vs-buy-calculator";
const SLUG = "lease-vs-buy-calculator";
const NAME = "Lease or Buy Calculator";

/* Figures: user input only. No outside figure is used on this page; the example rates are not benchmarks.
   Maths (all in the browser, leaseVsBuy in toolMath.ts):
     discount rate = loan rate x (1 − tax rate)
     cost of leasing = present value of lease payments after tax
     cost of buying = price − present value of tax saved on depreciation − present value of the residual value
     implied lease rate = rate at which the lease payments and the residual repay the price */

const FAQ: ToolFaq[] = [
  {
    question: "Is it cheaper to lease or buy equipment?",
    answer:
      "It depends on the lease payment, the rate you can borrow at, what the equipment is worth at the end and your tax rate. In the example, buying US$500,000 of equipment with a loan at 8% costs US$354,443 in today's money after tax, and leasing it for US$115,000 a year costs US$363,316. Buying comes out US$8,873 cheaper.",
  },
  {
    question: "How do you compare a lease with a loan?",
    answer:
      "Put both on the same footing: the after-tax cost in today's money. For the lease that is the payments less the tax they save. For buying it is the price, less the tax saved on depreciation, less what the equipment is worth at the end. Both are discounted at your after-tax borrowing rate.",
  },
  {
    question: "What is the implied interest rate in a lease?",
    answer:
      "The rate at which the lease payments, plus the residual value the lessor keeps, repay the price of the equipment. In the example payments of US$115,000 a year for five years and a US$75,000 residual on a US$500,000 machine imply 8.72%. Compare it with the rate on a loan.",
  },
  {
    question: "Why does the residual value matter so much?",
    answer:
      "When you buy, the equipment is yours at the end and you can sell it or keep using it. When you lease, the lessor keeps it. The higher the value at the end, the more buying is worth. Equipment that is obsolete in five years has little residual value, and leasing may look better.",
  },
  {
    question: "What does this calculator leave out?",
    answer:
      "Maintenance and insurance, which it treats as the same on both routes. Deposits and fees. Faster tax depreciation, where your country allows it. A purchase option at the end of the lease. And the effect of each route on your loan covenants.",
  },
];

export default function LeaseVsBuyCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ price: 500000, lease: 115000, years: 5, residual: 75000, loanRate: 8, taxPct: 25 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = leaseVsBuy(v);
  const problem =
    v.price <= 0
      ? "Enter the price of the equipment."
      : v.years < 1
        ? "Enter a term of at least one year."
        : v.lease <= 0
          ? "Enter the yearly lease payment."
          : v.residual > v.price
            ? "The value at the end cannot be more than the price."
            : v.taxPct >= 100
              ? "The tax rate has to be below 100%."
              : null;
  const buy = r.cheaper === "buy";
  const n = Math.round(v.years);
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Lease vs Buy Calculator for Business Equipment | Zenith"
      description="Compare leasing business equipment with buying it on a loan: the after-tax cost of each route in today's money, the cheaper one and the rate implied in the lease."
      eyebrow="Free tool / Credit"
      h1="Lease or buy calculator for business equipment"
      intro="Enter the price, the lease payment, the term, what the equipment will be worth at the end, your loan rate and your tax rate. The calculator returns the cost of each route in today's money and the cheaper one."
      answer="Compare the after-tax cost of each route in today's money. On US$500,000 of equipment over five years, with a US$75,000 value at the end, a loan at 8% and tax at 25%, buying costs US$354,443 and leasing at US$115,000 a year costs US$363,316. Buying is cheaper by US$8,873. The lease carries an implied rate of 8.72%."
      meta={["6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="Is it cheaper to lease or buy this equipment?">
        <div className="t-fields">
          <NumField label="Price of the equipment" prefix="US$" step={10000} value={v.price} onChange={set("price")} />
          <NumField label="Lease payment a year" prefix="US$" step={1000} value={v.lease} onChange={set("lease")} note="Paid at the end of each year." />
          <NumField label="Term" suffix="years" step={1} value={v.years} onChange={set("years")} note="The lease term, and how long you would keep the equipment if you bought it." />
          <NumField label="Value at the end" prefix="US$" step={5000} value={v.residual} onChange={set("residual")} note="What the equipment could be sold for when the term ends." />
          <NumField label="Loan rate" suffix="%" step={0.25} value={v.loanRate} onChange={set("loanRate")} note="The rate you would pay to borrow the price." />
          <NumField label="Tax rate" suffix="%" step={1} value={v.taxPct} onChange={set("taxPct")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">{buy ? "Buying is cheaper by" : "Leasing is cheaper by"}</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.saving)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                In today's money, after tax, over {n} {n === 1 ? "year" : "years"}. Buying costs {usd(r.buyCost)} and leasing costs {usd(r.leaseCost)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  ...(Number.isFinite(r.implied)
                    ? [
                        {
                          title: `The lease carries an implied rate of ${pct(r.implied, 2)}`,
                          text: `Your loan rate is ${pct(v.loanRate, 2)}. The implied rate is what the lessor earns if the equipment is worth ${money(v.residual)} when it comes back.`,
                        },
                      ]
                    : []),
                  {
                    title: `The two routes cost the same at a lease payment of ${usd(r.breakEvenLease)}`,
                    text: `You are quoted ${usd(v.lease)} a year. ${buy ? "Below the break-even figure, leasing becomes the cheaper route." : "Above the break-even figure, buying becomes the cheaper route."}`,
                  },
                  {
                    title: `Owning is worth ${usd(r.shield)} a year in tax on depreciation`,
                    text: `Depreciation of ${usd(r.depreciation)} a year at ${pct(v.taxPct, 0)} tax. The lease payments are deducted in full in their place if you lease.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Route</th>
                      <th className="num">Paid a year</th>
                      <th className="num">Cost today, after tax</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className={buy ? "is-on" : undefined}>
                      <td>Buy with a loan</td>
                      <td className="num">{usd(r.loanPayment)}</td>
                      <td className="num">{usd(r.buyCost)}</td>
                    </tr>
                    <tr className={buy ? undefined : "is-on"}>
                      <td>Lease</td>
                      <td className="num">{usd(v.lease)}</td>
                      <td className="num">{usd(r.leaseCost)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="t-note" style={{ marginTop: 10 }}>
                The loan payment is a level yearly payment on the full price at {pct(v.loanRate, 2)}, before tax.
              </p>
            </>
          )}
          <BookStep slug={SLUG} line="Get this comparison reviewed by a Zenith partner before you sign the lease or the loan." />
          <IndicativeFine kind="credit">Tax is modelled as straight-line depreciation for an owner and full deduction of lease payments. It assumes you have taxable profit to use both, that the equipment sells at its book value, and it discounts the end value at the same rate as the payments. Your tax rules may differ.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="An after-tax comparison of leasing equipment against buying it with a loan, in today's money, with the rate implied in the lease."
        who="CFOs and owners with a lease quote and a loan quote for the same equipment, who want to compare them on one basis."
        notFor="Property, where the sale and leaseback calculator fits better. Cars for personal use. Short rentals of a few months, where the choice is about convenience and the equipment is never yours to sell."
      />

      <MethodBlock
        title="How the two routes are compared"
        how={
          <>
            <p>
              The calculator discounts every cash flow at your loan rate after tax. For the lease it takes each
              payment less the tax it saves and adds up the present values.
            </p>
            <p>
              For buying it starts with the price. It deducts the present value of the tax saved on depreciation,
              spread evenly over the term down to the value at the end. It then deducts the present value of that end
              value, because an owner can sell the equipment.
            </p>
            <p>
              Interest on the loan does not appear as a separate line. Discounting at the after-tax loan rate already
              accounts for it.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Discount rate = loan rate × (1 − tax rate)"}</span>
            <span className="f">{"Cost of leasing = present value of lease payment × (1 − tax rate)"}</span>
            <span className="f">{"Depreciation = (price − value at the end) ÷ years"}</span>
            <span className="f">{"Cost of buying = price − present value of depreciation × tax rate − present value of the value at the end"}</span>
          </>
        }
        example={
          <>
            <p>
              A packaging company needs a US$500,000 machine for five years. It expects the machine to be worth
              US$75,000 at the end. Its bank will lend at 8%, and it pays tax at 25%, so the discount rate is 6%.
              A lessor quotes US$115,000 a year.
            </p>
            <p>
              Leasing: each payment costs 115,000 × 0.75 = US$86,250 after tax. Five of them at 6% are worth
              US$363,316 today.
            </p>
            <p>
              Buying: depreciation is (500,000 − 75,000) ÷ 5 = US$85,000 a year, which saves US$21,250 of tax. Those
              savings are worth US$89,513 today, and the US$75,000 end value is worth US$56,044. The cost is 500,000 −
              89,513 − 56,044 = US$354,443.
            </p>
            <p>
              The gap is US$8,873 in favour of buying. The lease would cost the same at US$112,191 a year.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The value at the end is an estimate, and the answer is sensitive to it. Test a lower figure. If the
              machine is worth nothing after five years in the example, leasing becomes cheaper.
            </p>
            <p>
              The comparison assumes you can borrow the full price. A loan that needs a deposit, or that uses up
              borrowing room you want for something else, changes the picture in ways this calculator does not price.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges credit facilities: the lender pack, a shortlist of lenders that fit the asset, one timeline
          and a comparison of the offers on cost and terms.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/sale-leaseback-calculator">
            Next: release cash from equipment or property you already own →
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
        title="Compare the lease quote with what a lender would offer"
        body="Bring the lease quote and the equipment details. We will tell you what loan terms are realistic and which route costs less."
      />
    </ToolPage>
  );
}
