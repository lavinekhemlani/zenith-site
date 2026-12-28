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
import { netInterestMargin } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/net-interest-margin-calculator";
const SLUG = "net-interest-margin-calculator";
const NAME = "Net Interest Margin Calculator";

/* Figures: user input only. No outside benchmark is used.
   Maths (all in the browser, netInterestMargin in toolMath.ts):
     net interest income = interest income − interest expense
     NIM = net interest income / average earning assets
     yield = interest income / average earning assets
     cost of funds = interest expense / average interest-bearing liabilities
     spread = yield − cost of funds */

const FAQ: ToolFaq[] = [
  {
    question: "What is net interest margin?",
    answer:
      "Net interest income as a percentage of average earning assets. It shows what a lender keeps from each dollar it has lent or invested, after paying for the money it borrowed.",
  },
  {
    question: "How do you calculate net interest margin?",
    answer:
      "Deduct interest expense from interest income and divide by average earning assets for the same period. US$12.0M less US$5.0M is US$7.0M. On US$100.0M of average earning assets that is 7.00%.",
  },
  {
    question: "What is the difference between net interest margin and spread?",
    answer:
      "Spread is the yield on assets less the rate paid on borrowings. Margin also counts the assets funded by equity, which carry no interest. In the example the spread is 5.75 points and the margin is 7.00%.",
  },
  {
    question: "Why use average earning assets?",
    answer:
      "Interest is earned over the whole period, so the balance at one date can mislead. A book that doubled during the year would show a margin that is too low on the closing balance. The average of the opening and closing figures, or of the month ends, is closer.",
  },
  {
    question: "Does net interest margin include credit losses?",
    answer:
      "No. It is measured before loan losses and operating costs. A book with a high margin and high losses can earn less than one with a low margin and few losses.",
  },
];

export default function NetInterestMarginCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ income: 12000000, expense: 5000000, assets: 100000000, liabilities: 80000000, shockPts: 1 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = netInterestMargin(v);
  const problem =
    v.assets <= 0
      ? "Enter average earning assets."
      : v.income <= 0
        ? "Enter interest income for the period."
        : v.liabilities <= 0
          ? "Enter average interest-bearing liabilities. If you have none, the margin equals the yield and there is no spread to work out."
          : null;
  const keptPct = v.income > 0 ? (r.nii / v.income) * 100 : 0;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Net Interest Margin Calculator for Lenders | Zenith"
      description="Work out net interest margin, yield, cost of funds and interest spread from interest income, interest expense and average balances."
      eyebrow="Free tool / Lenders"
      h1="Net interest margin calculator for lenders"
      intro="Enter interest income and expense for a year, with average earning assets and average interest-bearing liabilities. The calculator returns net interest margin, yield, cost of funds and spread."
      answer="Net interest margin is net interest income divided by average earning assets. A lender that earned US$12.0M of interest and paid US$5.0M has net interest income of US$7.0M. On US$100.0M of average earning assets the margin is 7.00%. Its yield is 12.00%, its cost of funds 6.25% and its spread 5.75 points."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my net interest margin?">
        <div className="t-fields">
          <NumField label="Interest income, 12 months" prefix="US$" step={250000} value={v.income} onChange={set("income")} />
          <NumField label="Interest expense, 12 months" prefix="US$" step={250000} value={v.expense} onChange={set("expense")} />
          <NumField label="Average earning assets" prefix="US$" step={1000000} value={v.assets} onChange={set("assets")} note="Loans and other assets that earn interest." />
          <NumField label="Average interest-bearing liabilities" prefix="US$" step={1000000} value={v.liabilities} onChange={set("liabilities")} note="Borrowings and deposits you pay interest on." />
          <NumField label="Rise in cost of funds to test" suffix="points" step={0.25} value={v.shockPts} onChange={set("shockPts")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Net interest margin</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.nim, 2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {r.nii < 0 ? `-${money(-r.nii)}` : money(r.nii)} of net interest income on {money(v.assets)} of average earning assets.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `The book yields ${pct(r.yieldPct, 2)} and funding costs ${pct(r.cof, 2)}`,
                    text: `The spread between the two is ${r.spread.toFixed(2)} points.`,
                  },
                  r.freeFunds >= 0
                    ? {
                        title: `Margin is ${r.freeBenefit.toFixed(2)} points above the spread`,
                        text: `${money(r.freeFunds)} of earning assets is funded by equity and other money that carries no interest. Borrowings fund ${pct(r.fundedPct, 1)} of the book.`,
                      }
                    : {
                        title: `Margin is ${(-r.freeBenefit).toFixed(2)} points below the spread`,
                        text: `Interest-bearing liabilities are ${money(-r.freeFunds)} more than earning assets, so some borrowed money earns no interest.`,
                      },
                  {
                    title: `A ${v.shockPts.toFixed(2)} point rise in cost of funds takes margin to ${pct(r.nimShocked, 2)}`,
                    text: `Interest expense would rise by ${usd(r.extra)} a year if the yield on the book stayed the same.`,
                  },
                  r.nii < 0
                    ? {
                        title: "Interest expense is more than interest income",
                        text: `${usd(v.expense)} was paid on funding against ${usd(v.income)} earned, before loan losses and operating costs.`,
                      }
                    : {
                    title: `${pct(keptPct, 1)} of interest income is kept after funding`,
                    text: `${usd(v.expense)} of the ${usd(v.income)} earned goes to the providers of funding. Loan losses and operating costs come out of what is left.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Measure</th>
                      <th className="num">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Yield on earning assets</td>
                      <td className="num">{pct(r.yieldPct, 2)}</td>
                    </tr>
                    <tr>
                      <td>Cost of funds</td>
                      <td className="num">{pct(r.cof, 2)}</td>
                    </tr>
                    <tr>
                      <td>Spread</td>
                      <td className="num">{r.spread.toFixed(2)} pts</td>
                    </tr>
                    <tr>
                      <td>Net interest income</td>
                      <td className="num">{r.nii < 0 ? `-${usd(-r.nii)}` : usd(r.nii)}</td>
                    </tr>
                    <tr className="total">
                      <td>Net interest margin</td>
                      <td className="num">{pct(r.nim, 2)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this margin reviewed by a Zenith partner before you renegotiate your funding." />
          <IndicativeFine kind="advice">The result is before loan losses, fees and operating costs, on the average balances you enter.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="Net interest margin, yield, cost of funds and spread from four figures, with the effect of a rise in funding cost that you choose."
        who="Founders and finance heads of lending businesses who report margin to a board or to the funders of their loan book."
        notFor="Businesses that do not lend. Lenders whose income is mostly fees, where interest margin shows a small part of what they earn."
      />

      <MethodBlock
        title="How net interest margin is worked out"
        how={
          <>
            <p>
              The calculator deducts interest expense from interest income to get net interest income, and divides by
              average earning assets.
            </p>
            <p>
              Yield is interest income over the same assets. Cost of funds is interest expense over average
              interest-bearing liabilities. Spread is one less the other. The stress line adds your chosen rise to the
              cost of funds and reworks the margin with the yield held where it is.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Net interest income = interest income − interest expense"}</span>
            <span className="f">{"Net interest margin = net interest income ÷ average earning assets"}</span>
            <span className="f">{"Yield = interest income ÷ average earning assets"}</span>
            <span className="f">{"Cost of funds = interest expense ÷ average interest-bearing liabilities"}</span>
            <span className="f">{"Spread = yield − cost of funds"}</span>
          </>
        }
        example={
          <>
            <p>
              A lender earned US$12,000,000 of interest in the year and paid US$5,000,000. Net interest income is
              US$7,000,000. Average earning assets were US$100,000,000, so the margin is 7.00%.
            </p>
            <p>
              Yield is 12,000,000 ÷ 100,000,000 = 12.00%. Average borrowings were US$80,000,000, so cost of funds is
              5,000,000 ÷ 80,000,000 = 6.25% and the spread is 5.75 points.
            </p>
            <p>
              The other US$20,000,000 of assets is funded by equity. At 6.25% that saves US$1,250,000 a year, which is
              the 1.25 points between spread and margin. If cost of funds rose by one point, expense would rise by
              US$800,000 and the margin would fall to 6.20%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              If loans that have stopped paying are left in earning assets, they pull the yield down, and the margin
              with it.
            </p>
            <p>
              The stress line moves funding cost only. Some loans may reprice too, and how quickly each side moves
              decides the outcome.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith works with lending businesses on the funding side of this sum: warehouse and onward-lending
          facilities from banks, private credit funds and development finance institutions.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/loan-pricing-calculator">
            Next: work out the rate one loan needs to earn its capital →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out whether your funding cost can come down"
        body="Bring your funding agreements and 12 months of portfolio reports. We will tell you which funders fit the book and where the terms may improve."
      />
    </ToolPage>
  );
}
