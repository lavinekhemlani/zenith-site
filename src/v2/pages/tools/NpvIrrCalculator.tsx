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
  pct,
  usd,
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { npvIrr } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/npv-irr-calculator";
const SLUG = "npv-irr-calculator";
const NAME = "NPV and IRR Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, npvIrr in toolMath.ts):
     NPV = sum of cash flow in year t / (1 + rate)^t − outlay
     IRR = the rate at which NPV is zero (found by bisection)
     payback = years until cumulative cash flow covers the outlay, last year pro rata */

const FAQ: ToolFaq[] = [
  {
    question: "What is NPV?",
    answer:
      "Net present value: the value today of an investment's future cash flows, less what it costs. Each cash flow is discounted at the return you require. A positive NPV means the investment earns more than that return.",
  },
  {
    question: "What is IRR?",
    answer:
      "Internal rate of return: the discount rate at which NPV is zero. It is the yearly return the cash flows themselves produce. In the example a US$1.0M outlay returning US$1.55M over five years has an IRR of 15.95%.",
  },
  {
    question: "Which matters more, NPV or IRR?",
    answer:
      "NPV, when the two disagree. NPV measures value added in dollars. IRR is a rate and takes no account of scale, so a small project can show a higher IRR than a large one that adds more value.",
  },
  {
    question: "What discount rate should I use?",
    answer:
      "The return your capital could earn elsewhere at similar risk. A company can start from its weighted average cost of capital and raise it for projects riskier than the existing business. The rate here is your own input.",
  },
  {
    question: "What is the payback period?",
    answer:
      "The time until the cash flows have returned the outlay. In the example US$900,000 is back after three years and the remaining US$100,000 comes 0.29 of the way through year 4, so payback is 3.29 years. Discounted at 10% it is 4.12 years.",
  },
];

const FLOWS = ["f1", "f2", "f3", "f4", "f5"] as const;

export default function NpvIrrCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ outlay: 1000000, f1: 250000, f2: 300000, f3: 350000, f4: 350000, f5: 300000, rate: 10 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const flows = FLOWS.map((k) => v[k]);
  const r = npvIrr({ outlay: v.outlay, flows, rate: v.rate });
  const problem = v.outlay <= 0 ? "Enter the amount invested today." : r.total <= 0 ? "Enter the cash flow for at least one year." : null;
  const yrs = (x: number) => (Number.isFinite(x) ? `${x.toFixed(2)} years` : "Not within five years");
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="NPV and IRR Calculator with Payback Period | Zenith"
      description="Work out net present value, internal rate of return, payback and discounted payback for an investment with up to five years of cash flows."
      eyebrow="Free tool / CFO"
      h1="NPV and IRR calculator for investment decisions"
      intro="Enter what the investment costs today, the cash it returns in each of the next five years and the return you require. The calculator returns NPV, IRR and the payback period."
      answer="An investment is worth making when its NPV is positive at the return you require. A US$1.0M outlay that returns US$250,000, US$300,000, US$350,000, US$350,000 and US$300,000 over five years has an NPV of US$163,498 at 10%, an IRR of 15.95% and a payback of 3.29 years."
      meta={["7 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="Is this investment worth it: NPV, IRR and payback?">
        <div className="t-fields">
          <NumField label="Invested today" prefix="US$" step={50000} value={v.outlay} onChange={set("outlay")} />
          {FLOWS.map((k, i) => (
            <NumField key={k} label={`Cash flow in year ${i + 1}`} prefix="US$" step={25000} min={-1e12} value={v[k]} onChange={set(k)} note={i === 0 ? "Net cash in. A negative figure is allowed." : i === 4 ? "Include any sale value at the end." : undefined} />
          ))}
          <NumField label="Required return" suffix="%" step={0.5} value={v.rate} onChange={set("rate")} note="Your discount rate." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Net present value</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{r.npv < 0 ? `-${usd(-r.npv)}` : usd(r.npv)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                At a required return of {pct(v.rate, 1)}. The cash flows are worth {usd(r.pvInflows)} today against {usd(v.outlay)} invested.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: Number.isFinite(r.irr) ? `The IRR is ${pct(r.irr, 2)}` : "There is no IRR on these cash flows",
                    text: Number.isFinite(r.irr)
                      ? `${r.irr >= v.rate ? "Above" : "Below"} your required return of ${pct(v.rate, 1)}. NPV turns negative if you require more than the IRR.`
                      : "The cash flows never return the outlay, so no rate brings NPV to zero.",
                  },
                  {
                    title: `Payback takes ${yrs(r.payback)}`,
                    text: `Counting each dollar at face value. Discounted at ${pct(v.rate, 1)}, payback takes ${yrs(r.discountedPayback).toLowerCase()}.`,
                  },
                  {
                    title: `Each dollar invested returns US$${r.index.toFixed(2)} of value today`,
                    text: `${usd(r.total)} comes back in total over five years, before discounting.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th className="num">Cash flow</th>
                      <th className="num">Value today</th>
                      <th className="num">Cumulative</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.years.map((y) => (
                      <tr key={y.year}>
                        <td>{y.year}</td>
                        <td className="num">{usd(y.flow)}</td>
                        <td className="num">{usd(y.pv)}</td>
                        <td className="num">{y.cumulative < 0 ? `-${usd(-y.cumulative)}` : usd(y.cumulative)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="t-note" style={{ marginTop: 12 }}>
                Cumulative is cash received less the outlay, before discounting.
              </p>
            </>
          )}
          <BookStep slug={SLUG} line="Get this investment case reviewed by a Zenith partner before you commit the capital." />
          <IndicativeFine kind="advice">Each cash flow is taken at the end of its year.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="Net present value, internal rate of return and payback for one investment with cash flows over five years."
        who="CFOs and founders deciding on a new plant, a product line, an acquisition or any project with an upfront cost."
        notFor="Projects that run longer than five years, unless you put a sale or continuing value in year 5. It handles one project at a time. To compare two, run each and compare NPV."
      />

      <MethodBlock
        title="How NPV and IRR are worked out"
        how={
          <>
            <p>
              Each year's cash flow is divided by one plus your required return, raised to the power of the year. The
              results are added up and the outlay is deducted. That is NPV.
            </p>
            <p>
              For IRR the calculator searches for the rate at which the same sum comes to zero. Payback counts the
              years until the cash received covers the outlay, taking the last year in proportion.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"NPV = sum of cash flow in year t ÷ (1 + r)^t − outlay"}</span>
            <span className="f">{"IRR = the rate r at which NPV = 0"}</span>
            <span className="f">{"Payback = full years before recovery + amount still to recover ÷ next year's cash flow"}</span>
            <span className="f">{"Value per dollar invested = value today of the cash flows ÷ outlay"}</span>
          </>
        }
        example={
          <>
            <p>
              A manufacturer is considering a US$1.0M production line. It expects net cash of US$250,000, US$300,000,
              US$350,000, US$350,000 and US$300,000 over five years, and requires a 10% return.
            </p>
            <p>
              Discounted at 10% the five cash flows are worth US$227,273, US$247,934, US$262,960, US$239,055 and
              US$186,276 today, US$1,163,498 in all. NPV is US$163,498.
            </p>
            <p>
              At 15% NPV is still US$23,632 and at 16% it is negative by US$1,168, so the IRR sits just below 16%, at
              15.95%. US$900,000 is back after year 3, and payback is 3.29 years.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The answer depends on the forecast. Run a low case as well as your central one. A project whose NPV
              turns negative on a small miss carries more risk than its IRR suggests.
            </p>
            <p>
              IRR says nothing about what you earn on the cash once it is back. If you cannot reinvest at a similar rate, your money grows more slowly than the IRR suggests. When cash flows change sign more
              than once there can be more than one IRR, and NPV is the safer guide. Tax and financing are left out
              unless they are in the cash flows you enter.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Fractional CFO at Zenith" to="/office-of-the-cfo/fractional-cfo" linkLabel="How a fractional CFO engagement works">
        <p>
          A Zenith fractional CFO owns the model behind decisions like this one: the forecast, the cases around it
          and how the investment is funded.
        </p>
        <p className="t-mute">
          Where a project needs outside funding, our credit placement team runs the lender process with lending
          partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/wacc-calculator">
            Next: work out the required return from your cost of capital →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="User inputs only. No outside figures are used, and the formulas are set out under Method."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Test the investment case before you fund it"
        body="Bring the forecast and the quote for the project. We will tell you which assumptions carry the result and how a lender would look at funding it."
      />
    </ToolPage>
  );
}
