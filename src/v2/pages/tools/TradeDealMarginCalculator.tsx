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
import { tradeMargin } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/trade-deal-margin-calculator";
const SLUG = "trade-deal-margin-calculator";
const NAME = "Trade Margin Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, tradeMargin in toolMath.ts):
     gross margin = (sell − buy) x volume
     interest = purchase cost x financed share x rate x days / 360
     net margin = gross − freight − other costs − interest
     own cash = purchase cost not financed + freight + other costs
     break-even sale price = buy + freight + other costs + interest, per tonne */

const FAQ: ToolFaq[] = [
  {
    question: "How do you calculate the margin on a commodity trade?",
    answer:
      "Take the sale price less the purchase price, times the volume. That is the gross margin. Then deduct freight, insurance and other costs, and the interest on the money borrowed to buy the cargo. On the example, US$900,000 of gross margin leaves US$282,000 of net margin.",
  },
  {
    question: "What is the difference between gross and net margin on a cargo?",
    answer:
      "Gross margin is the gap between the buy and sell price. Net margin is what is left after the costs of moving and financing the cargo. On the example the gross margin is US$30.00 a tonne and the net margin is US$9.40 a tonne.",
  },
  {
    question: "How is the financing cost of a cargo worked out?",
    answer:
      "This calculator charges simple interest on the financed part of the purchase cost for the days it is outstanding, on a 360-day year. US$10.8M at 8% for 45 days is US$108,000, or US$3.60 a tonne on 30,000 tonnes.",
  },
  {
    question: "What is return on own cash in a trade?",
    answer:
      "Net margin divided by the cash the trader puts in. US$282,000 on US$1,710,000 is 16.5% for the 45 days the trade runs.",
  },
  {
    question: "What is the break-even sale price?",
    answer:
      "The sale price at which net margin is zero: the purchase price plus freight, other costs and interest, all per tonne. On the example it is US$400 + US$15 + US$2 + US$3.60 = US$420.60 a tonne.",
  },
];

export default function TradeDealMarginCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ volume: 30000, buy: 400, sell: 430, freight: 15, other: 2, ratePct: 8, days: 45, financedPct: 90 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = tradeMargin(v);
  const problem =
    v.volume <= 0
      ? "Enter the volume in tonnes."
      : v.buy <= 0
        ? "Enter the purchase price per tonne."
        : v.sell <= 0
          ? "Enter the sale price per tonne."
          : v.days <= 0
            ? "Enter the days financed."
            : v.financedPct > 100
              ? "The financed share cannot be more than 100%."
              : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Trade Margin Calculator for Commodity Cargoes | Zenith"
      description="Work out the margin on one commodity cargo: gross and net margin per tonne after freight, insurance and financing, the return on your own cash and the break-even sale price."
      eyebrow="Free tool / Commodities"
      h1="Trade margin calculator for commodity traders"
      intro="Enter the buy and sell price, the volume, freight, other costs and the financing terms. The calculator returns gross and net margin per tonne, the return on your own cash and the sale price at which the cargo breaks even."
      answer="Net margin on a cargo is the gross margin less freight, other costs and financing. On 30,000 tonnes bought at US$400 and sold at US$430, the gross margin is US$30.00 a tonne. Freight of US$15, other costs of US$2 and US$3.60 of interest leave US$9.40 a tonne, or US$282,000. That is 16.5% on US$1.71M of own cash over 45 days."
      meta={["8 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is the margin on this cargo after freight and financing?">
        <div className="t-fields">
          <NumField label="Volume" suffix="tonnes" step={1000} value={v.volume} onChange={set("volume")} />
          <NumField label="Purchase price" prefix="US$" suffix="a tonne" step={5} value={v.buy} onChange={set("buy")} />
          <NumField label="Sale price" prefix="US$" suffix="a tonne" step={5} value={v.sell} onChange={set("sell")} note="Use the delivered price if you pay the freight." />
          <NumField label="Freight" prefix="US$" suffix="a tonne" step={1} value={v.freight} onChange={set("freight")} note="Enter 0 if the buyer pays freight." />
          <NumField label="Insurance and other costs" prefix="US$" suffix="a tonne" step={0.5} value={v.other} onChange={set("other")} note="Insurance, inspection, port charges, bank fees." />
          <NumField label="Share of purchase financed" suffix="%" step={5} value={v.financedPct} onChange={set("financedPct")} note="Enter 0 if you pay for the cargo in cash." />
          <NumField label="Financing rate" suffix="% a year" step={0.25} value={v.ratePct} onChange={set("ratePct")} />
          <NumField label="Days financed" suffix="days" step={5} value={v.days} onChange={set("days")} note="From paying the supplier to being paid by the buyer." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Net margin on this cargo</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usdS(r.net)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {usd2(r.netPerT)} a tonne on {v.volume.toLocaleString("en-US")} tonnes, after freight, other costs and interest.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Gross margin is ${usd2(r.grossPerT)} a tonne`,
                    text: `${usd(r.gross)} in total: sales of ${money(r.revenue)} against a purchase cost of ${money(r.purchase)}. That is ${pct(r.grossPctOfBuy, 2)} of the purchase cost.`,
                  },
                  {
                    title: `Freight, other costs and interest take ${usd2(r.costsPerT)} a tonne`,
                    text: `Freight ${usd(r.freightCost)}, other costs ${usd(r.otherCost)} and interest ${usd(r.interest)}. Interest is ${usd2(r.interestPerT)} a tonne on a loan of ${money(r.loan)} for ${v.days} days.`,
                  },
                  r.ownCash > 0
                    ? {
                        title: `Return on your own cash is ${pct(r.returnPct, 2)} over ${v.days} days`,
                        text: `You put in ${usd(r.ownCash)} of your own cash. Scaled to a 360-day year without compounding, the rate is ${pct(r.annualPct)}.`,
                      }
                    : {
                        title: "None of your own cash is in this trade",
                        text: "The purchase is fully financed and there are no freight or other costs, so no return on own cash is shown.",
                      },
                  {
                    title: `The cargo breaks even at a sale price of ${usd2(r.breakEvenSell)} a tonne`,
                    text:
                      r.net >= 0
                        ? `The sale price can fall ${pct(r.cushionPct, 2)} from ${usd2(v.sell)} before the cargo loses money.`
                        : `The sale price of ${usd2(v.sell)} is below break-even, so the cargo loses ${usd2(-r.netPerT)} a tonne.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th className="num">A tonne</th>
                      <th className="num">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Gross margin</td>
                      <td className="num">{usd2(r.grossPerT)}</td>
                      <td className="num">{usd(r.gross)}</td>
                    </tr>
                    <tr>
                      <td>Freight</td>
                      <td className="num">({usd2(v.freight)})</td>
                      <td className="num">({usd(r.freightCost)})</td>
                    </tr>
                    <tr>
                      <td>Other costs</td>
                      <td className="num">({usd2(v.other)})</td>
                      <td className="num">({usd(r.otherCost)})</td>
                    </tr>
                    <tr>
                      <td>Interest</td>
                      <td className="num">({usd2(r.interestPerT)})</td>
                      <td className="num">({usd(r.interest)})</td>
                    </tr>
                    <tr className="total">
                      <td>Net margin</td>
                      <td className="num">{usd2(r.netPerT)}</td>
                      <td className="num">{usdS(r.net)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this trade and its financing reviewed by a Zenith partner before you commit to the cargo." />
          <IndicativeFine kind="credit">Interest is simple, on a 360-day year, and is charged on the financed share of the purchase cost only.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A margin calculation for one physical cargo, from the buy and sell price down to net margin per tonne and the return on the trader's own cash."
        who="Commodity traders, and the CFOs and trade finance managers who approve their deals, checking a back-to-back trade before it is fixed."
        notFor="Futures or options positions, where margin has a different meaning. It does not price hedges, demurrage or currency moves."
      />

      <MethodBlock
        title="How the trade margin is worked out"
        how={
          <>
            <p>
              Gross margin is the sale price less the purchase price, times the volume. The calculator deducts freight
              and other costs per tonne, then the interest on the financed part of the purchase.
            </p>
            <p>
              Your own cash is the part of the purchase the lender does not fund, plus freight and other costs. The
              return is net margin divided by that cash, for the days the trade runs.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Gross margin = (sale price − purchase price) × volume"}</span>
            <span className="f">{"Interest = purchase cost × financed share × rate × days ÷ 360"}</span>
            <span className="f">{"Net margin = gross margin − freight − other costs − interest"}</span>
            <span className="f">{"Return on own cash = net margin ÷ own cash"}</span>
          </>
        }
        example={
          <>
            <p>
              A trader buys 30,000 tonnes at US$400 and sells at US$430. The purchase costs US$12.0M and the sale
              brings in US$12.9M, a gross margin of US$900,000.
            </p>
            <p>
              Freight at US$15 a tonne is US$450,000 and other costs at US$2 are US$60,000. A lender funds 90% of the
              purchase, US$10.8M, at 8% for 45 days: US$10.8M × 8% × 45 ÷ 360 = US$108,000.
            </p>
            <p>
              Net margin is US$900,000 − US$450,000 − US$60,000 − US$108,000 = US$282,000, or US$9.40 a tonne. The
              trader's own cash is US$1.2M of the purchase plus US$510,000 of costs, US$1,710,000. The return is
              16.5% over the 45 days.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The calculator assumes the whole volume is bought and sold at one price each. Quality adjustments,
              weight differences between loading and discharge, and price formulas that float until a later date are
              left out.
            </p>
            <p>
              Own cash leaves out interest, which is taken as paid from the sale proceeds, and any margin on a
              hedge. The annual rate assumes the same trade could be repeated all year with the same cash.
              Arrangement fees, letter of credit charges and hedging costs belong in other costs if you want them
              counted.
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
        title="Find out what a trade finance line would do to this margin"
        body="Bring your last six cargoes with the margin and financing cost on each. We will tell you which lenders fund trades like yours and on what terms."
      />
    </ToolPage>
  );
}
