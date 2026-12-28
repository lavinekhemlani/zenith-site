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
import { convertibleNote } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/convertible-note-calculator";
const SLUG = "convertible-note-calculator";
const NAME = "Convertible Note Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, convertibleNote in toolMath.ts):
     amount converting = principal x (1 + rate x months / 12), simple interest
     round price = pre-money valuation / shares before the round
     discount price = round price x (1 − discount); cap price = valuation cap / shares before the round
     conversion price = the lower of the two; note shares = amount converting / conversion price
     new investor shares = new money / round price */

const num = (n: number) => Math.round(n).toLocaleString("en-US");
const price = (n: number) => `US$${n.toFixed(n < 1 ? 4 : 2)}`;

const FAQ: ToolFaq[] = [
  {
    question: "How does a convertible note convert into shares?",
    answer:
      "At the next priced round the principal and the accrued interest are divided by a conversion price. That price is the lower of the round price less the discount and the price implied by the valuation cap. In the example US$560,000 converts at US$1.00 into 560,000 shares.",
  },
  {
    question: "What is the difference between a valuation cap and a discount?",
    answer:
      "A discount takes a fixed percentage off whatever the new investors pay. A cap sets the highest valuation at which the note converts, however high the round is priced. The note holder gets whichever gives the lower price per share.",
  },
  {
    question: "When does the cap apply in place of the discount?",
    answer:
      "When the round's pre-money valuation is above the cap divided by one minus the discount. With a US$8.0M cap and a 20% discount that point is US$10.0M. The example round is priced at US$12.0M, so the cap sets the price.",
  },
  {
    question: "Does interest on a convertible note convert too?",
    answer:
      "Where the note says so, yes: the accrued interest is added to the principal and both convert into shares. At 8% simple interest for 18 months, US$500,000 becomes US$560,000. Check your note, because some pay the interest in cash instead.",
  },
  {
    question: "How much dilution does a convertible note cause?",
    answer:
      "It depends on the gap between the conversion price and the round price. In the example the note holder ends up with 5.30% of the company. Existing holders keep 75.76% after the round, against 80.00% if the note did not exist.",
  },
];

export default function ConvertibleNoteCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ principal: 500000, ratePct: 8, months: 18, cap: 8000000, discountPct: 20, preMoney: 12000000, newMoney: 3000000, shares: 8000000 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = convertibleNote({ ...v, discountPct: Math.min(99, v.discountPct) });
  const problem =
    v.principal <= 0 ? "Enter the principal of the note." : v.preMoney <= 0 ? "Enter the pre-money valuation of the next round." : v.shares <= 0 ? "Enter the shares outstanding before the round." : null;
  const plain = v.cap <= 0 && v.discountPct <= 0;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Convertible Note Calculator: Cap, Discount and Shares | Zenith"
      description="Work out how a convertible note converts at the next round: accrued interest, the cap price and the discount price, shares issued and ownership after the round."
      eyebrow="Free tool / Fundraising"
      h1="Convertible note calculator for founders"
      intro="Enter the note's principal, interest, cap and discount, and the terms of the next round. The calculator returns the conversion price, the shares issued and who owns what after the round."
      answer="A convertible note converts at the lower of the discounted round price and the cap price, worked out here on the shares before the note converts. A US$500,000 note at 8% for 18 months converts US$560,000. In a round at US$12.0M pre-money on 8,000,000 shares, the price is US$1.50, the 20% discount gives US$1.20 and the US$8.0M cap gives US$1.00. The note becomes 560,000 shares, 5.30% of the company."
      meta={["8 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How many shares does my convertible note convert into?">
        <div className="t-fields">
          <NumField label="Note principal" prefix="US$" step={50000} value={v.principal} onChange={set("principal")} />
          <NumField label="Interest rate" suffix="% a year" step={0.5} value={v.ratePct} onChange={set("ratePct")} note="Simple interest." />
          <NumField label="Months until conversion" suffix="months" step={1} value={v.months} onChange={set("months")} />
          <NumField label="Valuation cap" prefix="US$" step={500000} value={v.cap} onChange={set("cap")} note="Enter 0 if the note has no cap." />
          <NumField label="Discount" suffix="%" step={5} value={v.discountPct} onChange={set("discountPct")} note="Enter 0 if the note has no discount." />
          <NumField label="Next round pre-money valuation" prefix="US$" step={500000} value={v.preMoney} onChange={set("preMoney")} />
          <NumField label="New money in the round" prefix="US$" step={250000} value={v.newMoney} onChange={set("newMoney")} />
          <NumField label="Shares before the round" step={100000} value={v.shares} onChange={set("shares")} note="Fully diluted, before the note converts." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Shares issued to the note holder</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{num(r.noteShares)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {usd(r.owed)} converting at {price(r.price)} a share, against {price(r.roundPrice)} for the new investors.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: plain ? `The note converts at the round price of ${price(r.roundPrice)}` : `Conversion price ${price(r.price)}, set by the ${r.capApplies ? "cap" : "discount"}`,
                    text: plain
                      ? "With no cap and no discount the note holder pays the same price as the new investors."
                      : `The ${pct(v.discountPct, 0)} discount gives ${price(r.discountPrice)}${Number.isFinite(r.capPrice) ? ` and the ${money(v.cap)} cap gives ${price(r.capPrice)}` : ", and the note has no cap"}. The note converts at the lower price.`,
                  },
                  {
                    title: `${usd(r.owed)} converts: the principal plus ${usd(r.interest)} of interest`,
                    text: `${pct(v.ratePct, 2)} simple interest on ${usd(v.principal)} for ${Math.round(v.months)} months.`,
                  },
                  {
                    title: `The note holder owns ${pct(r.notePct, 2)} after the round`,
                    text: `New investors hold ${pct(r.newPct, 2)} and existing holders ${pct(r.existingPct, 2)}. With no note, existing holders would keep ${pct(r.existingPctNoNote, 2)}.`,
                  },
                  {
                    title: `The note's shares are worth ${usd(r.noteValue)} at the round price`,
                    text: `${r.noteMultiple.toFixed(2)}x the ${usd(v.principal)} lent. The note holder pays ${pct(r.effectiveDiscountPct)} less per share than the new investors.`,
                  },
                ]}
              />
            </>
          )}
          <BookStep slug={SLUG} line="Get this conversion reviewed by a Zenith partner before you open the round." />
          <IndicativeFine kind="advice">The round price is set on the shares before the note converts. Your note may define it differently.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The arithmetic of one convertible note turning into shares at a priced round: the price it converts at, the shares it becomes and the ownership table afterwards."
        who="Founders with a note outstanding who are about to price a round, and founders deciding what cap and discount to offer on a new note."
        notFor="SAFEs, which carry no interest and may define the cap on a post-money basis. Companies with several notes on different terms need a full capitalisation table."
      />

      <MethodBlock
        title="How the conversion is worked out"
        how={
          <>
            <p>
              The calculator adds simple interest to the principal to get the amount that converts. It divides the
              round's pre-money valuation by the shares outstanding to get the price the new investors pay.
            </p>
            <p>
              It works out two candidate prices for the note: the round price less the discount, and the valuation
              cap divided by the same share count. The note converts at the lower. New investors buy their shares at
              the round price, and the three groups are added up to give ownership after the round.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Amount converting = principal × (1 + rate × months ÷ 12)"}</span>
            <span className="f">{"Round price = pre-money valuation ÷ shares before the round"}</span>
            <span className="f">{"Conversion price = lower of round price × (1 − discount) and cap ÷ shares before the round"}</span>
            <span className="f">{"Note shares = amount converting ÷ conversion price"}</span>
          </>
        }
        example={
          <>
            <p>
              A company issued a US$500,000 note at 8% with an US$8.0M cap and a 20% discount. Eighteen months
              later the company raises US$3.0M at US$12.0M pre-money. It has 8,000,000 shares outstanding.
            </p>
            <p>
              Interest is US$500,000 × 8% × 1.5 = US$60,000, so US$560,000 converts. The round price is US$12.0M ÷
              8,000,000 = US$1.50. The discount price is US$1.20 and the cap price US$8.0M ÷ 8,000,000 = US$1.00.
            </p>
            <p>
              At US$1.00 the note becomes 560,000 shares. New investors buy 2,000,000 shares at US$1.50. Of
              10,560,000 shares, the note holder has 5.30%, new investors 18.94% and existing holders 75.76%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Notes define the share count behind the cap in different ways. Some include the option pool, and some
              count the notes themselves. Each choice moves the conversion price, so follow the definition in
              your note.
            </p>
            <p>
              New investors may ask for the note to convert inside the pre-money valuation, which pushes its dilution
              onto existing holders alone. The calculator does not model that, a new option pool, or more than one
              note.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Fundraise readiness at Zenith" to="/office-of-the-cfo/fundraise-readiness" linkLabel="How fundraise readiness works">
        <p>
          Zenith prepares a company for a priced round: the model, the capitalisation table with every note and option
          converted, the materials and the data room, finished before the first investor meeting.
        </p>
        <p className="t-mute">
          Where part of the need can be met with credit, our credit placement team runs the lender process with lending
          partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/equity-dilution-calculator">
            Next: compare the cost of the equity round with a loan →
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
        title="Find out what your round looks like with every note converted"
        body="Bring your notes, your share register and the round you have in mind. We will show you the ownership table before investors do."
      />
    </ToolPage>
  );
}
