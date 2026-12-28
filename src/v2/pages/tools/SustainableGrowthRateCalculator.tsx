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
import { sustainableGrowth } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/sustainable-growth-rate-calculator";
const SLUG = "sustainable-growth-rate-calculator";
const NAME = "Sustainable Growth Rate Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, sustainableGrowth in toolMath.ts):
     return on opening equity = net profit / opening equity
     retention = (net profit − dividends) / net profit
     sustainable growth = return on opening equity x retention
     funding gap = (target growth − sustainable growth) x opening assets */

const FAQ: ToolFaq[] = [
  {
    question: "What is the sustainable growth rate?",
    answer:
      "The fastest a company can grow its sales using only the profit it keeps, plus new borrowing in the same proportion to equity as today. It issues no new shares and its ratio of borrowings to equity does not rise.",
  },
  {
    question: "How do you calculate the sustainable growth rate?",
    answer:
      "Multiply return on equity by the share of profit that is kept in the business. A company that earns US$1.2M on US$8.0M of opening equity has a return of 15%. If it keeps 75% of profit, its sustainable growth rate is 15% × 75% = 11.25%.",
  },
  {
    question: "What happens if a company grows faster than its sustainable rate?",
    answer:
      "It needs more assets than its retained profit and matching borrowing can fund. The difference has to come from new equity, from borrowing a larger share of the balance sheet, or from running the business on fewer assets for each dollar of sales.",
  },
  {
    question: "How can a company raise its sustainable growth rate?",
    answer:
      "There are four levers: a higher profit margin, more sales for each dollar of assets, a lower dividend, and more borrowing against the same equity. The first three come from inside the business. The fourth depends on what lenders will accept.",
  },
  {
    question: "Why does this calculator use opening equity?",
    answer:
      "Because growth during the year is funded from the equity the company started with. Using opening equity, return on equity times retention gives the growth in equity exactly. Using closing equity understates it.",
  },
];

export default function SustainableGrowthRateCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ profit: 1200000, dividends: 300000, equity: 8000000, assets: 16000000, targetPct: 20 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = sustainableGrowth(v);
  const problem =
    v.equity <= 0
      ? "Enter opening equity."
      : v.profit <= 0
        ? "Enter a net profit above zero. A business that makes a loss cannot fund growth from retained profit."
        : v.dividends > v.profit
          ? "Dividends are larger than profit, so nothing is retained."
          : v.assets < v.equity
            ? "Total assets cannot be less than equity."
            : null;
  const over = v.targetPct > r.rate;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Sustainable Growth Rate Calculator | Zenith"
      description="Work out how fast a company can grow on retained profit and borrowing in step with equity, and the funding gap at a faster target growth rate."
      eyebrow="Free tool / CFO"
      h1="Sustainable growth rate calculator for owners"
      intro="Enter your net profit, dividends, opening equity and total assets, and the growth you are planning. The calculator returns your sustainable growth rate and the funding gap at your target."
      answer="The sustainable growth rate is return on equity times the share of profit kept. A company that earns US$1.2M on US$8.0M of opening equity and pays US$0.3M of dividends keeps 75% of a 15% return, so it can grow 11.25% a year. To grow 20% on US$16.0M of assets it needs US$3.2M of new assets and can fund US$1.8M, a gap of US$1.4M."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How fast can I grow without raising outside equity?">
        <div className="t-fields">
          <NumField label="Net profit for the year" prefix="US$" step={50000} min={-1e12} value={v.profit} onChange={set("profit")} note="After interest and tax." />
          <NumField label="Dividends paid" prefix="US$" step={50000} value={v.dividends} onChange={set("dividends")} note="Include distributions to owners." />
          <NumField label="Equity at the start of the year" prefix="US$" step={250000} value={v.equity} onChange={set("equity")} />
          <NumField label="Total assets at the start of the year" prefix="US$" step={250000} value={v.assets} onChange={set("assets")} />
          <NumField label="Target growth in sales" suffix="%" step={1} value={v.targetPct} onChange={set("targetPct")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Sustainable growth rate</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.rate, 2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                A {pct(r.roe, 2)} return on opening equity, with {pct(r.retention, 0)} of profit kept.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  over
                    ? {
                        title: `Growing ${pct(v.targetPct, 0)} leaves a funding gap of ${usd(r.gap)}`,
                        text: `Assets have to grow by ${usd(r.assetsNeeded)}. Retained profit of ${usd(r.retained)} and ${usd(r.borrowInStep)} of new liabilities in step with equity, borrowings and supplier credit together, fund ${usd(r.funded)}.`,
                      }
                    : {
                        title: `Growing ${pct(v.targetPct, 0)} needs no outside equity`,
                        text: `Assets have to grow by ${usd(r.assetsNeeded)}. Retained profit of ${usd(r.retained)} and liabilities in step with equity can fund up to ${usd(r.funded)}.`,
                      },
                  ...(over
                    ? [
                        {
                          title: `Closing the gap with the same mix takes ${usd(r.equityGap)} of new equity`,
                          text: `The rest, ${usd(r.gap - r.equityGap)}, is borrowed against it. Assets stay at ${times(r.gearing)} equity.`,
                        },
                        {
                          title: `Borrowing the whole gap moves assets to ${times(r.gearingIfBorrowed)} equity`,
                          text: `From ${times(r.gearing)} today. Assets of ${money(r.endAssets)} would sit on ${money(r.endEquity)} of equity at the end of the year.`,
                        },
                      ]
                    : [
                        {
                          title: `Assets are ${times(r.gearing)} equity today`,
                          text: "The sustainable rate assumes that proportion holds, so borrowings and other liabilities grow at the same rate as equity.",
                        },
                      ]),
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>At {pct(v.targetPct, 0)} growth</th>
                      <th className="num">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>New assets needed</td>
                      <td className="num">{usd(r.assetsNeeded)}</td>
                    </tr>
                    <tr>
                      <td>Retained profit</td>
                      <td className="num">{usd(r.retained)}</td>
                    </tr>
                    <tr>
                      <td>Liabilities in step with equity</td>
                      <td className="num">{usd(r.borrowInStep)}</td>
                    </tr>
                    <tr className="total">
                      <td>Funding gap</td>
                      <td className="num">{usd(r.gap)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this growth plan reviewed by a Zenith partner before you commit to the target." />
          <IndicativeFine kind="advice">Profit and dividends are held at the figures you enter, and assets grow in line with sales.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The growth a company can fund from retained profit and borrowing in step with equity, and the gap at a faster target."
        who="Owners and CFOs of profitable companies setting a growth target and deciding whether it needs new equity or a larger facility."
        notFor="Loss-making companies, which fund growth from cash raised and should use the cash runway calculator. Businesses whose assets do not grow with sales, such as some software companies."
      />

      <MethodBlock
        title="How the rate is worked out"
        how={
          <>
            <p>
              The calculator divides net profit by opening equity to get return on equity, and works out the share of
              profit kept after dividends. Multiplying the two gives the growth in equity for the year.
            </p>
            <p>
              If borrowings and other liabilities grow at the same rate as equity, total assets grow at that rate too.
              If each dollar of assets supports the same sales as before, sales can grow at that rate. That is the
              sustainable growth rate.
            </p>
            <p>
              For your target, it multiplies opening assets by the target growth to get the new assets needed, and
              compares that with what retained profit and liabilities growing in step can fund.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Return on equity = net profit ÷ opening equity"}</span>
            <span className="f">{"Retention = (net profit − dividends) ÷ net profit"}</span>
            <span className="f">{"Sustainable growth rate = return on equity × retention"}</span>
            <span className="f">{"Funding gap = (target growth − sustainable growth rate) × opening assets"}</span>
          </>
        }
        example={
          <>
            <p>
              A distributor starts the year with US$16,000,000 of assets and US$8,000,000 of equity. It earns
              US$1,200,000 after tax and pays US$300,000 to its owners.
            </p>
            <p>
              Return on equity is 1,200,000 ÷ 8,000,000 = 15%. It keeps US$900,000, which is 75% of profit. The
              sustainable growth rate is 15% × 75% = 11.25%.
            </p>
            <p>
              The owners want 20% growth. Assets have to grow by 20% × 16,000,000 = US$3,200,000. Retained profit of US$900,000 and US$900,000 of new liabilities fund US$1,800,000 of that. The gap is US$1,400,000.
            </p>
            <p>
              If the whole gap is borrowed, assets of US$19,200,000 sit on US$8,900,000 of equity: 2.16 times, up from
              2.00.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The sustainable rate assumes profit margin, dividend policy and sales per dollar of assets stay as they are. The funding gap holds profit at the figure you enter, so it leaves out the extra profit faster sales would bring and is on the cautious side. A
              company that collects faster or holds less stock can grow faster than the figure shown.
            </p>
            <p>
              It treats all liabilities alike. In practice supplier credit grows with purchases on its own, and bank
              borrowing grows only when a lender agrees.
            </p>
          </>
        }
      />

      <HowZenithHelps title="The Office of the CFO at Zenith" to="/office-of-the-cfo/fractional-cfo" linkLabel="How the Fractional CFO service works">
        <p>
          A Zenith fractional CFO builds the growth plan with its funding: the forecast, the working capital the
          growth ties up, and the mix of retained profit, borrowing and equity that pays for it.
        </p>
        <p className="t-mute">
          When the plan calls for a facility, our credit placement team runs the lender process with lending partners.
          Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/working-capital-calculator">
            Next: work out the working capital your growth will tie up →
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
        title="Fund the growth plan before you commit to it"
        body="Bring your accounts and your growth target. We will tell you how much of the gap a lender is likely to fund and how much needs equity."
      />
    </ToolPage>
  );
}
