import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AboutCards,
  BigFigure,
  Block,
  BookStep,
  Chips,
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
  pct,
  times,
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { yieldToMaturity } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/yield-to-maturity-calculator";
const SLUG = "yield-to-maturity-calculator";
const NAME = "Yield to Maturity Calculator";

/* Figures: user input only.
   Maths (yieldToMaturity in toolMath.ts): price = Σ coupon / (1 + y/m)^k + face / (1 + y/m)^n, solved for y by bisection.
     current yield = yearly coupon / price; effective yield = (1 + y/m)^m − 1 */

const FAQ: ToolFaq[] = [
  {
    question: "What is yield to maturity?",
    answer:
      "The yearly return on a bond or loan bought at today's price and held until it is repaid, counting every coupon and the gain or loss against face value. A five-year 8% bond bought at US$950 per US$1,000 of face value has a yield to maturity of 9.27%.",
  },
  {
    question: "How do you calculate yield to maturity?",
    answer:
      "Find the rate at which the coupons and the face value, discounted back to today, add up to the price. There is no direct formula, so the calculator searches for it. In the example 9.27% a year discounts ten coupons of 40 and the 1,000 of face value to 950.",
  },
  {
    question: "What is the difference between current yield and yield to maturity?",
    answer:
      "Current yield is the yearly coupon divided by the price and ignores the gain or loss at repayment. In the example it is 80 ÷ 950 = 8.42%. Yield to maturity is 9.27% because the bond also repays 1,000 on a price of 950.",
  },
  {
    question: "Why is the yield higher than the coupon?",
    answer:
      "Because the price is below face value. The buyer pays 950 and is repaid 1,000, so the 50 gain adds to the 8% coupon. A bond bought above face value yields less than its coupon.",
  },
  {
    question: "Does yield to maturity allow for default?",
    answer:
      "No. It assumes every payment is made in full and on time. On a loan or bond with credit risk it is the return if every payment is made, before any loss.",
  },
];

export default function YieldToMaturityCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ price: 950, face: 1000, couponPct: 8, years: 5 });
  const [freq, setFreq] = useState<"1" | "2" | "4">("2");
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const m = Number(freq);
  const r = yieldToMaturity({ ...v, perYear: m });
  const problem =
    v.price <= 0
      ? "Enter the price."
      : v.face <= 0
        ? "Enter the face value."
        : r.periods < 1
          ? "Enter the years to maturity. It has to cover at least one payment."
          : r.periods > 400
            ? "Enter a shorter maturity."
            : null;
  const two = (x: number) => x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const discount = v.price < v.face;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Yield to Maturity Calculator for Bonds and Loans | Zenith"
      description="Work out the yield to maturity of a bond or loan from its price, coupon, maturity and payment frequency, with current yield and the effective annual yield."
      eyebrow="Free tool / Credit investors"
      h1="Yield to maturity calculator for credit investors"
      intro="Enter the price, face value, coupon, years to maturity and how often interest is paid. The calculator returns yield to maturity and current yield."
      answer="Yield to maturity is the yearly return from buying at today's price and holding until repayment. A five-year bond with an 8% coupon paid twice a year, bought at US$950 per US$1,000 of face value, has a yield to maturity of 9.27% and a current yield of 8.42%."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is the yield to maturity of this bond or loan?">
        <div className="t-fields">
          <NumField label="Price" prefix="US$" step={5} value={v.price} onChange={set("price")} note="What you pay today, without accrued interest." />
          <NumField label="Face value" prefix="US$" step={100} value={v.face} onChange={set("face")} note="The amount repaid at maturity." />
          <NumField label="Coupon" suffix="% a year" step={0.25} value={v.couponPct} onChange={set("couponPct")} />
          <NumField label="Years to maturity" suffix="years" step={0.5} value={v.years} onChange={set("years")} />
        </div>
        <div style={{ marginTop: 18 }}>
          <Chips
            label="Interest is paid"
            value={freq}
            options={[
              { value: "1", label: "Yearly" },
              { value: "2", label: "Twice a year" },
              { value: "4", label: "Quarterly" },
            ]}
            onChange={(f) => { setTouched(true); setFreq(f); }}
          />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Yield to maturity</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.ytm, 2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                A year, compounded {m === 1 ? "yearly" : m === 2 ? "twice a year" : "quarterly"}, if every payment is made and you hold to maturity.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Current yield is ${pct(r.currentYield, 2)}`,
                    text: `US$${two(r.coupon)} of coupon a year on a price of US$${two(v.price)}. ${Math.abs(v.price - v.face) < 0.005 ? "At face value the two yields are the same." : discount ? `The other ${(r.ytm - r.currentYield).toFixed(2)} points come from being repaid US$${two(v.face)}.` : `Yield to maturity is ${(r.currentYield - r.ytm).toFixed(2)} points lower because only US$${two(v.face)} is repaid.`}`,
                  },
                  {
                    title: `The effective annual yield is ${pct(r.effective, 2)}`,
                    text: m === 1 ? "With one payment a year the effective yield equals the yield to maturity." : `The quoted yield compounded ${m} times a year. Use this figure to compare with a rate that compounds yearly.`,
                  },
                  {
                    title: `You receive US$${two(r.totalCash)} for US$${two(v.price)}`,
                    text: `${r.periods} coupons of US$${two(r.coupon / m)} and US$${two(v.face)} at maturity: a gain of US$${two(r.gain)} before any default.`,
                  },
                  {
                    title: `At a yield one point higher the price is US$${two(r.priceUp1)}`,
                    text: `A change of ${r.priceUp1Pct.toFixed(2)}% from today's price, if you sold before maturity at that yield.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Measure</th>
                      <th className="num">Yield</th>
                      <th>Counts</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Coupon</td>
                      <td className="num">{pct(v.couponPct, 2)}</td>
                      <td>Interest on face value</td>
                    </tr>
                    <tr>
                      <td>Current yield</td>
                      <td className="num">{pct(r.currentYield, 2)}</td>
                      <td>Interest on price</td>
                    </tr>
                    <tr className="total">
                      <td>Yield to maturity</td>
                      <td className="num">{pct(r.ytm, 2)}</td>
                      <td>Interest and repayment</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this credit position reviewed by a Zenith partner." />
          <IndicativeFine kind="advice">The yield assumes every payment is made in full, the next coupon is one full period away and the position is held to maturity.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The yield to maturity, current yield and effective annual yield of a fixed-rate bond or loan bought at a price you enter."
        who="Credit investors, family offices and treasurers pricing a bond, a loan participation or a secondary purchase of a fixed-rate position."
        notFor="Floating-rate loans, amortising loans, callable bonds or anything bought between coupon dates, which need the exact cash flow dates."
      />

      <MethodBlock
        title="How yield to maturity is worked out"
        how={
          <>
            <p>
              The calculator lists the cash you would receive: one coupon each period and the face value at the end.
              It then searches for the rate at which those payments, discounted to today, equal the price.
            </p>
            <p>
              The rate is quoted per year, compounded as often as interest is paid. Current yield and the effective
              annual yield are worked out alongside it.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Price = Σ coupon ÷ (1 + y ÷ m)^k + face value ÷ (1 + y ÷ m)^n"}</span>
            <span className="f">{"Current yield = yearly coupon ÷ price"}</span>
            <span className="f">{"Effective annual yield = (1 + y ÷ m)^m − 1"}</span>
          </>
        }
        example={
          <>
            <p>
              A bond has a face value of US$1,000, an 8% coupon paid twice a year and five years to run. It is
              offered at US$950. The holder receives ten coupons of US$40 and US$1,000 at the end.
            </p>
            <p>
              At 9.27% a year, or 4.635% a half year, the ten coupons are worth US$314.42 today and the face value
              US$635.67. The total is US$950.09, within 9 cents of the price. The unrounded yield is 9.2723%.
            </p>
            <p>
              Current yield is 80 ÷ 950 = 8.42%. On the unrounded 4.636% a half year, the effective annual yield is
              1.04636^2 − 1 = 9.49%.
            </p>
            <p>
              If the yield rose one point to 10.2723%, the same bond would be worth US$912.85, a fall of 3.91%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Yield to maturity assumes no default and no early repayment. On a loan with credit risk, the expected
              return is the yield less expected losses.
            </p>
            <p>
              It also assumes each coupon is reinvested at the same yield. The price is taken without accrued
              interest and the next coupon is taken to be one full period away.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Private credit at Zenith" to="/investment-management/private-credit" linkLabel="How private credit works at Zenith">
        <p>
          Zenith arranges and structures private credit with lending partners. Each opportunity is assessed against
          the borrower's cash flows, security, repayment capacity and financing purpose.
        </p>
        <p className="t-mute">
          Zenith is not currently running a fund, and does not promise financing or investment returns.
        </p>
        <p>
          <Link className="t-link" to="/fund-leverage-return-calculator">
            Next: see what borrowing does to the return on a credit portfolio →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Talk through a private credit position"
        body="Bring the terms, the price and what you know about the borrower. We will tell you how we would assess the cash flows and the security behind the yield."
      />
    </ToolPage>
  );
}
