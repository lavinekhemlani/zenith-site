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
  usd,
  usd2,
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { costOfCarry } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/cost-of-carry-calculator";
const SLUG = "cost-of-carry-calculator";
const NAME = "Cost of Carry Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, costOfCarry in toolMath.ts), per tonne, simple interest:
     storage = rate per month x days / 30
     insurance = spot x rate x days / 360
     financing = spot x rate x days / 360
     carry = storage + insurance + financing; break-even forward = spot + carry
     against a quoted forward: gain = forward − spot − carry */

const FAQ: ToolFaq[] = [
  {
    question: "What is cost of carry?",
    answer:
      "The cost of holding a physical commodity for a period: storage, insurance and the interest on the money tied up in it. On the example, a tonne bought at US$500 and held for 90 days costs US$13.70 to carry.",
  },
  {
    question: "How do you calculate cost of carry?",
    answer:
      "Add storage for the period, insurance on the value and interest on the value. On the example: US$4.50 of storage, US$0.45 of insurance and US$8.75 of financing, which is US$13.70 a tonne and US$137,000 on 10,000 tonnes.",
  },
  {
    question: "What forward price covers the cost of carry?",
    answer:
      "The spot price plus the carry. With spot at US$500 and carry of US$13.70, the stock has to be sold forward at US$513.70 a tonne or more to cover the cost of holding it for 90 days.",
  },
  {
    question: "What does it mean when the forward price is below spot plus carry?",
    answer:
      "Buying today, storing and selling forward loses money. On the example the forward is quoted at US$512, a spread of US$12.00 over spot, against carry of US$13.70. Each tonne held loses US$1.70.",
  },
  {
    question: "Which cost is the largest part of carry?",
    answer:
      "It depends on the price of the commodity, the storage tariff and the financing rate you enter. On the example, financing is US$8.75 of the US$13.70, which is 64% of the carry.",
  },
];

export default function CostOfCarryCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ spot: 500, qty: 10000, storagePerMonth: 1.5, insurancePct: 0.36, ratePct: 7, days: 90, forward: 512 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = costOfCarry(v);
  const problem = v.spot <= 0 ? "Enter the spot price per tonne." : v.days <= 0 ? "Enter the number of days the stock is held." : null;
  useCompleted(SLUG, touched && !problem);
  const tonnes = v.qty.toLocaleString("en-US");

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Cost of Carry Calculator for Commodities | Zenith"
      description="Work out the cost of carry on a physical commodity: storage, insurance and financing per tonne for the days held, and the forward price that covers it."
      eyebrow="Free tool / Commodities"
      h1="Cost of carry calculator for commodity traders"
      intro="Enter the spot price, the storage and insurance rates, the financing rate and the days held. The calculator returns the carry per tonne, the total on your quantity and the forward price that covers it."
      answer="Cost of carry is storage plus insurance plus financing for the time a commodity is held. A tonne bought at US$500 and held 90 days costs US$4.50 to store at US$1.50 a month, US$0.45 to insure at 0.36% a year and US$8.75 to finance at 7%. Carry is US$13.70 a tonne, so a forward price of US$513.70 covers it."
      meta={["7 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What does it cost to hold this cargo or stock?">
        <div className="t-fields">
          <NumField label="Spot price" prefix="US$" suffix="a tonne" step={5} value={v.spot} onChange={set("spot")} />
          <NumField label="Quantity" suffix="tonnes" step={500} value={v.qty} onChange={set("qty")} note="Enter 0 to see per-tonne figures only." />
          <NumField label="Storage" prefix="US$" suffix="a tonne a month" step={0.25} value={v.storagePerMonth} onChange={set("storagePerMonth")} note="Warehouse or tank rent, handling in and out spread over the period." />
          <NumField label="Insurance" suffix="% of value a year" step={0.05} value={v.insurancePct} onChange={set("insurancePct")} />
          <NumField label="Financing rate" suffix="% a year" step={0.25} value={v.ratePct} onChange={set("ratePct")} note="Your borrowing rate, or the return you give up on your own cash." />
          <NumField label="Days held" suffix="days" step={15} value={v.days} onChange={set("days")} />
          <NumField label="Forward price quoted" prefix="US$" suffix="a tonne" step={1} value={v.forward} onChange={set("forward")} note="For delivery at the end of the period. Enter 0 to skip the comparison." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Cost of carry for {v.days} days</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd2(r.carry)} a tonne</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {pct(r.pctOfSpot, 2)} of the spot price{v.qty > 0 ? `, or ${usd(r.total)} on ${tonnes} tonnes` : ""}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `A forward price of ${usd2(r.breakEven)} covers the carry`,
                    text: `Spot of ${usd2(v.spot)} plus ${usd2(r.carry)}. Sold forward below that price, holding the stock loses money.`,
                  },
                  {
                    title: `Financing is ${pct(r.financingSharePct, 0)} of the carry`,
                    text: `Financing ${usd2(r.financing)}, storage ${usd2(r.storage)} and insurance ${usd2(r.insurance)} a tonne.`,
                  },
                  {
                    title: `As an annual rate the carry is ${pct(r.annualPct, 2)}`,
                    text: `${pct(r.pctOfSpot, 2)} of the spot price for ${v.days} days, scaled to a 360-day year without compounding.`,
                  },
                  ...(v.forward > 0
                    ? [
                        {
                          title:
                            r.gainPerUnit >= 0
                              ? `At the quoted forward, holding earns ${usd2(r.gainPerUnit)} a tonne`
                              : `At the quoted forward, holding loses ${usd2(-r.gainPerUnit)} a tonne`,
                          text: `The forward of ${usd2(v.forward)} is ${usd2(Math.abs(r.spread))} ${r.spread >= 0 ? "above" : "below"} spot, against carry of ${usd2(r.carry)}.${v.qty > 0 ? ` On ${tonnes} tonnes that is ${usd(Math.abs(r.gainTotal))}.` : ""}`,
                        },
                      ]
                    : []),
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Cost</th>
                      <th className="num">A tonne</th>
                      <th className="num">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Storage</td>
                      <td className="num">{usd2(r.storage)}</td>
                      <td className="num">{usd(r.storage * v.qty)}</td>
                    </tr>
                    <tr>
                      <td>Insurance</td>
                      <td className="num">{usd2(r.insurance)}</td>
                      <td className="num">{usd(r.insurance * v.qty)}</td>
                    </tr>
                    <tr>
                      <td>Financing</td>
                      <td className="num">{usd2(r.financing)}</td>
                      <td className="num">{usd(r.financing * v.qty)}</td>
                    </tr>
                    <tr className="total">
                      <td>Carry</td>
                      <td className="num">{usd2(r.carry)}</td>
                      <td className="num">{usd(r.total)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this carry and its financing cost reviewed by a Zenith partner before you build the stock." />
          <IndicativeFine kind="advice">Interest is simple on a 360-day year, storage is charged on 30-day months and the spot price is held fixed for the period.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A per-tonne cost of holding a physical commodity for a set number of days, split into storage, insurance and financing, with the forward price that covers it."
        who="Commodity traders, processors and distributors deciding whether to hold stock, and finance teams pricing an inventory facility."
        notFor="Bonds, loans or financial futures, where carry is worked out differently."
      />

      <MethodBlock
        title="How the cost of carry is worked out"
        how={
          <>
            <p>
              Storage is your rate per tonne per month for the days held. Insurance and financing are each a yearly
              percentage of the spot price, charged for the same days. The three are added to give the carry.
            </p>
            <p>
              The calculator adds the carry to the spot price to give the forward price that covers it, then
              compares that with the forward price you have been quoted.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Storage = rate per month × days ÷ 30"}</span>
            <span className="f">{"Insurance = spot × insurance rate × days ÷ 360"}</span>
            <span className="f">{"Financing = spot × financing rate × days ÷ 360"}</span>
            <span className="f">{"Break-even forward = spot + storage + insurance + financing"}</span>
          </>
        }
        example={
          <>
            <p>
              A trader buys 10,000 tonnes at US$500 and plans to hold them for 90 days. Storage is US$1.50 a tonne a
              month, so three months cost US$4.50.
            </p>
            <p>
              Insurance at 0.36% a year is US$500 × 0.36% × 90 ÷ 360 = US$0.45. Financing at 7% is US$500 × 7% × 90 ÷
              360 = US$8.75. Carry is US$13.70 a tonne, US$137,000 on the whole quantity.
            </p>
            <p>
              The forward price for delivery in 90 days is quoted at US$512, which is US$12.00 over spot. That is
              US$1.70 less than the carry, so holding and selling forward loses US$17,000.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Interest is simple and the spot price is held fixed, so the calculator does not finance the storage
              and insurance payments themselves. The difference increases with the length of the hold.
            </p>
            <p>
              Loss of weight or quality in store, handling charges and the cost of margin calls on a hedge are left
              out unless you add them to storage. The calculator does not say why a forward price sits above or below
              spot plus carry.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges trade finance for mid-sized commodity traders with banks and private credit funds:
          transactional lines for single cargoes and standing facilities where the volume supports one.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/thesis/commodities">
            Read how we approach commodities and trade finance →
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
        title="Find out what it would cost to finance your stock"
        body="Bring your stock levels by month, where the goods are stored and your current borrowing rate. We will tell you which lenders fund inventory like yours and on what terms."
      />
    </ToolPage>
  );
}
