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
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { commitmentPacing } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/commitment-pacing-calculator";
const SLUG = "commitment-pacing-calculator";
const NAME = "Commitment Pacing Calculator";

/* Figures: user input only. The call, distribution and growth rates are the visitor's own assumptions.
   Maths (commitmentPacing in toolMath.ts), each year:
     unfunded = unfunded + new commitment; calls = call rate x unfunded
     NAV = NAV x (1 + growth − distribution rate) + calls; unfunded = unfunded − calls
   NAV at the horizon is linear in the yearly commitment, so the commitment that reaches the target is solved directly. */

const FAQ: ToolFaq[] = [
  {
    question: "What is commitment pacing?",
    answer:
      "Planning how much to commit to private funds each year so that invested value reaches a target share of the portfolio by a chosen year. Commitments are drawn over several years and returned over several more, so the amount committed and the amount invested are different numbers.",
  },
  {
    question: "How much should I commit each year?",
    answer:
      "It depends on the target and on how quickly capital is called and returned. In the example a US$100.0M portfolio with US$5.0M in private funds reaches a 20% allocation in five years by committing US$7.66M a year.",
  },
  {
    question: "Why is the total committed more than the target NAV?",
    answer:
      "Because part of every commitment is still uncalled, and earlier funds are paying money back. In the example US$38.28M is committed over five years to hold US$25.53M of NAV, with US$14.86M still unfunded at the end.",
  },
  {
    question: "What is unfunded commitment?",
    answer:
      "The part of a commitment the manager has not yet called. The investor has to keep it available. In the example unfunded commitments reach US$14.86M after five years, on top of US$25.53M invested.",
  },
  {
    question: "What happens if distributions slow down?",
    answer:
      "NAV builds faster than planned and the allocation overshoots, while less cash comes back to meet new calls. Lower the distribution rate in the calculator to see the effect on the yearly commitment.",
  },
];

export default function CommitmentPacingCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ portfolio: 100000000, targetPct: 20, nav: 5000000, unfunded: 0, portfolioGrowthPct: 5, callPct: 30, distPct: 15, growthPct: 10, years: 5 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = commitmentPacing(v);
  const n = r.rows.length;
  const problem =
    v.portfolio <= 0
      ? "Enter the size of the total portfolio."
      : v.targetPct <= 0
        ? "Enter the target allocation."
        : v.callPct <= 0 || v.callPct > 100
          ? "Enter the share of unfunded commitments called each year, between 1% and 100%."
          : v.years < 1
            ? "Enter the number of years to reach the target."
            : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Commitment Pacing Calculator for LPs | Zenith"
      description="Work out how much to commit to private funds each year to reach a target allocation, with projected NAV and unfunded commitments by year."
      eyebrow="Free tool / LPs and family offices"
      h1="Commitment pacing calculator for LPs"
      intro="Enter your portfolio, target allocation, current private holdings and your assumptions for calls, distributions and growth. The calculator returns the yearly commitment that reaches the target."
      answer="The yearly commitment depends on how fast capital is called and returned. A US$100.0M portfolio growing 5% a year, with US$5.0M in private funds and a 20% target, reaches it in five years by committing US$7.66M a year, if 30% of unfunded capital is called each year, NAV grows 10% and 15% is distributed."
      meta={["9 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How much should I commit each year to reach my private markets target?">
        <div className="t-fields">
          <NumField label="Total portfolio" prefix="US$" step={5000000} value={v.portfolio} onChange={set("portfolio")} />
          <NumField label="Target allocation to private funds" suffix="%" step={1} value={v.targetPct} onChange={set("targetPct")} note="NAV as a share of the total portfolio." />
          <NumField label="Private fund NAV today" prefix="US$" step={1000000} value={v.nav} onChange={set("nav")} />
          <NumField label="Unfunded commitments today" prefix="US$" step={1000000} value={v.unfunded} onChange={set("unfunded")} />
          <NumField label="Years to reach the target" suffix="years" step={1} value={v.years} onChange={set("years")} note="Up to 15." />
          <NumField label="Growth of the total portfolio" suffix="% a year" step={0.5} value={v.portfolioGrowthPct} onChange={set("portfolioGrowthPct")} />
          <NumField label="Unfunded capital called" suffix="% a year" step={5} value={v.callPct} onChange={set("callPct")} note="Your assumption." />
          <NumField label="NAV distributed" suffix="% a year" step={1} value={v.distPct} onChange={set("distPct")} note="Your assumption." />
          <NumField label="Growth of private fund NAV" suffix="% a year" step={1} value={v.growthPct} onChange={set("growthPct")} note="Before distributions. Your assumption." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Commitment each year</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{money(r.commit)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {r.overTarget
                  ? `Existing holdings already keep you at or above ${pct(v.targetPct, 0)} in year ${n} with no new commitments.`
                  : `Committed at the start of each of the next ${n} years, to hold ${pct(v.targetPct, 0)} of the portfolio in private funds by year ${n}.`}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Target NAV in year ${n} is ${money(r.targetNav)}`,
                    text: `${pct(v.targetPct, 0)} of a portfolio that has grown to ${money(r.portfolioEnd)}. With no new commitments, NAV would be ${money(r.navNoCommit)}, or ${pct(r.allocationNoCommitPct, 1)}.`,
                  },
                  {
                    title: `You commit ${money(r.totalCommitted)} to hold ${money(r.navEnd)}`,
                    text: `Each year's commitment is ${pct(r.commitSharePct, 1)} of today's portfolio. Commitments exceed NAV because capital is called in stages and earlier holdings pay out.`,
                  },
                  {
                    title: `Unfunded commitments reach ${money(r.unfundedEnd)}`,
                    text: `Cash you may be asked for after year ${n}. NAV plus unfunded is ${pct(r.exposurePct, 1)} of the portfolio.`,
                  },
                  {
                    title: `Calls in year ${n} are ${money(r.rows[n - 1].calls)}`,
                    text: `Against ${money(r.rows[n - 1].distributions)} of distributions that year. ${r.rows[n - 1].calls > r.rows[n - 1].distributions ? `The other ${money(r.rows[n - 1].calls - r.rows[n - 1].distributions)} has to come from the rest of the portfolio.` : "Distributions cover the calls."}`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th className="num">Calls</th>
                      <th className="num">NAV</th>
                      <th className="num">Unfunded</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.rows.map((x) => (
                      <tr key={x.year}>
                        <td>{x.year}</td>
                        <td className="num">{money(x.calls)}</td>
                        <td className="num">{money(x.nav)}</td>
                        <td className="num">{money(x.unfunded)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this pacing plan reviewed by a Zenith partner before you make next year's commitments." />
          <IndicativeFine kind="advice">The call, distribution and growth rates are constant every year and are your assumptions. Real funds call and return capital unevenly.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The level yearly commitment to private funds that brings NAV to a target share of a portfolio, with NAV and unfunded commitments by year."
        who="Family offices, endowments and other investors building or topping up an allocation to private equity, private credit or venture funds."
        notFor="A fund-by-fund forecast. Each fund's age and strategy change when it calls and returns capital, and this calculator uses one rate for all of them."
      />

      <MethodBlock
        title="How the yearly commitment is worked out"
        how={
          <>
            <p>
              The calculator rolls the private portfolio forward a year at a time. Each year a new commitment is
              added to unfunded capital, a share of unfunded capital is called, NAV grows, and a share of opening
              NAV is distributed.
            </p>
            <p>
              NAV at the end rises in a straight line with the yearly commitment. The calculator works out NAV with
              no new commitments and NAV per dollar committed each year, and solves for the commitment that reaches
              the target.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Calls = call rate × (unfunded + new commitment)"}</span>
            <span className="f">{"NAV = opening NAV × (1 + growth − distribution rate) + calls"}</span>
            <span className="f">{"Target NAV = target % × portfolio × (1 + portfolio growth)^years"}</span>
            <span className="f">{"Commitment = (target NAV − NAV with no commitments) ÷ NAV per 1 committed a year"}</span>
          </>
        }
        example={
          <>
            <p>
              A US$100,000,000 portfolio grows 5% a year to US$127,628,156 in five years. A 20% target is
              US$25,525,631 of NAV.
            </p>
            <p>
              Today's US$5,000,000 of NAV grows 10% and distributes 15% a year, so with no new commitments it falls
              to 5M × 0.95^5 = US$3,868,905.
            </p>
            <p>
              Each US$1 committed at the start of every year, called at 30% of unfunded a year, builds US$2.8284 of
              NAV by year five. The commitment is (25,525,631 − 3,868,905) ÷ 2.8284 = US$7,656,908 a year.
            </p>
            <p>
              After five years US$38,284,540 has been committed, NAV is US$25,525,631 and US$14,863,360 is still
              unfunded.
            </p>
          </>
        }
        limits={
          <>
            <p>
              One call rate, one distribution rate and one growth rate stand in for every fund in every year. A
              young portfolio calls more and distributes less than these averages; a mature one does the reverse. Capital earns no growth in the year it is
              called, and the total portfolio grows at the rate you enter whatever the private funds do.
            </p>
            <p>
              The result is a level commitment that hits the target in one chosen year. Held at that level
              afterwards, the allocation keeps moving, so the plan needs rerunning each year.
            </p>
          </>
        }
      />

      <HowZenithHelps title="LP liquidity at Zenith" to="/investment-management/lp-liquidity-and-nav-financing" linkLabel="LP Liquidity and NAV Financing at Zenith">
        <p>
          Zenith arranges and structures financing against illiquid positions in private funds with lending
          partners. An investor may use it when calls arrive faster than distributions.
        </p>
        <p className="t-mute">
          Financing is subject to diligence and transaction-specific requirements. Zenith does not currently run a
          fund.
        </p>
        <p>
          <Link className="t-link" to="/fund-performance-calculator">
            Next: work out IRR, TVPI and DPI on a fund you hold →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. The call, distribution and growth rates are your own assumptions, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Plan for the calls your commitments will bring"
        body="Bring your fund commitments, unfunded balances and recent calls and distributions. We will tell you where liquidity could run short and what financing may be available against the positions."
      />
    </ToolPage>
  );
}
