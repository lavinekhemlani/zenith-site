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
import { letterOfCreditCost } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/letter-of-credit-cost-calculator";
const SLUG = "letter-of-credit-cost-calculator";
const NAME = "Letter of Credit Cost Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, letterOfCreditCost in toolMath.ts, 360-day year):
     issuance fee = cargo value x issuance rate x days open / 360
     confirmation fee = cargo value x confirmation rate x days open / 360
     discounting = cargo value x discount rate x days discounted / 360
     total = the three plus fixed charges; annual rate = total / cargo value x 360 / days open */

const FAQ: ToolFaq[] = [
  {
    question: "What does a letter of credit cost?",
    answer:
      "The issuing bank's fee, a confirmation fee if a second bank adds its promise to pay, interest if the seller is paid before the due date, and fixed charges for messages and document handling. On the US$5.0M example cargo these add up to US$92,083, which is 1.84% of the cargo value.",
  },
  {
    question: "How is the issuance fee calculated?",
    answer:
      "As a yearly percentage of the amount, charged for the time the letter of credit is open. At 1% a year, a US$5.0M letter of credit open for 90 days costs US$12,500 on a 360-day year. Some banks charge by the quarter or set a minimum, so check the fee letter.",
  },
  {
    question: "What is a confirmation fee?",
    answer:
      "The fee a second bank charges for adding its own promise to pay to that of the issuing bank. A seller asks for confirmation when it does not want to rely on the issuing bank or its country alone. The rate depends on both.",
  },
  {
    question: "Who pays the letter of credit fees?",
    answer:
      "The sales contract and the letter of credit itself say which party pays each charge. Agree this in the contract, because a bank may deduct an unpaid charge from what the seller receives, or come back to the applicant for it.",
  },
  {
    question: "What is discounting under a letter of credit?",
    answer:
      "When the letter of credit gives the buyer time to pay, a bank can pay the seller early and deduct interest for the days until the due date. On the example, 60 days at 7% a year costs US$58,333.",
  },
];

export default function LetterOfCreditCostCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ value: 5000000, tonnes: 10000, issuePct: 1, confirmPct: 1.5, days: 90, discountPct: 7, discountDays: 60, fixed: 2500 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = letterOfCreditCost(v);
  const problem = v.value <= 0 ? "Enter the cargo value." : v.days <= 0 ? "Enter the days the letter of credit is open." : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Letter of Credit Cost Calculator: Fees per Cargo | Zenith"
      description="Work out what a letter of credit costs on one cargo: issuance, confirmation and discounting fees, the total, the cost per tonne and the cost as an annual rate."
      eyebrow="Free tool / Trade finance"
      h1="Letter of credit cost calculator for traders"
      intro="Enter the cargo value, the bank's fee rates and the number of days. The calculator returns each fee, the total cost on the cargo, the cost per tonne and the annual rate."
      answer="A letter of credit costs the issuance fee, any confirmation fee, any discounting and fixed charges. On a US$5.0M cargo of 10,000 tonnes open for 90 days, 1% issuance is US$12,500, 1.5% confirmation is US$18,750, 60 days of discounting at 7% is US$58,333 and fixed charges are US$2,500. The total is US$92,083: 1.84% of the cargo, or US$9.21 a tonne."
      meta={["8 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What does a letter of credit cost on one cargo?">
        <div className="t-fields">
          <NumField label="Cargo value" prefix="US$" step={250000} value={v.value} onChange={set("value")} />
          <NumField label="Quantity" suffix="tonnes" step={500} value={v.tonnes} onChange={set("tonnes")} note="Enter 0 to skip the cost per tonne." />
          <NumField label="Issuance fee" suffix="% a year" step={0.125} value={v.issuePct} onChange={set("issuePct")} />
          <NumField label="Confirmation fee" suffix="% a year" step={0.125} value={v.confirmPct} onChange={set("confirmPct")} note="Enter 0 if the letter of credit is not confirmed." />
          <NumField label="Days open" suffix="days" step={15} value={v.days} onChange={set("days")} note="From issuance to the end of the bank's undertaking, any deferred payment period included." />
          <NumField label="Discount rate" suffix="% a year" step={0.25} value={v.discountPct} onChange={set("discountPct")} note="Enter 0 if nobody is paid early." />
          <NumField label="Days discounted" suffix="days" step={15} value={v.discountDays} onChange={set("discountDays")} />
          <NumField label="Fixed charges" prefix="US$" step={250} value={v.fixed} onChange={set("fixed")} note="Messages, amendments, document handling." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Total cost on this cargo</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.total)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {pct(r.pctOfValue, 2)} of the {money(v.value)} cargo{v.tonnes > 0 ? `, or US$${r.perTonne.toFixed(2)} a tonne` : ""}. This adds the charges of both sides. Your sales contract says which of them you pay.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `As an annual rate the cost is ${pct(r.annualPct, 2)}`,
                    text: `${pct(r.pctOfValue, 2)} of the cargo for ${v.days} days, scaled to a 360-day year. Use it to compare one bank quote with another on the same terms. It is not a borrowing rate: only the discounting provides funding.`,
                  },
                  {
                    title: `Bank fees are ${usd(r.feesOnly)} before any discounting`,
                    text: `Issuance ${usd(r.issuance)}, confirmation ${usd(r.confirmation)} and fixed charges ${usd(v.fixed)}.`,
                  },
                  {
                    title: r.discounting > 0 ? `Discounting adds ${usd(r.discounting)}` : "No discounting cost",
                    text:
                      r.discounting > 0
                        ? `${v.discountDays} days at ${pct(v.discountPct, 2)} a year. It is ${pct((r.discounting / r.total) * 100, 0)} of the total, and falls away if the seller waits for the due date.`
                        : "Nobody is paid ahead of the due date, so no interest is deducted.",
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Charge</th>
                      <th className="num">Basis</th>
                      <th className="num">Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Issuance</td>
                      <td className="num">{pct(v.issuePct, 2)}, {v.days} days</td>
                      <td className="num">{usd(r.issuance)}</td>
                    </tr>
                    <tr>
                      <td>Confirmation</td>
                      <td className="num">{pct(v.confirmPct, 2)}, {v.days} days</td>
                      <td className="num">{usd(r.confirmation)}</td>
                    </tr>
                    <tr>
                      <td>Discounting</td>
                      <td className="num">{pct(v.discountPct, 2)}, {v.discountDays} days</td>
                      <td className="num">{usd(r.discounting)}</td>
                    </tr>
                    <tr>
                      <td>Fixed charges</td>
                      <td className="num">Flat</td>
                      <td className="num">{usd(v.fixed)}</td>
                    </tr>
                    <tr className="total">
                      <td>Total</td>
                      <td className="num"></td>
                      <td className="num">{usd(r.total)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this cost reviewed by a Zenith partner against a standing trade finance line." />
          <IndicativeFine kind="credit">Fees are worked out on a 360-day year for the exact days entered, with no minimum fee.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The full cost of a documentary letter of credit on one shipment, in dollars, per tonne and as an annual rate."
        who="Commodity traders, importers and exporters pricing a cargo, or comparing bank fee quotes."
        notFor="Standby letters of credit and bank guarantees held for a year or more, which are priced on the facility. It does not cover freight, insurance or inspection costs."
      />

      <MethodBlock
        title="How the cost is worked out"
        how={
          <>
            <p>
              Each bank fee is a yearly percentage of the cargo value, charged for the days it applies. The calculator
              works out issuance and confirmation over the days the letter of credit is open, and discounting over the
              days the seller is paid early.
            </p>
            <p>
              It adds the fixed charges, divides the total by the cargo value and the tonnage, and scales the result
              to a year so one quote can be compared with another.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Fee = cargo value × yearly rate × days ÷ 360"}</span>
            <span className="f">{"Total = issuance + confirmation + discounting + fixed charges"}</span>
            <span className="f">{"Cost per tonne = total ÷ tonnes"}</span>
            <span className="f">{"Annual rate = total ÷ cargo value × 360 ÷ days open"}</span>
          </>
        }
        example={
          <>
            <p>
              A trader buys 10,000 tonnes at US$500 a tonne, a US$5.0M cargo. Its bank issues a letter of credit that
              stays open for 90 days at 1% a year: US$5.0M × 1% × 90 ÷ 360 = US$12,500.
            </p>
            <p>
              The seller asks for confirmation by its own bank at 1.5% a year, which is US$18,750. The letter of
              credit pays 60 days after shipment, and the seller discounts it at 7%: US$58,333. Fixed charges are
              US$2,500.
            </p>
            <p>
              The total is US$92,083, which is 1.84% of the cargo and US$9.21 a tonne. Over 90 days that is an annual
              rate of 7.37%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Banks quote in different ways. Some charge per quarter or part of a quarter, some set minimum fees, and
              the discount rate may be quoted as a reference rate plus a margin. Enter the terms from your
              own fee letter.
            </p>
            <p>
              The calculator treats the letter of credit as fully drawn for the full cargo value. It leaves out the
              cost of any cash margin the issuing bank asks you to deposit.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges trade finance for mid-sized commodity traders with banks and private credit funds:
          transactional lines for single cargoes and standing facilities where the volume supports one.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/thesis/commodities">
            Read how we approach commodities and trade finance →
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
        title="Find out if a trade finance line would cost less per cargo"
        body="Bring your last six cargoes and the bank fees on each. We will tell you which lenders fund trades like yours and on what terms."
      />
    </ToolPage>
  );
}
