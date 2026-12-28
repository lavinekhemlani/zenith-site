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
import { sellerNote } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/seller-financing-calculator";
const SLUG = "seller-financing-calculator";
const NAME = "Seller Financing Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, sellerNote in toolMath.ts):
     seller note = price − down payment
     payment = (note − balloon x (1 + monthly rate)^−months) x monthly rate / (1 − (1 + monthly rate)^−months)
     interest = payment x months + balloon − note
     total received by the seller = down payment + payments + balloon */

const FAQ: ToolFaq[] = [
  {
    question: "What is seller financing?",
    answer:
      "The seller of a business lets the buyer pay part of the price over time. The buyer pays a down payment at closing and signs a note for the rest, with a rate, a term and a payment schedule. The seller acts as a lender for that part of the price.",
  },
  {
    question: "How are the payments on a seller note calculated?",
    answer:
      "With the standard loan formula, on the note amount less the value today of any balloon. A US$600,000 note at 8% over 5 years with a US$200,000 balloon has a payment of US$9,444 a month.",
  },
  {
    question: "What is a balloon payment?",
    answer:
      "A lump sum due with the last payment. It keeps the monthly payments lower. On the example note the payment would be US$12,166 a month with no balloon, against US$9,444 with a US$200,000 balloon.",
  },
  {
    question: "What is the seller's risk?",
    answer:
      "The part of the price not yet paid. The seller collects it only if the business keeps earning enough under its new owner. In the example US$600,000 is outstanding on day one, which is 30% of the price, and US$200,000 is still owed until the end of year 5.",
  },
  {
    question: "How does a seller note sit with a bank loan?",
    answer:
      "When the buyer also borrows from a bank, the bank may require the seller note to rank behind its loan and may restrict payments on the note for a period. Those terms are set between the bank, the buyer and the seller before closing.",
  },
];

export default function SellerFinancingCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ price: 2000000, down: 1400000, rate: 8, years: 5, balloon: 200000 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const years = Math.min(30, Math.round(v.years));
  const r = sellerNote({ ...v, years });
  const problem =
    v.price <= 0
      ? "Enter the sale price."
      : v.down >= v.price
        ? "The down payment covers the whole price, so there is no seller note."
        : years <= 0
          ? "Enter the term of the note in years."
          : null;
  const months = years * 12;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Seller Financing Calculator with Balloon Payment | Zenith"
      description="Work out a seller note on a business sale: monthly payment, balloon, a year-by-year schedule, the total the seller receives and the share of the price at risk."
      eyebrow="Free tool / M&A"
      h1="Seller financing calculator for business sales"
      intro="Enter the price, the down payment and the terms of the seller note. The calculator returns the monthly payment, a yearly schedule, and how much of the price the seller is still waiting for."
      answer="On a seller-financed sale the buyer pays part of the price at closing and the rest on a note. For a US$2.0M sale with US$1.4M down, a US$600,000 note at 8% over 5 years with a US$200,000 balloon pays US$9,444 a month. The seller receives US$2,166,633 in all, and 30% of the price is at risk on day one."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What are the payments on a seller-financed sale?">
        <div className="t-fields">
          <NumField label="Sale price" prefix="US$" step={50000} value={v.price} onChange={set("price")} />
          <NumField label="Down payment at closing" prefix="US$" step={50000} value={v.down} onChange={set("down")} note="Buyer's cash plus any bank loan." />
          <NumField label="Rate on the seller note" suffix="%" step={0.25} value={v.rate} onChange={set("rate")} />
          <NumField label="Term of the note" suffix="years" step={1} value={v.years} onChange={set("years")} />
          <NumField label="Balloon at the end" prefix="US$" step={25000} value={v.balloon} onChange={set("balloon")} note="Enter 0 for a note that repays in full." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Monthly payment on the seller note</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.payment)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {months} payments at {pct(v.rate, 2)} on a note of {usd(r.note)}
                {r.balloon > 0 ? `, then a balloon of ${usd(r.balloon)}.` : "."}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `The note is ${pct(r.notePct)} of the price`,
                    text: `The buyer pays ${usd(v.down)} at closing. The other ${usd(r.note)} depends on the business performing under its new owner.`,
                  },
                  {
                    title: r.balloon > 0 ? `${usd(r.balloon)} is still owed at the end of year ${years}` : `The note is repaid in full by the end of year ${years}`,
                    text:
                      r.balloon > 0
                        ? `The balloon is ${pct(r.balloonPct)} of the price. The buyer has to pay it from cash or refinance it.`
                        : "Every payment reduces the balance, and nothing is left to refinance.",
                  },
                  {
                    title: `The seller receives ${usd(r.totalReceived)} in all`,
                    text: `${usd(r.interest)} of interest on top of the ${money(v.price)} price.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th className="num">Payments</th>
                      <th className="num">Interest</th>
                      <th className="num">Still owed</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.years.map((y) => (
                      <tr key={y.year}>
                        <td>{y.year}</td>
                        <td className="num">{usd(y.paid)}</td>
                        <td className="num">{usd(y.interest)}</td>
                        <td className="num">{usd(y.closing)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this seller note reviewed by a Zenith partner before you agree the price." />
          <IndicativeFine>The rate is fixed and payments are monthly. The balance still owed is shown before the balloon is paid.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A payment schedule for the part of a business sale price that the seller agrees to be paid over time."
        who="Owners selling a business who have been asked to carry a note, and buyers working out what they can offer on top of their cash and bank loan."
        notFor="Earn-outs, where later payments depend on results. It is not built for property sales with owner financing."
      />

      <MethodBlock
        title="How the seller note is worked out"
        how={
          <>
            <p>
              The note is the price less the down payment. The calculator works out the level monthly payment that
              repays the note down to the balloon over the term, at the rate you enter.
            </p>
            <p>
              It then walks through the schedule month by month, splitting each payment into interest and principal,
              and reports each year's payments, interest and the balance still owed.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Seller note = price − down payment"}</span>
            <span className="f">{"Payment = (note − balloon × (1 + r)^−n) × r ÷ (1 − (1 + r)^−n), with r the monthly rate and n the months"}</span>
            <span className="f">{"Interest = payment × n + balloon − note"}</span>
            <span className="f">{"Seller receives = down payment + payment × n + balloon"}</span>
          </>
        }
        example={
          <>
            <p>
              An owner sells for US$2.0M. The buyer brings US$1.4M at closing from savings and a bank loan, and asks
              the owner to carry US$600,000 at 8% over 5 years, with US$200,000 held back as a balloon.
            </p>
            <p>
              The balloon is worth US$134,242 today at 8%, so US$465,758 is repaid through the monthly payments:
              US$9,444 a month for 60 months, US$566,633 in all.
            </p>
            <p>
              With the balloon the note returns US$766,633, of which US$166,633 is interest. The seller ends up with
              US$2,166,633. After year 1 the buyer still owes US$532,224.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The schedule assumes every payment is made on time. It does not price the chance that the buyer stops
              paying, which is the seller's real exposure. Security over the business, a personal guarantee and where
              the note ranks against a bank loan decide what the seller can recover.
            </p>
            <p>
              Tax is left out. Spreading the price over several years can change when the seller's gain is taxed, so
              take advice in your own country.
            </p>
          </>
        }
      />

      <HowZenithHelps title="M&A at Zenith" to="/investment-banking/transaction-advisory" linkLabel="How M&A at Zenith works">
        <p>
          Zenith advises owners through a sale: valuation, buyer outreach, and the structure of the price, including
          how much is paid at closing and how any deferred part is secured.
        </p>
        <p className="t-mute">
          Where a buyer needs credit to raise the cash at closing, our credit placement team runs the lender process
          with lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/valuation-multiples">
            Next: see what businesses like yours have sold for →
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
        title="Find out how much of the price could be paid at closing"
        body="Bring the offer and last year's accounts. We will tell you what a lender might fund for the buyer and what that leaves for a seller note."
      />
    </ToolPage>
  );
}
