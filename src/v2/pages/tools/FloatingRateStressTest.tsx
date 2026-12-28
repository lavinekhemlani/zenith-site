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
  useCompleted,
  type Source,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { floatingRateStress } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/floating-rate-stress-test";
const SLUG = "floating-rate-stress-test";
const NAME = "Floating-Rate Stress Test";

/* Figures: the visitor's own. The reference rate shown on load is SOFR for 24 December 2026, 4.22%, as published by the
   Federal Reserve Bank of New York (markets.newyorkfed.org reference-rates API, read 28 Dec 2026).
   Maths (all in the browser, floatingRateStress in toolMath.ts):
     interest today = borrowings x (reference rate + margin)
     cost of one point = borrowings x (1 − hedged share) x 1%
     interest cover = EBITDA / interest
     rise that breaks the covenant = (EBITDA / minimum cover − interest today) / cost of one point */
const SRC: Source = {
  label: "Federal Reserve Bank of New York, Secured Overnight Financing Rate (SOFR)",
  url: "https://www.newyorkfed.org/markets/reference-rates/sofr",
  year: "4.22% for 24 December 2026",
};

const FAQ: ToolFaq[] = [
  {
    question: "What is a floating-rate loan?",
    answer:
      "A loan whose interest rate resets with a reference rate, such as SOFR, plus a fixed margin. When the reference rate rises by one point, so does the rate on every unhedged dollar of the loan.",
  },
  {
    question: "How much does a one point rise cost?",
    answer:
      "One percent of the borrowing that is not hedged, per year. On US$20M with half hedged, US$10M floats, so each point adds US$100,000 of interest a year.",
  },
  {
    question: "At what rate would I breach my interest cover covenant?",
    answer:
      "Divide EBITDA by the minimum cover to get the most interest you can pay, subtract today's interest, and divide by the cost of one point. With US$5.0M of EBITDA and a 2.50x minimum, interest can reach US$2.0M. From US$1.744M today that is 2.56 points of room at US$100,000 a point.",
  },
  {
    question: "What does hedging change?",
    answer:
      "A swap fixes the reference rate on part of the loan and a cap limits it, so only the rest moves. In the example a 50% hedge doubles the rise the business can absorb, from 1.28 points to 2.56. A hedge has its own cost and its own end date.",
  },
  {
    question: "Should I also stress EBITDA?",
    answer:
      "Yes. Rates and earnings can move against you in the same year. Run this test again with EBITDA 10% or 20% lower and see how much rate room is left. A lender's downside case moves both.",
  },
];

export default function FloatingRateStressTest() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ borrowings: 20000000, margin: 4.5, reference: 4.22, hedgedPct: 50, ebitda: 5000000, min: 2.5 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = floatingRateStress(v);
  const problem =
    v.borrowings <= 0
      ? "Enter the amount of floating-rate borrowings."
      : v.ebitda <= 0
        ? "Enter EBITDA for the last 12 months."
        : v.min <= 0
          ? "Enter the minimum interest cover in your facility agreement."
          : null;
  const fullyHedged = r.perPoint <= 0;
  const below = r.coverNow < v.min;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Floating-Rate Loan Stress Test for Interest Cover | Zenith"
      description="See what a rise in SOFR does to your interest bill and interest cover, with and without a hedge, and the rate at which a covenant breaks."
      eyebrow="Free tool / Credit"
      h1="Floating-rate loan stress test for CFOs"
      intro="Enter your borrowings, margin, reference rate, hedged share and EBITDA. The calculator returns your interest bill and interest cover at each step up in rates, and the rise at which you reach a covenant minimum."
      answer="Each one point rise in the reference rate adds 1% of your unhedged borrowings to the yearly interest bill. On US$20M at SOFR of 4.22% plus 4.50%, half hedged, interest is US$1.744M and each point adds US$100,000. With US$5.0M of EBITDA and a 2.50x minimum, the covenant breaks after a rise of 2.56 points."
      meta={["6 inputs", "SOFR: 24 December 2026", "Runs in your browser", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What happens to your interest bill if rates rise?">
        <div className="t-fields">
          <NumField label="Floating-rate borrowings" prefix="US$" step={500000} value={v.borrowings} onChange={set("borrowings")} />
          <NumField label="Margin over the reference rate" suffix="%" step={0.25} value={v.margin} onChange={set("margin")} />
          <NumField label="Reference rate today" suffix="%" step={0.01} value={v.reference} onChange={set("reference")} note="SOFR was 4.22% for 24 December 2026, New York Fed. Use the rate your loan resets to." />
          <NumField label="Share that is hedged" suffix="%" step={5} value={v.hedgedPct} onChange={set("hedgedPct")} note="Swapped to fixed, or capped, at about today's rate." />
          <NumField label="EBITDA, last 12 months" prefix="US$" step={100000} value={v.ebitda} onChange={set("ebitda")} />
          <NumField label="Minimum interest cover" suffix="x" step={0.25} value={v.min} onChange={set("min")} note="From your facility agreement." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Rise in the reference rate that breaks the covenant</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{below ? "Already below" : fullyHedged ? "No exposure" : `${r.breakRise.toFixed(2)} points`}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {below
                  ? `Cover today is ${times(r.coverNow)}, under your minimum of ${times(v.min)}.`
                  : fullyHedged
                    ? "The whole borrowing is hedged, so a rise in the reference rate does not change the interest bill."
                    : `At a reference rate of ${pct(v.reference + r.breakRise, 2)}, interest reaches ${money(r.interestAtMin)} and cover falls to your minimum of ${times(v.min)}.`}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Interest today: ${money(r.base)}, cover ${times(r.coverNow)}`,
                    text: `${money(v.borrowings)} at ${pct(v.reference, 2)} plus a ${pct(v.margin, 2)} margin, ${pct(v.reference + v.margin, 2)} all in, against ${money(v.ebitda)} of EBITDA.`,
                  },
                  {
                    title: `Each point on the reference rate adds ${money(r.perPoint)} a year`,
                    text: `${pct(v.hedgedPct, 0)} of the borrowing is hedged, so ${money(r.floating)} moves with the rate.`,
                  },
                  ...(v.hedgedPct > 0 && !below
                    ? [
                        {
                          title: `With no hedge the covenant breaks after ${r.breakRiseUnhedged.toFixed(2)} points`,
                          text: `Unhedged, each point would add ${money(v.borrowings / 100)} a year.`,
                        },
                      ]
                    : []),
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Rise</th>
                      <th className="num">Reference</th>
                      <th className="num">Interest</th>
                      <th className="num">Cover</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.steps.map((s) => (
                      <tr key={s.rise} className={s.cover < v.min ? "is-on" : undefined}>
                        <td>{s.rise === 0 ? "Today" : `+${s.rise} pt`}</td>
                        <td className="num">{pct(s.reference, 2)}</td>
                        <td className="num">{money(s.interest)}</td>
                        <td className="num">{times(s.cover)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="t-note" style={{ marginTop: 10 }}>Shaded rows are below your minimum cover of {times(v.min)}.</p>
            </>
          )}
          <BookStep
            slug={SLUG}
            line={
              !problem && below
                ? "Cover is under the minimum. Talk through the options with a Zenith partner before your lender tests it."
                : "Get this rate exposure reviewed by a Zenith partner before your next covenant test."
            }
          />
          <IndicativeFine>EBITDA and the amount borrowed are held steady at every rate.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A table of your interest bill and interest cover as the reference rate rises a point at a time, and the rise at which cover meets your covenant minimum."
        who="CFOs and owners with loans priced over SOFR or another floating rate, deciding how much to hedge or how much more to borrow."
        notFor="Borrowers whose loans are all at a fixed rate, since a rise in the reference rate does not touch them until they refinance. Also covenants tested on repayment cover. Use the repayment cover calculator for those."
      />

      <MethodBlock
        title="How the stress test is worked out"
        how={
          <>
            <p>
              The calculator charges the reference rate plus your margin on the whole borrowing to get today's interest.
              It treats the hedged share as fixed at today's reference rate and lets the rest move.
            </p>
            <p>
              For each one point step it adds 1% of the unhedged borrowing to the interest bill and divides EBITDA by the
              result. It then finds the rise at which interest equals EBITDA divided by your minimum cover.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Interest today = borrowings × (reference rate + margin)"}</span>
            <span className="f">{"Cost of one point = borrowings × (1 − hedged share) × 1%"}</span>
            <span className="f">{"Interest cover = EBITDA ÷ interest"}</span>
            <span className="f">{"Rise to breach = (EBITDA ÷ minimum cover − interest today) ÷ cost of one point"}</span>
          </>
        }
        example={
          <>
            <p>
              A company has US$20M of term loans at SOFR plus 4.50%. With SOFR at 4.22% the rate is 8.72% and interest
              is US$1.744M a year. EBITDA is US$5.0M, so interest cover is 2.87x.
            </p>
            <p>
              Half of the loan is swapped to fixed, so US$10M floats and each point costs US$100,000. One point up, cover
              is 2.71x. Two points, 2.57x. Three points, 2.45x, under the 2.50x minimum. The exact breaking point is a
              rise of 2.56 points, to SOFR of 6.78%. Without the swap it would be 1.28 points.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The test moves one thing. Rates and earnings can move against you together. It also assumes the hedge was struck at today's rate and lasts as long as the loan.
            </p>
            <p>
              Facility agreements define interest and EBITDA in their own way, and some test cover on a forward-looking
              basis. Use the definition in your agreement for a real covenant test. Scheduled repayments, which shrink
              the borrowing over time, are left out.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges credit facilities and runs the lender process for founders, sponsors and owners. Before a
          term sheet is signed we run the covenant package against a rate case and an earnings case, so the minimums
          are set with room in them.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. Zenith does not lend its own money and does not sell
          hedging products.
        </p>
        <p>
          <Link className="t-link" to="/interest-coverage-ratio-calculator">
            Next: check interest cover and the rating it maps to →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[SRC]}
        note="The reference rate shown on load is the New York Fed's published SOFR. Replace it with the rate your loan uses. Every other number on this page is one you enter."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Set covenants that survive a rate rise"
        body="Bring your facility agreement and your forecast. We will tell you where the covenants are tight and what to ask a lender for."
      />
    </ToolPage>
  );
}
