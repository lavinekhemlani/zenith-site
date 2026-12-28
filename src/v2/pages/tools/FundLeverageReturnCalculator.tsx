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
import { leveredReturn } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/fund-leverage-return-calculator";
const SLUG = "fund-leverage-return-calculator";
const NAME = "Levered Return Calculator";

/* Figures: user input only.
   Maths (leveredReturn in toolMath.ts), per year, before any incentive fee:
     return on equity = (1 + L) x (asset yield − losses) − L x cost of borrowing − fee − other costs
     break-even loss rate = asset yield − (L x cost of borrowing + fee + other costs) / (1 + L) */

const FAQ: ToolFaq[] = [
  {
    question: "How does leverage change a credit fund's return?",
    answer:
      "The fund earns the asset yield on borrowed money and pays the cost of borrowing on it. In the example assets yield 11% and lose 1.5%, borrowing costs 7%, and one dollar borrowed per dollar of equity lifts the net return from 8.0% to 10.5%.",
  },
  {
    question: "What is the formula for levered return?",
    answer:
      "Return on equity equals (1 + leverage) × (asset yield − losses), less leverage × cost of borrowing, less fees. With 1.0x leverage in the example: 2 × 9.5% − 7% − 1.5% = 10.5%.",
  },
  {
    question: "What loss rate wipes out the return?",
    answer:
      "The asset yield less the borrowing cost and fees spread over total assets. In the example it is 11% − (7% + 1.5%) ÷ 2 = 6.75% of assets a year. At that loss rate the return on equity is zero.",
  },
  {
    question: "When does leverage reduce returns?",
    answer:
      "When assets earn less after losses than the borrowing costs. In the example that happens once losses pass 4.0% a year, because 11% − 4% equals the 7% cost of borrowing.",
  },
  {
    question: "How is leverage expressed in this calculator?",
    answer:
      "As borrowings divided by equity. 1.0x means one dollar borrowed for each dollar of investor capital, so assets are twice equity. 0.5x means assets are 1.5 times equity.",
  },
];

export default function FundLeverageReturnCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ equity: 50000000, yieldPct: 11, leverage: 1, costPct: 7, lossPct: 1.5, feePct: 1.5, otherPct: 0 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = leveredReturn(v);
  const problem = v.equity <= 0 ? "Enter the fund's equity." : v.yieldPct <= 0 ? "Enter the yield on the fund's assets." : null;
  const helps = r.liftPts >= 0;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Levered Return Calculator for Credit Funds | Zenith"
      description="Work out the net return on equity of a credit fund that borrows against its portfolio, from asset yield, leverage, cost of borrowing, losses and fees."
      eyebrow="Free tool / LPs and fund managers"
      h1="Levered return calculator for credit funds"
      intro="Enter the yield on the fund's assets, how much it borrows per dollar of equity, the cost of that borrowing, expected losses and fees. The calculator returns the net return on equity."
      answer="A levered credit fund earns its asset yield on equity and on borrowed money, and pays interest on the borrowed part. With assets yielding 11%, losses of 1.5%, 1.0x leverage at 7% and a 1.5% fee on equity, the net return is 10.5% against 8.0% with no borrowing. It falls to zero at losses of 6.75%."
      meta={["7 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What net return does a levered credit fund earn?">
        <div className="t-fields">
          <NumField label="Fund equity" prefix="US$" step={5000000} value={v.equity} onChange={set("equity")} note="Investor capital." />
          <NumField label="Asset yield" suffix="% a year" step={0.25} value={v.yieldPct} onChange={set("yieldPct")} note="Interest and fees earned on the loans held." />
          <NumField label="Leverage" suffix="x equity" step={0.25} value={v.leverage} onChange={set("leverage")} note="Borrowings divided by equity." />
          <NumField label="Cost of borrowing" suffix="% a year" step={0.25} value={v.costPct} onChange={set("costPct")} />
          <NumField label="Credit losses" suffix="% of assets" step={0.25} value={v.lossPct} onChange={set("lossPct")} note="A year, after recoveries." />
          <NumField label="Management fee" suffix="% of equity" step={0.25} value={v.feePct} onChange={set("feePct")} />
          <NumField label="Other costs" suffix="% of equity" step={0.25} value={v.otherPct} onChange={set("otherPct")} note="Fund expenses, a year." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Net return on equity</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.net, 2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                A year, before any incentive fee: {r.netAmount < 0 ? `-${usd(-r.netAmount)}` : usd(r.netAmount)} on {money(v.equity)} of equity and {money(r.assets)} of assets.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `With no borrowing the return is ${pct(r.unlevered, 2)}`,
                    text: helps
                      ? `Borrowing adds ${r.liftPts.toFixed(2)} points. Assets earn ${pct(v.yieldPct - v.lossPct, 2)} after losses and the borrowing costs ${pct(v.costPct, 2)}.`
                      : `Borrowing takes away ${(-r.liftPts).toFixed(2)} points. Assets earn ${pct(v.yieldPct - v.lossPct, 2)} after losses, under the ${pct(v.costPct, 2)} cost of borrowing.`,
                  },
                  {
                    title: `The return is zero at losses of ${pct(r.breakEvenLossPct, 2)}`,
                    text: `Of assets, a year. Each extra point of losses takes ${r.perPointLoss.toFixed(2)} points off the return on equity.`,
                  },
                  {
                    title: `Borrowing stops helping at losses of ${pct(r.leverageStopsPct, 2)}`,
                    text: `Above that, assets earn less after losses than the ${pct(v.costPct, 2)} paid on borrowings, and the fund would return more with none.`,
                  },
                  {
                    title: `If losses double, the return is ${pct(r.netAtDoubleLoss, 2)}`,
                    text: `Losses of ${pct(v.lossPct * 2, 2)} in place of ${pct(v.lossPct, 2)}, with nothing else changed.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>A year</th>
                      <th className="num">Amount</th>
                      <th className="num">% of equity</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Income on assets</td>
                      <td className="num">{usd(r.income)}</td>
                      <td className="num">{pct((r.income / v.equity) * 100, 2)}</td>
                    </tr>
                    <tr>
                      <td>Credit losses</td>
                      <td className="num">-{usd(r.losses)}</td>
                      <td className="num">-{pct((r.losses / v.equity) * 100, 2)}</td>
                    </tr>
                    <tr>
                      <td>Interest on borrowings</td>
                      <td className="num">-{usd(r.interest)}</td>
                      <td className="num">-{pct((r.interest / v.equity) * 100, 2)}</td>
                    </tr>
                    <tr>
                      <td>Fee and costs</td>
                      <td className="num">-{usd(r.fees)}</td>
                      <td className="num">-{pct((r.fees / v.equity) * 100, 2)}</td>
                    </tr>
                    <tr className="total">
                      <td>Net to investors</td>
                      <td className="num">{r.netAmount < 0 ? `-${usd(-r.netAmount)}` : usd(r.netAmount)}</td>
                      <td className="num">{pct(r.net, 2)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this fund structure reviewed by a Zenith partner before you agree a borrowing facility." />
          <IndicativeFine kind="advice">Figures are for one year on a fully invested fund, before any incentive fee and tax. Losses are a steady yearly rate.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The net return on equity of a credit fund or loan portfolio that borrows against its assets, and the loss rate that takes it to zero."
        who="Credit fund managers sizing a borrowing facility, and investors comparing a levered fund with an unlevered one."
        notFor="Equity funds, where returns come from sale prices. Structures with several layers of borrowing at different rates, which need each layer modelled."
      />

      <MethodBlock
        title="How the levered return is worked out"
        how={
          <>
            <p>
              The calculator sets assets at equity plus borrowings. Assets earn the yield you enter and lose the loss
              rate you enter. Borrowings cost their rate. The management fee and other costs are charged on equity.
            </p>
            <p>
              What is left, divided by equity, is the net return. The same sum with no borrowings gives the unlevered
              return, and solving it for a zero return gives the break-even loss rate.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Assets = equity × (1 + leverage)"}</span>
            <span className="f">{"Net return = (1 + leverage) × (yield − losses) − leverage × cost of borrowing − fees"}</span>
            <span className="f">{"Break-even losses = yield − (leverage × cost of borrowing + fees) ÷ (1 + leverage)"}</span>
          </>
        }
        example={
          <>
            <p>
              A fund has US$50,000,000 of equity and borrows US$50,000,000, so it holds US$100,000,000 of loans
              yielding 11%. Income is US$11,000,000.
            </p>
            <p>
              Losses of 1.5% cost US$1,500,000. Interest at 7% on the borrowings is US$3,500,000. A 1.5% fee on
              equity is US$750,000. That leaves US$5,250,000, a net return of 10.5% on equity.
            </p>
            <p>
              With no borrowing the fund would earn 11% − 1.5% − 1.5% = 8.0%. Borrowing adds 2.5 points.
            </p>
            <p>
              The return reaches zero when losses are 11% − (7% + 1.5%) ÷ 2 = 6.75% of assets. If losses double to
              3.0%, the return is 7.5%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Losses are entered as a steady rate. Losses tend to arrive unevenly, and a borrowing facility may
              restrict distributions or require repayment when they do.
            </p>
            <p>
              The fund is treated as fully invested with borrowings fully drawn. Cash waiting to be invested, unused
              facility fees and an incentive fee all lower the result.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith structures credit facilities for credit funds and lending businesses and takes them to lenders, including warehouse
          and onward-lending facilities. The cost and size of that borrowing are two of the inputs above.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/net-interest-margin-calculator">
            Next: work out the margin on the whole loan book →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out what you could borrow against your loan portfolio"
        body="Bring your loan tape, loss history and target return. We will tell you which funders fit the portfolio and what they are likely to ask for."
      />
    </ToolPage>
  );
}
