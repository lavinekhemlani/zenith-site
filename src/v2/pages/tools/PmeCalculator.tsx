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
import { publicMarketEquivalent } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/pme-calculator";
const SLUG = "pme-calculator";
const NAME = "Public Market Equivalent Calculator";

/* Figures: user input only. Method: Kaplan and Schoar's public market equivalent, and direct alpha
   (Gredil, Griffiths and Stucke), as described in the CFA Institute and RisCura pieces cited below (fetched 28 Dec 2026).
   Maths (publicMarketEquivalent in toolMath.ts):
     future value of a cash flow = amount x index at the end / index on its date
     KS-PME = (future value of distributions + NAV) / future value of contributions
     direct alpha = IRR of the future-valued net cash flows, NAV in the last one (yearly dates) */

const SRC: Source[] = [
  { label: "Prasad Ramani, Evaluating Private Equity Performance: PME vs. Direct Alpha, CFA Institute Enterprising Investor", url: "https://rpc.cfainstitute.org/blogs/enterprising-investor/2014/evaluating-private-equity-performance-pme-vs-direct-alpha", year: "23 July 2014" },
  { label: "RisCura, Improving the way we benchmark private equity performance", url: "https://riscura.com/insights/articles/improving-the-way-we-benchmark-private-equity-performance/", year: "8 February 2017" },
];

const FAQ: ToolFaq[] = [
  {
    question: "What is public market equivalent?",
    answer:
      "A test of whether a private fund did better than putting the same money into a public index on the same dates. The Kaplan-Schoar version is a ratio. Above 1.0 the fund did better than the index, and below 1.0 it did worse.",
  },
  {
    question: "How do you calculate KS-PME?",
    answer:
      "Grow every contribution and distribution to the end date at the index return. Add NAV to the distributions and divide by the contributions. In the example US$8.93M plus US$6.0M of NAV, divided by US$13.61M, gives 1.10.",
  },
  {
    question: "What is direct alpha?",
    answer:
      "The yearly rate by which the fund beat the index. It is the IRR of the cash flows after each has been grown to the end date at the index return. In the example it is 2.79% a year. Direct alpha is zero when KS-PME is 1.0.",
  },
  {
    question: "Why not just compare the fund's IRR with the index return?",
    answer:
      "Because the money was not all invested for the whole period. In the example the fund's IRR is 10.49% and the index returned 7.71% a year, a gap of 2.78 points, close to the direct alpha of 2.79%. With other cash flow timing the two can be far apart.",
  },
  {
    question: "Which index should I use?",
    answer:
      "One an investor could have bought in place of the fund, with dividends reinvested. The result changes with the index, so state which one you used.",
  },
];

const ROWS = [0, 1, 2, 3, 4, 5] as const;
const when = (i: number) => (i === 0 ? "at the start" : `after year ${i}`);

export default function PmeCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ c0: 4000000, c1: 3000000, c2: 3000000, c3: 0, c4: 0, c5: 0, d0: 0, d1: 0, d2: 1000000, d3: 2000000, d4: 3000000, d5: 2000000, i0: 100, i1: 108, i2: 115, i3: 125, i4: 130, i5: 145, nav: 6000000 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const cs = ROWS.map((i) => v[`c${i}` as keyof typeof v]);
  const ds = ROWS.map((i) => v[`d${i}` as keyof typeof v]);
  const ix = ROWS.map((i) => v[`i${i}` as keyof typeof v]);
  const r = publicMarketEquivalent({ contributions: cs, distributions: ds, index: ix, nav: v.nav });
  const problem =
    r.years < 1
      ? "Enter the index level on at least two dates."
      : r.missingIndex
        ? "Enter the index level for every date that has a cash flow."
        : r.fvContributions <= 0
          ? "Enter at least one contribution."
          : null;
  const rate = (x: number) => (Number.isFinite(x) ? pct(x, 2) : "not defined");
  const beat = r.pme >= 1;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Public Market Equivalent (PME) Calculator for LPs | Zenith"
      description="Work out the Kaplan-Schoar public market equivalent and direct alpha of a private fund from yearly cash flows, NAV and index levels on the same dates."
      eyebrow="Free tool / LPs and fund managers"
      h1="Public market equivalent calculator for LPs"
      intro="Enter the fund's contributions and distributions, the current NAV and the level of a public index on the same yearly dates. The calculator returns KS-PME and direct alpha."
      answer="A fund beat the public market if its KS-PME is above 1.0. A fund with US$10.0M paid in, US$8.0M distributed and US$6.0M of NAV, measured against an index that rose from 100 to 145 over five years, has a KS-PME of 1.10 and a direct alpha of 2.79% a year."
      meta={["Up to 6 dates", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="Did my fund beat the public market?">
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
        <p className="t-label" style={{ margin: "28px 0 14px" }}>Public index level on the same dates</p>
        <div className="t-fields">
          {ROWS.map((i) => (
            <NumField key={`i${i}`} label={`Index ${when(i)}`} step={1} value={ix[i]} onChange={set(`i${i}` as keyof typeof v)} note={i === 0 ? "A total return index. Leave unused dates at zero." : undefined} />
          ))}
        </div>
        <p className="t-label" style={{ margin: "28px 0 14px" }}>Value still held</p>
        <div className="t-fields">
          <NumField label="Current NAV" prefix="US$" step={500000} value={v.nav} onChange={set("nav")} note="At the last date with an index level." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">KS-PME</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{r.pme.toFixed(2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {beat ? "Above 1.0: the fund did better than the index on the same cash flows." : "Below 1.0: the index did better than the fund on the same cash flows."}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Direct alpha is ${rate(r.directAlpha)} a year`,
                    text: `The yearly rate by which the fund ${r.directAlpha >= 0 ? "beat" : "trailed"} the index, after growing every cash flow to the end date at the index return.`,
                  },
                  {
                    title: `${beat ? "The fund is" : "The index is"} ${money(Math.abs(r.excess))} ahead`,
                    text: `Distributions grown at the index return, plus NAV, come to ${money(r.fvDistributions + v.nav)}. The same contributions in the index would have grown to ${money(r.fvContributions)}.`,
                  },
                  {
                    title: `The fund's IRR is ${rate(r.fundIrr)}`,
                    text: `The index returned ${rate(r.indexReturn)} a year over the ${r.years} years. The gap between those two figures is a rough guide only, because it ignores when the money was invested.`,
                  },
                  {
                    title: `TVPI is ${times(r.tvpi)}`,
                    text: `Before any comparison with the index. ${v.nav > 0 ? "NAV is the manager's valuation, and a lower figure lowers the KS-PME too." : "Nothing is left in NAV, so the result rests on cash alone."}`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th className="num">Index</th>
                      <th className="num">Paid in, grown</th>
                      <th className="num">Paid out, grown</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.rows.map((x) => (
                      <tr key={x.k}>
                        <td>{x.k === 0 ? "Start" : `Year ${x.k}`}</td>
                        <td className="num">{x.index}</td>
                        <td className="num">{money(x.fvContribution)}</td>
                        <td className="num">{money(x.fvDistribution)}</td>
                      </tr>
                    ))}
                    <tr className="total">
                      <td>Total</td>
                      <td className="num"></td>
                      <td className="num">{money(r.fvContributions)}</td>
                      <td className="num">{money(r.fvDistributions)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this comparison reviewed by a Zenith partner before it goes into your investor materials." />
          <IndicativeFine kind="advice">Cash flows are treated as one year apart and NAV as received on the last date. The result depends on the index you choose.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The Kaplan-Schoar public market equivalent and direct alpha of a private fund against a public index you choose."
        who="Investors in private funds judging a manager against listed markets, and fund managers preparing that comparison for a fundraise."
        notFor="Daily-dated cash flows, which need a spreadsheet. Comparing two private funds with each other, where a peer benchmark is the better test."
      />

      <MethodBlock
        title="How the public market equivalent is worked out"
        how={
          <>
            <p>
              The calculator grows each contribution and each distribution from its own date to the last date at the
              return of the index. That puts every cash flow in end-date money.
            </p>
            <p>
              KS-PME divides the grown distributions plus NAV by the grown contributions. Direct alpha is the IRR of
              the grown net cash flows with NAV added to the last one.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Grown cash flow = amount × index at the end ÷ index on its date"}</span>
            <span className="f">{"KS-PME = (grown distributions + NAV) ÷ grown contributions"}</span>
            <span className="f">{"Direct alpha (discrete yearly rate) = IRR of (grown distributions − grown contributions), NAV in the last flow"}</span>
          </>
        }
        example={
          <>
            <p>
              A fund calls US$4.0M, US$3.0M and US$3.0M at the start and after years one and two. It pays out
              US$1.0M, US$2.0M, US$3.0M and US$2.0M after years two to five and holds US$6.0M of NAV. The index
              reads 100, 108, 115, 125, 130 and 145.
            </p>
            <p>
              Contributions grown to the end are 4.0M × 145 ÷ 100 = 5.80M, 3.0M × 145 ÷ 108 = 4.03M and 3.0M × 145 ÷
              115 = 3.78M: US$13,610,386 in total.
            </p>
            <p>
              Distributions grown to the end are 1.26M, 2.32M, 3.35M and 2.00M: US$8,927,023. Adding US$6.0M of NAV
              gives US$14,927,023. KS-PME is 14,927,023 ÷ 13,610,386 = 1.10.
            </p>
            <p>
              The grown net flows are -5.80M, -4.03M, -2.52M, +2.32M, +3.35M and +8.00M. Their IRR, the direct alpha,
              is 2.79% a year.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The comparison assumes the investor could have bought the index on each date at no cost. It makes no
              allowance for borrowing inside the fund or for the fund's holdings being harder to sell.
            </p>
            <p>
              The published direct alpha method uses the exact date of each cash flow. Yearly dates give an
              approximation, and NAV is counted as cash.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Fund placement at Zenith" to="/investment-banking/fund-placement" linkLabel="How equity and fund placement works">
        <p>
          Zenith supports fund placement for GPs: financial preparation, investor materials, LP mapping, diligence
          coordination and process management. A comparison with public markets is one of the figures an investor may
          ask for.
        </p>
        <p className="t-mute">
          Family offices and institutional capital partners are approached according to mandate fit, with the scope
          and relevant permissions assessed for each transaction.
        </p>
        <p>
          <Link className="t-link" to="/fund-performance-calculator">
            Next: work out IRR, TVPI and DPI on the same cash flows →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={SRC} note="The two methods are described in these sources. Every number on this page is one you enter." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Get your track record ready for investors"
        body="Bring your dated cash flows, latest valuations and the index you measure against. We will tell you how an investor is likely to read the comparison."
      />
    </ToolPage>
  );
}
