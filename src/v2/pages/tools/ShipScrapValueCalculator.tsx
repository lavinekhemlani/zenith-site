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
  usd2,
  usdS,
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { scrapValue } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/ship-scrap-value-calculator";
const SLUG = "ship-scrap-value-calculator";
const NAME = "Ship Scrap Value Calculator";

/* Figures: user input only. No outside figure is used on this page; the scrap price is the visitor's own quote.
   Maths (all in the browser, scrapValue in toolMath.ts):
     gross = lightweight x price per lightweight tonne
     net = gross − commission − delivery costs
     price at which net = loan: (loan + delivery costs) / (lightweight x (1 − commission)) */

const SOURCES = [
  { label: "VesselsValue, glossary: automated demolition value", url: "https://vesselsvalue.com/glossary/automated-demolition-value", year: "2023" },
];

const FAQ: ToolFaq[] = [
  {
    question: "How is the scrap value of a ship calculated?",
    answer:
      "Multiply the vessel's lightweight by the price a buyer offers per lightweight tonne. A vessel of 10,000 lightweight tonnes at US$450 a tonne has a gross scrap value of US$4,500,000.",
  },
  {
    question: "What is lightweight tonnage?",
    answer:
      "The figure on which demolition value is worked out, written LDT for short. It is not deadweight or gross tonnage.",
  },
  {
    question: "What costs come off the gross scrap value?",
    answer:
      "Commission on the sale and the cost of delivering the vessel to the buyer: fuel, crew and port costs for the last voyage. On the example, 3% commission is US$135,000 and delivery costs are US$250,000, which leaves a net value of US$4,115,000.",
  },
  {
    question: "How does scrap value compare with a loan on the vessel?",
    answer:
      "Net scrap value is what is left to repay a loan if the vessel is sold for recycling. On the example, US$4,115,000 against a loan of US$3,000,000 is 137% cover. The net value equals the loan at a scrap price of US$335.05 a tonne.",
  },
  {
    question: "How much does a change in the scrap price move the value?",
    answer:
      "Each US$10 on the price per lightweight tonne moves the net value by US$10 times the lightweight, less commission. On 10,000 lightweight tonnes at 3% commission that is US$97,000.",
  },
];

export default function ShipScrapValueCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ ldt: 10000, price: 450, commissionPct: 3, costs: 250000, loan: 3000000 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = scrapValue(v);
  const problem =
    v.ldt <= 0
      ? "Enter the vessel's lightweight in tonnes."
      : v.price <= 0
        ? "Enter the scrap price per lightweight tonne."
        : v.commissionPct >= 100
          ? "Commission has to be below 100%."
          : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Ship Scrap Value Calculator: Lightweight x Price | Zenith"
      description="Work out what a ship is worth as scrap: lightweight tonnage times the price per tonne, less commission and delivery costs, and how the net value compares with the loan."
      eyebrow="Free tool / Maritime"
      h1="Ship scrap value calculator for owners"
      intro="Enter the vessel's lightweight (LDT), the price a buyer has quoted per lightweight tonne, commission and delivery costs. The calculator returns the gross and net scrap value and compares the net value with any loan on the vessel."
      answer="A ship's scrap value is its lightweight tonnage times the price per lightweight tonne. A vessel of 10,000 lightweight tonnes at US$450 a tonne is worth US$4,500,000 gross. After 3% commission of US$135,000 and US$250,000 of delivery costs, the net value is US$4,115,000, or US$411.50 a tonne."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my ship worth as scrap?">
        <div className="t-fields">
          <NumField label="Lightweight" suffix="tonnes" step={500} value={v.ldt} onChange={set("ldt")} note="Lightweight (LDT) from the vessel's particulars. Not deadweight or gross tonnage." />
          <NumField label="Scrap price" prefix="US$" suffix="a lightweight tonne" step={5} value={v.price} onChange={set("price")} note="The price a buyer or broker has quoted you. Check whether it is per long ton or per metric tonne, and enter the lightweight in the same unit." />
          <NumField label="Commission" suffix="% of price" step={0.5} value={v.commissionPct} onChange={set("commissionPct")} />
          <NumField label="Delivery costs" prefix="US$" step={25000} value={v.costs} onChange={set("costs")} note="Fuel, crew and port costs for the last voyage. Enter 0 for a sale where the vessel lies." />
          <NumField label="Loan on the vessel" prefix="US$" step={250000} value={v.loan} onChange={set("loan")} note="Enter 0 to skip the comparison." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Net scrap value</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usdS(r.net)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {usd2(r.netPerLdt)} a lightweight tonne after commission and delivery costs.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Gross scrap value is ${usd(r.gross)}`,
                    text: `${v.ldt.toLocaleString("en-US")} lightweight tonnes at ${usd2(v.price)} a tonne.`,
                  },
                  {
                    title: `Commission and delivery take ${usd(r.commission + v.costs)}`,
                    text: `Commission of ${pct(v.commissionPct, 2)} is ${usd(r.commission)} and delivery costs are ${usd(v.costs)}.`,
                  },
                  {
                    title: `Each US$10 on the scrap price moves the net value by ${usd(r.per10)}`,
                    text: `US$10 times ${v.ldt.toLocaleString("en-US")} lightweight tonnes, less commission.`,
                  },
                  ...(v.loan > 0
                    ? [
                        {
                          title:
                            r.surplus >= 0
                              ? `Net scrap value covers the loan with ${usd(r.surplus)} to spare`
                              : `Net scrap value is ${usd(-r.surplus)} short of the loan`,
                          text:
                            r.surplus >= 0
                              ? `${pct(r.coverPct, 0)} of the ${money(v.loan)} loan. Net value equals the loan at a scrap price of ${usd2(r.breakEvenPrice)} a tonne, ${pct(r.fallRoomPct)} below the price entered.`
                              : `${pct(r.coverPct, 0)} of the ${money(v.loan)} loan. Net value would equal the loan at a scrap price of ${usd2(r.breakEvenPrice)} a tonne.`,
                        },
                      ]
                    : []),
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th className="num">Amount</th>
                      <th className="num">A tonne</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Gross scrap value</td>
                      <td className="num">{usd(r.gross)}</td>
                      <td className="num">{usd2(v.price)}</td>
                    </tr>
                    <tr>
                      <td>Commission</td>
                      <td className="num">({usd(r.commission)})</td>
                      <td className="num">({usd2(r.commission / v.ldt)})</td>
                    </tr>
                    <tr>
                      <td>Delivery costs</td>
                      <td className="num">({usd(v.costs)})</td>
                      <td className="num">({usd2(v.costs / v.ldt)})</td>
                    </tr>
                    <tr className="total">
                      <td>Net scrap value</td>
                      <td className="num">{usdS(r.net)}</td>
                      <td className="num">{usd2(r.netPerLdt)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this scrap value and the loan against the vessel reviewed by a Zenith partner before you speak to lenders." />
          <IndicativeFine kind="advice">The scrap price is your own quote, and the result is before tax.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A scrap value for one vessel from its lightweight and a quoted price, net of commission and delivery costs, with the cover it gives a loan."
        who="Shipowners weighing a sale for recycling against trading on, and owners or lenders checking the floor under an older vessel's value."
        notFor="Valuing a vessel that will keep trading, which depends on earnings and the sale and purchase market. It does not supply scrap prices; you enter the price you have been quoted."
      />

      <MethodBlock
        title="How the scrap value is worked out"
        how={
          <>
            <p>
              Gross scrap value is the lightweight times the price per lightweight tonne. The calculator deducts
              commission as a percentage of that, then the cost of delivering the vessel to the buyer.
            </p>
            <p>
              If you enter a loan, it compares the net value with the loan and finds the scrap price at which the
              two are equal.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Gross scrap value = lightweight × price per tonne"}</span>
            <span className="f">{"Net scrap value = gross − commission − delivery costs"}</span>
            <span className="f">{"Price to cover the loan = (loan + delivery costs) ÷ (lightweight × (1 − commission))"}</span>
          </>
        }
        example={
          <>
            <p>
              An owner has a vessel of 10,000 lightweight tonnes and a quote of US$450 a tonne. Gross scrap value is
              10,000 × US$450 = US$4,500,000.
            </p>
            <p>
              Commission of 3% is US$135,000. Fuel, crew and port costs for the delivery voyage are US$250,000. Net
              scrap value is US$4,500,000 − US$135,000 − US$250,000 = US$4,115,000.
            </p>
            <p>
              The loan on the vessel is US$3.0M, so the net value covers it with US$1,115,000 to spare. The two are
              equal at US$3,250,000 ÷ 9,700 = US$335.05 a tonne, 25.5% below the quote.
            </p>
          </>
        }
        limits={
          <>
            <p>
              A quote can change before a sale is agreed. Test a lower price than the one you have.
            </p>
            <p>
              The calculator leaves out fuel and spares left on board, which a buyer may pay for separately, and the
              income lost on the delivery voyage.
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
        sources={SOURCES}
        note="The method, lightweight times a scrap price per tonne, follows the source above. Every figure on the page is a user input."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out what lenders would fund against an older vessel"
        body="Bring the vessel's particulars, its valuation and the loan against it. We will tell you what loan-to-value and profile lenders are likely to offer."
      />
    </ToolPage>
  );
}
