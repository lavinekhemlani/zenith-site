import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AboutCards,
  BarChart,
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
import { adjustedEbitda } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/ebitda-calculator";
const SLUG = "ebitda-calculator";
const NAME = "Adjusted EBITDA Calculator";

/* Figures: user input only. No outside figure is used; the leverage multiple is the visitor's own lender's.
   Maths (all in the browser, adjustedEbitda in toolMath.ts):
     EBITDA = net profit + interest + tax + depreciation + amortisation
     adjusted EBITDA = EBITDA + one-off costs + owner costs above a market rate − one-off gains
     share that is add-backs = add-backs / adjusted EBITDA
     borrowing capacity resting on add-backs = add-backs x the lender's leverage multiple */

const FAQ: ToolFaq[] = [
  {
    question: "How do you calculate EBITDA?",
    answer:
      "Start from net profit and add back interest, tax, depreciation and amortisation. A business with US$1.2M of net profit, US$400K of interest, US$300K of tax, US$500K of depreciation and US$100K of amortisation has EBITDA of US$2.5M.",
  },
  {
    question: "What is adjusted EBITDA?",
    answer:
      "Adjusted EBITDA removes items that will not recur, so the figure shows what the business earns in a normal year. One-off costs are added back, one-off gains are taken out, and owner pay above a market salary is added back when a new owner would not pay it.",
  },
  {
    question: "Which add-backs will a lender accept?",
    answer:
      "The ones you can prove and that will not come back. A lender wants an invoice, a contract or a payroll record for each item, and a reason it is over. Costs that recur every year under a different label, and savings that have not yet happened, are the ones lenders remove or cap.",
  },
  {
    question: "Why does the share of add-backs matter?",
    answer:
      "A lender sizes the loan as a multiple of EBITDA, so every dollar added back raises what you can borrow. When add-backs are a fifth of adjusted EBITDA, a fifth of the loan rests on adjustments no auditor has signed off, and the lender will test each one.",
  },
  {
    question: "Is EBITDA the same as cash flow?",
    answer:
      "No. EBITDA leaves out tax, capital spending, interest, principal and the cash that growth ties up in receivables and inventory. Lenders use EBITDA to size a loan and cash flow to test whether it can be repaid.",
  },
];

export default function EbitdaCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({
    netProfit: 1200000,
    interest: 400000,
    tax: 300000,
    depreciation: 500000,
    amortisation: 100000,
    oneOffCosts: 350000,
    ownerCosts: 250000,
    oneOffGains: 100000,
    multiple: 3,
  });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = adjustedEbitda(v);
  const problem = r.adjusted <= 0 ? "Adjusted EBITDA is zero or negative on these figures. A lender will look at assets and cash runway." : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Adjusted EBITDA Calculator with Add-Backs | Zenith"
      description="Work out EBITDA from net profit, add one-off and owner costs to get adjusted EBITDA, and see how much of your borrowing capacity rests on the add-backs."
      eyebrow="Free tool / Office of the CFO"
      h1="Adjusted EBITDA calculator for owners and CFOs"
      intro="Enter net profit, the four items that turn it into EBITDA, and your add-backs. The calculator returns EBITDA, adjusted EBITDA, the share that is add-backs, and the borrowing capacity that depends on a lender accepting them."
      answer="EBITDA is net profit plus interest, tax, depreciation and amortisation. Adjusted EBITDA then adds back one-off costs and takes out one-off gains. A business with US$2.5M of EBITDA, US$600K of add-backs and a US$100K one-off gain has adjusted EBITDA of US$3.0M, of which 20% is add-backs a lender will test."
      meta={["9 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is your adjusted EBITDA?">
        <div className="t-fields">
          <NumField label="Net profit, last 12 months" prefix="US$" step={10000} value={v.netProfit} onChange={set("netProfit")} min={-1e12} note="After tax. A loss goes in as a negative." />
          <NumField label="Interest expense" prefix="US$" step={10000} value={v.interest} onChange={set("interest")} />
          <NumField label="Tax on profit" prefix="US$" step={10000} value={v.tax} onChange={set("tax")} />
          <NumField label="Depreciation" prefix="US$" step={10000} value={v.depreciation} onChange={set("depreciation")} />
          <NumField label="Amortisation" prefix="US$" step={10000} value={v.amortisation} onChange={set("amortisation")} />
          <NumField label="One-off costs to add back" prefix="US$" step={10000} value={v.oneOffCosts} onChange={set("oneOffCosts")} note="A lawsuit, a relocation, a restructuring." />
          <NumField label="Owner costs above a market rate" prefix="US$" step={10000} value={v.ownerCosts} onChange={set("ownerCosts")} note="Pay and personal costs a new owner would not carry." />
          <NumField label="One-off gains to take out" prefix="US$" step={10000} value={v.oneOffGains} onChange={set("oneOffGains")} note="An asset sale, a grant, an insurance payout." />
          <NumField label="Lender's leverage multiple" suffix="x" step={0.25} value={v.multiple} onChange={set("multiple")} note="From your term sheet. Enter 0 to skip." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Adjusted EBITDA</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{money(r.adjusted)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                EBITDA of {money(r.ebitda)}, plus {money(r.addBacks)} of add-backs, less {money(v.oneOffGains)} of one-off gains.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `EBITDA before adjustments: ${money(r.ebitda)}`,
                    text: `Net profit of ${money(v.netProfit)} plus ${money(v.interest)} of interest, ${money(v.tax)} of tax, ${money(v.depreciation)} of depreciation and ${money(v.amortisation)} of amortisation.`,
                  },
                  {
                    title: `Add-backs are ${pct(r.addBackSharePct)} of adjusted EBITDA`,
                    text: "The larger this share, the more of the figure a lender has to take on trust. Each add-back needs an invoice, a contract or a payroll record behind it.",
                  },
                  ...(v.multiple > 0
                    ? [
                        {
                          title: `${money(r.capacityOnAddBacks)} of borrowing capacity rests on the add-backs`,
                          text: `At ${times(v.multiple)}, adjusted EBITDA supports ${money(r.capacity)} of borrowings. If a lender accepts none of the add-backs, the figure is ${money(r.capacityWithout)}.`,
                        },
                      ]
                    : []),
                ]}
              />
              <div style={{ maxWidth: 440 }}>
                <BarChart
                  title="EBITDA as reported, with no add-backs accepted, and fully adjusted."
                  format={(n) => money(n)}
                  rows={[
                    { label: "EBITDA as reported", value: r.ebitda },
                    { label: "One-off gains out, no add-backs accepted", value: r.withoutAddBacks },
                    { label: "Adjusted EBITDA", value: r.adjusted, highlight: true },
                  ]}
                />
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this adjusted EBITDA reviewed by a Zenith partner before a lender tests each add-back." />
          <IndicativeFine>A lender or buyer will set its own definition of adjusted EBITDA.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="EBITDA built up from net profit, then adjusted for one-off items and owner costs, with the share of the result that a lender will want proof for."
        who="Owners and CFOs preparing a lender pack or a sale, who need to know how much of their headline earnings depends on adjustments."
        notFor="Anyone who needs a signed-off figure. A lender or buyer may commission its own quality of earnings work. Also banks and insurers, where interest is an operating cost and EBITDA is not used."
      />

      <MethodBlock
        title="How adjusted EBITDA is worked out"
        how={
          <>
            <p>
              The calculator adds interest, tax, depreciation and amortisation back to net profit. That gives EBITDA as
              the accounts would show it.
            </p>
            <p>
              It then adds the one-off costs and the owner costs you enter and takes out one-off gains. Last, it
              multiplies the add-backs by the leverage multiple from your term sheet to show how much of the loan
              depends on them.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"EBITDA = net profit + interest + tax + depreciation + amortisation"}</span>
            <span className="f">{"Adjusted EBITDA = EBITDA + one-off costs + owner costs − one-off gains"}</span>
            <span className="f">{"Add-back share = (one-off costs + owner costs) ÷ adjusted EBITDA"}</span>
            <span className="f">{"Capacity resting on add-backs = add-backs × leverage multiple"}</span>
          </>
        }
        example={
          <>
            <p>
              A company made US$1.2M of net profit after US$400K of interest, US$300K of tax, US$500K of depreciation
              and US$100K of amortisation. EBITDA is US$2.5M.
            </p>
            <p>
              It spent US$350K settling a dispute, and the owner draws US$250K more than a hired manager would cost. It
              also booked a US$100K gain on selling a vehicle fleet. Adjusted EBITDA is US$3.0M, and the US$600K of
              add-backs are 20.0% of it. At 3.00x that is US$9.0M of borrowings, of which US$1.8M rests on the add-backs.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The calculator takes your add-backs as given. It cannot tell a true one-off from a cost that recurs every
              year. That judgement is the core of a quality of earnings review.
            </p>
            <p>
              Some facility agreements cap add-backs as a share of EBITDA and list which kinds are allowed. Check the
              definition in your term sheet before you rely on the adjusted figure.
            </p>
          </>
        }
      />

      <HowZenithHelps title="The Office of the CFO at Zenith" to="/office-of-the-cfo/fractional-cfo" linkLabel="How the Fractional CFO service works">
        <p>
          Zenith's Office of the CFO builds the EBITDA bridge a lender or buyer will ask for: each adjustment with its
          evidence, tied back to the accounts, before anyone outside the company sees the number.
        </p>
        <p className="t-mute">
          When the plan calls for credit, our credit placement team runs the lender process with lending partners. Zenith
          does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/quality-of-earnings-precheck">
            Next: see what a diligence team will find in your numbers →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="No outside figures are used. Every number on this page is one you enter, and the formulas are set out under Method. The leverage multiple is your own lender's."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Have your add-backs tested before a lender does it"
        body="Bring your accounts and the list of adjustments. We will tell you which ones a lender is likely to accept and which to drop."
      />
    </ToolPage>
  );
}
