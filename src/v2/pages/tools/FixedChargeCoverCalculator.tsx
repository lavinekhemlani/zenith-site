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
import { fixedChargeCover } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/fixed-charge-coverage-ratio-calculator";
const SLUG = "fixed-charge-coverage-ratio-calculator";
const NAME = "Fixed Charge Cover Calculator";

/* Figures: user input only. No outside figure is used; the minimum cover is the visitor's own lender's.
   Maths (all in the browser, fixedChargeCover in toolMath.ts):
     cash for fixed charges = EBITDA + rent − capital spending paid in cash − cash taxes − dividends
     fixed charges = interest + scheduled principal + rent
     fixed charge cover = cash for fixed charges / fixed charges */

const FAQ: ToolFaq[] = [
  {
    question: "What is the fixed charge coverage ratio?",
    answer:
      "It is the cash a business earns in a year, after capital spending, tax and dividends, divided by the charges it must pay whatever happens: interest, scheduled principal and rent. A ratio of 1.33x means US$1.33 of cash for every US$1.00 of fixed charges.",
  },
  {
    question: "How do you calculate fixed charge cover?",
    answer:
      "Add rent back to EBITDA, then subtract capital spending paid in cash, cash taxes and dividends. Divide by interest plus scheduled principal plus rent. With US$2.4M on top and US$1.8M of fixed charges, cover is 1.33x.",
  },
  {
    question: "How is it different from repayment cover?",
    answer:
      "Repayment cover counts interest and principal only. Fixed charge cover also counts rent, and in many agreements dividends and all cash capital spending. For a business with large leases it is usually the lower figure. Lenders also call it FCCR; repayment cover is the debt service coverage ratio.",
  },
  {
    question: "Why is rent added to both sides?",
    answer:
      "EBITDA is reported after rent has been paid. Adding rent back to the top and counting it as a charge on the bottom shows how well earnings before rent cover rent and loan payments together. Some agreements leave rent out of both.",
  },
  {
    question: "Do dividends count as a fixed charge?",
    answer:
      "It depends on the agreement. Some asset-based facilities deduct dividends and owner distributions from the cash on top. Others leave them out and restrict them separately. Enter 0 for dividends if your agreement leaves them out.",
  },
];

export default function FixedChargeCoverCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ ebitda: 3000000, rent: 400000, capex: 500000, tax: 300000, dividends: 200000, interest: 600000, principal: 800000, min: 1.2 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = fixedChargeCover(v);
  const problem =
    r.charges <= 0
      ? "Enter the interest, principal and rent due over the next 12 months."
      : r.cash <= 0
        ? "After capital spending, tax and dividends there is no cash left for fixed charges, so cover is below zero."
        : v.min <= 0
          ? "Enter the minimum cover your lender asks for."
          : null;
  const below = r.cover < v.min;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Fixed Charge Coverage Ratio Calculator (FCCR) | Zenith"
      description="Work out fixed charge cover from EBITDA, rent, capital spending, tax, dividends, interest and principal, and see your room above a covenant minimum."
      eyebrow="Free tool / Credit"
      h1="Fixed charge cover calculator for borrowers"
      intro="Enter EBITDA, the cash that leaves before lenders are paid, and the fixed charges due in the next 12 months. The calculator returns your fixed charge cover and the room above your lender's minimum."
      answer="Fixed charge cover is EBITDA plus rent, less cash capital spending, taxes and dividends, divided by interest, scheduled principal and rent. A business with US$3.0M of EBITDA, US$400K of rent, US$500K of capital spending, US$300K of tax and US$200K of dividends has US$2.4M of cash on that measure. Against US$1.8M of fixed charges, cover is 1.33x. Against a minimum of 1.20x, EBITDA can fall US$240K before the covenant is breached."
      meta={["8 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is your fixed charge coverage ratio?">
        <div className="t-fields">
          <NumField label="EBITDA, last 12 months" prefix="US$" step={10000} value={v.ebitda} onChange={set("ebitda")} note="As reported, after rent." />
          <NumField label="Rent and operating leases" prefix="US$" step={10000} value={v.rent} onChange={set("rent")} note="Enter 0 if your agreement leaves rent out." />
          <NumField label="Capital spending paid in cash" prefix="US$" step={10000} value={v.capex} onChange={set("capex")} note="Leave out anything funded by a loan or lease." />
          <NumField label="Cash taxes paid" prefix="US$" step={10000} value={v.tax} onChange={set("tax")} />
          <NumField label="Dividends and distributions" prefix="US$" step={10000} value={v.dividends} onChange={set("dividends")} />
          <NumField label="Interest, next 12 months" prefix="US$" step={10000} value={v.interest} onChange={set("interest")} />
          <NumField label="Scheduled principal, next 12 months" prefix="US$" step={10000} value={v.principal} onChange={set("principal")} />
          <NumField label="Lender's minimum cover" suffix="x" step={0.05} value={v.min} onChange={set("min")} note="From your term sheet or facility agreement." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Fixed charge cover</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{times(r.cover)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {money(r.cash)} of cash against {money(r.charges)} of fixed charges.{" "}
                {below ? `That is below your lender's minimum of ${times(v.min)}.` : `That is above your lender's minimum of ${times(v.min)}.`}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: below
                      ? `EBITDA is ${money(-r.ebitdaFall)} short of the minimum`
                      : `EBITDA can fall ${money(r.ebitdaFall)}, or ${pct(r.fallPct)}, before you reach the minimum`,
                    text: `At ${times(v.min)}, ${money(r.charges)} of fixed charges needs ${money(r.cashAtMin)} of cash. You have ${money(r.cash)}.`,
                  },
                  {
                    title: r.room >= 0 ? `Room for ${money(r.room)} more in yearly fixed charges` : `Fixed charges are ${money(-r.room)} a year above what the minimum allows`,
                    text: `The largest fixed charges your cash carries at ${times(v.min)} are ${money(r.maxCharges)}. A new loan, a new lease and a rent increase all use the same room.`,
                  },
                  ...(v.dividends > 0
                    ? [
                        {
                          title: `Before dividends, cover is ${times(r.coverBeforeDividends)}`,
                          text: `The ${money(v.dividends)} paid to owners is the gap between ${times(r.coverBeforeDividends)} and ${times(r.cover)}. Dividends are the line owners can change fastest.`,
                        },
                      ]
                    : []),
                ]}
              />
            </>
          )}
          <BookStep
            slug={SLUG}
            line={
              problem || below
                ? "Cover is under the minimum. Talk through the options with a Zenith partner before your lender tests it."
                : "Get this fixed charge cover reviewed by a Zenith partner before a lender tests it."
            }
          />
          <IndicativeFine>Your facility agreement's definition of fixed charges may differ from the one used here.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A check of how many times the cash a business keeps, after capital spending, tax and dividends, covers its interest, principal and rent."
        who="CFOs and owners with an asset-based facility or a leveraged loan that carries this covenant, and anyone with large leases who is about to borrow."
        notFor="Businesses whose facility tests repayment cover or interest cover only. Use those calculators. Also property investors, whose lenders test net operating income."
      />

      <MethodBlock
        title="How fixed charge cover is worked out"
        how={
          <>
            <p>
              The calculator starts from EBITDA as you report it, which is after rent. It adds rent back, then takes off
              the capital spending you paid in cash, cash taxes, and dividends or distributions to owners.
            </p>
            <p>
              It divides what is left by interest, scheduled principal and rent for the next 12 months. Then it works
              back from your lender's minimum to the fall in EBITDA you can absorb and the extra fixed charges the
              business could carry.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Cash for fixed charges = EBITDA + rent − cash capital spending − cash taxes − dividends"}</span>
            <span className="f">{"Fixed charges = interest + scheduled principal + rent"}</span>
            <span className="f">{"Fixed charge cover = cash for fixed charges ÷ fixed charges"}</span>
            <span className="f">{"Largest fixed charges = cash for fixed charges ÷ minimum cover"}</span>
          </>
        }
        example={
          <>
            <p>
              A distributor reports US$3.0M of EBITDA after paying US$400K of rent. It spends US$500K on equipment from
              its own cash, pays US$300K of tax and US$200K to its owners. Cash for fixed charges is US$2.4M.
            </p>
            <p>
              Interest of US$600K, principal of US$800K and the rent make US$1.8M of fixed charges, so cover is 1.33x.
              The lender's minimum is 1.20x, which needs US$2.16M. EBITDA can fall US$240K, or 8.0%. At 1.20x the
              business could carry US$2.0M of fixed charges, US$200K more than now.
            </p>
          </>
        }
        limits={
          <>
            <p>
              There is no single definition. Agreements differ on rent, on whether all capital spending or only the
              unfinanced part is deducted, on dividends, and on which add-backs EBITDA may include. Test a real covenant
              on the wording in your own agreement.
            </p>
            <p>
              Some asset-based facilities test this covenant only when unused availability falls below a trigger. The
              calculator works the ratio out as if it were tested today.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges credit facilities and runs the lender process for founders, sponsors and owners. We compare
          each lender's covenant definitions line by line, because the same business can pass one lender's fixed charge
          test and fail another's.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/borrowing-base-calculator">
            Next: work out your borrowing base →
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
        title="Have the covenant set where you can live with it"
        body="Bring your numbers and the term sheet. We will tell you where the definition helps you and where it does not."
      />
    </ToolPage>
  );
}
