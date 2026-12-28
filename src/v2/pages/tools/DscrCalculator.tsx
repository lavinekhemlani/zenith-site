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
import { loanFromBudget, repaymentCover } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/dscr-calculator";
const SLUG = "dscr-calculator";
const NAME = "Repayment Cover Calculator";

/* Figures: user input only. No outside figure is used on this page; the minimum cover is the visitor's own lender's.
   Maths (all in the browser):
     cash flow available for repayments = EBITDA - cash taxes - capital spending not funded by a loan
     repayment cover (DSCR) = cash flow available / (interest + scheduled principal), over the same 12 months
     largest repayments at the minimum = cash flow available / minimum cover
     loan the spare room supports = present value of that room paid monthly at the rate and term entered */

const FAQ: ToolFaq[] = [
  {
    question: "What is repayment cover (DSCR)?",
    answer:
      "Repayment cover is the cash a business has available for its lenders in a year, divided by the interest and principal due in that year. Lenders shorten the name of the ratio to DSCR. A cover of 1.50x means US$1.50 of cash for every US$1.00 of repayments.",
  },
  {
    question: "How do you calculate repayment cover?",
    answer:
      "Take EBITDA for the last 12 months, subtract cash taxes and capital spending you paid for yourself, and divide by the interest plus scheduled principal due in the next 12 months. With US$1.5M of cash flow and US$1.0M of repayments, cover is 1.50x.",
  },
  {
    question: "What repayment cover do lenders ask for?",
    answer:
      "It depends on the lender, the sector and how steady the cash flow is, and each facility agreement sets its own minimum. This calculator does not assume one. Enter the minimum from your term sheet or facility agreement and it shows your room above it.",
  },
  {
    question: "What happens if cover falls below 1.00x?",
    answer:
      "Below 1.00x the business is not generating enough cash to meet its repayments and is paying them from cash reserves, new borrowing or fresh equity. A minimum set above 1.00x is breached before that point.",
  },
  {
    question: "Does EBITDA or net profit go on top?",
    answer:
      "Lenders differ. Many start from EBITDA and deduct cash taxes and unfinanced capital spending, which is what this calculator does. Others use net operating income or net profit plus non-cash charges. Use the definition in your own facility agreement when you test a covenant.",
  },
];

export default function DscrCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ ebitda: 2000000, tax: 300000, capex: 200000, interest: 400000, principal: 600000, min: 1.25, rate: 9, years: 5 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };

  const { cash, service, cover, maxService, room, fallPct: fall } = repaymentCover(v);
  const problem =
    service <= 0
      ? "Enter the interest and principal due over the next 12 months."
      : cash <= 0
        ? "After taxes and capital spending there is no cash flow left for repayments, so cover is below zero. A lender will look at assets, not cash flow."
        : v.min <= 0
          ? "Enter the minimum cover your lender asks for."
          : null;
  const newLoan = room > 0 ? loanFromBudget(room, v.rate, v.years) : 0;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="DSCR Calculator: Repayment Cover for Business Loans | Zenith"
      description="Work out repayment cover (DSCR) from EBITDA, taxes, capital spending and loan repayments. See your room above a lender's minimum. Indicative only."
      eyebrow="Free tool / Credit"
      h1="Repayment cover calculator for business borrowers"
      intro="Enter cash flow and the repayments due in the next 12 months. The calculator returns your repayment cover, how far cash flow can fall before you reach your lender's minimum, and the extra loan the spare room would support."
      answer="Repayment cover is cash flow available for lenders divided by the interest and principal due over the next 12 months. Lenders call it the debt service coverage ratio, or DSCR. A business with US$1.5M of cash flow after taxes and capital spending and US$1.0M of repayments has cover of 1.50x."
      meta={["8 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is your repayment cover?">
        <div className="t-fields">
          <NumField label="EBITDA, last 12 months" prefix="US$" step={10000} value={v.ebitda} onChange={set("ebitda")} />
          <NumField label="Cash taxes paid" prefix="US$" step={10000} value={v.tax} onChange={set("tax")} />
          <NumField label="Capital spending you paid for" prefix="US$" step={10000} value={v.capex} onChange={set("capex")} note="Leave out anything funded by a loan or lease." />
          <NumField label="Interest, next 12 months" prefix="US$" step={10000} value={v.interest} onChange={set("interest")} />
          <NumField label="Principal, next 12 months" prefix="US$" step={10000} value={v.principal} onChange={set("principal")} />
          <NumField label="Lender's minimum cover" suffix="x" step={0.05} value={v.min} onChange={set("min")} note="From your term sheet or facility agreement." />
          <NumField label="Rate on a new loan" suffix="%" step={0.25} value={v.rate} onChange={set("rate")} />
          <NumField label="Term of a new loan" suffix="years" step={1} value={v.years} onChange={set("years")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Repayment cover</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{times(cover)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {money(cash)} of cash flow against {money(service)} of repayments.{" "}
                {cover >= v.min
                  ? `That is above your lender's minimum of ${times(v.min)}.`
                  : `That is below your lender's minimum of ${times(v.min)}.`}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: cover >= v.min ? `Cash flow can fall ${pct(fall)} before you reach the minimum` : `Cash flow is ${pct(-fall)} short of the minimum`,
                    text: `At ${times(v.min)} cover, ${money(service)} of repayments needs ${money(service * v.min)} of cash flow. You have ${money(cash)}.`,
                  },
                  {
                    title: room >= 0 ? `Room for ${money(room)} more in yearly repayments` : `Repayments are ${money(-room)} a year above what the minimum allows`,
                    text: `The largest yearly repayments your cash flow carries at ${times(v.min)} are ${money(maxService)}.`,
                  },
                  {
                    title: room > 0 ? `That room supports a new loan of about ${money(newLoan)}` : "No room for a new loan at this minimum",
                    text:
                      room > 0
                        ? `A loan repaid in equal monthly payments over ${v.years} years at ${pct(v.rate, 2)}, with yearly payments of ${money(room)}. Taking all of it leaves no room above the minimum.`
                        : "Cover has to rise above the minimum before a lender will add repayments.",
                  },
                ]}
              />
            </>
          )}
          <BookStep
            slug={SLUG}
            line={
              problem || cover < v.min
                ? "Cover is under the minimum. Talk through the options with a Zenith partner before your lender tests it."
                : "Get this cover reviewed by a Zenith partner before a lender tests it."
            }
          />
          <IndicativeFine>Your lender's definition of cash flow and repayments may differ from the one used here.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A check of how many times your yearly cash flow covers the interest and principal you owe, and how much room sits above your lender's minimum."
        who="Owners and CFOs who are about to borrow, are testing a covenant, or want to know how much more repayment the business can carry."
        notFor="Property investors testing one rental building. Lenders test those on net operating income, which this calculator does not use. Also businesses with no cash flow after tax."
      />

      <MethodBlock
        title="How repayment cover is worked out"
        how={
          <>
            <p>
              The calculator starts from EBITDA for the last 12 months and takes off cash taxes and the capital spending
              you paid for yourself. What is left is the cash flow available for lenders.
            </p>
            <p>
              It divides that by the interest and scheduled principal due in the next 12 months. Then it works backwards
              from your lender's minimum to the largest repayments you could carry, and turns the spare room into a loan
              amount at the rate and term you enter.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Cash flow available = EBITDA − cash taxes − capital spending you paid for"}</span>
            <span className="f">{"Repayment cover = cash flow available ÷ (interest + scheduled principal)"}</span>
            <span className="f">{"Largest repayments = cash flow available ÷ minimum cover"}</span>
            <span className="f">{"New loan = monthly room × (1 − (1 + monthly rate)^−months) ÷ monthly rate"}</span>
          </>
        }
        example={
          <>
            <p>
              A company has US$2.0M of EBITDA, pays US$300K of tax and US$200K of capital spending. Cash flow available
              is US$1.5M. Interest of US$400K and principal of US$600K make US$1.0M of repayments. Cover is 1.50x.
            </p>
            <p>
              Its lender asks for 1.25x. Cash flow can fall 16.7%, to US$1.25M, before the minimum is reached. At 1.25x
              the business can carry US$1.2M of repayments, US$200K more than today. Over 5 years at 9%, US$200K a year
              supports a new loan of about US$803K.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Facility agreements define cash flow in different ways. Some add back one-off costs, some deduct all
              capital spending, some deduct dividends. Test a real covenant on the definition in your own agreement.
            </p>
            <p>
              The calculator uses one year. A lender also looks at how cover moves across a forecast and in a downside
              case. A loan with a large final payment can show strong cover until the year it falls due. The calculator
              sets last year's cash flow against next year's repayments. Your agreement may test both over the same
              period.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges credit facilities and runs the lender process for founders, sponsors and owners: the lender
          pack, a shortlist across banks, asset-based lenders, private credit funds and family offices, one timeline,
          and a line-by-line comparison of term sheets.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/covenant-headroom-calculator">
            Next: check your covenant headroom →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="No outside figures are used. Every number on this page is one you enter, and the formulas are set out under Method. The minimum cover is your own lender's."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Take your cover to the right lenders"
        body="Bring your numbers and the use of funds. We will tell you which kinds of lender fit your cover."
      />
    </ToolPage>
  );
}
