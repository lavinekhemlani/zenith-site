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
  type Source,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { altmanZ, ALTMAN_PRIVATE_ZONES } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/altman-z-score-calculator";
const SLUG = "altman-z-score-calculator";
const NAME = "Altman Z-Score Calculator";

/* Figures used on this page, and where each comes from:
   - Z' coefficients for private firms: 0.717, 0.847, 3.107, 0.420, 0.998 (Altman, July 2000, "A Revised Z-Score Model").
   - Grey area for Z': 1.23 to 2.90 (same paper, text and Table 6 note; the table's Zone I line prints 1.21, the text
     and the grey-area line print 1.23, and 1.23 is used here).
   - Four-ratio coefficients 6.56, 3.26, 6.72, 1.05 (same paper, "Adapting the Model for Non-Manufacturers").
     That paper prints no cutoffs for the four-ratio score, so this page shows it without a zone.
   Every other number is one the visitor types. Maths: altmanZ in toolMath.ts. */

const SRC: Source[] = [
  {
    label: "Edward I. Altman, NYU Stern, Predicting Financial Distress of Companies: Revisiting the Z-Score and ZETA Models (copy hosted by the University of Trieste)",
    url: "https://moodle2.units.it/pluginfile.php/322514/mod_resource/content/0/Zscores.pdf",
    year: "July 2000",
  },
];

const RATIOS = ["Working capital / total assets", "Retained earnings / total assets", "EBIT / total assets", "Equity / total liabilities", "Sales / total assets"];

const FAQ: ToolFaq[] = [
  {
    question: "What is the Altman Z-score?",
    answer:
      "A single score built from five balance sheet and income statement ratios, published by Edward Altman in 1968 to separate companies that went bankrupt from companies that did not. The original model was built on 66 manufacturers and uses the market value of equity.",
  },
  {
    question: "Which version applies to a private company?",
    answer:
      "The revised model, written Z'. Altman re-estimated every coefficient with the book value of equity in place of market value, so it can be worked out from a private company's accounts. This calculator uses that version for its headline figure.",
  },
  {
    question: "What is a good Altman Z-score for a private company?",
    answer:
      "On the private-firm model, above 2.90. In Altman's sample no bankrupt company scored above 2.90, and no company in the non-bankrupt group scored below 1.23. Between the two is a grey area where the model made errors in both directions.",
  },
  {
    question: "How do you calculate the Z-score for a private company?",
    answer:
      "Z' = 0.717 × working capital / total assets + 0.847 × retained earnings / total assets + 3.107 × EBIT / total assets + 0.420 × book equity / total liabilities + 0.998 × sales / total assets. With ratios of 0.20, 0.30, 0.15, 0.67 and 1.5 the score is 2.64.",
  },
  {
    question: "Does the Z-score work for service and software companies?",
    answer:
      "With care. Sales to total assets varies widely by industry, and a company with few assets scores high on that ratio alone. Altman published a four-ratio version that leaves sales out for this reason. The calculator shows it beside the main score.",
  },
];

const ZONE = {
  below: { name: "Below the grey area", text: `Under ${ALTMAN_PRIVATE_ZONES.lower.toFixed(2)}. In Altman's sample no company in the non-bankrupt group scored this low.` },
  grey: { name: "In the grey area", text: `Between ${ALTMAN_PRIVATE_ZONES.lower.toFixed(2)} and ${ALTMAN_PRIVATE_ZONES.upper.toFixed(2)}. In this range Altman's model misclassified some companies in both directions.` },
  above: { name: "Above the grey area", text: `Over ${ALTMAN_PRIVATE_ZONES.upper.toFixed(2)}. In Altman's sample no bankrupt company scored this high.` },
};

export default function AltmanZScoreCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ currentAssets: 6000000, currentLiabilities: 4000000, retained: 3000000, ebit: 1500000, equity: 4000000, liabilities: 6000000, sales: 15000000, assets: 10000000 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = altmanZ(v);
  const problem = v.assets <= 0 ? "Enter total assets." : v.liabilities <= 0 ? "Enter total liabilities." : null;
  const zone = ZONE[r.zone];
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Altman Z-Score Calculator for Private Companies | Zenith"
      description="Work out the Altman Z-score for a private company from eight figures in its accounts, with Altman's grey area of 1.23 to 2.90 and what each ratio adds."
      eyebrow="Free tool / Credit"
      h1="Altman Z-score calculator for private companies"
      intro="Enter eight figures from your balance sheet and income statement. The calculator returns the Z-score for private firms, where it sits against Altman's cutoffs and what each of the five ratios adds."
      answer="For a private company the Altman Z-score is 0.717 × working capital / assets + 0.847 × retained earnings / assets + 3.107 × EBIT / assets + 0.420 × book equity / liabilities + 0.998 × sales / assets. A company with ratios of 0.20, 0.30, 0.15, 0.67 and 1.5 scores 2.64, inside Altman's grey area of 1.23 to 2.90."
      meta={["8 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my Altman Z-score?">
        <div className="t-fields">
          <NumField label="Current assets" prefix="US$" step={100000} value={v.currentAssets} onChange={set("currentAssets")} />
          <NumField label="Current liabilities" prefix="US$" step={100000} value={v.currentLiabilities} onChange={set("currentLiabilities")} />
          <NumField label="Retained earnings" prefix="US$" step={100000} min={-1e12} value={v.retained} onChange={set("retained")} note="Cumulative, from the balance sheet. Enter a minus figure for accumulated losses." />
          <NumField label="EBIT, last 12 months" prefix="US$" step={100000} min={-1e12} value={v.ebit} onChange={set("ebit")} note="Earnings before interest and tax." />
          <NumField label="Book value of equity" prefix="US$" step={100000} min={-1e12} value={v.equity} onChange={set("equity")} />
          <NumField label="Total liabilities" prefix="US$" step={100000} value={v.liabilities} onChange={set("liabilities")} note="Current and long term together." />
          <NumField label="Sales, last 12 months" prefix="US$" step={250000} value={v.sales} onChange={set("sales")} />
          <NumField label="Total assets" prefix="US$" step={250000} value={v.assets} onChange={set("assets")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Z-score, private-firm model</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{r.zPrivate.toFixed(2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {zone.name}. Altman's cutoffs for private firms are {ALTMAN_PRIVATE_ZONES.lower.toFixed(2)} and {ALTMAN_PRIVATE_ZONES.upper.toFixed(2)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: zone.name,
                    text:
                      r.zone === "grey"
                        ? `${zone.text} The score is ${r.toUpper.toFixed(2)} below the upper cutoff and ${r.toLower.toFixed(2)} above the lower one.`
                        : zone.text,
                  },
                  {
                    title: `${RATIOS[r.top]} adds the most: ${r.parts[r.top].toFixed(2)}`,
                    text: `That is ${pct(r.topSharePct, 0)} of the score. Check that this ratio is normal for your industry before you rely on the total.`,
                  },
                  ...(r.zone !== "above"
                    ? [
                        {
                          title: `About ${usd(Math.round(r.ebitToUpper / 1000) * 1000)} more EBIT would reach ${ALTMAN_PRIVATE_ZONES.upper.toFixed(2)}`,
                          text: `On the EBIT ratio alone, with the balance sheet held as it is. EBIT of ${money(v.ebit)} would need to be ${money(v.ebit + r.ebitToUpper)}. The real figure depends on where the profit goes.`,
                        },
                      ]
                    : []),
                  {
                    title: `The four-ratio score, which leaves out sales, is ${r.zFour.toFixed(2)}`,
                    text: "Altman built this version for non-manufacturers. It runs on a different scale, and the paper cited below prints no cutoffs for it, so no zone is shown.",
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Ratio</th>
                      <th className="num">Value</th>
                      <th className="num">Weight</th>
                      <th className="num">Adds</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RATIOS.map((name, k) => (
                      <tr key={name}>
                        <td>{name}</td>
                        <td className="num">{r.x[k].toFixed(2)}</td>
                        <td className="num">{r.weights[k].toFixed(3)}</td>
                        <td className="num">{r.parts[k].toFixed(2)}</td>
                      </tr>
                    ))}
                    <tr className="total">
                      <td>Z-score</td>
                      <td className="num"></td>
                      <td className="num"></td>
                      <td className="num">{r.zPrivate.toFixed(2)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this score reviewed by a Zenith partner before a lender works it out for you." />
          <IndicativeFine kind="advice">The score is a statistical screen from one set of accounts. It is not a rating or a forecast.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The Altman Z-score for private firms, worked out from eight figures in your accounts, with each ratio's contribution shown."
        who="CFOs and owners of private companies who want to see the score a lender or credit insurer may run on their accounts."
        notFor="Listed companies, which should use the original model with the market value of equity. Banks, insurers and other financial firms, whose balance sheets the model was not built on."
      />

      <MethodBlock
        title="How the Z-score is worked out"
        how={
          <>
            <p>
              The calculator turns your eight figures into five ratios. Working capital is current assets less current
              liabilities. Four of the ratios are divided by total assets, and equity is divided by total liabilities.
            </p>
            <p>
              Each ratio is multiplied by the weight Altman estimated for private firms, and the five results are
              added. The total is compared with his two cutoffs, 1.23 and 2.90.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"X1 = working capital ÷ total assets"}</span>
            <span className="f">{"X2 = retained earnings ÷ total assets"}</span>
            <span className="f">{"X3 = EBIT ÷ total assets"}</span>
            <span className="f">{"X4 = book value of equity ÷ total liabilities"}</span>
            <span className="f">{"X5 = sales ÷ total assets"}</span>
            <span className="f">{"Z' = 0.717 X1 + 0.847 X2 + 3.107 X3 + 0.420 X4 + 0.998 X5"}</span>
            <span className="f">{"Four-ratio score = 6.56 X1 + 3.26 X2 + 6.72 X3 + 1.05 X4"}</span>
          </>
        }
        example={
          <>
            <p>
              A distributor has US$10.0M of total assets, funded by US$6.0M of liabilities and US$4.0M of equity.
              Current assets are US$6.0M and current liabilities US$4.0M, so working capital is US$2.0M. Retained
              earnings are US$3.0M, EBIT is US$1.5M and sales are US$15.0M.
            </p>
            <p>
              The ratios are 0.20, 0.30, 0.15, 0.67 and 1.5. Weighted, they add 0.14, 0.25, 0.47, 0.28 and 1.50. The
              Z-score is 2.64.
            </p>
            <p>
              That is inside the grey area, 0.26 below the upper cutoff. Sales to total assets supplies 57% of the
              score. About US$835,000 more EBIT, with the balance sheet held as it is, would lift it to 2.90.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Altman built the model on 66 manufacturers, 33 that went bankrupt and 33 that did not. He notes that the
              private-firm version was not tested extensively on other samples, because no database of private firms
              was available to him.
            </p>
            <p>
              The score uses one year's accounts. A company with seasonal working capital, a recent acquisition or a
              large one-off item can move between zones without any change in its ability to pay.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges credit facilities for private companies: the lender pack, a shortlist of lenders that fit
          the business, one timeline and a comparison of term sheets.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/interest-coverage-ratio-calculator">
            Next: check how many times earnings cover interest →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={SRC}
        note="The coefficients and the cutoffs of 1.23 and 2.90 are Altman's. Every other number on this page is one you enter."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="See your accounts as a credit committee may read them"
        body="Bring your last two sets of accounts. We will tell you which ratios a lender may question and what to prepare before you apply."
      />
    </ToolPage>
  );
}
