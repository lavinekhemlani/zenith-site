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
import { ventureCredit } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/venture-debt-calculator";
const SLUG = "venture-debt-calculator";
const NAME = "Venture Credit Calculator";

/* Figures: user input only. No outside figure is used; the size is the share of the last round the visitor enters.
   Maths (all in the browser, ventureCredit in toolMath.ts):
     loan = last equity round x share of the round
     interest-only payment = loan x rate / 12; then equal payments over the months left
     runway = months until cash is gone, with burn flat, before and after the loan and its payments
     warrant cover = loan x cover %, the value of shares the lender may buy at the last round price
     value of the warrants at exit = warrant cover x (exit price as a multiple of the last round price − 1) */

const FAQ: ToolFaq[] = [
  {
    question: "What is venture credit?",
    answer:
      "It is a term loan to a company that has raised equity from investors and is not yet profitable. The lender relies on the investors' backing and the cash raised, and takes interest plus warrants. Most of the market calls it venture debt.",
  },
  {
    question: "How much venture credit can a startup raise?",
    answer:
      "Lenders size it against the last equity round and the cash in the bank, and each lender has its own rule. This calculator does not assume one. Enter the share of your last round a lender has indicated, and it returns the loan, the payments and the runway it adds.",
  },
  {
    question: "What is warrant cover?",
    answer:
      "Warrant cover gives the lender the right to buy shares at a set price, usually the last round's. It is quoted as a percentage of the loan. A 10% cover on a US$3.0M loan is the right to buy US$300,000 of shares.",
  },
  {
    question: "What do the warrants cost the founders?",
    answer:
      "Nothing in cash today. The cost comes at exit, when the lender buys shares below their value. If the share price has tripled, US$300,000 of warrants are worth US$900,000 and the lender keeps the US$600,000 difference. That sum comes out of the other shareholders' proceeds.",
  },
  {
    question: "How much runway does a venture loan add?",
    answer:
      "Less than the loan divided by burn, because the loan's own payments add to cash going out. In the example a US$3.0M loan against US$400K of monthly burn looks like 7.5 months. After interest and principal it adds 5.7.",
  },
];

export default function VentureCreditCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({
    lastRound: 10000000,
    sharePct: 30,
    valuation: 50000000,
    cash: 4000000,
    burn: 400000,
    rate: 12,
    months: 48,
    ioMonths: 12,
    warrantPct: 10,
    exitMultiple: 3,
  });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = ventureCredit(v);
  const problem =
    r.loan <= 0
      ? "Enter the size of your last equity round and the share of it a lender has indicated."
      : v.months <= 0
        ? "Enter the term of the loan in months."
        : v.burn <= 0
          ? "Enter your net monthly burn. If the company is not burning cash, use the loan repayment calculator."
          : null;
  const fin = Number.isFinite(r.runwayAfter);
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Venture Credit Calculator: Loan Size, Payments, Warrants | Zenith"
      description="Work out a venture loan from your last round: size, interest-only and amortising payments, the runway it adds and what the warrants are worth."
      eyebrow="Free tool / Credit"
      h1="Venture credit calculator for funded startups"
      intro="Enter your last round, the share of it a lender has indicated, your cash and burn, and the loan terms. The calculator returns the loan size, the payments, the runway added and the cost with warrants."
      answer="A venture loan is sized against the last equity round and costs interest plus warrants. At 30% of a US$10M round, a US$3.0M loan at 12% over 48 months with 12 interest-only costs US$947,145 of interest. It moves runway from 10.0 to 15.7 months. Warrant cover of 10% is the right to buy US$300,000 of shares."
      meta={["10 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What does a venture loan cost?">
        <div className="t-fields">
          <NumField label="Last equity round" prefix="US$" step={500000} value={v.lastRound} onChange={set("lastRound")} />
          <NumField label="Loan as a share of that round" suffix="%" step={5} value={v.sharePct} onChange={set("sharePct")} note="The figure a lender has indicated to you." />
          <NumField label="Valuation after the round" prefix="US$" step={1000000} value={v.valuation} onChange={set("valuation")} note="Post-money. Enter 0 to skip the ownership figure." />
          <NumField label="Cash in the bank" prefix="US$" step={100000} value={v.cash} onChange={set("cash")} />
          <NumField label="Net burn, per month" prefix="US$" step={10000} value={v.burn} onChange={set("burn")} />
          <NumField label="Interest rate" suffix="%" step={0.25} value={v.rate} onChange={set("rate")} />
          <NumField label="Term" suffix="months" step={6} value={v.months} onChange={set("months")} />
          <NumField label="Interest-only period" suffix="months" step={3} value={v.ioMonths} onChange={set("ioMonths")} />
          <NumField label="Warrant cover" suffix="% of loan" step={1} value={v.warrantPct} onChange={set("warrantPct")} />
          <NumField label="Share price at exit" suffix="x last round" step={0.5} value={v.exitMultiple} onChange={set("exitMultiple")} note="Your own assumption, to value the warrants." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Loan size from your inputs</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{money(r.loan)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {pct(v.sharePct, 0)} of a {money(v.lastRound)} round, at {pct(v.rate, 2)} over {v.months} months.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title:
                      r.io > 0 && r.amortMonths > 0
                        ? `Payments: ${usd(r.ioPayment)} a month, then ${usd(r.amortPayment)}`
                        : r.amortMonths > 0
                          ? `Payments: ${usd(r.amortPayment)} a month`
                          : `Payments: ${usd(r.ioPayment)} a month, then ${money(r.loan)} at the end`,
                    text:
                      r.io > 0 && r.amortMonths > 0
                        ? `Interest only for ${r.io} months, then ${r.amortMonths} equal payments of interest and principal.`
                        : r.amortMonths > 0
                          ? `${r.amortMonths} equal payments of interest and principal.`
                          : "Interest only for the whole term, with the loan repaid in one sum on the last day.",
                  },
                  {
                    title: fin
                      ? `Runway moves from ${r.runwayBefore.toFixed(1)} to ${r.runwayAfter.toFixed(1)} months`
                      : `Runway moves from ${r.runwayBefore.toFixed(1)} months to more than 20 years`,
                    text: fin
                      ? `The loan adds ${r.runwayAdded.toFixed(1)} months after its own payments, with burn flat at ${money(v.burn)} a month. Without those payments it would add ${(r.loan / v.burn).toFixed(1)}.`
                      : "Check the burn figure.",
                  },
                  {
                    title: `Interest over the term: ${usd(r.totalInterest)}`,
                    text: `${pct((r.totalInterest / r.loan) * 100, 1)} of the loan, paid in cash over ${v.months} months.`,
                  },
                  ...(v.warrantPct > 0
                    ? [
                        {
                          title: `Warrants: the right to buy ${money(r.warrantShares)} of shares`,
                          text: `${pct(v.warrantPct, 0)} cover on the loan, at the last round price${v.valuation > 0 ? `. That is ${pct(r.warrantOwnershipPct, 2)} of the company at a ${money(v.valuation)} valuation` : ""}. If the share price reaches ${v.exitMultiple.toFixed(1)}x, the warrants are worth ${money(r.warrantGain)} more than the lender pays for them, which takes the total cost to ${money(r.totalCost)}.`,
                        },
                      ]
                    : []),
                ]}
              />
            </>
          )}
          <BookStep slug={SLUG} line="Get this venture loan reviewed by a Zenith partner before you sign a term sheet." />
          <IndicativeFine>The size is the share of your last round that you enter. A lender will set its own.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The payments, the runway and the full cost of a venture loan, with the warrants valued at an exit price you choose."
        who="Founders and CFOs of companies that have raised an institutional equity round and are weighing a loan beside it or between rounds."
        notFor="Companies that have not raised an equity round, since the loan is sized against one. Also profitable companies. Lenders size those on cash flow, so the repayment cover calculator fits better."
      />

      <MethodBlock
        title="How the venture loan is worked out"
        how={
          <>
            <p>
              The calculator takes the share of your last round that you enter as the loan size. It charges interest
              only for the first period, then spreads principal and interest evenly over the months left.
            </p>
            <p>
              For runway, it adds the loan to your cash and counts the months until cash is gone, with burn flat and
              the loan payments on top. It values the warrants as the gain a lender makes buying shares at the last
              round price and selling at your exit price.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Loan = last round × share of the round"}</span>
            <span className="f">{"Interest-only payment = loan × rate ÷ 12"}</span>
            <span className="f">{"Warrant cover = loan × cover %"}</span>
            <span className="f">{"Warrant value at exit = warrant cover × (exit price ÷ last round price − 1)"}</span>
          </>
        }
        example={
          <>
            <p>
              A company raised US$10M at a US$50M valuation and a lender indicates 30% of the round, US$3.0M, at 12%
              over 48 months. For 12 months it pays US$30,000 of interest a month. Then 36 payments of US$99,643 clear
              the loan. Interest totals US$947,145.
            </p>
            <p>
              With US$4.0M of cash and US$400K of monthly burn, runway is 10.0 months. With the loan it is 15.7. Warrant
              cover of 10% lets the lender buy US$300K of shares, 0.60% of the company. At three times the last round
              price those shares are worth US$900K, a US$600K gain, and the total cost is US$1.55M.
            </p>
          </>
        }
        limits={
          <>
            <p>
              A venture loan can carry an end-of-term fee, a facility fee and covenants on cash or on raising the next
              round. None is modelled here. Add any fees to the interest by hand.
            </p>
            <p>
              Burn is held flat and the warrant value rests on one exit price you choose. If the company is sold below
              the last round price, the warrants are worth nothing and the loan is repaid ahead of every shareholder.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith runs the lender process for funded companies: the lender pack, a shortlist of venture lenders, banks
          and private credit funds, one timeline, and a comparison of term sheets on cost, warrants and covenants.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/cash-runway-calculator">
            Next: work out when to start raising →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="No outside figures are used. Every number on this page is one you enter, including the share of your last round and the exit price, and the formulas are set out under Method."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Compare venture lenders on the same terms"
        body="Bring your last round documents, cash and burn. We will tell you what size and terms to expect and which lenders to approach."
      />
    </ToolPage>
  );
}
