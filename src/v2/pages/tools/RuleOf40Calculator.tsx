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
import { ruleOf40 } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/rule-of-40-calculator";
const SLUG = "rule-of-40-calculator";
const NAME = "Rule of 40 Calculator";

/* Figures used on this page, and where each comes from:
   - The rule itself: "your growth rate + your profit should add up to 40%" (Brad Feld, 3 February 2015).
   - His examples: 20% growth with 20% profit, 40% growth with 0%, 50% growth with a 10% loss (same post).
   - He applies it to SaaS companies at scale, at least US$50 million in revenue, and says his product/market fit test correlates with it from about
     US$1 million of monthly recurring revenue (same post). He uses year-over-year MRR growth and EBITDA.
   Every other number is one the visitor types. Maths: ruleOf40 in toolMath.ts. */

const SRC: Source[] = [
  {
    label: "Brad Feld, The Rule of 40% For a Healthy SaaS Company",
    url: "https://feld.com/archives/2015/02/rule-40-healthy-saas-company/",
    year: "3 February 2015",
  },
];

const signed = (n: number, d = 0) => `${n < 0 ? "-" : ""}${Math.abs(n).toFixed(d)}%`;
const neg = (n: number) => (n < 0 ? `-${usd(-n)}` : usd(n));

const FAQ: ToolFaq[] = [
  {
    question: "What is the Rule of 40?",
    answer:
      "A test for software companies, SaaS included: growth rate and profit margin, both in percent, should add up to at least 40. Brad Feld set it out in 2015 after hearing it from a late-stage investor. A company growing 40% can break even, and one growing 20% should earn a 20% margin.",
  },
  {
    question: "How do you calculate the Rule of 40?",
    answer:
      "Add the year-over-year revenue growth rate to the profit margin. Revenue of US$13.0M against US$10.0M a year earlier is 30% growth. EBITDA of minus US$0.65M on that revenue is a margin of minus 5%. The score is 30 − 5 = 25.",
  },
  {
    question: "Which profit margin should the Rule of 40 use?",
    answer:
      "Feld uses EBITDA as his baseline and tests the result against other profit measures. Say which one you used, because the same company can pass on one and fail on another.",
  },
  {
    question: "Does the Rule of 40 apply to early-stage companies?",
    answer:
      "Feld applies it to companies at scale, which he puts at US$50 million or more of revenue. He adds that his own product/market fit test lines up with it from about US$1 million of monthly recurring revenue. His post gives no support for it below that.",
  },
  {
    question: "Is it better to reach 40 through growth or through margin?",
    answer:
      "The rule treats a point of growth and a point of margin as equal. Feld's own caution is about companies that are still small: slowing growth to turn a profit keeps them small for longer. The calculator shows the mix behind your score so a reader can judge it.",
  },
];

export default function RuleOf40Calculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ prior: 10000000, revenue: 13000000, ebitda: -650000 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = ruleOf40(v);
  const problem = v.prior <= 0 ? "Enter last year's revenue." : v.revenue <= 0 ? "Enter this year's revenue." : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Rule of 40 Calculator for SaaS Companies | Zenith"
      description="Work out a SaaS company's Rule of 40 score from two years of revenue and EBITDA: growth plus margin, the gap to 40 and what would close it."
      eyebrow="Free tool / Founder"
      h1="Rule of 40 calculator for SaaS founders"
      intro="Enter last year's revenue, this year's revenue and this year's EBITDA. The calculator returns your Rule of 40 score, the growth and margin behind it, and what would close any gap to 40."
      answer="The Rule of 40 says a SaaS company's revenue growth and profit margin should add up to at least 40. A company that grew from US$10.0M to US$13.0M grew 30%. With EBITDA of minus US$0.65M its margin is minus 5%, so it scores 25 and is 15 points short. At the same growth it would need a 10% margin, US$1.3M of EBITDA."
      meta={["3 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="Does my SaaS company pass the Rule of 40?">
        <div className="t-fields">
          <NumField label="Revenue, last year" prefix="US$" step={250000} value={v.prior} onChange={set("prior")} note="Or recurring revenue 12 months ago." />
          <NumField label="Revenue, this year" prefix="US$" step={250000} value={v.revenue} onChange={set("revenue")} note="Use the same measure for both years." />
          <NumField label="EBITDA, this year" prefix="US$" step={50000} min={-1e12} value={v.ebitda} onChange={set("ebitda")} note="Enter a minus figure for a loss." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Rule of 40 score</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{r.score.toFixed(1)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {signed(r.growth, 1)} growth plus a {signed(r.margin, 1)} EBITDA margin. {r.passes ? `That is ${(-r.gap).toFixed(1)} points above 40.` : `That is ${r.gap.toFixed(1)} points short of 40.`}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: r.passes ? "The company passes the Rule of 40" : "The company does not pass the Rule of 40",
                    text: `Revenue went from ${money(v.prior)} to ${money(v.revenue)}, and EBITDA was ${neg(v.ebitda)} on that revenue.`,
                  },
                  ...(r.passes
                    ? [
                        {
                          title: r.margin >= 0 ? `Growth supplies ${pct(r.score !== 0 ? (r.growth / r.score) * 100 : 0, 0)} of the score` : "Growth carries the whole score",
                          text: r.margin >= 0 ? "The rest comes from margin. A reader will ask how durable each part is." : "The margin is negative and takes points away. A reader will ask how long that growth rate can last.",
                        },
                      ]
                    : [
                        {
                          title: `At this growth, the margin would need to be ${signed(r.marginNeeded, 1)}`,
                          text: `That is EBITDA of ${neg(r.ebitdaNeeded)}, a change of ${usd(r.ebitdaChange)} from today.`,
                        },
                        {
                          title: `At this margin, growth would need to be ${signed(r.growthNeeded, 1)}`,
                          text: `That is revenue of ${usd(r.revenueNeeded)} this year, against ${usd(v.revenue)}.`,
                        },
                      ]),
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Part</th>
                      <th className="num">Points</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Revenue growth</td>
                      <td className="num">{r.growth.toFixed(1)}</td>
                    </tr>
                    <tr>
                      <td>EBITDA margin</td>
                      <td className="num">{r.margin.toFixed(1)}</td>
                    </tr>
                    <tr className="total">
                      <td>Score</td>
                      <td className="num">{r.score.toFixed(1)}</td>
                    </tr>
                    <tr>
                      <td>The rule</td>
                      <td className="num">40.0</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this score reviewed by a Zenith partner before it goes into your investor deck." />
          <IndicativeFine kind="advice">The rule is a rule of thumb that Brad Feld reported from a late-stage investor. It is not a valuation.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A Rule of 40 score from two years of revenue and one year of EBITDA, with the mix of growth and margin and the gap to 40."
        who="Founders and CFOs of subscription software companies preparing board papers, an investor update or a fundraise."
        notFor="Companies well below scale. Feld writes the rule for companies with at least US$50 million of revenue, and says his own product/market fit test lines up with it from about US$1 million of monthly recurring revenue. Businesses that are not software companies, which the source does not cover."
      />

      <MethodBlock
        title="How the score is worked out"
        how={
          <>
            <p>
              The calculator works out growth as the change in revenue over last year's revenue. It works out margin
              as EBITDA over this year's revenue. The score is the two added together, in percentage points.
            </p>
            <p>
              If the score is under 40, it shows two ways to close the gap: the margin needed at your current growth,
              and the growth needed at your current margin.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Growth = (revenue this year − revenue last year) ÷ revenue last year"}</span>
            <span className="f">{"Margin = EBITDA ÷ revenue this year"}</span>
            <span className="f">{"Score = growth + margin"}</span>
            <span className="f">{"Margin needed = 40 − growth"}</span>
          </>
        }
        example={
          <>
            <p>
              A SaaS company had US$10,000,000 of revenue last year and US$13,000,000 this year. Growth is 3,000,000 ÷
              10,000,000 = 30%.
            </p>
            <p>
              It made an EBITDA loss of US$650,000. Margin is −650,000 ÷ 13,000,000 = −5%. The score is 30 − 5 = 25,
              which is 15 points short of 40.
            </p>
            <p>
              At 30% growth it would need a 10% margin: EBITDA of US$1,300,000, which is US$1,950,000 better than
              today. At a −5% margin it would need 45% growth: revenue of US$14,500,000.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The score depends on which growth and which margin you use. Recurring revenue and total revenue can grow
              at different rates, and EBITDA can differ widely from free cash flow where costs are capitalised or
              customers pay a year in advance.
            </p>
            <p>
              One year can mislead. A large contract signed in the last quarter, or a round of cost cuts, moves the
              score without changing the business underneath.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Fundraise readiness at Zenith" to="/office-of-the-cfo/fundraise-readiness" linkLabel="How fundraise readiness works">
        <p>
          Zenith prepares a company for an investor process: the operating model, metric definitions an investor can
          reconcile, the materials and the data room, finished before the first meeting.
        </p>
        <p className="t-mute">
          Where part of the need can be met with credit, our credit placement team runs the lender process with lending
          partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/cash-runway-calculator">
            Next: work out how many months of cash the current burn leaves →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={SRC}
        note="The rule and the 40 threshold are from Feld's post. Every other number on this page is one you enter."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Get your metrics ready before investors work them out"
        body="Bring your revenue, margin and cash figures for the last two years. We will tell you how an investor is likely to read them and what to fix before you raise."
      />
    </ToolPage>
  );
}
