import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AboutCards,
  BigFigure,
  Block,
  BookStep,
  Chips,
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
import { pikLoan } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/pik-interest-calculator";
const SLUG = "pik-interest-calculator";
const NAME = "PIK Interest Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, pikLoan in toolMath.ts). For each compounding period:
     cash interest = balance x cash rate / periods a year (paid)
     PIK interest = balance x PIK rate / periods a year (added to the balance)
   Comparison: the same total rate paid in cash on a flat balance = amount x (cash rate + PIK rate) x years. */

const FAQ: ToolFaq[] = [
  {
    question: "What is PIK interest?",
    answer:
      "PIK stands for payment in kind. The borrower does not pay the interest in cash. It is added to the loan balance, and later interest is charged on the larger balance. The whole amount falls due at maturity.",
  },
  {
    question: "How is PIK interest calculated?",
    answer:
      "Each period, multiply the balance by the PIK rate for that period and add the result to the balance. At 7% compounded yearly, US$10.0M becomes US$10.7M after one year and US$14,025,517 after five.",
  },
  {
    question: "What is a PIK toggle?",
    answer:
      "A term that lets the borrower choose, period by period, whether to pay interest in cash or add it to the loan. Where the term sheet sets a higher rate for the PIK option than for cash, model each case by changing the two rates.",
  },
  {
    question: "Does it matter how often PIK interest compounds?",
    answer:
      "Yes. In the example, yearly compounding leaves US$14,025,517 owed after five years. Quarterly compounding at the same 7% leaves US$14,147,782, which is US$122,265 more.",
  },
  {
    question: "Is PIK interest more expensive than cash interest?",
    answer:
      "In dollars paid, yes. The yearly rate is the same, and you pay more because you owe more for longer. In the example a 5% cash and 7% PIK loan costs US$900,887 more over five years than paying 12% in cash. What you get in return is US$3,124,630 of cash kept in the business during the term.",
  },
];

type Freq = "1" | "2" | "4";
const FREQ_LABEL: Record<Freq, string> = { "1": "yearly", "2": "half-yearly", "4": "quarterly" };

export default function PikInterestCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ amount: 10000000, cashRate: 5, pikRate: 7, years: 5 });
  const [freq, setFreq] = useState<Freq>("1");
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const years = Math.min(30, Math.round(v.years));
  const r = pikLoan({ ...v, years, periods: Number(freq) });
  const problem = v.amount <= 0 ? "Enter the amount borrowed." : years <= 0 ? "Enter the term in years." : null;
  const total = v.cashRate + v.pikRate;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="PIK Interest Calculator: Balance Owed at Maturity | Zenith"
      description="Work out what a PIK loan grows to: balance by year, the amount owed at maturity, cash interest paid, and the extra cost against paying all interest in cash."
      eyebrow="Free tool / Credit"
      h1="PIK interest calculator for borrowers"
      intro="Enter the loan amount, the cash rate, the PIK rate and the term. The calculator returns the balance each year, the amount you owe at maturity, and what deferring the interest costs."
      answer="On a PIK loan the unpaid interest is added to the balance, so you repay more than you borrowed. US$10.0M for 5 years at 5% cash and 7% PIK, compounded yearly, leaves US$14,025,517 owed at maturity. You pay US$2,875,370 of cash interest along the way, and the loan costs US$900,887 more than paying 12% in cash."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How much will I owe at maturity on a PIK loan?">
        <div className="t-fields">
          <NumField label="Amount borrowed" prefix="US$" step={250000} value={v.amount} onChange={set("amount")} />
          <NumField label="Term" suffix="years" step={1} value={v.years} onChange={set("years")} note="Whole years, up to 30." />
          <NumField label="Cash interest rate" suffix="%" step={0.25} value={v.cashRate} onChange={set("cashRate")} note="Paid each period. Enter 0 if all interest is PIK." />
          <NumField label="PIK interest rate" suffix="%" step={0.25} value={v.pikRate} onChange={set("pikRate")} note="Added to the balance each period." />
        </div>
        <div style={{ marginTop: 18 }}>
          <Chips<Freq>
            label="PIK interest compounds"
            value={freq}
            options={[
              { value: "1", label: "Yearly" },
              { value: "2", label: "Half-yearly" },
              { value: "4", label: "Quarterly" },
            ]}
            onChange={(f) => {
              setTouched(true);
              setFreq(f);
            }}
          />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Owed at maturity</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.owed)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {r.multiple.toFixed(2)}x the {money(v.amount)} borrowed, after {years} {years === 1 ? "year" : "years"} at {pct(v.pikRate, 2)} PIK compounded {FREQ_LABEL[freq]}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `PIK interest adds ${usd(r.pikAccrued)} to the balance`,
                    text: "Each period's PIK interest joins the loan, and the next period's interest is charged on the larger balance.",
                  },
                  {
                    title: `Cash interest over the term: ${usd(r.cashPaid)}`,
                    text:
                      v.cashRate > 0
                        ? `${pct(v.cashRate, 2)} a year on a rising balance: ${usd(r.years[0].cash)} in year 1 and ${usd(r.years[years - 1].cash)} in year ${years}.`
                        : "No interest is paid in cash before maturity.",
                  },
                  {
                    title: `${usd(r.cashKept)} of cash stays in the business during the term`,
                    text: `Paying the full ${pct(total, 2)} in cash on a flat balance would take ${usd(r.allCashInterest)} over ${years} ${years === 1 ? "year" : "years"}.`,
                  },
                  {
                    title: r.extraCost >= 0.5 ? `Deferring the interest costs ${usd(r.extraCost)} more in total` : "Deferring the interest adds no cost",
                    text: `Cash interest plus PIK interest comes to ${usd(r.totalCost)}, against ${usd(r.allCashInterest)} paid all in cash.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th className="num">Cash interest</th>
                      <th className="num">PIK added</th>
                      <th className="num">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.years.map((y) => (
                      <tr key={y.year}>
                        <td>{y.year}</td>
                        <td className="num">{usd(y.cash)}</td>
                        <td className="num">{usd(y.pik)}</td>
                        <td className="num">{money(y.closing)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this PIK loan reviewed by a Zenith partner before you sign the term sheet." />
          <IndicativeFine>Both rates are held for the whole term and nothing is repaid before maturity.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A projection of a loan on which some or all of the interest is added to the balance in place of being paid in cash."
        who="CFOs, founders and sponsors with a term sheet that carries a PIK rate or a PIK toggle, such as mezzanine, holding company or growth loans."
        notFor="Loans that repay principal during the term, which need a full schedule. It also does not price warrants, exit fees or a redemption premium, which a PIK term sheet may also carry."
      />

      <MethodBlock
        title="How the PIK balance is worked out"
        how={
          <>
            <p>
              The calculator steps through the loan one compounding period at a time. In each period it charges the
              cash rate on the balance and counts that as paid. It charges the PIK rate on the same balance and adds
              that to the loan.
            </p>
            <p>
              The comparison is a loan at the sum of the two rates with all interest paid in cash, so the balance
              never grows. The gap between the two totals is the cost of deferring.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Balance after one period = balance × (1 + PIK rate ÷ periods a year)"}</span>
            <span className="f">{"Cash interest in a period = balance × cash rate ÷ periods a year"}</span>
            <span className="f">{"Owed at maturity = amount × (1 + PIK rate ÷ periods)^(periods × years)"}</span>
            <span className="f">{"Extra cost = cash interest + PIK interest − amount × (cash rate + PIK rate) × years"}</span>
          </>
        }
        example={
          <>
            <p>
              A company borrows US$10.0M for 5 years at 5% paid in cash and 7% PIK, compounded yearly. The balance
              grows by 7% a year: US$10.70M, US$11.45M, US$12.25M, US$13.11M and US$14.03M.
            </p>
            <p>
              Cash interest is 5% of each opening balance: US$500,000 in year 1, rising to US$655,398 in year 5, and
              US$2,875,370 in all. With the US$4,025,517 of PIK interest the loan costs US$6,900,887.
            </p>
            <p>
              Paying 12% in cash on a flat US$10.0M would cost US$1.2M a year, US$6.0M in all. The PIK loan keeps
              US$3,124,630 in the business during the five years and costs US$900,887 more by the end.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The comparison holds the total rate the same. If your term sheet charges a higher rate for the PIK
              option than for cash, the gap is wider.
            </p>
            <p>
              The calculator ignores fees, the tax treatment of accrued interest and any early repayment. It also
              assumes the balance can be refinanced or repaid in one payment at maturity.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith compares PIK and cash-pay offers for founders, sponsors and owners on the same basis: cash out each
          year, the balance at maturity, and what has to be true for the loan to be refinanced when it falls due.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/term-sheet-decoder">
            Next: read the rest of the term sheet line by line →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="No outside figures are used. Every number on this page is one you enter, and the formulas are set out under Method."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out whether a cash-pay loan is open to you"
        body="Bring the term sheet and your forecast. We will tell you what the PIK option costs you and which lenders would offer cash-pay terms."
      />
    </ToolPage>
  );
}
