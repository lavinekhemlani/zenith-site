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
import { nplValue } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/npl-portfolio-valuation-calculator";
const SLUG = "npl-portfolio-valuation-calculator";
const NAME = "NPL Portfolio Valuation Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, nplValue in toolMath.ts):
     net recovery in a year = gross recovery x (1 − collection cost)
     price = sum of net recoveries / (1 + discount rate)^year, each taken at the end of its year
     price as a share of face = price / face value */

const FAQ: ToolFaq[] = [
  {
    question: "How is a non-performing loan portfolio valued?",
    answer:
      "By forecasting the cash the loans will still collect, deducting the cost of collecting it, and discounting the net amount at the return the buyer needs. The price is then quoted as a share of face value.",
  },
  {
    question: "What does a price of 14 cents on the dollar mean?",
    answer:
      "The buyer pays 14% of the unpaid balance. In the example a US$20.0M book is worth US$2,737,008, which is 13.7% of face, because the buyer expects to collect US$5.0M over five years, spend a quarter of it on collection and earn 15% a year on the price.",
  },
  {
    question: "What discount rate does a buyer of non-performing loans use?",
    answer:
      "Its required return on the purchase. It reflects the uncertainty over how much is recovered and when, so expect it to be above your own cost of funds. The rate here is your own input. The calculator shows the price at your rate and at three others, so you can see how far the price moves.",
  },
  {
    question: "Why does the timing of recoveries matter?",
    answer:
      "A dollar collected in year five is worth less than one collected in year one. At 15% a dollar in year one is worth 87 cents today and a dollar in year five is worth 50 cents.",
  },
  {
    question: "Should a lender sell its non-performing loans or keep collecting?",
    answer:
      "Compare the price with what you would collect yourself, net of your own costs and discounted at your own cost of funds. Selling brings the cash forward and frees staff. Keeping the loans makes sense when your net collections, discounted, exceed the offer.",
  },
];

const YEARS = ["y1", "y2", "y3", "y4", "y5"] as const;

export default function NplValuationCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ face: 20000000, y1: 1600000, y2: 1400000, y3: 1000000, y4: 600000, y5: 400000, costPct: 25, rate: 15 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const recoveries = YEARS.map((k) => v[k]);
  const r = nplValue({ face: v.face, recoveries, costPct: v.costPct, rate: v.rate });
  const problem =
    v.face <= 0
      ? "Enter the face value of the book."
      : r.gross <= 0
        ? "Enter the recoveries you expect in at least one year."
        : r.gross > v.face
          ? "Recoveries add up to more than the face value. Check the figures."
          : v.costPct >= 100
            ? "Collection cost has to be below 100% of recoveries."
            : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="NPL Portfolio Valuation Calculator | Zenith"
      description="Value a non-performing loan book from expected recoveries by year, collection cost and a buyer's discount rate. See the price as a share of face value at four rates."
      eyebrow="Free tool / Lenders"
      h1="NPL portfolio valuation calculator for lenders"
      intro="Enter the face value of the book, the recoveries you expect in each of the next five years, the cost of collecting and a discount rate. The calculator returns a price and the cents on the dollar."
      answer="A non-performing loan book is worth its expected recoveries, net of collection cost, discounted at the buyer's required return. A US$20.0M book expected to collect US$5.0M over five years, at a 25% collection cost, yields US$3.75M net. Discounted at 15% that is US$2,737,008, or 13.7% of face value."
      meta={["8 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my non-performing loan book worth?">
        <div className="t-fields">
          <NumField label="Face value" prefix="US$" step={1000000} value={v.face} onChange={set("face")} note="Unpaid balance of the loans for sale." />
          {YEARS.map((k, i) => (
            <NumField key={k} label={`Recoveries in year ${i + 1}`} prefix="US$" step={100000} value={v[k]} onChange={set(k)} note={i === 0 ? "Cash collected, before costs." : undefined} />
          ))}
          <NumField label="Collection cost" suffix="% of recoveries" step={1} value={v.costPct} onChange={set("costPct")} note="Staff, agencies and legal fees." />
          <NumField label="Buyer's discount rate" suffix="%" step={1} value={v.rate} onChange={set("rate")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Indicative price</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.price)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {pct(r.pctOfFace)} of the {money(v.face)} face value, at a {pct(v.rate, 0)} discount rate.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Gross recoveries are ${pct(r.grossPct)} of face`,
                    text: `${usd(r.gross)} collected over five years. The other ${usd(v.face - r.gross)} is not recovered within five years on these figures.`,
                  },
                  {
                    title: `Collection takes ${usd(r.cost)}`,
                    text: `At ${pct(v.costPct, 0)} of recoveries, ${usd(r.netTotal)} is left for the owner of the loans.`,
                  },
                  {
                    title: `A buyer at this price collects ${r.multiple.toFixed(2)}x what it paid`,
                    text: `${usd(r.netTotal)} of net recoveries against a price of ${usd(r.price)}, spread over five years.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Discount rate</th>
                      <th className="num">Price</th>
                      <th className="num">% of face</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.steps.map((s) => (
                      <tr key={s.rate} className={s.rate === v.rate ? "is-on" : undefined}>
                        <td>{pct(s.rate, 0)}</td>
                        <td className="num">{usd(s.price)}</td>
                        <td className="num">{pct(s.pctOfFace)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this valuation reviewed by a Zenith partner before you take the book to buyers." />
          <IndicativeFine kind="advice">Each year's recoveries are taken at the end of that year. Recoveries after year five are left out.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A price for a book of loans that have stopped paying, built from the cash you still expect to collect."
        who="Lenders deciding whether to sell written-off or delinquent loans, and what price to expect from a buyer."
        notFor="Performing loan books, which are priced on yield and expected loss. It is not a substitute for a buyer's loan-by-loan review of the tape."
      />

      <MethodBlock
        title="How the book is valued"
        how={
          <>
            <p>
              The calculator takes the cash you expect to collect in each of the next five years and deducts the
              collection cost. The net amounts are discounted at the buyer's rate and added up.
            </p>
            <p>
              It reports the price in dollars and as a share of face value, and repeats the sum at three other
              discount rates.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Net recovery = gross recovery × (1 − collection cost)"}</span>
            <span className="f">{"Price = sum of net recovery in year t ÷ (1 + discount rate)^t"}</span>
            <span className="f">{"Cents on the dollar = price ÷ face value"}</span>
          </>
        }
        example={
          <>
            <p>
              A lender holds US$20.0M of unsecured consumer loans more than 180 days past due. From its own history
              it expects to collect US$1.6M, US$1.4M, US$1.0M, US$0.6M and US$0.4M over the next five years, US$5.0M
              in all.
            </p>
            <p>
              Collection costs 25% of what comes in, so the net amounts are US$1,200,000, US$1,050,000, US$750,000,
              US$450,000 and US$300,000. That is US$3,750,000.
            </p>
            <p>
              At 15% those are worth US$1,043,478, US$793,951, US$493,137, US$257,289 and US$149,153 today. The price
              is US$2,737,008, or 13.7% of face. At 20% it falls to US$2,500,772.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The price is only as good as the recovery forecast. A buyer builds its own from your loan tape: balance,
              days past due, last payment date, security and legal status for each loan.
            </p>
            <p>
              Secured loans are valued on the collateral and the time needed to enforce, which this calculator does
              not model. Tax, transfer costs and any price held back against warranties are left out.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith works with lending businesses on the funding of their loan books: warehouse and onward-lending
          facilities, and the data a funder or buyer needs to price a portfolio.
        </p>
        <p className="t-mute">We act as adviser and arranger. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/credit-enhancement-calculator">
            Next: size the credit enhancement on your performing loans →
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
        title="Find out what a buyer would pay for your non-performing loans"
        body="Bring the loan tape and three years of collections. We will tell you what the recovery curve supports and how to present the book."
      />
    </ToolPage>
  );
}
