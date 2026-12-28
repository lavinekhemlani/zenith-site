import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AboutCards,
  BarChart,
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
import { creditLineCost } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/line-of-credit-cost-calculator";
const SLUG = "line-of-credit-cost-calculator";
const NAME = "Credit Line Cost Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, creditLineCost in toolMath.ts):
     interest = average drawn x (reference rate + margin)
     unused fee = (limit − average drawn) x commitment fee
     upfront fee a year = limit x upfront fee / years the line runs
     effective rate = (interest + unused fee + upfront fee a year) / average drawn */

const FAQ: ToolFaq[] = [
  {
    question: "How is interest on a business line of credit calculated?",
    answer:
      "Interest is charged only on what you draw, at a reference rate plus the lender's margin. An average balance of US$3.0M at a 4.25% reference rate and a 2.75% margin costs 7.00%, or US$210,000 a year.",
  },
  {
    question: "What is an unused line fee?",
    answer:
      "It is a fee on the part of the limit you do not draw, also called a commitment fee. The lender is committed to fund it on demand and charges for that commitment. On a US$5.0M limit with US$3.0M drawn, a 0.50% fee on the unused US$2.0M is US$10,000 a year.",
  },
  {
    question: "What is the effective rate on a credit line?",
    answer:
      "It is every yearly cost of the line divided by the average amount you draw. In the example, US$210,000 of interest, US$10,000 of unused fee and US$16,667 of upfront fee come to US$236,667, which is 7.89% of the US$3.0M drawn.",
  },
  {
    question: "Is a larger limit always better?",
    answer:
      "A larger limit gives more room for a bad month, and you pay for that room through the unused fee and an upfront fee charged on the whole limit. The less of the line you use, the more each drawn dollar costs.",
  },
  {
    question: "What other costs should I ask about?",
    answer:
      "Ask about audit or field examination fees, monthly collateral monitoring fees, legal costs at closing, and any minimum interest charge. They are set in dollars and vary by lender, so add them to the yearly total by hand.",
  },
];

export default function CreditLineCostCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ limit: 5000000, drawn: 3000000, reference: 4.25, margin: 2.75, unusedFee: 0.5, upfrontPct: 1, years: 3 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = creditLineCost(v);
  const full = creditLineCost({ ...v, drawn: v.limit });
  const problem =
    v.limit <= 0
      ? "Enter the limit of the line."
      : v.drawn <= 0
        ? "Enter the average balance you expect to draw. With nothing drawn you pay the unused fee and the upfront fee only."
        : v.drawn > v.limit
          ? "The average drawn is above the limit. Enter a balance at or under the limit."
          : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Line of Credit Cost Calculator with Unused Fees | Zenith"
      description="Work out the yearly cost of a revolving credit line: interest on the drawn balance, the unused line fee and the upfront fee, as a rate on what you draw."
      eyebrow="Free tool / Credit"
      h1="Credit line cost calculator for businesses"
      intro="Enter the limit, the balance you draw on average, the rate and the fees. The calculator returns the yearly cost of the line, the effective rate on the money you use, and what the unused part costs."
      answer="A revolving credit line costs interest on the drawn balance, a fee on the unused part and an upfront fee on the whole limit. A US$5.0M line with US$3.0M drawn at 7.00%, a 0.50% unused fee and a 1% upfront fee over 3 years costs US$236,667 a year. That is 7.89% on the money drawn."
      meta={["7 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What does your credit line cost each year?">
        <div className="t-fields">
          <NumField label="Limit of the line" prefix="US$" step={100000} value={v.limit} onChange={set("limit")} />
          <NumField label="Average balance drawn" prefix="US$" step={100000} value={v.drawn} onChange={set("drawn")} note="The average over the year." />
          <NumField label="Reference rate" suffix="%" step={0.05} value={v.reference} onChange={set("reference")} note="SOFR or prime, whichever your line uses." />
          <NumField label="Margin over the reference rate" suffix="%" step={0.25} value={v.margin} onChange={set("margin")} />
          <NumField label="Fee on the unused part" suffix="% a year" step={0.05} value={v.unusedFee} onChange={set("unusedFee")} />
          <NumField label="Upfront fee" suffix="% of limit" step={0.25} value={v.upfrontPct} onChange={set("upfrontPct")} />
          <NumField label="Years the line runs" suffix="years" step={1} min={1} value={v.years} onChange={set("years")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Yearly cost of the line</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.total)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                An effective rate of {pct(r.effectivePct, 2)} on the {money(r.drawn)} you draw, against a headline rate of {pct(r.rate, 2)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  { title: `Interest on the drawn balance: ${usd(r.interest)}`, text: `${money(r.drawn)} at a ${pct(v.reference, 2)} reference rate plus a ${pct(v.margin, 2)} margin.` },
                  { title: `The unused ${money(r.unused)} costs ${usd(r.unusedCost)} a year`, text: `A ${pct(v.unusedFee, 2)} fee on the part of the limit you do not draw.` },
                  { title: `The upfront fee adds ${usd(r.upfrontPerYear)} a year`, text: `${pct(v.upfrontPct, 2)} of the ${money(v.limit)} limit is ${usd(r.upfront)}, spread over ${v.years} ${v.years === 1 ? "year" : "years"}.` },
                  {
                    title: `You use ${pct(r.utilisationPct, 0)} of the limit`,
                    text: `Drawn in full, the same line would cost ${pct(full.effectivePct, 2)} on the money used. Fees on the whole limit are spread over fewer dollars when you draw less.`,
                  },
                ]}
              />
              <div style={{ maxWidth: 440 }}>
                <BarChart
                  title="Yearly cost of the line, by part."
                  format={(n) => usd(n)}
                  rows={[
                    { label: "Interest on the drawn balance", value: r.interest, highlight: true },
                    { label: "Fee on the unused part", value: r.unusedCost },
                    { label: "Upfront fee, per year", value: r.upfrontPerYear },
                  ]}
                />
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this credit line reviewed by a Zenith partner before you sign or renew." />
          <IndicativeFine>The reference rate is held where you set it for the whole year.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The full yearly cost of a revolving credit line, with the fees you pay on money you do not draw counted in, as a rate on the money you do."
        who="CFOs and owners comparing two proposals, deciding how large a limit to ask for, or renewing a line."
        notFor="Term loans that are drawn once and repaid on a schedule. Use the loan repayment calculator. Also overdrafts and cards priced with a flat monthly fee."
      />

      <MethodBlock
        title="How the cost of a credit line is worked out"
        how={
          <>
            <p>
              The calculator charges interest on the average balance you draw, at the reference rate plus the margin. It
              charges the unused fee on the gap between the limit and that balance.
            </p>
            <p>
              It spreads the upfront fee evenly over the years the line runs and ignores the time value of paying it on day one. The three parts make the yearly cost.
              Dividing by the average balance drawn gives the effective rate.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Interest = average drawn × (reference rate + margin)"}</span>
            <span className="f">{"Unused fee = (limit − average drawn) × fee on the unused part"}</span>
            <span className="f">{"Upfront fee a year = limit × upfront fee ÷ years"}</span>
            <span className="f">{"Effective rate = yearly cost ÷ average drawn"}</span>
          </>
        }
        example={
          <>
            <p>
              A wholesaler has a US$5.0M line and draws US$3.0M on average. The reference rate is 4.25% and the margin
              2.75%, so interest is 7.00% of US$3.0M, US$210,000.
            </p>
            <p>
              The unused US$2.0M carries a 0.50% fee, US$10,000. A 1% upfront fee on the limit is US$50,000, or
              US$16,667 a year over 3 years. The yearly cost is US$236,667, an effective 7.89%. If the wholesaler drew
              the whole limit the effective rate would be 7.33%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The calculator uses one average balance. A line that swings between empty and full costs the same in
              interest as a steady one with the same average, but a lender may price the two differently.
            </p>
            <p>
              It holds the reference rate for the year and leaves out fees charged in dollars, such as field
              examinations, collateral monitoring and legal costs.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges revolving and asset-based facilities and runs the lender process: the lender pack, a
          shortlist, one timeline, and a comparison of proposals on effective cost and on the terms that decide how
          much you can draw.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/borrowing-base-calculator">
            Next: work out how much of the limit you can draw →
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
        title="Compare line proposals on what they cost you"
        body="Bring the proposals and your monthly balances for the last year. We will tell you which one costs less at the way you draw."
      />
    </ToolPage>
  );
}
