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
  type ToolFaq,
} from "@/v2/components/toolkit";
import { fundPerformance } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/fund-performance-calculator";
const SLUG = "fund-performance-calculator";
const NAME = "Fund IRR, TVPI and DPI Calculator";

/* Figures: user input only.
   Maths (fundPerformance in toolMath.ts): cash flows one year apart, the first at the start.
     DPI = distributions / paid-in; RVPI = NAV / paid-in; TVPI = DPI + RVPI
     IRR = the rate at which the net cash flows, with NAV added to the last one, discount to zero */

const FAQ: ToolFaq[] = [
  {
    question: "What is the difference between TVPI and DPI?",
    answer:
      "DPI counts only cash paid back to investors. TVPI adds the value of what the fund still holds. In the example US$8.0M has been distributed on US$10.0M paid in, a DPI of 0.80x, and US$6.0M of NAV takes TVPI to 1.40x.",
  },
  {
    question: "How is a fund's IRR calculated?",
    answer:
      "It is the yearly rate at which all contributions, distributions and the current NAV discount to zero. In the example the net flows are -4.0M, -3.0M, -2.0M, +2.0M, +3.0M and +8.0M including NAV, and the IRR is 10.49%.",
  },
  {
    question: "What is RVPI?",
    answer:
      "Residual value to paid-in: current NAV divided by capital paid in. In the example US$6.0M ÷ US$10.0M is 0.60x. It is the part of TVPI that depends on the manager's valuation.",
  },
  {
    question: "Why can a fund have a high IRR and a low DPI?",
    answer:
      "IRR counts NAV as if it were cash received today. A young fund with marked-up holdings and few exits shows a high IRR while investors have had little money back. In the example 43% of total value is still NAV.",
  },
  {
    question: "Are these figures net or gross?",
    answer:
      "It depends on the cash flows you enter. An investor's own contributions and distributions give net figures, after fees and carried interest. A fund's cash flows into and out of its investments give gross figures.",
  },
];

const ROWS = [0, 1, 2, 3, 4, 5] as const;
const when = (i: number) => (i === 0 ? "at the start" : `after year ${i}`);

export default function FundPerformanceCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ c0: 4000000, c1: 3000000, c2: 3000000, c3: 0, c4: 0, c5: 0, d0: 0, d1: 0, d2: 1000000, d3: 2000000, d4: 3000000, d5: 2000000, nav: 6000000, markdownPct: 20 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const cs = ROWS.map((i) => v[`c${i}` as keyof typeof v]);
  const ds = ROWS.map((i) => v[`d${i}` as keyof typeof v]);
  const r = fundPerformance({ contributions: cs, distributions: ds, nav: v.nav, markdownPct: v.markdownPct });
  const problem = r.paidIn <= 0 ? "Enter at least one contribution." : r.distributed + v.nav <= 0 ? "Enter a distribution or the current NAV." : null;
  const rate = (x: number) => (Number.isFinite(x) ? pct(x, 2) : "not defined");
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Fund IRR, TVPI and DPI Calculator | Zenith"
      description="Work out a private fund's IRR, TVPI, DPI and RVPI from yearly contributions, distributions and current NAV, and see how much of the result rests on NAV."
      eyebrow="Free tool / LPs and fund managers"
      h1="Fund IRR, TVPI and DPI calculator"
      intro="Enter contributions and distributions for up to six yearly dates and the current NAV. The calculator returns IRR, TVPI, DPI and RVPI."
      answer="DPI is cash returned divided by cash paid in, TVPI adds current NAV, and IRR is the yearly rate that ties the cash flows together. A fund with US$10.0M paid in, US$8.0M distributed and US$6.0M of NAV after five years has a DPI of 0.80x, a TVPI of 1.40x and an IRR of 10.49%."
      meta={["14 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What are my fund's IRR, TVPI and DPI?">
        <p className="t-label" style={{ marginBottom: 14 }}>Contributions (capital paid in)</p>
        <div className="t-fields">
          {ROWS.map((i) => (
            <NumField key={`c${i}`} label={`Paid in ${when(i)}`} prefix="US$" step={500000} value={cs[i]} onChange={set(`c${i}` as keyof typeof v)} />
          ))}
        </div>
        <p className="t-label" style={{ margin: "28px 0 14px" }}>Distributions (cash paid out)</p>
        <div className="t-fields">
          {ROWS.map((i) => (
            <NumField key={`d${i}`} label={`Distributed ${when(i)}`} prefix="US$" step={500000} value={ds[i]} onChange={set(`d${i}` as keyof typeof v)} />
          ))}
        </div>
        <p className="t-label" style={{ margin: "28px 0 14px" }}>Value still held</p>
        <div className="t-fields">
          <NumField label="Current NAV" prefix="US$" step={500000} value={v.nav} onChange={set("nav")} note="At the last date with a cash flow." />
          <NumField label="Test a NAV markdown of" suffix="%" step={5} value={v.markdownPct} onChange={set("markdownPct")} note="To see how much rests on the valuation." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">IRR</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{rate(r.irr)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                A year, over {r.years} {r.years === 1 ? "year" : "years"}, on {money(r.paidIn)} paid in. TVPI {times(r.tvpi)}, DPI {times(r.dpi)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `DPI is ${times(r.dpi)}`,
                    text: `${money(r.distributed)} has come back in cash on ${money(r.paidIn)} paid in. ${r.dpi >= 1 ? "Investors have their capital back." : `Investors are still ${money(r.paidIn - r.distributed)} short of their capital in cash.`}`,
                  },
                  {
                    title: `TVPI is ${times(r.tvpi)}`,
                    text: `DPI of ${times(r.dpi)} plus RVPI of ${times(r.rvpi)}. Total value is ${money(r.distributed + v.nav)}, a gain of ${money(r.gain)}.`,
                  },
                  {
                    title: `${pct(r.navShare, 0)} of total value is still NAV`,
                    text: `That part depends on the valuation. If the holdings were worth nothing, the IRR on cash alone would be ${rate(r.irrCash)}.`,
                  },
                  {
                    title: `With NAV marked down ${pct(v.markdownPct, 0)}, IRR is ${rate(r.irrMarked)}`,
                    text: `NAV of ${money(r.markedNav)} in place of ${money(v.nav)}. TVPI falls from ${times(r.tvpi)} to ${times(r.tvpiMarked)}.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th className="num">Paid in</th>
                      <th className="num">Paid out</th>
                      <th className="num">Net</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.flows.map((x, i) => (
                      <tr key={i}>
                        <td>{i === 0 ? "Start" : `Year ${i}`}</td>
                        <td className="num">{money(cs[i])}</td>
                        <td className="num">{money(ds[i])}{i === r.years && v.nav > 0 ? " + NAV" : ""}</td>
                        <td className="num">{money(x)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this track record reviewed by a Zenith partner before it goes in front of investors." />
          <IndicativeFine kind="advice">Cash flows are treated as exactly one year apart, and NAV as received on the last date.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="IRR, TVPI, DPI and RVPI for a private fund or a single commitment, from yearly cash flows and the current NAV."
        who="Fund managers preparing a track record, and investors in private funds checking the figures in a quarterly report."
        notFor="Funds that need dated cash flows to the day, which give a slightly different IRR. Open-ended funds, which may report time-weighted returns instead."
      />

      <MethodBlock
        title="How IRR, TVPI and DPI are worked out"
        how={
          <>
            <p>
              The calculator adds up contributions and distributions. DPI is distributions over contributions, RVPI
              is NAV over contributions, and TVPI is the two together.
            </p>
            <p>
              For IRR it nets the two cash flows on each date, adds NAV to the last date, and finds the yearly rate
              at which the net flows discount to zero. It repeats the sum with NAV marked down, and with NAV at zero.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"DPI = distributions ÷ paid-in capital"}</span>
            <span className="f">{"RVPI = NAV ÷ paid-in capital"}</span>
            <span className="f">{"TVPI = DPI + RVPI"}</span>
            <span className="f">{"IRR: Σ net cash flow ÷ (1 + IRR)^year = 0, with NAV in the last flow"}</span>
          </>
        }
        example={
          <>
            <p>
              A fund calls US$4.0M at the start, US$3.0M after year one and US$3.0M after year two: US$10.0M paid in.
              It distributes US$1.0M, US$2.0M, US$3.0M and US$2.0M after years two to five: US$8.0M. NAV after year
              five is US$6.0M.
            </p>
            <p>
              DPI is 8.0 ÷ 10.0 = 0.80x. RVPI is 6.0 ÷ 10.0 = 0.60x. TVPI is 1.40x.
            </p>
            <p>
              Net flows are -4.0M, -3.0M, -2.0M, +2.0M, +3.0M and +8.0M. Discounted at 10.49% they come to zero, so
              the IRR is 10.49%.
            </p>
            <p>
              With NAV marked down 20% to US$4.8M, TVPI is 1.28x and IRR is 7.75%. With NAV at zero the IRR on cash
              alone is -7.51%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Real fund cash flows fall on irregular dates. Placing them a year apart moves the IRR, most of all when
              large flows fall early or late in a year.
            </p>
            <p>
              NAV is the manager's valuation of unsold holdings. IRR and TVPI treat it as cash, and the price in a
              sale can differ.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Fund placement at Zenith" to="/investment-banking/fund-placement" linkLabel="How equity and fund placement works">
        <p>
          Zenith supports fund placement for GPs: financial preparation, investor materials, LP mapping, diligence
          coordination and process management. The track record is part of that preparation.
        </p>
        <p className="t-mute">
          Family offices and institutional capital partners are approached according to mandate fit, with the scope
          and relevant permissions assessed for each transaction.
        </p>
        <p>
          <Link className="t-link" to="/pme-calculator">
            Next: test the same cash flows against a public index →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Get your track record ready for investors"
        body="Bring your dated cash flows and latest valuations. We will tell you how an investor is likely to read the record and what to prepare before you raise."
      />
    </ToolPage>
  );
}
