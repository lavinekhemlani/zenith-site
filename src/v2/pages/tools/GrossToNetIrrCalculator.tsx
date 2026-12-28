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
import { grossToNet } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/gross-to-net-irr-calculator";
const SLUG = "gross-to-net-irr-calculator";
const NAME = "Gross to Net IRR Calculator";

/* Figures: user input only.
   Maths (grossToNet in toolMath.ts): one commitment drawn at the start and returned after n years.
     gross value = commitment x (1 + gross)^n; fees = fee x commitment x n, taken at the end
     profit = gross value − commitment − fees; carry = carry rate x profit once the full catch-up is complete
     net IRR = (net proceeds / commitment)^(1/n) − 1 */

const FAQ: ToolFaq[] = [
  {
    question: "What is the difference between gross and net IRR?",
    answer:
      "Gross IRR is the return on the fund's investments before the manager is paid. Net IRR is what the investor keeps after management fees and carried interest. In the example a 20% gross IRR becomes 16.11% net.",
  },
  {
    question: "How do you convert gross IRR to net IRR?",
    answer:
      "Grow the commitment at the gross rate, deduct management fees, deduct carried interest on the profit, then work out the yearly rate on what is left. US$10.0M at 20% for five years is US$24.88M; after US$1.0M of fees and US$2.78M of carry, US$21.11M is left, a net IRR of 16.11%.",
  },
  {
    question: "How much do fees and carry reduce returns?",
    answer:
      "In the example they take 3.89 percentage points a year: 0.98 from a 2% management fee and 2.91 from 20% carry. Together they are US$3.78M, or 25.4% of the gross profit.",
  },
  {
    question: "Does the preferred return change the net IRR?",
    answer:
      "Only when profit after fees is below it or just above it. Below it no carry is due. With a full catch-up the manager receives its whole carry once profit is far enough above the preferred return, so the hurdle then makes no difference. In the example profit of US$13.88M is well above the US$5.87M needed.",
  },
  {
    question: "What is a typical gross to net spread?",
    answer:
      "This calculator does not use a market figure. The spread depends on the fee, the carry, the hold period and the gross return itself, because carry is a share of profit. Enter your own terms to see it.",
  },
];

export default function GrossToNetIrrCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ commitment: 10000000, grossPct: 20, feePct: 2, carryPct: 20, prefPct: 8, years: 5 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = grossToNet(v);
  const problem =
    v.commitment <= 0
      ? "Enter the commitment."
      : v.years <= 0
        ? "Enter the hold period in years."
        : v.carryPct >= 100
          ? "Carried interest has to be under 100%."
          : r.net <= 0
            ? "Fees are larger than the proceeds. Check the fee and the hold period."
            : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Gross to Net IRR Calculator for LPs | Zenith"
      description="Convert a fund's gross IRR to the net IRR an investor keeps after management fees and carried interest, with the net multiple and the points lost to fees and carry."
      eyebrow="Free tool / LPs and fund managers"
      h1="Gross to net IRR calculator for LPs"
      intro="Enter a gross return, the management fee, the carry, the preferred return and the hold period. The calculator returns the net IRR, the net multiple and what the fees cost."
      answer="Net IRR is the gross return less management fees and carried interest. US$10.0M growing at 20% gross for five years becomes US$24.88M. After a 2% yearly fee and 20% carry the investor keeps US$21.11M, a net IRR of 16.11% and a net multiple of 2.11x. Fees and carry together cost 3.89 points a year."
      meta={["6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What net return will I get after fees and carry?">
        <div className="t-fields">
          <NumField label="Commitment" prefix="US$" step={1000000} value={v.commitment} onChange={set("commitment")} />
          <NumField label="Gross return" suffix="% a year" step={0.5} value={v.grossPct} onChange={set("grossPct")} note="On the fund's investments, before fees and carry." />
          <NumField label="Management fee" suffix="% a year" step={0.25} value={v.feePct} onChange={set("feePct")} note="On the commitment." />
          <NumField label="Carried interest" suffix="%" step={1} value={v.carryPct} onChange={set("carryPct")} />
          <NumField label="Preferred return" suffix="% a year" step={0.5} value={v.prefPct} onChange={set("prefPct")} note="With a full catch-up after it." />
          <NumField label="Hold period" suffix="years" step={1} value={v.years} onChange={set("years")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Net IRR</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.netIrr, 2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                A year, against {pct(v.grossPct, 2)} gross. The net multiple is {times(r.netMultiple)} against {times(r.grossMultiple)} gross.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Fees and carry cost ${r.dragPts.toFixed(2)} points a year`,
                    text: `The management fee takes ${r.feeDragPts.toFixed(2)} points and carried interest ${r.carryDragPts.toFixed(2)}.`,
                  },
                  {
                    title: `You keep ${money(r.net)} of ${money(r.grossValue)}`,
                    text: `Management fees are ${usd(r.fees)} over ${v.years} years and carried interest is ${usd(r.carried)}.`,
                  },
                  {
                    title: `The manager receives ${pct(r.costSharePct, 1)} of gross profit`,
                    text: `${money(r.costs)} of fees and carry on ${money(r.grossValue - v.commitment)} of profit before either.`,
                  },
                  r.carried <= 0
                    ? {
                        title: "No carry is due at this return",
                        text: `Profit after fees of ${money(r.profit)} is under the preferred return of ${money(r.pref)}.`,
                      }
                    : r.carried < (v.carryPct / 100) * r.profit - 0.5
                      ? {
                          title: "The manager is part-way through the catch-up",
                          text: `Profit after fees of ${money(r.profit)} is above the preferred return of ${money(r.pref)}, and carry so far is ${money(r.carried)}.`,
                        }
                      : {
                          title: `The preferred return of ${money(r.pref)} is cleared`,
                          text: `Profit after fees is ${money(r.profit)}, so the manager takes its full ${pct(v.carryPct, 0)} of it.`,
                        },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Step</th>
                      <th className="num">Amount</th>
                      <th className="num">Multiple</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Gross value</td>
                      <td className="num">{usd(r.grossValue)}</td>
                      <td className="num">{times(r.grossMultiple)}</td>
                    </tr>
                    <tr>
                      <td>Management fees</td>
                      <td className="num">-{usd(r.fees)}</td>
                      <td className="num">{times((r.grossValue - r.fees) / v.commitment)}</td>
                    </tr>
                    <tr>
                      <td>Carried interest</td>
                      <td className="num">-{usd(r.carried)}</td>
                      <td className="num">{times(r.netMultiple)}</td>
                    </tr>
                    <tr className="total">
                      <td>Net to investor</td>
                      <td className="num">{usd(r.net)}</td>
                      <td className="num">{times(r.netMultiple)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get these fund terms reviewed by a Zenith partner before you show net returns to investors." />
          <IndicativeFine kind="advice">The commitment is treated as drawn in full at the start, with fees taken from proceeds at the end. Fund expenses and tax are left out.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The net IRR and net multiple an investor keeps from a gross return, after a management fee and carried interest."
        who="Investors comparing funds quoted on gross returns, and fund managers who want to show both figures on the same assumptions."
        notFor="A fund's reported net IRR, which uses dated cash flows. Funds with tiered carry, fee offsets or fees charged on invested capital."
      />

      <MethodBlock
        title="How gross becomes net"
        how={
          <>
            <p>
              The calculator grows the commitment at the gross rate for the hold period. It deducts the management
              fee for each year, then works out carried interest on the profit that is left.
            </p>
            <p>
              Carry follows a preferred return with a full catch-up: nothing until profit covers the preferred
              return, then every dollar until the manager holds its carry share, then the carry rate on all profit.
              Net IRR is the yearly rate on what the investor keeps.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Gross value = commitment × (1 + gross return)^years"}</span>
            <span className="f">{"Fees = fee × commitment × years"}</span>
            <span className="f">{"Profit = gross value − commitment − fees"}</span>
            <span className="f">{"Carry = carry rate × profit, once the catch-up is complete"}</span>
            <span className="f">{"Net IRR = (net proceeds ÷ commitment)^(1 ÷ years) − 1"}</span>
          </>
        }
        example={
          <>
            <p>
              An investor commits US$10,000,000. The fund earns 20% a year gross for five years, so the gross value
              is 10M × 1.2^5 = US$24,883,200.
            </p>
            <p>
              A 2% fee for five years is US$1,000,000. Profit is 24,883,200 − 10,000,000 − 1,000,000 =
              US$13,883,200. The 8% preferred return is US$4,693,281 and the catch-up is complete at US$5,866,601,
              so carry is 20% × 13,883,200 = US$2,776,640.
            </p>
            <p>
              The investor keeps US$21,106,560, a multiple of 2.11x. Net IRR is 2.110656^(1/5) − 1 = 16.11%, which
              is 3.89 points under the 20% gross.
            </p>
          </>
        }
        limits={
          <>
            <p>
              In a real fund, fees are paid as the fund runs and capital is drawn and returned in stages. Fees paid
              each year cost more than the 0.98 points this model shows for the example. Capital drawn later can
              raise the net IRR.
            </p>
            <p>
              The gross return is a single rate you enter. The spread widens as the gross return rises, because carry
              is a share of profit.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Fund placement at Zenith" to="/investment-banking/fund-placement" linkLabel="How equity and fund placement works">
        <p>
          Zenith supports fund placement for GPs: financial preparation, investor materials, LP mapping, diligence
          coordination and process management. Gross and net returns on the same assumptions are part of the
          materials.
        </p>
        <p className="t-mute">
          Family offices and institutional capital partners are approached according to mandate fit, with the scope
          and relevant permissions assessed for each transaction.
        </p>
        <p>
          <Link className="t-link" to="/distribution-waterfall-calculator">
            Next: see the carry tier by tier in a waterfall →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Show investors gross and net on the same page"
        body="Bring your track record and draft terms. We will tell you how an investor is likely to read the net figures and what to prepare before you raise."
      />
    </ToolPage>
  );
}
