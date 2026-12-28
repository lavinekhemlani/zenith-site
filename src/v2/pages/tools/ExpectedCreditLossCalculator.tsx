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
import { expectedCreditLoss } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/expected-credit-loss-calculator";
const SLUG = "expected-credit-loss-calculator";
const NAME = "Expected Credit Loss Calculator";

/* Figures: user input only. No outside default or recovery rates are used; the example rates are illustrations.
   Maths (all in the browser, expectedCreditLoss in toolMath.ts):
     expected loss per bucket = exposure x probability of default x loss given default
     expected loss for the book = sum of the buckets */

const BUCKETS = ["Current", "1 to 30 days late", "31 to 90 days late", "Over 90 days late"];
const SHORT = ["Current", "1-30 days", "31-90 days", "Over 90 days"];

const FAQ: ToolFaq[] = [
  {
    question: "What is expected credit loss?",
    answer:
      "The amount a lender expects to lose on its loans over a set period. For each group of loans it is the exposure, multiplied by the chance of default, multiplied by the share lost when a loan defaults.",
  },
  {
    question: "How do you calculate expected credit loss?",
    answer:
      "Multiply exposure by probability of default and by loss given default for each bucket, then add the buckets up. US$600,000 of loans 31 to 90 days late, at a 30% chance of default and a 60% loss on default, gives US$108,000.",
  },
  {
    question: "What is probability of default?",
    answer:
      "The chance that a loan in the bucket defaults over the period you are measuring. Use the same period for every bucket, and the same definition of default each time you run the figures.",
  },
  {
    question: "What is loss given default?",
    answer:
      "The share of the balance that is lost once a loan has defaulted, after collections and the sale of any security, net of costs. A defaulted loan that recovers 40% of its balance has a loss given default of 60%.",
  },
  {
    question: "Where do the default and loss rates come from?",
    answer:
      "From your own book. Track what share of the loans in each bucket went on to default, and what was recovered from the ones that did. This page supplies no rates. The figures shown on load are illustrations.",
  },
];

type Bucket = { exposure: number; pdPct: number; lgdPct: number };

export default function ExpectedCreditLossCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [buckets, setBuckets] = useState<Bucket[]>([
    { exposure: 8000000, pdPct: 2, lgdPct: 50 },
    { exposure: 1000000, pdPct: 10, lgdPct: 50 },
    { exposure: 600000, pdPct: 30, lgdPct: 60 },
    { exposure: 400000, pdPct: 100, lgdPct: 70 },
  ]);
  const [provision, setProvision] = useState(400000);
  const [touched, setTouched] = useState(false);
  const set = (k: number, f: keyof Bucket) => (n: number) => {
    setTouched(true);
    setBuckets((p) => p.map((b, j) => (j === k ? { ...b, [f]: n } : b)));
  };
  const r = expectedCreditLoss({ buckets, provision });
  const problem =
    r.exposure <= 0
      ? "Enter the exposure in at least one bucket."
      : buckets.some((b) => b.pdPct > 100 || b.lgdPct > 100)
        ? "Probability of default and loss given default cannot be above 100%."
        : r.loss <= 0
          ? "No expected loss on these inputs. Enter a probability of default and a loss given default above zero."
          : null;
  const first = buckets[0];
  const onePoint = first.exposure * 0.01 * (first.lgdPct / 100);
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Expected Credit Loss Calculator for Lenders | Zenith"
      description="Work out expected credit loss by delinquency bucket and for the whole loan book from exposure, probability of default and loss given default."
      eyebrow="Free tool / Lenders"
      h1="Expected credit loss calculator for lenders"
      intro="Enter the exposure, probability of default and loss given default for four buckets of your loan book. The calculator returns expected loss by bucket and for the book."
      answer="Expected credit loss is exposure times probability of default times loss given default, added up across the book. A US$10.0M book in four buckets, from current loans at a 2% chance of default to loans over 90 days late at 100%, has an expected loss of US$518,000. That is 5.18% of the book."
      meta={["13 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my expected credit loss?">
        <div style={{ display: "grid", gap: 28 }}>
          {BUCKETS.map((name, k) => (
            <div key={name}>
              <p className="t-label" style={{ marginBottom: 10 }}>{name}</p>
              <div className="t-fields">
                <NumField label="Exposure" prefix="US$" step={100000} value={buckets[k].exposure} onChange={set(k, "exposure")} />
                <NumField label="Probability of default" suffix="%" step={1} value={buckets[k].pdPct} onChange={set(k, "pdPct")} />
                <NumField label="Loss given default" suffix="%" step={5} value={buckets[k].lgdPct} onChange={set(k, "lgdPct")} />
              </div>
            </div>
          ))}
          <div className="t-fields">
            <NumField label="Provision you hold today" prefix="US$" step={10000} value={provision} onChange={(n) => { setTouched(true); setProvision(n); }} note="Leave at zero to skip the comparison." />
          </div>
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Expected credit loss</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.loss)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {pct(r.lossPct, 2)} of {money(r.exposure)} of exposure.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `The ${SHORT[r.top].toLowerCase()} bucket carries ${pct(r.topSharePct, 1)} of the expected loss`,
                    text: `That bucket holds ${pct(r.topExposurePct, 1)} of the exposure and ${usd(r.rows[r.top].loss)} of the loss.`,
                  },
                  provision <= 0
                    ? {
                        title: "No provision entered",
                        text: `Enter the provision in your accounts to compare it with ${usd(r.loss)}.`,
                      }
                    : r.shortfall > 0
                      ? {
                          title: `Your provision is ${usd(r.shortfall)} below expected loss`,
                          text: `You hold ${usd(provision)} against ${usd(r.loss)} on these inputs.`,
                        }
                      : {
                          title: `Your provision is ${usd(-r.shortfall)} above expected loss`,
                          text: `You hold ${usd(provision)} against ${usd(r.loss)} on these inputs.`,
                        },
                  {
                    title: `Current loans carry ${usd(r.rows[0].loss)}`,
                    text: `That is ${pct(r.rows[0].coverPct, 2)} of the bucket. A one point rise in its probability of default would add ${usd(onePoint)}.`,
                  },
                  {
                    title: `Loans that are late carry ${usd(r.loss - r.rows[0].loss)}`,
                    text: `${usd(r.exposure - first.exposure)} of exposure is in the three late buckets, ${pct(r.exposure > 0 ? ((r.exposure - first.exposure) / r.exposure) * 100 : 0, 1)} of the book.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Bucket</th>
                      <th className="num">Exposure</th>
                      <th className="num">Loss %</th>
                      <th className="num">Loss</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.rows.map((b, k) => (
                      <tr key={SHORT[k]}>
                        <td>{SHORT[k]}</td>
                        <td className="num">{money(b.exposure)}</td>
                        <td className="num">{pct(b.coverPct, 1)}</td>
                        <td className="num">{usd(b.loss)}</td>
                      </tr>
                    ))}
                    <tr className="total">
                      <td>Book</td>
                      <td className="num">{money(r.exposure)}</td>
                      <td className="num">{pct(r.lossPct, 2)}</td>
                      <td className="num">{usd(r.loss)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this expected loss reviewed by a Zenith partner before you show the book to a funder." />
          <IndicativeFine kind="advice">This is a management estimate from the rates you enter. It is not a provision under an accounting standard.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="Expected credit loss for a loan book in four delinquency buckets, from the exposure, default rate and loss rate you enter for each."
        who="Founders and finance heads of lending businesses who want a first estimate of loss for a board paper, a budget or a funder's questions."
        notFor="Audited provisions under an accounting standard such as IFRS 9 or CECL. Books too young to have any default history."
      />

      <MethodBlock
        title="How expected credit loss is worked out"
        how={
          <>
            <p>
              For each bucket the calculator multiplies exposure by probability of default, then by loss given
              default. It adds the four results to get the expected loss for the book.
            </p>
            <p>
              It then shows the loss as a share of exposure, the bucket that contributes most, and the gap to the
              provision you hold.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Expected loss per bucket = exposure × probability of default × loss given default"}</span>
            <span className="f">{"Expected loss for the book = sum of the buckets"}</span>
            <span className="f">{"Loss rate = expected loss ÷ exposure"}</span>
          </>
        }
        example={
          <>
            <p>
              A lender has US$10,000,000 outstanding. US$8,000,000 is current, with a 2% chance of default and a 50%
              loss on default: 8,000,000 × 0.02 × 0.50 = US$80,000.
            </p>
            <p>
              US$1,000,000 is 1 to 30 days late at 10% and 50%, which gives US$50,000. US$600,000 is 31 to 90 days
              late at 30% and 60%, which gives US$108,000. US$400,000 is over 90 days late and treated as defaulted,
              at a 70% loss: US$280,000.
            </p>
            <p>
              The total is US$518,000, or 5.18% of the book. The lender holds a provision of US$400,000, which is
              US$118,000 short.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Default and loss rates drawn from a good year will understate
              losses in a bad one.
            </p>
            <p>
              Four buckets are coarse. Product, loan size and the age of the loan can each change the chance of
              default within a bucket.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith works with lending businesses on the funding of their loan books. Loss data by bucket and by vintage
          is part of what we prepare before a funder sees the book.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/portfolio-at-risk-calculator">
            Next: work out PAR 30, 60 and 90 on your balances →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out how a funder will read your loss numbers"
        body="Bring your loan tape and your default and recovery history. We will tell you what the data supports and what a funder is likely to ask about it."
      />
    </ToolPage>
  );
}
