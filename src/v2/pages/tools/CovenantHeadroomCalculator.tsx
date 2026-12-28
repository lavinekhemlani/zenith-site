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
  times,
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { covenantHeadroom } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/covenant-headroom-calculator";
const SLUG = "covenant-headroom-calculator";
const NAME = "Covenant Headroom Calculator";

/* Figures: user input only. The covenant levels are the visitor's own, from their facility agreement.
   Maths (all in the browser), each test on EBITDA:
     leverage = net borrowings / EBITDA, breached when EBITDA falls to net borrowings / maximum
     interest cover = EBITDA / interest, breached when EBITDA falls to interest x minimum
     repayment cover = EBITDA / (interest + principal), breached when EBITDA falls to repayments x minimum
     headroom = 1 - EBITDA at breach / EBITDA today */

const FAQ: ToolFaq[] = [
  {
    question: "What is covenant headroom?",
    answer:
      "Covenant headroom is the distance between where a financial ratio stands today and the level at which the facility agreement is breached. It is usually stated as the percentage EBITDA can fall before the test fails. A company at 3.50x leverage with a 4.50x maximum has 22.2% headroom.",
  },
  {
    question: "How do you calculate covenant headroom?",
    answer:
      "For each covenant, find the EBITDA at which the test would fail, then compare it with EBITDA today. For leverage, divide net borrowings by the maximum multiple. For interest cover, multiply interest by the minimum cover. Headroom is one minus that EBITDA divided by today's EBITDA.",
  },
  {
    question: "How much headroom do lenders build in?",
    answer:
      "That is negotiated deal by deal, and it is set against the forecast both sides agree at signing. This calculator does not assume a figure. It measures the room you have today against the levels in your own agreement.",
  },
  {
    question: "What happens if a covenant is breached?",
    answer:
      "A breach is an event of default unless the lender waives it or the agreement allows a cure, such as new equity. In practice a borrower who sees a breach coming talks to the lender early and asks for a waiver or a reset. Either can carry a fee.",
  },
  {
    question: "Which covenant breaks first?",
    answer:
      "The one with the least headroom. In the example on this page, leverage has 22.2% of room, but interest cover has 20.0% and breaks first.",
  },
];

export default function CovenantHeadroomCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({
    ebitda: 10000000,
    netBorrowings: 35000000,
    interest: 3200000,
    principal: 1800000,
    maxLeverage: 4.5,
    minInterestCover: 2.5,
    minRepaymentCover: 1.2,
  });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = covenantHeadroom(v);
  const problem =
    v.ebitda <= 0
      ? "Enter EBITDA above zero. With no EBITDA, each of these tests is already failed."
      : !r.first
        ? "Enter at least one covenant level from your facility agreement."
        : null;
  const first = r.first;
  const breached = first ? first.headroomPct < 0 : false;
  const show = (t: { id: string; actual: number }) => (Number.isFinite(t.actual) ? times(t.actual) : "n/a");
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Covenant Headroom Calculator for CFOs | Zenith"
      description="Enter EBITDA, net borrowings, interest and your covenant levels. See how far EBITDA can fall before each covenant breaks, and which breaks first."
      eyebrow="Free tool / Credit"
      h1="Covenant headroom calculator for CFOs"
      intro="Enter EBITDA, net borrowings, interest, principal and the covenant levels in your facility agreement. The calculator shows how far EBITDA can fall before each test fails, which covenant breaks first, and how much more you could borrow inside the leverage limit."
      answer="Covenant headroom is how far EBITDA can fall before a financial covenant is breached. With US$10M of EBITDA and US$35M of net borrowings, leverage is 3.50x. Against a 4.50x maximum the test fails at US$7.78M of EBITDA, so headroom on that covenant is 22.2%."
      meta={["7 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How much covenant headroom do you have?">
        <div className="t-fields">
          <NumField label="EBITDA, last 12 months" prefix="US$" step={100000} value={v.ebitda} onChange={set("ebitda")} note="As defined in your facility agreement." />
          <NumField label="Net borrowings" prefix="US$" step={100000} value={v.netBorrowings} onChange={set("netBorrowings")} note="Borrowings less cash." />
          <NumField label="Interest, last 12 months" prefix="US$" step={50000} value={v.interest} onChange={set("interest")} />
          <NumField label="Scheduled principal, 12 months" prefix="US$" step={50000} value={v.principal} onChange={set("principal")} />
          <NumField label="Maximum leverage" suffix="x" step={0.25} value={v.maxLeverage} onChange={set("maxLeverage")} note="Net borrowings to EBITDA. 0 if none." />
          <NumField label="Minimum interest cover" suffix="x" step={0.25} value={v.minInterestCover} onChange={set("minInterestCover")} note="EBITDA to interest. 0 if none." />
          <NumField label="Minimum repayment cover on EBITDA" suffix="x" step={0.05} value={v.minRepaymentCover} onChange={set("minRepaymentCover")} note="EBITDA to interest plus principal. 0 if none." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">{breached ? "Covenant already breached" : "EBITDA can fall by"}</p>
          {problem || !first ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{breached ? first.name : pct(first.headroomPct)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {breached
                  ? `${first.name} stands at ${show(first)} against a level of ${times(first.level)}. EBITDA needs to be ${money(first.breachEbitda)}; it is ${money(v.ebitda)}.`
                  : `${first.name} breaks first, when EBITDA falls from ${money(v.ebitda)} to ${money(first.breachEbitda)}.`}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only. Your facility agreement's definitions decide the real test.</strong>
              </p>
              <ResultRows
                rows={[
                  ...r.tests.map((t) => ({
                    title: (
                      <>
                        {t.name}: {show(t)} against {t.id === "leverage" ? "a maximum" : "a minimum"} of {times(t.level)}
                        {t.id === first.id && <span className="t-tag solid">Breaks first</span>}
                      </>
                    ),
                    text:
                      t.headroomPct >= 0
                        ? `Headroom of ${pct(t.headroomPct)}. The test fails when EBITDA reaches ${money(t.breachEbitda)}.`
                        : `Breached. EBITDA is ${pct(-t.headroomPct)} below the ${money(t.breachEbitda)} this test needs.`,
                  })),
                  ...(v.maxLeverage > 0
                    ? [
                        {
                          title: r.borrowRoom >= 0 ? `Room to borrow ${money(r.borrowRoom)} more inside the leverage limit` : `Net borrowings are ${money(-r.borrowRoom)} over the leverage limit`,
                          text: `${times(v.maxLeverage)} of ${money(v.ebitda)} is ${money(v.maxLeverage * v.ebitda)} of net borrowings. Borrowing all of it leaves no leverage headroom, and the added interest may break interest cover first.`,
                        },
                      ]
                    : []),
                ]}
              />
              <div style={{ maxWidth: 440 }}>
                <BarChart
                  title="Fall in EBITDA each covenant can absorb, in percent."
                  format={(n) => `${n.toFixed(1)}%`}
                  rows={r.tests.map((t) => ({ label: t.name, value: Math.max(0, t.headroomPct), highlight: t.id === first.id }))}
                />
              </div>
            </>
          )}
          <BookStep
            slug={SLUG}
            line={
              breached
                ? "A covenant is breached on these numbers. Talk to a Zenith partner before you talk to your lender."
                : first && first.headroomPct < 15
                  ? "Headroom is thin. Review it with a Zenith partner before the next test date."
                  : "Get this headroom reviewed by a Zenith partner before you borrow more."
            }
          />
          <IndicativeFine>Agreements define EBITDA, net borrowings and repayments in their own way.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A test of three common financial covenants on one set of numbers: leverage, interest cover and repayment cover on EBITDA. It shows the room on each and which fails first."
        who="CFOs and finance directors with a facility in place, a test date coming, or a plan to borrow more under the same agreement."
        notFor="Borrowers whose covenants are set on assets, such as loan-to-value or a borrowing base. Use the borrowing base calculator for those."
      />

      <MethodBlock
        title="How covenant headroom is worked out"
        how={
          <>
            <p>
              Each covenant is a ratio with EBITDA in it. The calculator finds the EBITDA at which each ratio would hit
              its level, with borrowings, interest and principal held at today's figures.
            </p>
            <p>
              Headroom is the gap between that EBITDA and today's, as a percentage of today's. The covenant with the
              smallest gap breaks first. A level of zero switches a test off.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Leverage: EBITDA at breach = net borrowings ÷ maximum leverage"}</span>
            <span className="f">{"Interest cover: EBITDA at breach = interest × minimum cover"}</span>
            <span className="f">{"Repayment cover: EBITDA at breach = (interest + principal) × minimum cover"}</span>
            <span className="f">{"Headroom = 1 − EBITDA at breach ÷ EBITDA today"}</span>
          </>
        }
        example={
          <>
            <p>
              A company has US$10M of EBITDA, US$35M of net borrowings, US$3.2M of interest and US$1.8M of principal. Its
              covenants are 4.50x maximum leverage, 2.50x minimum interest cover and 1.20x minimum repayment cover.
            </p>
            <p>
              Leverage is 3.50x and fails at US$7.78M of EBITDA: 22.2% headroom. Interest cover is 3.13x and fails at
              US$8.0M: 20.0%. Repayment cover on EBITDA is 2.00x and fails at US$6.0M: 40.0%. Interest cover breaks first. Inside
              the leverage limit there is room for US$10M more net borrowings.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Real agreements adjust EBITDA for one-off items, set repayment cover on cash flow after tax and capital
              spending, and often step the levels down over time. Use the definitions and the test-date levels in your
              own agreement.
            </p>
            <p>
              The calculator moves EBITDA alone. In a downturn, borrowings usually rise and interest with them, so real
              headroom is smaller than a one-variable test shows.
            </p>
          </>
        }
      />

      <HowZenithHelps title="The Office of the CFO at Zenith" to="/office-of-the-cfo/fractional-cfo" linkLabel="How the Fractional CFO service works">
        <p>
          Zenith's Office of the CFO runs the finance work a facility asks for: the monthly close, covenant tests run
          internally before the lender runs them, and lender reporting on the facility's schedule.
        </p>
        <p className="t-mute">
          When a facility no longer fits, our credit placement team runs the refinancing with lending partners. Zenith
          does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/dscr-calculator">
            Next: check your repayment cover on cash flow →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="No outside figures are used. Every number on this page is one you enter, and the covenant levels are those in your own facility agreement."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Deal with thin headroom before the test date"
        body="Bring your covenant schedule and forecast. We will tell you whether to ask for a reset, a waiver or a new facility."
      />
    </ToolPage>
  );
}
