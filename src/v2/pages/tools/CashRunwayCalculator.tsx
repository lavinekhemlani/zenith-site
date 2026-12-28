import { useEffect, useState } from "react";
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
import { cashRunway } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/cash-runway-calculator";
const SLUG = "cash-runway-calculator";
const NAME = "Cash Runway Calculator";

/* Figures: user input only. No outside benchmark is used; the months a raise takes is the visitor's own estimate.
   Maths (all in the browser):
     net burn = monthly cash out - monthly cash in
     runway, flat = cash / net burn
     runway with growth: month by month, receipts grow by the monthly rate and costs stay flat, until cash reaches zero
     or receipts cover costs (then cash stops falling). Capped at 120 months. */

const months = (m: number) => (m >= 24 ? `${(m / 12).toFixed(1)} years` : `${m.toFixed(1)} months`);

const FAQ: ToolFaq[] = [
  {
    question: "How do you calculate cash runway?",
    answer:
      "Divide the cash in the bank by net burn, which is monthly cash out less monthly cash in. A company with US$1.5M of cash, US$350K going out and US$200K coming in each month burns US$150K and has 10 months of runway.",
  },
  {
    question: "What is the difference between gross burn and net burn?",
    answer:
      "Gross burn is everything the company spends in a month. Net burn is gross burn less the cash it collects. Runway is worked out on net burn, because receipts pay for part of the spending.",
  },
  {
    question: "How does revenue growth change runway?",
    answer:
      "If receipts grow each month and costs hold, net burn shrinks and the cash lasts longer. In the example on this page, 3% monthly growth in receipts stretches 10 months to 14.4. Add US$500K of funding and receipts overtake costs before the cash runs out.",
  },
  {
    question: "When should I start raising?",
    answer:
      "Count back from the month the cash runs out by the time a raise takes you, start to money in the bank. Enter that time in the calculator and it shows how many months you have before you need to start.",
  },
  {
    question: "Does a loan extend runway?",
    answer:
      "Yes, but it adds repayments as well as cash. Enter the loan as new funding to see the months it adds, then add the monthly repayment to cash out to see the net effect. A lender will ask how the business reaches positive cash flow before the loan falls due.",
  },
];

export default function CashRunwayCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ cash: 1500000, cashIn: 200000, cashOut: 350000, growthPct: 0, funding: 500000, raiseMonths: 6 });
  const [touched, setTouched] = useState(false);
  // The run-out date is worked out in the browser after load, so the stored page never carries a stale date.
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(new Date()), []);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = cashRunway(v);
  const problem = v.cash <= 0 ? "Enter the cash you have in the bank." : v.cashOut <= 0 ? "Enter your monthly cash out." : null;
  const never = !Number.isFinite(r.months);
  const dateOf = (m: number) => {
    if (!today || !Number.isFinite(m)) return "";
    const d = new Date(today.getFullYear(), today.getMonth() + Math.floor(m), 1);
    return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  };
  const startIn = r.months - v.raiseMonths;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Cash Runway Calculator: Months of Cash Left | Zenith"
      description="Work out cash runway from cash in the bank, monthly cash in and out, and growth in receipts. See when cash runs out and when to start raising."
      eyebrow="Free tool / Office of the CFO"
      h1="Cash runway calculator for founders"
      intro="Enter cash in the bank and what comes in and goes out each month. The calculator returns your net burn, the months of cash left, the month it runs out, when you need to start raising, and what new funding or growth in receipts would add."
      answer="Cash runway is cash in the bank divided by net burn, which is monthly cash out less monthly cash in. A company with US$1.5M of cash that spends US$350K and collects US$200K a month burns US$150K and has 10 months of runway. US$500K of new funding adds 3.3 months."
      meta={["6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How many months of cash do you have?">
        <div className="t-fields">
          <NumField label="Cash in the bank" prefix="US$" step={50000} value={v.cash} onChange={set("cash")} />
          <NumField label="Cash in, per month" prefix="US$" step={10000} value={v.cashIn} onChange={set("cashIn")} note="Customer receipts, on average." />
          <NumField label="Cash out, per month" prefix="US$" step={10000} value={v.cashOut} onChange={set("cashOut")} note="Payroll, suppliers, rent, tax, repayments." />
          <NumField label="Growth in receipts, per month" suffix="%" step={0.5} value={v.growthPct} onChange={set("growthPct")} note="Enter 0 to hold receipts flat." />
          <NumField label="New funding you are considering" prefix="US$" step={50000} value={v.funding} onChange={set("funding")} />
          <NumField label="Time a raise takes you" suffix="months" step={1} value={v.raiseMonths} onChange={set("raiseMonths")} note="Your own estimate, start to cash in the bank." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Cash runway</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{never ? "Cash does not run out" : months(r.months)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {r.burn <= 0
                  ? `You collect ${money(-r.burn)} a month more than you spend.`
                  : never
                    ? `Net burn starts at ${money(r.burn)} a month, and receipts overtake costs before the cash is gone.`
                    : `Net burn of ${money(r.burn)} a month${v.growthPct > 0 ? `, shrinking as receipts grow ${pct(v.growthPct)} a month` : ""}.${today ? ` Cash runs out in ${dateOf(r.months)}.` : ""}`}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only. A forecast week by week will be more exact.</strong>
              </p>
              {!never && (
                <ResultRows
                  rows={[
                    {
                      title:
                        startIn > 0
                          ? `Start raising within ${months(startIn)}`
                          : "You are inside the time a raise takes",
                      text:
                        startIn > 0
                          ? `A raise that takes ${v.raiseMonths} months has to start by then to land before the cash runs out. That leaves no buffer.`
                          : `A raise takes you ${v.raiseMonths} months and you have ${months(r.months)}. Cut burn or bridge now.`,
                    },
                    ...(v.funding > 0
                      ? [
                          {
                            title: Number.isFinite(r.monthsWithFunding)
                              ? `${money(v.funding)} of funding takes runway to ${months(r.monthsWithFunding)}`
                              : `${money(v.funding)} of funding carries you until receipts cover costs`,
                            text: Number.isFinite(r.monthsWithFunding)
                              ? `That adds ${months(r.monthsWithFunding - r.months)}. A loan also adds repayments to cash out.`
                              : "On these numbers the cash no longer runs out. A loan also adds repayments to cash out.",
                          },
                        ]
                      : []),
                    ...(v.growthPct > 0 && Number.isFinite(r.simple)
                      ? [{ title: `With receipts flat, runway is ${months(r.simple)}`, text: "The gap between the two figures rests on your growth holding." }]
                      : []),
                  ]}
                />
              )}
            </>
          )}
          <BookStep
            slug={SLUG}
            line={
              !problem && !never && startIn <= 3
                ? `${months(r.months)} of cash is short. Talk to a Zenith partner about the raise this week.`
                : "Get this runway and your funding options reviewed by a Zenith partner."
            }
          />
          <IndicativeFine>The calculator uses monthly averages and holds costs flat.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A count of the months your cash lasts at today's burn, with the month it runs out and the date by which a raise has to start."
        who="Founders and CFOs of companies that spend more than they collect, and boards deciding when to raise credit or equity."
        notFor="Companies with positive cash flow every month. For those, the 13-week cash flow template is the better tool."
      />

      <MethodBlock
        title="How cash runway is worked out"
        how={
          <>
            <p>
              The calculator subtracts monthly cash in from monthly cash out to get net burn, and divides cash by it.
              If you enter growth, it steps forward month by month: receipts grow, costs hold, and cash falls by the
              shrinking gap.
            </p>
            <p>
              It stops when cash reaches zero, or when receipts cover costs and cash stops falling. It runs the same
              steps again with the new funding added on day one.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Net burn = cash out per month − cash in per month"}</span>
            <span className="f">{"Runway in months = cash in the bank ÷ net burn"}</span>
            <span className="f">{"With growth: cash next month = cash − (cash out − cash in × (1 + growth)^month), where the first month is month 0 and has no growth"}</span>
            <span className="f">{"Start raising by = runway − time a raise takes"}</span>
          </>
        }
        example={
          <>
            <p>
              A company has US$1.5M in the bank, collects US$200K a month and spends US$350K. Net burn is US$150K and
              runway is 10 months. If a raise takes 6 months, it has to start within 4. US$500K of funding takes runway
              to 13.3 months.
            </p>
            <p>
              If receipts grow 3% a month and costs hold, the same cash lasts 14.4 months. With the US$500K added,
              receipts overtake costs in about month 19, before the cash is gone.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Monthly averages hide the weeks that matter. Payroll, tax and large supplier payments land on set dates,
              and a company can run out of cash in a month the average says is safe. Use a 13-week forecast for that.
            </p>
            <p>
              Costs are held flat. If growth needs more people or more stock, burn rises with it and runway is shorter
              than the growth case shows. The growth case is sensitive. In the example, a slightly higher growth rate,
              or growth starting one month sooner, is the difference between running out and never running out.
            </p>
          </>
        }
      />

      <HowZenithHelps title="The Office of the CFO at Zenith" to="/office-of-the-cfo/fractional-cfo" linkLabel="How the Fractional CFO service works">
        <p>
          Zenith's Office of the CFO builds the cash forecast, sets the raise timetable against it, and prepares the
          numbers lenders and investors ask for.
        </p>
        <p className="t-mute">
          When the answer is credit, our credit placement team runs the lender process with lending partners. Zenith
          does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/13-week-cash-flow-template">
            Next: build the week-by-week forecast →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="No outside figures are used. Every number on this page is one you enter, and the time a raise takes is your own estimate."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Plan the raise while you still have time"
        body="Bring your cash position and forecast. We will tell you whether credit, equity or a cut in burn fits the time you have, and if you do not need to raise, we will say so."
      />
    </ToolPage>
  );
}
