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
import { portfolioAtRisk } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/portfolio-at-risk-calculator";
const SLUG = "portfolio-at-risk-calculator";
const NAME = "Portfolio at Risk Calculator";

/* Figures: user input only. No outside benchmark is used.
   Maths (all in the browser, portfolioAtRisk in toolMath.ts):
     gross portfolio = sum of the five buckets
     PAR x = outstanding balance of loans more than x days late / gross portfolio
     write-off ratio = write-offs in 12 months / average gross portfolio over the same 12 months */

const FAQ: ToolFaq[] = [
  {
    question: "What is portfolio at risk?",
    answer:
      "The share of a loan book that sits in loans with a payment overdue by more than a set number of days. PAR 30 counts loans more than 30 days late, PAR 60 more than 60 and PAR 90 more than 90.",
  },
  {
    question: "How do you calculate PAR 30?",
    answer:
      "Add up the full outstanding balance of every loan more than 30 days late and divide by the gross loan portfolio. US$900,000 of such loans in a US$10.0M book is a PAR 30 of 9.0%.",
  },
  {
    question: "Why count the whole balance and not the missed instalment?",
    answer:
      "PAR treats the whole balance of a late loan as at risk, since the rest of it has still to be collected. Counting only the missed instalments gives an arrears rate, which is a smaller figure and answers a different question.",
  },
  {
    question: "How do write-offs affect portfolio at risk?",
    answer:
      "A written-off loan leaves both the late balance and the gross portfolio, so PAR falls. A lender that writes off quickly can show a low PAR and still be losing money. Reading PAR next to the write-off ratio shows both.",
  },
  {
    question: "What is the difference between PAR 30 and PAR 90?",
    answer:
      "PAR 90 is the part of PAR 30 that is more than 90 days late. In the example PAR 30 is 9.0% and PAR 90 is 3.0%, so one third of the balance at risk is in the oldest bucket.",
  },
];

export default function PortfolioAtRiskCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ current: 8500000, d1to30: 600000, d31to60: 400000, d61to90: 200000, over90: 300000, writeOffs: 250000, average: 9500000 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = portfolioAtRisk(v);
  const problem = r.gross <= 0 ? "Enter the outstanding balance in at least one bucket." : null;
  const hasWo = v.average > 0;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Portfolio at Risk Calculator: PAR 30, 60 and 90 | Zenith"
      description="Work out PAR 30, PAR 60 and PAR 90 from outstanding loan balances by days past due, with the write-off ratio for the last 12 months."
      eyebrow="Free tool / Lenders"
      h1="Portfolio at risk calculator for lenders"
      intro="Enter the outstanding balance of your loans by days past due, and the write-offs of the last 12 months. The calculator returns PAR 30, PAR 60, PAR 90 and the write-off ratio."
      answer="PAR 30 is the outstanding balance of every loan more than 30 days late, divided by the gross loan portfolio. A US$10.0M book with US$0.4M at 31 to 60 days, US$0.2M at 61 to 90 days and US$0.3M over 90 days has US$0.9M at risk. PAR 30 is 9.0%, PAR 60 is 5.0% and PAR 90 is 3.0%."
      meta={["7 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my portfolio at risk?">
        <p className="t-label" style={{ marginBottom: 10 }}>Outstanding balance today</p>
        <div className="t-fields">
          <NumField label="Current" prefix="US$" step={100000} value={v.current} onChange={set("current")} note="No payment overdue." />
          <NumField label="1 to 30 days late" prefix="US$" step={50000} value={v.d1to30} onChange={set("d1to30")} />
          <NumField label="31 to 60 days late" prefix="US$" step={50000} value={v.d31to60} onChange={set("d31to60")} />
          <NumField label="61 to 90 days late" prefix="US$" step={50000} value={v.d61to90} onChange={set("d61to90")} />
          <NumField label="Over 90 days late" prefix="US$" step={50000} value={v.over90} onChange={set("over90")} />
        </div>
        <p className="t-label" style={{ margin: "28px 0 10px" }}>Last 12 months</p>
        <div className="t-fields">
          <NumField label="Loans written off" prefix="US$" step={25000} value={v.writeOffs} onChange={set("writeOffs")} />
          <NumField label="Average gross portfolio" prefix="US$" step={100000} value={v.average} onChange={set("average")} note="Average of the month-end balances." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">PAR 30</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.par30, 1)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {usd(r.b30)} of loans more than 30 days late in a gross portfolio of {money(r.gross)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `PAR 60 is ${pct(r.par60, 1)} and PAR 90 is ${pct(r.par90, 1)}`,
                    text: `${usd(r.b60)} is more than 60 days late, and ${usd(r.b90)} of that is more than 90 days late.`,
                  },
                  {
                    title: `${usd(v.d1to30)} is 1 to 30 days late`,
                    text: `It sits outside PAR 30 today. With it, ${pct(r.par1, 1)} of the book has a payment overdue.`,
                  },
                  hasWo
                    ? {
                        title: `The write-off ratio is ${pct(r.writeOffPct, 2)}`,
                        text: `${usd(v.writeOffs)} written off in 12 months against an average portfolio of ${money(v.average)}. Those loans no longer count in PAR.`,
                      }
                    : {
                        title: "No write-off ratio",
                        text: "Enter the average gross portfolio for the last 12 months to see it.",
                      },
                  hasWo
                    ? {
                        title: `PAR 30 plus write-offs is ${pct(r.par30PlusWriteOffs, 1)}`,
                        text: "The first figure is late loans still on the book. The second is loans already taken off it. Writing off sooner moves balance from the first figure to the second and leaves the sum about where it was.",
                      }
                    : {
                        title: `${pct(r.currentPct, 1)} of the book is current`,
                        text: `${usd(v.current)} of ${usd(r.gross)} has no payment overdue.`,
                      },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Measure</th>
                      <th className="num">Balance</th>
                      <th className="num">% of book</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Any payment late</td>
                      <td className="num">{usd(r.b1)}</td>
                      <td className="num">{pct(r.par1, 1)}</td>
                    </tr>
                    <tr className="total">
                      <td>PAR 30</td>
                      <td className="num">{usd(r.b30)}</td>
                      <td className="num">{pct(r.par30, 1)}</td>
                    </tr>
                    <tr>
                      <td>PAR 60</td>
                      <td className="num">{usd(r.b60)}</td>
                      <td className="num">{pct(r.par60, 1)}</td>
                    </tr>
                    <tr>
                      <td>PAR 90</td>
                      <td className="num">{usd(r.b90)}</td>
                      <td className="num">{pct(r.par90, 1)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get these portfolio figures reviewed by a Zenith partner before they go to a funder." />
          <IndicativeFine kind="advice">Each bucket holds the full outstanding balance of the late loans. Restructured loans count wherever you place them.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="PAR 30, PAR 60 and PAR 90 from your balances by days past due, with the write-off ratio for the last 12 months."
        who="Founders and finance heads of lending businesses who report portfolio quality to a board, a funder or an investor."
        notFor="Loans repaid in one payment at maturity, where days past due say little until the end. Trade receivables, which are aged by invoice."
      />

      <MethodBlock
        title="How portfolio at risk is worked out"
        how={
          <>
            <p>
              The calculator adds the five buckets to get the gross portfolio. For PAR 30 it adds the balances more
              than 30 days late and divides by the gross portfolio. PAR 60 and PAR 90 follow the same steps from a
              later starting bucket.
            </p>
            <p>
              The write-off ratio divides the loans written off in 12 months by the average gross portfolio over the
              same months.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Gross portfolio = current + all late buckets"}</span>
            <span className="f">{"PAR 30 = balance of loans more than 30 days late ÷ gross portfolio"}</span>
            <span className="f">{"Write-off ratio = write-offs in 12 months ÷ average gross portfolio"}</span>
          </>
        }
        example={
          <>
            <p>
              A lender has US$8,500,000 of current loans, US$600,000 at 1 to 30 days late, US$400,000 at 31 to 60,
              US$200,000 at 61 to 90 and US$300,000 over 90. The gross portfolio is US$10,000,000.
            </p>
            <p>
              Loans more than 30 days late total 400,000 + 200,000 + 300,000 = US$900,000, so PAR 30 is 9.0%. PAR 60
              is 500,000 ÷ 10,000,000 = 5.0% and PAR 90 is 3.0%.
            </p>
            <p>
              It wrote off US$250,000 in the last 12 months against an average portfolio of US$9,500,000. The
              write-off ratio is 2.63%, and PAR 30 plus write-offs is 11.6%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              A fast-growing book flatters the ratio. New loans add to the gross portfolio at once and cannot be 30
              days late for at least a month.
            </p>
            <p>
              Rescheduling a late loan can move it back to current. If restructured loans are material, report them
              on their own line.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith works with lending businesses on the funding of their loan books. We prepare the portfolio reporting
          a funder asks for, with definitions that match the loan tape.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/roll-rate-calculator">
            Next: work out how much of each bucket rolls into the next →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out how a funder will read your portfolio quality"
        body="Bring your loan tape and 12 months of ageing reports. We will tell you how the figures are likely to be read and what to fix in the reporting."
      />
    </ToolPage>
  );
}
