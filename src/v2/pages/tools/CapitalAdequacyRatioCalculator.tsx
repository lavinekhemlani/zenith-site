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
  type Source,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { capitalAdequacy } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/capital-adequacy-ratio-calculator";
const SLUG = "capital-adequacy-ratio-calculator";
const NAME = "Capital Adequacy Ratio Calculator";

/* Figures: the visitor's own, except the Basel minimums quoted in the text (RBC20.1: Tier 1 6%, total capital 8% of
   risk-weighted assets; RBC30.2: capital conservation buffer 2.5%). Fetched 28 Dec 2026 from bis.org.
   Maths (capitalAdequacy in toolMath.ts):
     risk-weighted assets = sum of balance x risk weight
     ratio = (Tier 1 + Tier 2) / risk-weighted assets
     room to lend = (capital / minimum − risk-weighted assets) / risk weight of the new lending */

const SRC: Source[] = [
  { label: "Basel Committee on Banking Supervision, Basel Framework, RBC20: Calculation of minimum risk-based capital requirements", url: "https://www.bis.org/basel_framework/chapter/RBC/20.htm", year: "version effective 1 January 2023" },
  { label: "Basel Committee on Banking Supervision, Basel Framework, CAP10: Definition of eligible capital", url: "https://www.bis.org/basel_framework/chapter/CAP/10.htm", year: "version effective 15 December 2019" },
  { label: "Basel Committee on Banking Supervision, Basel Framework, RBC30: Buffers above the regulatory minimum", url: "https://www.bis.org/basel_framework/chapter/RBC/30.htm", year: "version effective 15 December 2019" },
];

const FAQ: ToolFaq[] = [
  {
    question: "What is the capital adequacy ratio formula?",
    answer:
      "Tier 1 capital plus Tier 2 capital, divided by risk-weighted assets. In the example US$12.0M plus US$3.0M is US$15.0M of capital, risk-weighted assets are US$85.0M, and the ratio is 17.65%.",
  },
  {
    question: "What are risk-weighted assets?",
    answer:
      "Each asset multiplied by a weight for its risk, then added up. In the example US$124.0M of assets carry weights from 0% to 150% and come to US$85.0M of risk-weighted assets.",
  },
  {
    question: "What is the minimum capital adequacy ratio under Basel?",
    answer:
      "The Basel Framework sets total capital at a minimum of 8% of risk-weighted assets and Tier 1 capital at a minimum of 6%. A capital conservation buffer of 2.5% sits on top. A national regulator may set higher figures.",
  },
  {
    question: "How much more can I lend on my current capital?",
    answer:
      "Divide capital by your minimum ratio to get the largest risk-weighted assets you can carry, then subtract today's. In the example US$15.0M at 10.5% supports US$142.86M, which leaves room for US$57.86M of new lending at a 100% risk weight.",
  },
  {
    question: "What is the difference between Tier 1 and Tier 2 capital?",
    answer:
      "Tier 1 includes common shares and retained earnings. Tier 2 is a second layer of instruments that the Basel Framework calls gone-concern capital. In the example Tier 1 alone gives a ratio of 14.12%.",
  },
];

const BUCKETS = [
  { k: "a0", w: 0 },
  { k: "a20", w: 20 },
  { k: "a50", w: 50 },
  { k: "a100", w: 100 },
  { k: "a150", w: 150 },
] as const;

export default function CapitalAdequacyRatioCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ tier1: 12000000, tier2: 3000000, a0: 10000000, a20: 20000000, a50: 30000000, a100: 60000000, a150: 4000000, minPct: 10.5, growPct: 100 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const buckets = BUCKETS.map((b) => ({ weightPct: b.w, amount: v[b.k] }));
  const r = capitalAdequacy({ tier1: v.tier1, tier2: v.tier2, buckets, minPct: v.minPct, growWeightPct: v.growPct });
  const problem =
    r.capital <= 0
      ? "Enter your Tier 1 capital."
      : r.rwa <= 0
        ? "Enter at least one balance with a risk weight above 0%."
        : v.minPct <= 0
          ? "Enter the minimum ratio you must hold."
          : null;
  const short = r.surplus < 0;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Capital Adequacy Ratio Calculator for Lenders | Zenith"
      description="Work out a lender's capital adequacy ratio from Tier 1 and Tier 2 capital and assets by risk weight, and how much new lending the capital supports."
      eyebrow="Free tool / Lenders"
      h1="Capital adequacy ratio calculator for lenders"
      intro="Enter your Tier 1 and Tier 2 capital, your assets under each risk weight and the minimum ratio you must hold. The calculator returns the ratio and the new lending your capital supports."
      answer="Capital adequacy ratio is total capital divided by risk-weighted assets. A lender with US$15.0M of capital and US$124.0M of assets that risk-weight to US$85.0M has a ratio of 17.65%. Against a 10.5% minimum it holds US$6.08M more than it needs, enough for US$57.86M of new lending at a 100% weight."
      meta={["9 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is my capital adequacy ratio?">
        <div className="t-fields">
          <NumField label="Tier 1 capital" prefix="US$" step={500000} value={v.tier1} onChange={set("tier1")} note="Common shares, retained earnings and other Tier 1, after deductions." />
          <NumField label="Tier 2 capital" prefix="US$" step={500000} value={v.tier2} onChange={set("tier2")} note="Instruments your rules count as Tier 2." />
          {BUCKETS.map((b) => (
            <NumField key={b.k} label={`Assets at a ${b.w}% risk weight`} prefix="US$" step={1000000} value={v[b.k]} onChange={set(b.k)} note={b.w === 0 ? "Enter each balance under the weight your rules give it." : undefined} />
          ))}
          <NumField label="Minimum ratio you must hold" suffix="%" step={0.5} value={v.minPct} onChange={set("minPct")} note="Basel: 8% plus a 2.5% buffer. Use your regulator's figure." />
          <NumField label="Risk weight of new lending" suffix="%" step={5} value={v.growPct} onChange={set("growPct")} note="To size the room to grow." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Capital adequacy ratio</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.carPct, 2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {money(r.capital)} of capital against {money(r.rwa)} of risk-weighted assets.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `The Tier 1 ratio is ${pct(r.tier1Pct, 2)}`,
                    text: `${money(v.tier1)} of Tier 1 capital against the same risk-weighted assets. The Basel minimum for Tier 1 is 6%.`,
                  },
                  short
                    ? {
                        title: `Capital is ${money(-r.surplus)} short of your minimum`,
                        text: `A ${pct(v.minPct, 1)} minimum on ${money(r.rwa)} of risk-weighted assets needs ${money(r.required)}. You hold ${money(r.capital)}.`,
                      }
                    : {
                        title: `Capital above your minimum is ${money(r.surplus)}`,
                        text: `A ${pct(v.minPct, 1)} minimum on ${money(r.rwa)} of risk-weighted assets needs ${money(r.required)}. You hold ${money(r.capital)}.`,
                      },
                  short
                    ? {
                        title: `Risk-weighted assets would have to fall by ${money(-r.roomRwa)}`,
                        text: `${money(r.capital)} of capital supports ${money(r.maxRwa)} at ${pct(v.minPct, 1)}. The other route is ${money(-r.surplus)} of new capital.`,
                      }
                    : {
                        title: `Room for ${money(r.roomLending)} of new lending at a ${pct(v.growPct, 0)} weight`,
                        text: `With no new capital. Each US$1,000,000 of that lending uses ${usd(r.capitalPerMillion)} of capital.`,
                      },
                  {
                    title: `Risk-weighted assets are ${pct(r.densityPct, 1)} of total assets`,
                    text: `${money(r.rwa)} on ${money(r.assets)}. Assets with lower risk weights use less capital per dollar.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Risk weight</th>
                      <th className="num">Balance</th>
                      <th className="num">Risk-weighted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {buckets.map((b) => (
                      <tr key={b.weightPct}>
                        <td>{b.weightPct}%</td>
                        <td className="num">{money(b.amount)}</td>
                        <td className="num">{money((b.amount * b.weightPct) / 100)}</td>
                      </tr>
                    ))}
                    <tr className="total">
                      <td>Total</td>
                      <td className="num">{money(r.assets)}</td>
                      <td className="num">{money(r.rwa)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this capital position reviewed by a Zenith partner before you plan next year's lending." />
          <IndicativeFine kind="advice">Only the assets you enter are counted. Market risk, operational risk and off-balance-sheet items are left out.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A capital adequacy ratio from your capital and your assets by risk weight, with the room it leaves to grow the loan book."
        who="Founders and finance heads of banks, finance companies and other regulated lenders who plan growth against a capital rule."
        notFor="Anyone preparing a regulatory return. Banks on internal models. Lenders with no capital rule, who can use the loan pricing calculator to test return on capital."
      />

      <MethodBlock
        title="How the capital adequacy ratio is worked out"
        how={
          <>
            <p>
              The calculator multiplies each balance by its risk weight and adds the results to get risk-weighted
              assets. It divides Tier 1 plus Tier 2 capital by that figure.
            </p>
            <p>
              For the room to grow, it divides capital by the minimum ratio you enter. That gives the largest
              risk-weighted assets the capital supports. The gap to today's figure, divided by the risk weight of the
              new lending, is the lending you can add with no new capital.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Risk-weighted assets = Σ (balance × risk weight)"}</span>
            <span className="f">{"Capital adequacy ratio = (Tier 1 + Tier 2) ÷ risk-weighted assets"}</span>
            <span className="f">{"Room to lend = (capital ÷ minimum ratio − risk-weighted assets) ÷ risk weight"}</span>
          </>
        }
        example={
          <>
            <p>
              A lender holds US$12,000,000 of Tier 1 capital and US$3,000,000 of Tier 2. Its assets are US$10.0M at
              0%, US$20.0M at 20%, US$30.0M at 50%, US$60.0M at 100% and US$4.0M at 150%.
            </p>
            <p>
              Risk-weighted assets are 0 + 4.0M + 15.0M + 60.0M + 6.0M = US$85,000,000. The ratio is 15.0M ÷ 85.0M =
              17.65%, and the Tier 1 ratio is 12.0M ÷ 85.0M = 14.12%.
            </p>
            <p>
              At a 10.5% minimum the lender needs US$8,925,000 and holds US$6,075,000 more. US$15.0M ÷ 10.5% is
              US$142,857,143 of risk-weighted assets, so there is room for US$57,857,143 of new lending at a 100%
              weight.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The Basel Framework counts credit, market and operational risk in risk-weighted assets and sets rules
              on what qualifies as capital. This calculator takes the balances, weights and capital you enter and
              applies none of those rules itself.
            </p>
            <p>
              Losses reduce capital directly. A loss of US$1,000,000 in the example leaves US$14,000,000 of capital
              and a ratio of 16.47% on unchanged risk-weighted assets.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith works with lending businesses on the funding of their loan books: warehouse and onward-lending
          facilities, and the reporting a funder may ask for. How a facility is structured may change how much capital
          the book needs.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/loan-pricing-calculator">
            Next: price a loan for a target return on that capital →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={SRC} note="The 6%, 8% and 2.5% figures are from the Basel Framework. Every other number on this page is one you enter." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Plan the funding behind your next year of lending"
        body="Bring your capital position, your growth plan and your current funding terms. We will tell you which facilities fit and what a funder is likely to ask for."
      />
    </ToolPage>
  );
}
