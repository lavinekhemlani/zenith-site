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
import { ltvCac } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/ltv-cac-calculator";
const SLUG = "ltv-cac-calculator";
const NAME = "LTV to CAC Calculator";

/* Figures: user input only. No outside benchmark is used; the target ratio is the visitor's own.
   Maths (all in the browser, ltvCac in toolMath.ts):
     margin a month = revenue per customer x gross margin
     lifetime = 1 / monthly churn
     LTV = margin a month x lifetime
     LTV to CAC = LTV / CAC; payback = CAC / margin a month */

const FAQ: ToolFaq[] = [
  {
    question: "What is LTV to CAC?",
    answer:
      "Lifetime value divided by customer acquisition cost. It compares the gross profit a customer brings over the time they stay with what it cost to win them. An LTV of US$20,000 against a CAC of US$6,000 is a ratio of 3.33.",
  },
  {
    question: "How do you calculate LTV?",
    answer:
      "Multiply monthly revenue per customer by gross margin, then divide by monthly churn. US$500 a month at an 80% margin is US$400 of gross profit. At 2% monthly churn a customer stays 50 months on average, so LTV is US$20,000.",
  },
  {
    question: "How do you calculate CAC payback?",
    answer:
      "Divide the cost of acquiring a customer by the gross profit that customer brings each month. A CAC of US$6,000 against US$400 a month of gross profit is paid back in 15 months.",
  },
  {
    question: "Why use gross margin and not revenue?",
    answer:
      "Serving a customer has a cost, such as hosting, support and payment fees. LTV on revenue leaves that out. LTV on revenue in the example would be US$25,000, a quarter higher than the US$20,000 on gross profit.",
  },
  {
    question: "What goes into CAC?",
    answer:
      "Sales and marketing spend in a period divided by the new customers won in it. Include salaries, commissions, advertising and tools. Leaving out salaries makes the figure too low.",
  },
];

export default function LtvCacCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ arpa: 500, marginPct: 80, churnPct: 2, cac: 6000, target: 3 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = ltvCac(v);
  const problem =
    v.arpa <= 0 || v.marginPct <= 0
      ? "Enter revenue per customer and a gross margin above zero."
      : v.marginPct > 100
        ? "Gross margin cannot be above 100%."
        : v.churnPct <= 0
          ? "Enter monthly churn above zero. With no churn the lifetime has no end and LTV cannot be worked out."
          : v.churnPct > 100
            ? "Monthly churn cannot be above 100%."
            : v.cac <= 0
              ? "Enter what it costs to acquire a customer."
              : v.target <= 0
                ? "Enter a target ratio above zero."
                : null;
  const above = r.ratio >= v.target;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="LTV to CAC Calculator with CAC Payback | Zenith"
      description="Work out customer lifetime value, the LTV to CAC ratio and CAC payback in months from revenue per customer, gross margin, churn and acquisition cost."
      eyebrow="Free tool / Founder"
      h1="LTV to CAC calculator for founders"
      intro="Enter monthly revenue per customer, gross margin, monthly churn and what it costs to win a customer. The calculator returns lifetime value, the LTV to CAC ratio and payback in months."
      answer="LTV to CAC is the gross profit a customer brings over their lifetime, divided by the cost of winning them. A customer paying US$500 a month at an 80% gross margin brings US$400 a month. At 2% monthly churn they stay 50 months, so LTV is US$20,000. Against a CAC of US$6,000 the ratio is 3.33 and payback takes 15 months."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my LTV to CAC ratio and payback?">
        <div className="t-fields">
          <NumField label="Revenue per customer, a month" prefix="US$" step={50} value={v.arpa} onChange={set("arpa")} />
          <NumField label="Gross margin" suffix="%" step={1} value={v.marginPct} onChange={set("marginPct")} />
          <NumField label="Monthly churn" suffix="%" step={0.1} value={v.churnPct} onChange={set("churnPct")} note="Share of customers lost each month." />
          <NumField label="Cost to acquire a customer" prefix="US$" step={250} value={v.cac} onChange={set("cac")} note="Sales and marketing spend per new customer." />
          <NumField label="Ratio you want to hold" suffix="x" step={0.5} value={v.target} onChange={set("target")} note="Your own target." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">LTV to CAC</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{r.ratio.toFixed(2)}x</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                Lifetime value of {usd(r.ltv)} against {usd(v.cac)} to acquire a customer.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `A customer who stays pays back the cost of winning them in ${r.payback.toFixed(1)} months`,
                    text: `${usd(v.cac)} divided by ${usd(r.margin)} of gross profit a month. ${Number.isFinite(r.paybackChurn) ? `Allowing for customers who leave before then, the expected payback is ${r.paybackChurn.toFixed(1)} months.` : "Allowing for customers who leave, the average customer never pays it back."}`,
                  },
                  {
                    title: `The average customer stays ${r.lifetime.toFixed(0)} ${r.lifetime.toFixed(0) === "1" ? "month" : "months"}`,
                    text: `That is 1 divided by ${pct(v.churnPct, 1)} monthly churn. Over that time they bring ${usd(r.ltv)} of gross profit, or ${usd(r.netValue)} after the cost of winning them.`,
                  },
                  above
                    ? {
                        title: `Acquisition cost can rise to ${usd(r.cacAtTarget)} before the ratio drops below ${v.target.toFixed(1)}`,
                        text: `That is ${usd(r.cacAtTarget - v.cac)} more per customer than today, with margin and churn unchanged.`,
                      }
                    : {
                        title: `Acquisition cost has to fall to ${usd(r.cacAtTarget)} to reach ${v.target.toFixed(1)}`,
                        text: `That is ${usd(v.cac - r.cacAtTarget)} less per customer than today, with margin and churn unchanged.`,
                      },
                  above && r.churnAtTargetPct > 100
                    ? {
                        title: "Churn does not limit the ratio at this acquisition cost",
                        text: `Gross profit in the first month alone is ${v.target.toFixed(1)} times the cost of winning the customer, or more.`,
                      }
                    : above
                    ? {
                        title: `Churn can rise to ${pct(r.churnAtTargetPct, 2)} a month before the same happens`,
                        text: `Today it is ${pct(v.churnPct, 2)}. A small move in churn moves LTV a long way, because churn is the divisor.`,
                      }
                    : {
                        title: `Or churn has to fall to ${pct(r.churnAtTargetPct, 2)} a month`,
                        text: `Today it is ${pct(v.churnPct, 2)}. A small move in churn moves LTV a long way, because churn is the divisor.`,
                      },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Line</th>
                      <th className="num">Figure</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Gross profit per customer, a month</td>
                      <td className="num">{usd(r.margin)}</td>
                    </tr>
                    <tr>
                      <td>Average lifetime</td>
                      <td className="num">{r.lifetime.toFixed(1)} months</td>
                    </tr>
                    <tr className="total">
                      <td>Lifetime value</td>
                      <td className="num">{usd(r.ltv)}</td>
                    </tr>
                    <tr>
                      <td>Cost to acquire</td>
                      <td className="num">{usd(v.cac)}</td>
                    </tr>
                    <tr className="total">
                      <td>LTV to CAC</td>
                      <td className="num">{r.ratio.toFixed(2)}x</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get these unit economics reviewed by a Zenith partner before you show them to investors." />
          <IndicativeFine kind="advice">The model assumes churn and revenue per customer stay constant, and applies no discount rate.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="Lifetime value, the LTV to CAC ratio and CAC payback from five inputs, with the acquisition cost and churn at which your own target ratio is reached."
        who="Founders and CFOs of subscription businesses who want to check their unit economics before a board meeting or a raise."
        notFor="Businesses with one-off sales and no repeat revenue, where churn has no meaning. Companies with only a few months of customer history, where churn is still a guess."
      />

      <MethodBlock
        title="How LTV to CAC is worked out"
        how={
          <>
            <p>
              The calculator multiplies monthly revenue per customer by gross margin to get gross profit a month. It
              divides 1 by monthly churn to get the average number of months a customer stays.
            </p>
            <p>
              Lifetime value is the first figure times the second. The ratio divides lifetime value by acquisition
              cost, and payback divides acquisition cost by gross profit a month.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Gross profit a month = revenue per customer × gross margin"}</span>
            <span className="f">{"Lifetime in months = 1 ÷ monthly churn"}</span>
            <span className="f">{"LTV = gross profit a month × lifetime"}</span>
            <span className="f">{"LTV to CAC = LTV ÷ CAC"}</span>
            <span className="f">{"Payback in months = CAC ÷ gross profit a month"}</span>
            <span className="f">{"Payback with churn = ln(1 − CAC × churn ÷ gross profit a month) ÷ ln(1 − churn)"}</span>
          </>
        }
        example={
          <>
            <p>
              A software company charges US$500 a month per customer at an 80% gross margin. Gross profit is 500 ×
              0.80 = US$400 a month.
            </p>
            <p>
              It loses 2% of customers a month, so the average customer stays 1 ÷ 0.02 = 50 months. LTV is 400 × 50 =
              US$20,000.
            </p>
            <p>
              It spends US$6,000 to win a customer. LTV to CAC is 20,000 ÷ 6,000 = 3.33 and payback is 6,000 ÷ 400 =
              15 months for a customer who stays. Allowing for 2% of customers leaving each month, the expected
              payback is 17.7 months. To hold a ratio of 3.0, acquisition cost could rise to US$6,667 or churn to 2.22% a month.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Churn may not be constant. If new customers leave faster than old ones, one blended rate will misstate
              the lifetime.
            </p>
            <p>
              A 50-month lifetime is a forecast. Cash received four years from now is worth less than cash today, and
              this model does not discount it.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Fundraise readiness at Zenith" to="/office-of-the-cfo/fundraise-readiness" linkLabel="How fundraise readiness works">
        <p>
          Zenith prepares a company for an investor process. That includes unit economics by cohort and by channel,
          defined so an investor can tie them back to the accounts.
        </p>
        <p className="t-mute">
          Where part of the need can be met with credit, our credit placement team runs the lender process with
          lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/burn-multiple-calculator">
            Next: work out what each new dollar of ARR costs in cash →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out how an investor is likely to read your unit economics"
        body="Bring your customer counts, churn and sales and marketing spend by month. We will rebuild the figures by cohort and tell you what an investor is likely to question."
      />
    </ToolPage>
  );
}
