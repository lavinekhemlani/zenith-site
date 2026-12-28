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
  usd,
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { distributionWaterfall } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/distribution-waterfall-calculator";
const SLUG = "distribution-waterfall-calculator";
const NAME = "Distribution Waterfall Calculator";

/* Figures: user input only.
   Maths (distributionWaterfall in toolMath.ts): whole-fund waterfall, one drawdown at the start, one distribution at the end.
     tier 1 return of capital; tier 2 preferred return = contributions x ((1 + rate)^years − 1)
     tier 3 catch-up = carry x preferred return / (catch-up share − carry); tier 4 split at the carry rate */

const FAQ: ToolFaq[] = [
  {
    question: "How does a distribution waterfall work?",
    answer:
      "Proceeds are paid out in tiers. In this calculator investors first get their capital back, then a preferred return. The manager then takes a catch-up, and what is left is split at the carry rate. On US$200.0M of proceeds from US$100.0M, investors receive US$180.0M and the manager US$20.0M.",
  },
  {
    question: "What is a preferred return?",
    answer:
      "The return investors receive on their capital before the manager shares in profit. At 8% a year compounded over five years, US$100.0M of contributions earns a preferred return of US$46.93M.",
  },
  {
    question: "What is a GP catch-up?",
    answer:
      "A tier in which the manager receives all or most of each dollar until its share of total profit reaches the carry rate. With a 100% catch-up and 20% carry, the manager takes the next US$11.73M after the preferred return in the example.",
  },
  {
    question: "How is carried interest calculated?",
    answer:
      "With a full catch-up, and proceeds high enough to complete it, carried interest equals the carry rate times total profit. In the example that is 20% of US$100.0M, or US$20.0M. Below that level the manager receives less.",
  },
  {
    question: "What is the difference between a European and an American waterfall?",
    answer:
      "A European waterfall runs the tiers on the whole fund, so the manager is paid carry only after investors have all contributions and the preferred return back. An American waterfall runs them deal by deal. This calculator uses the whole-fund form.",
  },
];

export default function DistributionWaterfallCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ contributed: 100000000, proceeds: 200000000, prefPct: 8, years: 5, catchUpPct: 100, carryPct: 20 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = distributionWaterfall(v);
  const problem =
    v.contributed <= 0
      ? "Enter the capital contributed."
      : v.proceeds <= 0
        ? "Enter total proceeds."
        : v.carryPct >= 100
          ? "Carried interest has to be under 100%."
          : v.catchUpPct > 0 && v.catchUpPct <= v.carryPct
            ? "The catch-up share has to be above the carry rate, or zero for no catch-up."
            : v.catchUpPct > 100
              ? "The catch-up share cannot be more than 100%."
              : null;
  const rate = (x: number) => (Number.isFinite(x) ? pct(x, 2) : "not defined");
  const stage = v.proceeds <= v.contributed ? 0 : v.proceeds <= r.hurdleAt ? 1 : v.proceeds < r.fullCarryAt ? 2 : 3;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Distribution Waterfall Calculator: Carried Interest | Zenith"
      description="Split fund proceeds between LPs and the GP through a whole-fund distribution waterfall: return of capital, preferred return, catch-up and carried interest."
      eyebrow="Free tool / LPs and fund managers"
      h1="Distribution waterfall calculator for fund managers"
      intro="Enter contributions, total proceeds, the preferred return, the catch-up and the carry rate. The calculator returns what LPs and the GP receive at each tier."
      answer="A whole-fund waterfall returns capital first, then a preferred return, then a catch-up to the manager, then splits the rest. On US$100.0M contributed and US$200.0M returned after five years, with an 8% preferred return, a full catch-up and 20% carry, LPs receive US$180.0M and the GP US$20.0M."
      meta={["6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How is carried interest split in a distribution waterfall?">
        <div className="t-fields">
          <NumField label="Capital contributed" prefix="US$" step={5000000} value={v.contributed} onChange={set("contributed")} />
          <NumField label="Total proceeds" prefix="US$" step={5000000} value={v.proceeds} onChange={set("proceeds")} note="Everything available to distribute." />
          <NumField label="Preferred return" suffix="% a year" step={0.5} value={v.prefPct} onChange={set("prefPct")} note="Compounded yearly." />
          <NumField label="Years capital was outstanding" suffix="years" step={1} value={v.years} onChange={set("years")} />
          <NumField label="GP catch-up" suffix="%" step={10} value={v.catchUpPct} onChange={set("catchUpPct")} note="Share of the catch-up tier paid to the GP. Zero for none." />
          <NumField label="Carried interest" suffix="%" step={1} value={v.carryPct} onChange={set("carryPct")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Carried interest to the GP</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{money(r.gp)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {r.profit > 0 ? `${pct(r.gpSharePct, 1)} of ${money(r.profit)} of profit.` : "There is no profit to share."} LPs receive {money(r.lp)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `LPs receive ${money(r.lp)}, or ${times(r.lpMultiple)}`,
                    text: `A net return of ${rate(r.lpIrr)} a year over ${v.years} years. Before carry the fund returned ${times(r.grossMultiple)}, or ${rate(r.grossIrr)} a year.`,
                  },
                  {
                    title: `The preferred return is ${money(r.prefDue)}`,
                    text: `${pct(v.prefPct, 1)} a year compounded for ${v.years} years on ${money(v.contributed)}. The GP earns no carry until proceeds pass ${usd(r.hurdleAt)}.`,
                  },
                  {
                    title: v.catchUpPct <= 0 ? "There is no catch-up" : stage === 3 ? `The catch-up pays the GP ${money(r.tiers[2].gp)}` : stage === 2 ? `The GP is part-way through the catch-up` : "Proceeds do not reach the catch-up",
                    text:
                      v.catchUpPct <= 0
                        ? `The GP takes ${pct(v.carryPct, 0)} of proceeds above ${usd(r.hurdleAt)} only.`
                        : stage === 3
                        ? `After it the GP holds ${pct(v.carryPct, 0)} of all profit paid out so far. The catch-up is complete once proceeds reach ${usd(r.fullCarryAt)}.`
                        : stage === 2
                          ? `It has received ${money(r.tiers[2].gp)} of a possible ${money(r.catchUpFull * (v.catchUpPct / 100))}. The catch-up is complete once proceeds reach ${usd(r.fullCarryAt)}.`
                          : `The catch-up starts once proceeds pass ${usd(r.hurdleAt)}.`,
                  },
                  r.tiers[3].lp + r.tiers[3].gp > 0
                    ? {
                        title: `The last tier splits ${money(r.tiers[3].lp + r.tiers[3].gp)}`,
                        text: `${pct(100 - v.carryPct, 0)} to LPs and ${pct(v.carryPct, 0)} to the GP on every dollar above ${usd(r.fullCarryAt)}.`,
                      }
                    : {
                        title: "Proceeds do not reach the last tier",
                        text: `The ${pct(100 - v.carryPct, 0)} and ${pct(v.carryPct, 0)} split starts above ${usd(r.fullCarryAt)}.`,
                      },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Tier</th>
                      <th className="num">LPs</th>
                      <th className="num">GP</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.tiers.map((t) => (
                      <tr key={t.name}>
                        <td>{t.name}</td>
                        <td className="num">{money(t.lp)}</td>
                        <td className="num">{money(t.gp)}</td>
                      </tr>
                    ))}
                    <tr className="total">
                      <td>Total</td>
                      <td className="num">{money(r.lp)}</td>
                      <td className="num">{money(r.gp)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this waterfall reviewed by a Zenith partner before the terms go to investors." />
          <IndicativeFine kind="advice">All capital is treated as drawn at the start and all proceeds as paid at the end. Management fees, clawback and tax are left out.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The split of a fund's proceeds between investors and the manager through a four-tier, whole-fund waterfall."
        who="Fund managers setting terms for a first or second fund, and investors checking what a set of terms pays the manager at a given outcome."
        notFor="Deal-by-deal waterfalls, funds with several hurdles, or a final calculation under a signed partnership agreement, which follows its own wording."
      />

      <MethodBlock
        title="How the waterfall is worked out"
        how={
          <>
            <p>
              The calculator pays proceeds through four tiers in order and stops when the money runs out. Capital
              comes back first. The preferred return follows, compounded yearly on contributions for the years you
              enter.
            </p>
            <p>
              In the catch-up the GP takes its share of each dollar until it holds the carry rate of all profit paid
              so far. Whatever is left is split at the carry rate.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Tier 1 = contributions, to LPs"}</span>
            <span className="f">{"Tier 2 = contributions × ((1 + preferred return)^years − 1), to LPs"}</span>
            <span className="f">{"Tier 3 = carry × tier 2 ÷ (catch-up share − carry), shared at the catch-up share"}</span>
            <span className="f">{"Tier 4 = the rest: carry to the GP, the balance to LPs"}</span>
          </>
        }
        example={
          <>
            <p>
              A fund draws US$100,000,000 and returns US$200,000,000 five years later. Terms are an 8% preferred
              return, a 100% catch-up and 20% carry.
            </p>
            <p>
              Tier 1 returns US$100,000,000. Tier 2 is 100M × (1.08^5 − 1) = US$46,932,808. Tier 3 is 20% ×
              46,932,808 ÷ (100% − 20%) = US$11,733,202, all to the GP.
            </p>
            <p>
              That leaves US$41,333,990: US$33,067,192 to LPs and US$8,266,798 to the GP. The GP's total is
              US$20,000,000, which is 20% of the US$100,000,000 profit. LPs receive US$180,000,000, or 1.80x.
            </p>
            <p>
              At proceeds of US$150,000,000 the GP would receive US$3,067,192, about 6.1% of the profit, because the
              catch-up is not complete.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Real funds draw and distribute capital over several years, and the preferred return accrues on each
              drawdown from its own date. One drawdown and one distribution is a simplification.
            </p>
            <p>
              Fund documents differ on whether the preferred return compounds, whether fees count as contributions
              and how a clawback works. The signed agreement governs.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Fund placement at Zenith" to="/investment-banking/fund-placement" linkLabel="How equity and fund placement works">
        <p>
          Zenith supports fund placement for GPs: financial preparation, investor materials, LP mapping, diligence
          coordination and process management. Fund terms are part of the materials an investor reads.
        </p>
        <p className="t-mute">
          Family offices and institutional capital partners are approached according to mandate fit, with the scope
          and relevant permissions assessed for each transaction.
        </p>
        <p>
          <Link className="t-link" to="/gross-to-net-irr-calculator">
            Next: see what fees and carry take from a gross return →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock sources={[]} note="User inputs only. No outside figures are used, and the formulas are set out under Method." />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Test your fund terms before you go to investors"
        body="Bring your draft terms and target fund size. We will tell you how the waterfall reads to an investor and what to prepare before you raise."
      />
    </ToolPage>
  );
}
