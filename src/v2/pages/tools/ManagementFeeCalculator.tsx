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
import { managementFee } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/management-fee-calculator";
const SLUG = "management-fee-calculator";
const NAME = "Management Fee Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, managementFee in toolMath.ts):
     investment period: fee = rate x commitments
     after it: fee = later rate x invested capital, which starts at a share of commitments and falls in equal
     yearly steps to zero at the end of the term
     total fee = sum over the term; share of commitments = total / commitments */

const FAQ: ToolFaq[] = [
  {
    question: "How is a closed-end fund's management fee calculated?",
    answer:
      "The fund's limited partnership agreement sets the rate and the base. This calculator uses one structure: a percentage of commitments during the investment period, then a rate on invested capital. For a fund that charges on invested capital from the start, enter an investment period of 0 years.",
  },
  {
    question: "How much management fee does a fund pay over its life?",
    answer:
      "Add the fee for each year of the term. A US$100M fund charging 2% of commitments for five years and 1.5% of invested capital for the next five pays US$13.6M in the example, which is 13.6% of commitments.",
  },
  {
    question: "What is a fee step-down?",
    answer:
      "A reduction in the fee after the investment period. It can be a lower rate, a smaller base, or both. In the example the step-down saves the fund's investors US$6.4M against a flat 2% of commitments for ten years.",
  },
  {
    question: "What is the difference between committed and invested capital?",
    answer:
      "Committed capital is what investors have promised to the fund. Invested capital is what the fund has put into deals and not yet returned. A fee on invested capital falls as the fund sells its holdings.",
  },
  {
    question: "Does the management fee reduce the money available to invest?",
    answer:
      "Yes, unless the fund agreement allows fees to be paid from proceeds that are reinvested. In the example US$13.6M of fees leaves US$86.4M of the US$100M for investments and other fund expenses.",
  },
];

export default function ManagementFeeCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ fund: 100000000, ratePct: 2, investYears: 5, laterPct: 1.5, term: 10, investedPct: 80 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const term = Math.min(20, Math.round(v.term));
  const investYears = Math.min(term, Math.round(v.investYears));
  const r = managementFee({ ...v, term, investYears });
  const problem =
    v.fund <= 0
      ? "Enter the fund size."
      : term <= 0
        ? "Enter the fund term in years."
        : v.investedPct > 100
          ? "Invested capital cannot be more than 100% of commitments."
          : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Private Equity Management Fee Calculator | Zenith"
      description="Work out a fund's management fee year by year: the rate on commitments in the investment period, the step-down on invested capital, the total and its share of the fund."
      eyebrow="Free tool / Fund managers"
      h1="Management fee calculator for fund managers"
      intro="Enter the fund size, the fee rate, the investment period and the step-down. The calculator returns the fee for each year, the total over the term and its share of commitments."
      answer="A fund's lifetime fee is the sum of each year's fee. A US$100M fund charging 2% of commitments for a five-year investment period pays US$2.0M a year, US$10.0M. At 1.5% of invested capital for the next five years, on a base falling from US$80.0M, it pays a further US$3.6M. The total is US$13.6M, 13.6% of commitments."
      meta={["6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How much management fee will my fund pay over its life?">
        <div className="t-fields">
          <NumField label="Fund size" prefix="US$" step={5000000} value={v.fund} onChange={set("fund")} note="Total commitments." />
          <NumField label="Fee in the investment period" suffix="% of commitments" step={0.25} value={v.ratePct} onChange={set("ratePct")} />
          <NumField label="Investment period" suffix="years" step={1} value={v.investYears} onChange={set("investYears")} />
          <NumField label="Fee after the investment period" suffix="% of invested" step={0.25} value={v.laterPct} onChange={set("laterPct")} />
          <NumField label="Fund term" suffix="years" step={1} value={v.term} onChange={set("term")} note="Whole years, up to 20." />
          <NumField label="Invested capital when the period ends" suffix="% of commitments" step={5} value={v.investedPct} onChange={set("investedPct")} note="It then falls to zero by the end of the term." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Management fee over the fund's life</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.total)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {pct(r.pctOfFund)} of the {money(v.fund)} of commitments over {term} years, an average of {pct(r.avgPct, 2)} a year.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `${usd(r.inPeriodTotal)} is charged in the investment period`,
                    text: `${pct(v.ratePct, 2)} of commitments for ${investYears} years. The remaining ${usd(r.afterTotal)} is charged on invested capital afterwards.`,
                  },
                  {
                    title: `The step-down saves investors ${usd(r.saving)}`,
                    text: `A flat ${pct(v.ratePct, 2)} of commitments for all ${term} years would cost ${usd(r.flat)}.`,
                  },
                  {
                    title: `${usd(r.toInvest)} is the most the fund can invest`,
                    text: "Commitments less the lifetime fee, before other fund expenses and before any proceeds that are reinvested.",
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th className="num">Fee base</th>
                      <th className="num">Rate</th>
                      <th className="num">Fee</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.years.map((y) => (
                      <tr key={y.year}>
                        <td>{y.year}</td>
                        <td className="num">{money(y.base)}</td>
                        <td className="num">{pct(y.rate, 2)}</td>
                        <td className="num">{usd(y.fee)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this fee budget reviewed by a Zenith partner before you set your fund terms." />
          <IndicativeFine kind="advice">Invested capital is measured at the start of each year and falls in equal yearly steps. Fee offsets and waivers are left out.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A year-by-year schedule of the management fee a closed-end fund pays, and the total over its term."
        who="Fund managers setting terms for a first or next fund, and investors checking what a proposed fee costs over the life of a fund."
        notFor="Carried interest, which depends on returns. It is not built for open-ended funds that charge on net asset value."
      />

      <MethodBlock
        title="How the fee is worked out"
        how={
          <>
            <p>
              For each year of the investment period the fee is the rate times total commitments. After the period
              the calculator switches to the later rate and charges it on invested capital.
            </p>
            <p>
              Invested capital starts at the share of commitments you enter and falls by the same amount each year,
              reaching zero at the end of the term. The yearly fees are added up and compared with a flat fee on
              commitments.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Fee in the investment period = rate × commitments"}</span>
            <span className="f">{"Fee afterwards = later rate × invested capital at the start of the year"}</span>
            <span className="f">{"Lifetime fee = sum of the yearly fees"}</span>
            <span className="f">{"Left to invest = commitments − lifetime fee"}</span>
          </>
        }
        example={
          <>
            <p>
              A manager raises a US$100M fund with a ten-year term and a five-year investment period. The fee is 2% of
              commitments during the period: US$2.0M a year, US$10.0M over five years.
            </p>
            <p>
              At the end of year 5 the fund has US$80.0M invested. The fee drops to 1.5% of invested capital, which
              falls by US$16.0M a year as holdings are sold: US$80.0M, US$64.0M, US$48.0M, US$32.0M and US$16.0M.
            </p>
            <p>
              The fees for years 6 to 10 are US$1,200,000, US$960,000, US$720,000, US$480,000 and US$240,000, which is
              US$3.6M. The lifetime fee is US$13.6M. A flat 2% for ten years would be US$20.0M.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Sales do not arrive in equal yearly steps. A fund that sells late pays more on invested capital than
              this schedule shows, and one that sells early pays less. Extensions to the term add further years of
              fee.
            </p>
            <p>
              The calculator leaves out fee offsets for transaction or monitoring fees, fee waivers, a different fee
              for a first close, and other fund expenses such as audit, legal and administration.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Fund placement at Zenith" to="/investment-banking/fund-placement" linkLabel="How equity and fund placement works">
        <p>
          Zenith supports fund placement for GPs: financial preparation, investor materials, LP mapping, diligence
          coordination and process management.
        </p>
        <p className="t-mute">
          Family offices and institutional capital partners are approached according to mandate fit, with the scope
          and relevant permissions assessed for each transaction.
        </p>
        <p>
          <Link className="t-link" to="/nav-financing-check">
            Next: check whether your fund could support a NAV facility →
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
        title="Test your fund terms before you go to investors"
        body="Bring your draft terms and your budget for the management company. We will tell you how the fee compares with what the team costs to run."
      />
    </ToolPage>
  );
}
