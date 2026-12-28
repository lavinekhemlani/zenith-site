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
import { revenueRetention } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/net-revenue-retention-calculator";
const SLUG = "net-revenue-retention-calculator";
const NAME = "Net Revenue Retention Calculator";

/* Figures: user input only. No outside benchmark is used.
   Maths (all in the browser, revenueRetention in toolMath.ts):
     ending revenue = starting + expansion − contraction − churn (same customers, no new ones)
     NRR = ending / starting
     GRR = (starting − contraction − churn) / starting */

const FAQ: ToolFaq[] = [
  {
    question: "What is net revenue retention?",
    answer:
      "The recurring revenue you have today from the customers you had a year ago, as a percentage of what those customers paid then. It counts upgrades, downgrades and cancellations, and leaves out customers won since.",
  },
  {
    question: "How do you calculate net revenue retention?",
    answer:
      "Start with recurring revenue from a group of customers. Add expansion, deduct contraction and churn, and divide by the starting figure. US$5.0M plus US$0.6M less US$0.15M less US$0.25M is US$5.2M, which is 104% of US$5.0M.",
  },
  {
    question: "What is the difference between net and gross revenue retention?",
    answer:
      "Gross retention leaves expansion out, so it can never be above 100%. It shows how much revenue you keep before any upselling. In the example gross retention is 92% and net retention is 104%.",
  },
  {
    question: "Can net revenue retention be above 100%?",
    answer:
      "Yes. When existing customers add more revenue than is lost to downgrades and cancellations, the group pays more than it did at the start. A figure of 104% means the same customers pay 4% more than a year ago.",
  },
  {
    question: "Should new customers be included?",
    answer:
      "No. Revenue from customers won during the period is left out of both the numerator and the denominator. Including it turns the measure into a growth rate.",
  },
];

export default function NetRevenueRetentionCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ start: 5000000, expansion: 600000, contraction: 150000, churn: 250000 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = revenueRetention(v);
  const problem =
    v.start <= 0
      ? "Enter the recurring revenue at the start of the period."
      : r.lost > v.start
        ? "Contraction and churn add up to more than the starting revenue. Check the figures."
        : null;
  const grew = r.nrr >= 100;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Net Revenue Retention Calculator: NRR and GRR | Zenith"
      description="Work out net and gross revenue retention from starting recurring revenue, expansion, contraction and churn for the same group of customers."
      eyebrow="Free tool / Founder"
      h1="Net revenue retention calculator for SaaS founders"
      intro="Enter the recurring revenue a group of customers paid at the start of a period, and what they added, cut and cancelled since. The calculator returns net and gross revenue retention."
      answer="Net revenue retention is what last year's customers pay now, divided by what they paid then. Customers who paid US$5.0M a year ago added US$0.6M in upgrades, cut US$0.15M in downgrades and cancelled US$0.25M. They now pay US$5.2M, so net retention is 104%. Gross retention, which leaves the upgrades out, is 92%."
      meta={["4 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my net revenue retention?">
        <div className="t-fields">
          <NumField label="Recurring revenue at the start" prefix="US$" step={100000} value={v.start} onChange={set("start")} note="ARR or MRR from the customers you had then." />
          <NumField label="Expansion" prefix="US$" step={10000} value={v.expansion} onChange={set("expansion")} note="Upgrades, extra seats and price rises." />
          <NumField label="Contraction" prefix="US$" step={10000} value={v.contraction} onChange={set("contraction")} note="Downgrades from customers who stayed." />
          <NumField label="Churn" prefix="US$" step={10000} value={v.churn} onChange={set("churn")} note="Revenue from customers who left." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Net revenue retention</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.nrr, 1)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                The same customers now pay {money(r.end)} against {money(v.start)} at the start.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Gross revenue retention is ${pct(r.grr, 1)}`,
                    text: `${usd(r.lost)} of the starting revenue was lost: ${usd(v.contraction)} to downgrades and ${usd(v.churn)} to customers who left.`,
                  },
                  r.netChange === 0
                    ? {
                        title: "Existing customers pay the same as at the start",
                        text: "Expansion equals the revenue lost, so any growth in the period came from new customers.",
                      }
                    : grew
                    ? {
                        title: `Existing customers pay ${usd(r.netChange)} more than at the start`,
                        text: `Revenue from these customers grew ${pct(r.nrr - 100, 1)} with no new customers.`,
                      }
                    : {
                        title: `Existing customers pay ${usd(-r.netChange)} less than at the start`,
                        text: `New customers have to replace ${pct(100 - r.nrr, 1)} of starting revenue before the business grows.`,
                      },
                  {
                    title: r.lost <= 0 ? "No revenue was lost in the period" : v.expansion <= 0 ? "There was no expansion to set against the losses" : `Expansion covers the losses ${r.cover.toFixed(2)} times`,
                    text: `Expansion was ${pct(r.expansionPct, 1)} of starting revenue. Losses were ${pct(r.lostPct, 1)}.`,
                  },
                  {
                    title: `Customers who left took ${pct(r.churnPct, 1)} of starting revenue`,
                    text: `Downgrades took another ${pct(r.lostPct - r.churnPct, 1)}. The two have different causes, so track them apart.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Line</th>
                      <th className="num">Amount</th>
                      <th className="num">% of start</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Starting revenue</td>
                      <td className="num">{usd(v.start)}</td>
                      <td className="num">100.0%</td>
                    </tr>
                    <tr>
                      <td>Expansion</td>
                      <td className="num">{usd(v.expansion)}</td>
                      <td className="num">{pct(r.expansionPct, 1)}</td>
                    </tr>
                    <tr>
                      <td>Contraction</td>
                      <td className="num">-{usd(v.contraction)}</td>
                      <td className="num">-{pct(r.lostPct - r.churnPct, 1)}</td>
                    </tr>
                    <tr>
                      <td>Churn</td>
                      <td className="num">-{usd(v.churn)}</td>
                      <td className="num">-{pct(r.churnPct, 1)}</td>
                    </tr>
                    <tr className="total">
                      <td>Ending revenue</td>
                      <td className="num">{usd(r.end)}</td>
                      <td className="num">{pct(r.nrr, 1)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this retention figure reviewed by a Zenith partner before it goes into your investor materials." />
          <IndicativeFine kind="advice">The result is for one group of customers over one period. Revenue from customers won since is left out.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="Net and gross revenue retention from four inputs, with the split between expansion, downgrades and customers lost."
        who="Founders and CFOs of subscription businesses who report retention to a board, or who are about to be asked for it by an investor or lender."
        notFor="Businesses with no recurring contracts, where there is no starting revenue to retain. Companies in their first year, which have no customers from 12 months ago to measure."
      />

      <MethodBlock
        title="How net revenue retention is worked out"
        how={
          <>
            <p>
              The calculator takes the recurring revenue a fixed group of customers paid at the start. It adds what
              they added and deducts what they cut or cancelled. The result is what the same group pays at the end.
            </p>
            <p>
              Net retention is the ending figure divided by the starting one. Gross retention leaves expansion out of
              the ending figure.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Ending revenue = starting + expansion − contraction − churn"}</span>
            <span className="f">{"Net revenue retention = ending ÷ starting"}</span>
            <span className="f">{"Gross revenue retention = (starting − contraction − churn) ÷ starting"}</span>
          </>
        }
        example={
          <>
            <p>
              Twelve months ago a software company had US$5,000,000 of ARR. Since then those customers have added
              US$600,000 in upgrades, cut US$150,000 in downgrades and cancelled US$250,000.
            </p>
            <p>
              They now pay 5,000,000 + 600,000 − 150,000 − 250,000 = US$5,200,000. Net revenue retention is 5,200,000
              ÷ 5,000,000 = 104%.
            </p>
            <p>
              Without the upgrades they would pay US$4,600,000, so gross retention is 92%. Expansion of US$600,000
              covers the US$400,000 of losses 1.5 times.
            </p>
          </>
        }
        limits={
          <>
            <p>
              One blended figure hides the spread. A few large customers who expand can carry a book in which many
              small ones leave.
            </p>
            <p>
              The result depends on what you count as recurring. Usage fees, services and one-off charges each change
              the figure, so write the definition down and keep to it.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Fundraise readiness at Zenith" to="/office-of-the-cfo/fundraise-readiness" linkLabel="How fundraise readiness works">
        <p>
          Zenith prepares a company for an investor process. Retention by cohort, with a definition that ties back to
          invoiced revenue, is part of the pack we build.
        </p>
        <p className="t-mute">
          Where part of the need can be met with credit, our credit placement team runs the lender process with
          lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/ltv-cac-calculator">
            Next: work out what a customer is worth against the cost of winning them →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out how your retention reads to an investor"
        body="Bring your recurring revenue by customer for the last 24 months. We will build retention by cohort and tell you what an investor is likely to ask."
      />
    </ToolPage>
  );
}
