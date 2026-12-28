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
import { creditEnhancement } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/credit-enhancement-calculator";
const SLUG = "credit-enhancement-calculator";
const NAME = "Credit Enhancement Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, creditEnhancement in toolMath.ts):
     required enhancement = expected loss x stress multiple
     excess spread credit = yearly excess spread x life in years x share given credit
     subordination = required enhancement − excess spread credit − reserve (not below 0)
     advance rate = 100% − subordination */

const FAQ: ToolFaq[] = [
  {
    question: "What is credit enhancement?",
    answer:
      "Protection that absorbs losses on a pool of loans before the senior funder loses money. It comes from subordination, which is the share of the pool the originator funds itself, from a cash reserve, and from excess spread.",
  },
  {
    question: "How is credit enhancement calculated?",
    answer:
      "One simple method multiplies the expected loss on the pool by a stress multiple, then deducts the reserve and the excess spread the funder gives credit for. With a 6% expected loss and a multiple of 3, the pool needs 18%. A 1% reserve and 3% of excess spread credit leave 14% as subordination.",
  },
  {
    question: "What is the link between credit enhancement and the advance rate?",
    answer:
      "The advance rate is 100% less the subordination. With 14% subordination the senior funder advances 86 cents for each dollar of eligible loans, and the originator funds the other 14 cents.",
  },
  {
    question: "What is excess spread?",
    answer:
      "The yield on the loans less funding cost, servicing fees and losses. It is earned over time and shrinks when losses rise, so a funder may give credit for only part of it, or none. In this calculator you set that share.",
  },
  {
    question: "Who sets the stress multiple?",
    answer:
      "The funder or, on a rated deal, the rating agency. Some funders set the advance rate directly and quote no multiple. Ask early, because each step in the multiple moves the subordination by the full expected loss. The multiple here is your own input.",
  },
];

export default function CreditEnhancementCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ pool: 50000000, lossPct: 6, multiple: 3, spreadPct: 4, life: 1.5, creditPct: 50, reservePct: 1 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = creditEnhancement(v);
  const problem =
    v.pool <= 0
      ? "Enter the eligible pool."
      : v.lossPct <= 0
        ? "Enter the expected loss on the pool."
        : v.multiple <= 0
          ? "Enter the stress multiple."
          : v.creditPct > 100
            ? "The credit for excess spread cannot be more than 100%."
            : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Credit Enhancement Calculator for Loan Pools | Zenith"
      description="Work out the credit enhancement a loan pool needs from expected loss and a stress multiple, net of excess spread and a reserve, and the advance rate that follows."
      eyebrow="Free tool / Asset-backed finance"
      h1="Credit enhancement calculator for originators"
      intro="Enter the pool, its expected loss, the funder's stress multiple, the excess spread and any reserve. The calculator returns the subordination you have to fund and the advance rate."
      answer="Credit enhancement is sized as a multiple of expected loss. A US$50.0M pool with a 6% expected loss and a stress multiple of 3 needs 18%. Excess spread of 4% a year over 1.5 years, given 50% credit, covers 3%, and a 1% reserve covers 1%. The originator funds the remaining 14%, US$7.0M, and the advance rate is 86%."
      meta={["7 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How much credit enhancement does my pool need?">
        <div className="t-fields">
          <NumField label="Eligible pool" prefix="US$" step={1000000} value={v.pool} onChange={set("pool")} note="Loans that meet the funder's criteria." />
          <NumField label="Expected lifetime loss" suffix="% of pool" step={0.5} value={v.lossPct} onChange={set("lossPct")} note="Net of recoveries, from your own vintage data." />
          <NumField label="Stress multiple" suffix="x" step={0.5} value={v.multiple} onChange={set("multiple")} note="Ask your funder. Enter your own figure to test." />
          <NumField label="Excess spread" suffix="% a year" step={0.5} value={v.spreadPct} onChange={set("spreadPct")} note="Yield less funding cost, servicing and losses." />
          <NumField label="Average life of the loans" suffix="years" step={0.25} value={v.life} onChange={set("life")} />
          <NumField label="Credit given to excess spread" suffix="%" step={5} value={v.creditPct} onChange={set("creditPct")} note="Enter 0 if the funder gives none." />
          <NumField label="Cash reserve" suffix="% of pool" step={0.25} value={v.reservePct} onChange={set("reservePct")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Subordination you fund</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.subordination)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {usd(r.junior)} of the {money(v.pool)} pool. The senior funder advances {pct(r.advance)}, which is {usd(r.senior)}. With the {pct(v.reservePct)} cash reserve, your own cash in is {pct(r.subordination + v.reservePct)}, {usd(r.junior + r.reserve)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `The pool needs ${pct(r.required)} of enhancement in total`,
                    text: `${pct(v.lossPct)} expected loss times a multiple of ${v.multiple}. The expected loss alone is ${usd(r.expectedLoss)}.`,
                  },
                  {
                    title: `Excess spread covers ${pct(r.spreadCredit)} and the reserve ${pct(v.reservePct)}`,
                    text: `${pct(v.spreadPct)} a year over ${v.life} years is ${pct(v.spreadPct * v.life)}, and the funder counts ${pct(v.creditPct, 0)} of it. The reserve is ${usd(r.reserve)} of cash.`,
                  },
                  {
                    title: `You fund ${Number(r.subordination.toFixed(1))} cents of each dollar you lend`,
                    text: `To write US$10.0M of new loans you need ${usd((10000000 * r.subordination) / 100)} of your own capital, plus the reserve.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Multiple</th>
                      <th className="num">Required</th>
                      <th className="num">You fund</th>
                      <th className="num">Advance rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.steps.map((s) => (
                      <tr key={s.multiple} className={s.multiple === r.multiple ? "is-on" : undefined}>
                        <td>{s.multiple}x</td>
                        <td className="num">{pct(s.required)}</td>
                        <td className="num">{pct(s.subordination)}</td>
                        <td className="num">{pct(s.advance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this structure reviewed by a Zenith partner before you go to funders." />
          <IndicativeFine kind="credit">A funder or rating agency sizes enhancement with its own cash flow model and its own multiple.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A first estimate of the subordination a senior funder will ask for on a pool of loans, and the advance rate that follows."
        who="Lending businesses and originators preparing for a warehouse facility or a first securitisation."
        notFor="Corporate borrowers, who should start with the borrowing base calculator. It does not replace a rating agency model or a funder's own sizing."
      />

      <MethodBlock
        title="How the enhancement is sized"
        how={
          <>
            <p>
              The calculator multiplies your expected lifetime loss by the stress multiple. That is the loss the
              structure has to absorb before the senior funder is touched.
            </p>
            <p>
              It then deducts what the funder counts from excess spread and the cash reserve. What remains is
              subordination, the share of the pool you fund yourself. The advance rate is the rest.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Required enhancement = expected loss × stress multiple"}</span>
            <span className="f">{"Excess spread credit = excess spread a year × average life × credit given"}</span>
            <span className="f">{"Subordination = required enhancement − excess spread credit − reserve"}</span>
            <span className="f">{"Advance rate = 100% − subordination"}</span>
          </>
        }
        example={
          <>
            <p>
              An originator has US$50.0M of eligible consumer loans with an expected lifetime loss of 6%. The funder
              applies a multiple of 3, so the structure needs 18% of protection.
            </p>
            <p>
              The loans earn 4% a year of excess spread and have an average life of 1.5 years, which is 6% over their
              life. The funder counts half, 3%. A cash reserve adds 1%.
            </p>
            <p>
              Subordination is 18% less 3% less 1%, which is 14%, or US$7.0M. The senior funder advances 86%,
              US$43.0M. At a multiple of 4 the originator would fund 20%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              A real sizing runs the pool's cash flows month by month under stressed defaults, recoveries and
              prepayments. It also applies concentration limits and triggers that this calculator ignores.
            </p>
            <p>
              The expected loss is multiplied by the stress multiple, so an error in it is multiplied too. A funder will derive it from your loan tape by
              vintage, and with a short history it may apply a more cautious figure than your own.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith structures warehouse and onward-lending facilities for lending businesses and runs the placement
          process across banks, private credit funds and development finance institutions.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/npl-portfolio-valuation-calculator">
            Next: value the loans that have already stopped paying →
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
        title="Find out what advance rate your loan book could support"
        body="Bring your loan tape and your loss data by vintage. We will tell you how a funder is likely to size the enhancement and which funders fit."
      />
    </ToolPage>
  );
}
