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
import { liquidityRatios } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/liquidity-ratio-calculator";
const SLUG = "liquidity-ratio-calculator";
const NAME = "Current and Quick Ratio Calculator";

/* Figures: user input only. No outside figure is used on this page; the minimum ratio is the visitor's own.
   Maths (all in the browser, liquidityRatios in toolMath.ts):
     current ratio = current assets / current liabilities
     quick ratio = (cash + receivables) / current liabilities
     cash ratio = cash / current liabilities
     room = current assets − minimum ratio x current liabilities */

const FAQ: ToolFaq[] = [
  {
    question: "What is the current ratio?",
    answer:
      "Current assets divided by current liabilities. It compares what the business expects to turn into cash within a year with what it has to pay within a year. Current assets of US$4.0M against current liabilities of US$2.5M give a current ratio of 1.60.",
  },
  {
    question: "What is the difference between the current ratio and the quick ratio?",
    answer:
      "The quick ratio leaves out inventory and prepayments, which may not turn into cash at short notice. It counts only cash and receivables. In the example the current ratio is 1.60 and the quick ratio is 0.80, because US$2.0M of the US$4.0M of current assets is inventory and prepayments.",
  },
  {
    question: "What is a good current ratio?",
    answer:
      "There is no single figure. A ratio below 1.0 means current liabilities are larger than current assets. Above that, the right level depends on how fast inventory sells and how quickly customers pay. A grocer and a machinery maker can be equally sound on very different ratios. Where a loan agreement sets a minimum, that is the figure to manage to.",
  },
  {
    question: "Does a bank overdraft or credit line count as a current liability?",
    answer:
      "Yes, when it is repayable within a year or on demand. So does the part of a term loan that falls due in the next 12 months. Leaving these out can make a company's own ratio differ from the one its lender works out.",
  },
  {
    question: "Can the current ratio be too high?",
    answer:
      "It can point to cash tied up in stock that is slow to sell or in receivables that are overdue. A high ratio made up of old inventory is weaker than a lower one made up of cash and receivables that are collected on time.",
  },
];

export default function LiquidityRatioCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ cash: 500000, receivables: 1500000, inventory: 1800000, other: 200000, liabilities: 2500000, min: 1.25 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = liquidityRatios(v);
  const problem = v.liabilities <= 0 ? "Enter current liabilities." : r.currentAssets <= 0 ? "Enter at least one current asset." : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Current Ratio and Quick Ratio Calculator | Zenith"
      description="Work out the current ratio, quick ratio and cash ratio from five balance sheet figures, and how far current assets can fall before a minimum ratio is breached."
      eyebrow="Free tool / CFO"
      h1="Current and quick ratio calculator for CFOs"
      intro="Enter your current assets by type and your current liabilities. The calculator returns the current, quick and cash ratios, and the room above a minimum current ratio you set."
      answer="The current ratio is current assets divided by current liabilities. The quick ratio counts only cash and receivables. A business with US$0.5M of cash, US$1.5M of receivables, US$1.8M of inventory and US$0.2M of prepayments against US$2.5M of current liabilities has a current ratio of 1.60, a quick ratio of 0.80 and a cash ratio of 0.20."
      meta={["6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What are my current and quick ratios?">
        <div className="t-fields">
          <NumField label="Cash" prefix="US$" step={50000} value={v.cash} onChange={set("cash")} note="Cash and deposits you can use today." />
          <NumField label="Receivables" prefix="US$" step={50000} value={v.receivables} onChange={set("receivables")} note="Trade receivables, after any provision for doubtful accounts." />
          <NumField label="Inventory" prefix="US$" step={50000} value={v.inventory} onChange={set("inventory")} />
          <NumField label="Other current assets" prefix="US$" step={50000} value={v.other} onChange={set("other")} note="Prepayments, deposits and similar." />
          <NumField label="Current liabilities" prefix="US$" step={50000} value={v.liabilities} onChange={set("liabilities")} note="Everything due within 12 months, including loan repayments." />
          <NumField label="Minimum current ratio" suffix="x" step={0.05} value={v.min} onChange={set("min")} note="From your loan agreement, or your own floor. Enter 0 if you have none." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Current ratio</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{times(r.current)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                Quick ratio {times(r.quick)}. Cash ratio {times(r.cashRatio)}. Working capital {money(r.workingCapital)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: r.quickGap > 0 ? `Cash and receivables fall ${usd(r.quickGap)} short of current liabilities` : `Cash and receivables cover current liabilities with ${usd(-r.quickGap)} to spare`,
                    text:
                      r.quickGap > 0
                        ? `The quick ratio is ${times(r.quick)}. Cash and receivables alone do not cover what is due within a year. The rest depends on selling inventory or drawing on credit.`
                        : `The quick ratio is ${times(r.quick)}. Everything due within a year could be met before any inventory is sold.`,
                  },
                  {
                    title: `Inventory is ${pct(r.inventoryPct, 0)} of current assets`,
                    text: `${money(v.inventory)} of the ${money(r.currentAssets)}. The larger this share, the more the current ratio depends on how fast stock sells.`,
                  },
                  ...(v.min > 0
                    ? [
                        r.room >= 0
                          ? {
                              title: `Current assets can fall ${usd(r.room)} before the ratio reaches ${times(v.min)}`,
                              text: `That is a fall of ${pct(r.roomPct)}, with current liabilities unchanged. At ${times(v.min)} current assets would be ${money(r.assetsAtMin)}.`,
                            }
                          : {
                              title: `The ratio is below your ${times(v.min)} minimum`,
                              text: `Current assets would need to be ${usd(-r.room)} higher, at ${money(r.assetsAtMin)}, with current liabilities unchanged.`,
                            },
                      ]
                    : []),
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Ratio</th>
                      <th className="num">Assets counted</th>
                      <th className="num">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Current</td>
                      <td className="num">{money(r.currentAssets)}</td>
                      <td className="num">{times(r.current)}</td>
                    </tr>
                    <tr>
                      <td>Quick</td>
                      <td className="num">{money(r.quickAssets)}</td>
                      <td className="num">{times(r.quick)}</td>
                    </tr>
                    <tr>
                      <td>Cash</td>
                      <td className="num">{money(v.cash)}</td>
                      <td className="num">{times(r.cashRatio)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get these ratios reviewed by a Zenith partner before your next lender report." />
          <IndicativeFine kind="advice">The ratios are taken at one balance sheet date and move through the month.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The current, quick and cash ratios from five balance sheet figures, with the room above a minimum you choose."
        who="CFOs and finance managers who report liquidity to a board or a lender, or who are about to apply for a facility."
        notFor="Banks and lenders, whose liquidity is measured under their own regulatory rules. It also does not replace a cash flow forecast, which shows when cash runs short. A ratio shows only where the balance sheet stood on one day."
      />

      <MethodBlock
        title="How the ratios are worked out"
        how={
          <>
            <p>
              The calculator adds cash, receivables, inventory and other current assets to get total current assets,
              and divides by current liabilities. That is the current ratio.
            </p>
            <p>
              For the quick ratio it counts cash and receivables only. For the cash ratio it counts cash alone. If you
              enter a minimum current ratio, it works out the level of current assets at that minimum and the
              difference from where you are.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Current ratio = current assets ÷ current liabilities"}</span>
            <span className="f">{"Quick ratio = (cash + receivables) ÷ current liabilities"}</span>
            <span className="f">{"Cash ratio = cash ÷ current liabilities"}</span>
            <span className="f">{"Room = current assets − minimum ratio × current liabilities"}</span>
          </>
        }
        example={
          <>
            <p>
              A wholesaler has US$500,000 of cash, US$1,500,000 of receivables, US$1,800,000 of inventory and
              US$200,000 of prepayments. Current assets are US$4,000,000. Current liabilities are US$2,500,000.
            </p>
            <p>
              The current ratio is 4,000,000 ÷ 2,500,000 = 1.60. The quick ratio is 2,000,000 ÷ 2,500,000 = 0.80. The
              cash ratio is 500,000 ÷ 2,500,000 = 0.20.
            </p>
            <p>
              Its loan agreement sets a minimum current ratio of 1.25. At that level current assets would be
              US$3,125,000, so they can fall by US$875,000, or 21.9%, before the minimum is reached.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The quick ratio here treats every receivable as collectable. Overdue or disputed invoices should be
              taken out before you enter the figure.
            </p>
            <p>
              Loan agreements define their own ratios. Some exclude amounts owed by related parties or count an
              undrawn credit line. Use the definition in your agreement when you test a covenant.
            </p>
          </>
        }
      />

      <HowZenithHelps title="The Office of the CFO at Zenith" to="/office-of-the-cfo/fractional-cfo" linkLabel="How the Fractional CFO service works">
        <p>
          A Zenith fractional CFO runs the monthly close, the cash forecast and covenant tracking, so ratios like
          these are worked out every month from closed figures.
        </p>
        <p className="t-mute">
          When the business needs a facility, our credit placement team runs the lender process with lending partners.
          Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/working-capital-calculator">
            Next: see how much cash your trading cycle ties up →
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
        title="Find out how a lender will read your balance sheet"
        body="Bring your latest balance sheet and any covenant definitions. We will tell you where your liquidity is thin and what a lender is likely to ask."
      />
    </ToolPage>
  );
}
