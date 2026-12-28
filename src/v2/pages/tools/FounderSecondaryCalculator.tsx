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
import { founderSecondary } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/founder-secondary-sale-calculator";
const SLUG = "founder-secondary-sale-calculator";
const NAME = "Founder Secondary Sale Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, founderSecondary in toolMath.ts):
     sale price = last round price x (1 − discount)
     proceeds = shares sold x sale price
     ownership after = (shares held − shares sold) / all shares
     value at an exit = shares x exit equity value / all shares (no preferences, no new shares) */

const FAQ: ToolFaq[] = [
  {
    question: "What is a founder secondary sale?",
    answer:
      "A founder sells some of their existing shares to an investor. The money goes to the founder. No new shares are issued, so the company receives nothing and other shareholders are not diluted.",
  },
  {
    question: "Why might secondary shares sell at a discount to the last round?",
    answer:
      "If the last round priced preferred shares, they carry a liquidation preference and other rights that a founder's ordinary shares may not. The buyer is also taking shares it may not be able to resell. The discount is negotiated, and here it is your own input.",
  },
  {
    question: "How much of my stake should I sell?",
    answer:
      "That depends on what you need the cash for and what investors will accept. A sale changes your ownership by the shares sold divided by all shares. In the example, selling 10% of a 40% holding leaves 36%.",
  },
  {
    question: "What do I give up by selling now?",
    answer:
      "The future value of the shares sold. In the example the 400,000 shares bring US$1.6M today. At a US$100M exit they would be worth US$4.0M. Below a US$40.0M exit the sale leaves the founder better off.",
  },
  {
    question: "Do I need approval to sell my shares?",
    answer:
      "Check your shareholder agreement and articles. They may give the company or other investors a right of first refusal or a right to sell alongside you, and may require board consent. Tax on the gain depends on where you are tax resident.",
  },
];

export default function FounderSecondaryCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ held: 4000000, total: 10000000, roundPrice: 5, discountPct: 20, sell: 400000, exit: 100000000 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = founderSecondary({ ...v, exits: [v.exit / 4, v.exit / 2, v.exit, v.exit * 2] });
  const problem =
    v.held <= 0
      ? "Enter the shares you hold."
      : v.total < v.held
        ? "All shares in issue cannot be fewer than the shares you hold."
        : v.roundPrice <= 0
          ? "Enter the price per share at the last round."
          : v.sell <= 0
            ? "Enter the number of shares to sell."
            : v.sell > v.held
              ? "You cannot sell more shares than you hold."
              : v.discountPct >= 100
                ? "The discount has to be below 100%."
                : null;
  const main = r.exits[2];
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Founder Secondary Sale Calculator: Proceeds and Stake | Zenith"
      description="Work out a founder secondary sale: the price after a discount to the last round, cash proceeds, ownership after the sale and the value kept at four exit values."
      eyebrow="Free tool / Secondaries"
      h1="Secondary share sale calculator for founders"
      intro="Enter your shares, the last round price, the discount a buyer wants and how many shares you would sell. The calculator returns your proceeds, your ownership afterwards and what the remaining shares are worth at four exits."
      answer="Proceeds are the shares sold times the last round price less the buyer's discount. A founder with 4,000,000 of 10,000,000 shares who sells 400,000 at a 20% discount to a US$5.00 round receives US$1,600,000 and keeps 36%. At a US$100M exit the founder ends with US$37.6M in total, against US$40.0M with no sale."
      meta={["6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How much can I sell in a secondary, and what is left?">
        <div className="t-fields">
          <NumField label="Shares you hold" step={100000} value={v.held} onChange={set("held")} />
          <NumField label="All shares in issue" step={100000} value={v.total} onChange={set("total")} note="Fully diluted, options included." />
          <NumField label="Price per share at the last round" prefix="US$" step={0.25} value={v.roundPrice} onChange={set("roundPrice")} />
          <NumField label="Discount to the last round" suffix="%" step={1} value={v.discountPct} onChange={set("discountPct")} note="Enter 0 for a sale at the round price." />
          <NumField label="Shares to sell" step={50000} value={v.sell} onChange={set("sell")} />
          <NumField label="Exit value to test" prefix="US$" step={5000000} value={v.exit} onChange={set("exit")} note="Value of all shares at a later sale." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Cash from the sale</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.proceeds)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {r.sell.toLocaleString("en-US")} shares at US${r.price.toFixed(2)}, which is {pct(r.sellPct)} of your holding. Before tax and costs.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Your ownership goes from ${pct(r.before)} to ${pct(r.after)}`,
                    text: `You keep ${r.kept.toLocaleString("en-US")} shares. No new shares are issued, so other shareholders keep the same percentage. The buyer holds ${pct(r.before - r.after)}.`,
                  },
                  {
                    title: `The discount costs ${usd(r.discountCost)} against the round price`,
                    text: `At US$${v.roundPrice.toFixed(2)} a share the same shares would bring ${usd(r.proceeds + r.discountCost)}.`,
                  },
                  {
                    title: `At a ${money(main.exit)} exit you end with ${usd(main.total)}`,
                    text: `${usd(r.proceeds)} now plus ${usd(main.keptValue)} for the shares kept. With no sale the figure would be ${usd(main.noSale)}.`,
                  },
                  {
                    title: `The sale pays off below a ${money(r.breakEvenExit)} exit`,
                    text: `That is the company value at which a share is worth the US$${r.price.toFixed(2)} you sold at. Above it, the shares sold would have been worth more.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Exit value</th>
                      <th className="num">Shares kept</th>
                      <th className="num">With sale</th>
                      <th className="num">No sale</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.exits.map((x) => (
                      <tr key={x.exit}>
                        <td>{money(x.exit)}</td>
                        <td className="num">{money(x.keptValue)}</td>
                        <td className="num">{money(x.total)}</td>
                        <td className="num">{money(x.noSale)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this sale reviewed by a Zenith partner before you speak to buyers." />
          <IndicativeFine kind="advice">Exit values are split evenly across all shares, with no liquidation preference and no further dilution.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="Proceeds and remaining ownership from selling part of a founder's existing shares, with the value kept at four exits."
        who="Founders and early employees of private companies who have been offered a secondary sale, or are thinking of asking for one."
        notFor="Primary rounds, where the company issues new shares. Use the equity dilution calculator for those. It is not built for LPs selling fund interests."
      />

      <MethodBlock
        title="How the sale is worked out"
        how={
          <>
            <p>
              The sale price is the last round price less the discount. Proceeds are that price times the shares sold.
              Ownership afterwards is the shares you keep divided by all shares in issue.
            </p>
            <p>
              For each exit value the calculator divides the value evenly across all shares, and compares what you
              would hold with the sale and with no sale.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Sale price = round price × (1 − discount)"}</span>
            <span className="f">{"Proceeds = shares sold × sale price"}</span>
            <span className="f">{"Ownership after = (shares held − shares sold) ÷ all shares"}</span>
            <span className="f">{"Break-even exit value = sale price × all shares"}</span>
          </>
        }
        example={
          <>
            <p>
              A founder holds 4,000,000 of 10,000,000 shares, which is 40%. The last round was priced at US$5.00 a
              share. A buyer offers to take 400,000 shares at a 20% discount, US$4.00.
            </p>
            <p>
              The founder receives US$1,600,000 and keeps 3,600,000 shares, 36% of the company. The discount costs
              US$400,000 against the round price.
            </p>
            <p>
              At a US$100M exit each share is worth US$10.00. The founder's remaining shares are worth US$36.0M, and
              with the sale proceeds the total is US$37.6M. With no sale it would be US$40.0M. At a US$25.0M exit the
              order reverses: US$10.6M with the sale against US$10.0M.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Real exits are not split evenly. Preferred shares take their preference first, and later rounds dilute
              everyone. Use the exit proceeds calculator to see what the ordinary shares receive at a given price.
            </p>
            <p>
              Tax, legal costs and any fee to an intermediary are left out. So is the signal a sale sends: investors
              may read a large founder sale as a loss of confidence, which this calculator cannot price.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Secondaries at Zenith" to="/thesis/secondaries" linkLabel="How we approach secondaries">
        <p>
          Zenith works with holders of private company and fund stakes who want to sell part of a position, and
          with the investors who buy them.
        </p>
        <p className="t-mute">We act as adviser. Any transaction depends on the company's consent rights and the buyer's own diligence.</p>
        <p>
          <Link className="t-link" to="/exit-waterfall-calculator">
            Next: see what ordinary shares receive at exit after preferences →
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
        title="Find out what a buyer would pay for part of your stake"
        body="Bring your capitalisation table and the terms of your last round. We will tell you what discount to expect and which consents you need."
      />
    </ToolPage>
  );
}
