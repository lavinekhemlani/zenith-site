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
import { burnMultiple } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/burn-multiple-calculator";
const SLUG = "burn-multiple-calculator";
const NAME = "Burn Multiple Calculator";

/* Figures: user input only. The formula (net burn / net new ARR) is from David Sacks, "The Burn Multiple",
   23 April 2020 (fetched 28 Dec 2026). His rating bands sit in an image and could not be read from the text, so none are used.
   Maths (all in the browser, burnMultiple in toolMath.ts):
     net new ARR = ARR at end − ARR at start
     burn multiple = net burn / net new ARR
     burn at target = target multiple x net new ARR; ARR at target = net burn / target multiple */

const SRC = [{ label: "David Sacks, The Burn Multiple", url: "https://sacks.substack.com/p/the-burn-multiple-51a7e43cb200", year: "23 April 2020" }];

const FAQ: ToolFaq[] = [
  {
    question: "What is burn multiple?",
    answer:
      "Net cash burned divided by net new annual recurring revenue over the same period. It shows how many dollars a company spends to add one dollar of ARR. David Sacks set the formula out in a post dated 23 April 2020.",
  },
  {
    question: "How do you calculate burn multiple?",
    answer:
      "Take the net cash burned in a period and divide it by the rise in ARR over the same period. Net burn of US$3.0M against net new ARR of US$2.0M is a burn multiple of 1.5.",
  },
  {
    question: "Is a lower burn multiple better?",
    answer:
      "Yes. A lower figure means less cash spent for each new dollar of ARR. At 1.0 the company burns one dollar to add one dollar of ARR. At 3.0 it burns three dollars to add the same dollar.",
  },
  {
    question: "What counts as net burn?",
    answer:
      "The fall in the cash balance over the period, after taking out money raised from investors or lenders. If cash fell from US$9.0M to US$6.0M and nothing was raised in between, net burn is US$3.0M.",
  },
  {
    question: "What is the difference between burn multiple and cash runway?",
    answer:
      "Burn multiple measures what growth costs in cash. Runway measures how many months the cash lasts at the current burn. A company can score well on one and badly on the other, so investors may ask for both.",
  },
];

export default function BurnMultipleCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ startArr: 4000000, endArr: 6000000, burn: 3000000, target: 1 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = burnMultiple(v);
  const problem =
    v.burn <= 0
      ? "Net burn is zero, so growth was paid for from the company's own cash flow. There is no burn multiple to report."
      : r.netNew <= 0
        ? "ARR has to be higher at the end of the period than at the start. With no net new ARR the multiple cannot be worked out."
        : v.target <= 0
          ? "Enter a target multiple above zero."
          : null;
  const over = r.multiple > v.target;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Burn Multiple Calculator for Startups | Zenith"
      description="Work out your burn multiple from net burn and net new ARR over the same period, and the burn or ARR that would reach a multiple you set."
      eyebrow="Free tool / Founder"
      h1="Burn multiple calculator for founders"
      intro="Enter ARR at the start and end of a period, the net cash burned in it and a multiple you want to reach. The calculator returns your burn multiple and what would close the gap."
      answer="Burn multiple is net burn divided by net new ARR over the same period. A company that grew ARR from US$4.0M to US$6.0M added US$2.0M. If it burned US$3.0M of cash to do it, its burn multiple is 1.5. It spent US$1.50 for each new dollar of ARR."
      meta={["4 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my burn multiple?">
        <div className="t-fields">
          <NumField label="ARR at the start of the period" prefix="US$" step={100000} value={v.startArr} onChange={set("startArr")} />
          <NumField label="ARR at the end of the period" prefix="US$" step={100000} value={v.endArr} onChange={set("endArr")} />
          <NumField label="Net burn in the period" prefix="US$" step={100000} value={v.burn} onChange={set("burn")} note="Fall in cash, leaving out money raised." />
          <NumField label="Multiple you want to reach" suffix="x" step={0.1} value={v.target} onChange={set("target")} note="Your own target." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Burn multiple</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{r.multiple.toFixed(2)}x</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {money(v.burn)} of net burn for {money(r.netNew)} of net new ARR.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Each dollar burned added US$${r.arrPerDollar.toFixed(2)} of ARR`,
                    text: `Put the other way, each new dollar of ARR cost US$${r.multiple.toFixed(2)} of cash.`,
                  },
                  over
                    ? {
                        title: `Burn of ${usd(r.burnAtTarget)} would give a multiple of ${v.target.toFixed(2)}`,
                        text: `That is ${usd(r.burnCut)} less than you burned, for the same net new ARR.`,
                      }
                    : {
                        title: `You are at or below your target of ${v.target.toFixed(2)}`,
                        text: `At that target the same net new ARR would allow ${usd(r.burnAtTarget)} of burn. You burned ${usd(v.burn)}.`,
                      },
                  over
                    ? {
                        title: `Net new ARR of ${usd(r.netNewAtTarget)} would do the same`,
                        text: `That is ${usd(r.netNewGap)} more than you added, on the burn you had.`,
                      }
                    : {
                        title: `Net new ARR of ${usd(r.netNewAtTarget)} would still have met the target`,
                        text: `You added ${usd(r.netNew)}, which is ${usd(-r.netNewGap)} more.`,
                      },
                  {
                    title: v.startArr > 0 ? `ARR grew ${pct(r.growthPct)} in the period` : "ARR started from zero",
                    text: `From ${money(v.startArr)} to ${money(v.endArr)}. The multiple shows what that growth cost in cash. It does not show how long the cash lasts.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Line</th>
                      <th className="num">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>ARR at the end</td>
                      <td className="num">{usd(v.endArr)}</td>
                    </tr>
                    <tr>
                      <td>Less ARR at the start</td>
                      <td className="num">{usd(v.startArr)}</td>
                    </tr>
                    <tr className="total">
                      <td>Net new ARR</td>
                      <td className="num">{usd(r.netNew)}</td>
                    </tr>
                    <tr>
                      <td>Net burn</td>
                      <td className="num">{usd(v.burn)}</td>
                    </tr>
                    <tr className="total">
                      <td>Burn multiple</td>
                      <td className="num">{r.multiple.toFixed(2)}x</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this burn multiple reviewed by a Zenith partner before you raise." />
          <IndicativeFine kind="advice">The result covers one period. Burn and ARR have to be measured over the same months.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="Your burn multiple from four inputs: ARR at the start and end of a period, the net cash burned in it and a target of your own."
        who="Founders and CFOs of companies with recurring revenue who are preparing a board pack or an investor process."
        notFor="Companies with no recurring revenue, where there is no ARR to divide by. Companies that fund growth from their own cash flow and have no net burn."
      />

      <MethodBlock
        title="How burn multiple is worked out"
        how={
          <>
            <p>
              The calculator takes ARR at the start of the period from ARR at the end. The difference is net new ARR:
              new customers and expansion, less downgrades and customers lost.
            </p>
            <p>
              It divides your net burn by that figure. It then works out the burn that would give your target multiple
              on the same net new ARR, and the net new ARR that would give it on the same burn.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Net new ARR = ARR at end − ARR at start"}</span>
            <span className="f">{"Burn multiple = net burn ÷ net new ARR"}</span>
            <span className="f">{"Burn at target = target multiple × net new ARR"}</span>
          </>
        }
        example={
          <>
            <p>
              A software company starts the year with US$4,000,000 of ARR and ends it with US$6,000,000. Net new ARR
              is US$2,000,000.
            </p>
            <p>
              Its cash fell by US$3,000,000 in the year and it raised nothing. Burn multiple is 3,000,000 ÷ 2,000,000
              = 1.50.
            </p>
            <p>
              The founders want to reach 1.0. On the same US$2,000,000 of net new ARR, burn would have to be
              US$2,000,000, which is US$1,000,000 less. On the same burn, net new ARR would have to be US$3,000,000.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Spending and revenue can land in different periods. A sales hire is paid from the first month and may
              add ARR two quarters later, so one quarter on its own can mislead.
            </p>
            <p>
              The measure takes ARR as given. If ARR includes contracts not yet live, or one-off fees, the multiple
              looks better than it is.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Fundraise readiness at Zenith" to="/office-of-the-cfo/fundraise-readiness" linkLabel="How fundraise readiness works">
        <p>
          Zenith prepares a company for an investor process: the operating model, metric definitions an investor can
          reconcile to the accounts, the materials and the data room.
        </p>
        <p className="t-mute">
          Where part of the need can be met with credit, our credit placement team runs the lender process with
          lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/cash-runway-calculator">
            Next: work out how many months of cash this burn leaves →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={SRC} note="The formula is from Sacks's post. Every number on this page is one you enter." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Get your growth metrics ready for investors"
        body="Bring your ARR and cash figures for the last eight quarters. We will tell you how an investor is likely to read them and what to fix before you raise."
      />
    </ToolPage>
  );
}
