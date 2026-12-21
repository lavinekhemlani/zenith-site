import { useState } from "react";
import {
  Block,
  Chips,
  FaqBlock,
  HowZenithHelps,
  NumField,
  QuestionList,
  SendPanel,
  ToolCTA,
  ToolFine,
  ToolPage,
  answerLines,
  usdShort,
  useExample,
  type Question,
  type ToolFaq,
} from "@/v2/components/toolkit";

export const TOOL_PATH = "/nav-financing-check";
const SLUG = "nav-financing-check";
const NAME = "NAV Financing Eligibility Check";

type Role = "gp" | "lp";
/** pts 0-3 per factor; block = rules NAV lending out as structured. */
type Opt = { label: string; pts: number; block?: boolean; note: string };
type Q = Question & { factor: string; options: Opt[] };

const QUESTIONS: Q[] = [
  {
    id: "vintage",
    factor: "Fund life",
    text: "Where is the fund, or the main funds, in its life?",
    options: [
      { label: "Still investing (roughly the first one to four years)", pts: 1, note: "NAV lenders prefer built portfolios. While capital is still being called, a subscription line against LP commitments is usually the better fit." },
      { label: "Built portfolio, harvesting (roughly years four to eight)", pts: 3, note: "The sweet spot for NAV lending: a built, valued portfolio with distributions ahead." },
      { label: "Late life (eight years or more, or in extensions)", pts: 2, note: "Financeable, but lenders look closely at the remaining assets, concentration and the exit timetable." },
      { label: "Mixed vintages: a secondaries portfolio or fund of funds", pts: 3, note: "Diversification across vintages and managers tends to support NAV lending." },
    ],
  },
  {
    id: "count",
    factor: "Diversification",
    text: "How many portfolio companies or assets sit in the NAV?",
    options: [
      { label: "One to three", pts: 0, note: "Very concentrated. Few NAV lenders will look at it, and those that do lend at low LTVs against single-asset risk." },
      { label: "Four to nine", pts: 1, note: "Concentrated. Expect a lower LTV and tighter concentration limits." },
      { label: "Ten to 19", pts: 2, note: "Reasonable diversification for most NAV lenders." },
      { label: "Twenty or more", pts: 3, note: "Well diversified, which supports a higher LTV and better pricing." },
    ],
  },
  {
    id: "largest",
    factor: "Concentration",
    text: "What share of NAV is the largest single asset?",
    options: [
      { label: "Over 40%", pts: 0, note: "One asset drives the outcome. Lenders size the facility around that asset's downside." },
      { label: "25% to 40%", pts: 1, note: "High. Expect concentration limits or the largest asset to be excluded from the borrowing base." },
      { label: "10% to 25%", pts: 2, note: "Manageable for most lenders." },
      { label: "Under 10%", pts: 3, note: "Low concentration, a positive for sizing." },
    ],
  },
  {
    id: "strategy",
    factor: "Strategy",
    text: "What is the strategy of the underlying assets?",
    options: [
      { label: "Buyout or private credit", pts: 3, note: "The deepest NAV lending market: cash-generating assets with established valuation practice." },
      { label: "Infrastructure or real estate", pts: 2, note: "Financeable with lenders who know real assets; asset-level debt is taken into account." },
      { label: "Growth equity", pts: 2, note: "Financeable, usually at lower LTVs than buyout portfolios." },
      { label: "Early-stage venture", pts: 0, note: "Hard to finance: valuations move, cash flows are distant. Few NAV lenders are active here." },
      { label: "Secondaries or fund of funds", pts: 3, note: "Diversified exposure that NAV lenders know well." },
    ],
  },
  {
    id: "ltv",
    factor: "LTV appetite",
    text: "What loan-to-value are you looking for?",
    help: "Facility size as a share of NAV.",
    options: [
      { label: "Under 10%", pts: 3, note: "Conservative. Widely available for a suitable portfolio." },
      { label: "10% to 20%", pts: 3, note: "Within the range NAV lenders commonly provide." },
      { label: "20% to 30%", pts: 1, note: "Possible for diversified, mature portfolios, usually at a higher cost and with tighter tests." },
      { label: "Over 30%", pts: 0, note: "Beyond typical NAV lending. Preferred equity, a secondary sale or a continuation vehicle may fit better." },
    ],
  },
  {
    id: "docs",
    factor: "Fund documents",
    text: "Do the fund documents permit it?",
    help: "GPs: borrowing and pledging at fund level under the LPA. LPs: pledging the interest, and GP consent to it.",
    options: [
      { label: "Yes, explicitly, within limits we meet", pts: 3, note: "Clear permission removes the most common blocker." },
      { label: "Silent or unclear", pts: 1, note: "Needs a legal read of the LPA and side letters before any lender will commit." },
      { label: "Permitted with LPAC, LP or GP consent we have not sought yet", pts: 1, note: "Achievable, but the consent process sets the timetable." },
      { label: "No: borrowing or transfer is restricted", pts: 0, block: true, note: "As structured, the documents rule it out. An amendment, a different structure or a secondary sale would be needed." },
    ],
  },
  {
    id: "purpose",
    factor: "Use of proceeds",
    text: "What is the money for?",
    options: [
      { label: "Follow-on investments or add-ons in the portfolio", pts: 3, note: "A use lenders and LPs readily understand." },
      { label: "Distributions to LPs", pts: 2, note: "Common, but expect LP scrutiny; communicate clearly with the LPAC." },
      { label: "Liquidity for an LP, or refinancing", pts: 2, note: "Workable; lenders will want the repayment source spelled out." },
      { label: "Fund expenses or the management company", pts: 1, note: "Usually a GP or management company financing rather than a NAV facility." },
    ],
  },
  {
    id: "valuation",
    factor: "Valuations",
    text: "How are the assets valued?",
    options: [
      { label: "Quarterly, with independent valuation support, audited annually", pts: 3, note: "The standard lenders like to see." },
      { label: "Quarterly by the GP, audited annually", pts: 2, note: "Acceptable to most lenders; expect them to apply their own haircuts." },
      { label: "Annually or ad hoc", pts: 1, note: "Lenders will ask for more frequent valuations as a condition." },
      { label: "Not formally valued", pts: 0, note: "A blocker until there is a valuation process a lender can rely on." },
    ],
  },
];

const LTV_BAND: [number, number][] = [
  [0.05, 0.1],
  [0.1, 0.2],
  [0.2, 0.3],
  [0.3, 0.35],
];

const FAQ: ToolFaq[] = [
  {
    question: "What is NAV financing?",
    answer:
      "A loan to a fund, or to an investor in funds, secured against the net asset value of the underlying portfolio rather than against uncalled LP commitments. It is usually used by funds with built portfolios to fund follow-ons, provide liquidity or bridge to exits.",
  },
  {
    question: "What LTV do NAV lenders typically offer?",
    answer:
      "NAV facilities are generally conservative, commonly in the range of about 10% to 20% of NAV, with some lenders going higher for diversified, mature portfolios at a higher cost. Concentration, strategy and fund documents all move the number.",
  },
  {
    question: "How is NAV financing different from a subscription line?",
    answer:
      "A subscription line is secured against LP commitments that have not yet been called, so it suits funds still investing. A NAV facility is secured against the portfolio itself, so it suits funds that are largely invested.",
  },
  {
    question: "Can an LP borrow against fund interests?",
    answer:
      "Often, yes, subject to the fund documents, transfer restrictions and GP consent. The lender assesses the underlying funds, their diversification and expected distributions. A secondary sale is the alternative when financing does not fit.",
  },
  {
    question: "Does Zenith lend or run a fund?",
    answer:
      "No. Zenith arranges and structures NAV and LP financing with lending partners and is not currently running a fund. Any financing depends on diligence, fund documents and each lending partner's requirements.",
  },
];

const EXAMPLE: Record<string, number> = { vintage: 1, count: 2, largest: 2, strategy: 0, ltv: 1, docs: 2, purpose: 0, valuation: 1 };

export default function NavFinancingCheck() {
  const [role, setRole] = useState<Role>("gp");
  const [nav, setNav] = useState(400);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const example = () => {
    setRole("gp");
    setNav(400);
    setAnswers(EXAMPLE);
  };
  useExample(example);

  const complete = QUESTIONS.every((q) => answers[q.id] !== undefined);
  const opt = (q: Q) => q.options[answers[q.id]];
  const navM = Math.max(0, nav);
  const sizePts = navM >= 250 ? 3 : navM >= 50 ? 2 : navM >= 20 ? 1 : 0;
  const sizeNote =
    navM >= 250
      ? "Large enough for most NAV lenders."
      : navM >= 50
        ? "Within reach of many NAV lenders, though the smallest facilities have fewer options."
        : "Small for most NAV lenders. A secondary sale, or a lender focused on smaller portfolios, may fit better.";
  const pts = complete ? QUESTIONS.reduce((s, q) => s + opt(q).pts, 0) + sizePts : 0;
  const max = QUESTIONS.length * 3 + 3;
  const pct = Math.round((pts / max) * 100);
  const blocked = complete && QUESTIONS.some((q) => opt(q).block || (q.id === "valuation" && opt(q).pts === 0));
  const read = blocked
    ? { label: "Not eligible as structured", sub: "Something in the answers rules out NAV financing today. The next steps below show what would need to change, and the alternatives." }
    : pct >= 75
      ? { label: "Strong candidate", sub: "The portfolio and documents look like what NAV lenders finance. The work now is the pack and a competitive lender process." }
      : pct >= 55
        ? { label: "Possible, with conditions", sub: "Financeable, but expect a lower LTV, tighter concentration tests or conditions on documents or valuations." }
        : { label: "Unlikely today", sub: "Several factors work against NAV lending. Alternatives such as a secondary sale or preferred equity may fit better." };

  const band = complete ? LTV_BAND[answers.ltv] : LTV_BAND[1];
  const facLo = navM * 1e6 * band[0];
  const facHi = navM * 1e6 * band[1];

  const steps: string[] = [];
  if (complete) {
    steps.push(
      role === "gp"
        ? "Assemble the pack: LPA and side letters, the latest quarterly report and valuations, a portfolio summary with company-level financials, and a cash flow and distribution forecast."
        : "Assemble the pack: the fund documents and transfer provisions, capital account statements, the latest quarterly reports for each fund, and expected distributions.",
    );
    if (answers.docs === 1 || answers.docs === 2) steps.push(role === "gp" ? "Have counsel read the LPA's borrowing and pledge limits, and plan the LPAC consent before approaching lenders." : "Confirm the transfer and pledge provisions, and approach the GP for consent early: it sets the timetable.");
    if (answers.docs === 3) steps.push("The documents restrict it today. Consider an LPA amendment with LP consent, a different borrower structure, or a secondary sale instead.");
    if (answers.vintage === 0) steps.push("While the fund is still calling capital, compare a subscription line or a hybrid facility with a NAV facility.");
    if (answers.count <= 1 || answers.largest <= 1) steps.push("Expect concentration limits. Model the facility with the largest assets haircut or excluded, and consider financing a diversified subset.");
    if (answers.ltv >= 2) steps.push("Model the facility at 10% to 20% LTV as the base case. Above that, compare the cost with preferred equity or a continuation vehicle.");
    if (answers.strategy === 3) steps.push("Early-stage venture NAV is hard to finance. A secondary sale of fund interests or of a strip of the portfolio may be the practical route.");
    if (answers.valuation >= 2) steps.push("Move to quarterly valuations with independent support; most lenders will make it a condition.");
    if (answers.purpose === 1) steps.push("Prepare the LP communication: why borrowing to distribute is in the LPs' interest, and how the facility is repaid.");
    if (navM < 50) steps.push("At this size, a lender focused on smaller portfolios or a secondary sale is often the better route.");
    steps.push("Run a competitive process with several NAV lenders on the same timeline, and compare LTV, pricing, tests and cash sweep terms, not only the margin.");
  }

  const qsForLines = QUESTIONS as Question[];
  const resultText = complete
    ? `${NAME}: ${read.label} (${pct}/100). ${role === "gp" ? "GP" : "LP"}, NAV ${usdShort(navM * 1e6)}. Indicative facility at requested LTV: ${usdShort(facLo)} to ${usdShort(facHi)}.`
    : "";

  return (
    <ToolPage
      title="NAV Financing Eligibility Check for GPs and LPs | Zenith"
      description="Free NAV financing eligibility check for GPs and LPs. Enter fund size, vintage, diversification and LTV appetite to get an eligibility read, an indicative facility size and next steps."
      eyebrow="Free tool / Investment Management"
      h1="NAV Financing Eligibility Check"
      intro="NAV financing lends against the value of a fund's portfolio, and lenders mainly look at size, fund life, diversification, strategy, documents and the LTV you want. Answer ten questions to get an eligibility read, an indicative facility size and next steps, for GPs and LPs."
      meta={["For GPs and LPs", "10 questions", "No sign-up"]}
    >
      <Block narrow label="The check" title="Tell us about the portfolio.">
        <div style={{ display: "grid", gap: 24, borderTop: "2px solid var(--t-ink)", paddingTop: 22, marginBottom: 28 }}>
          <Chips<Role>
            label="Who is asking?"
            value={role}
            onChange={setRole}
            options={[
              { value: "gp", label: "GP: fund-level facility" },
              { value: "lp", label: "LP: against fund interests" },
            ]}
          />
          <NumField
            label={role === "gp" ? "Fund NAV (US$ millions)" : "NAV of the fund interests (US$ millions)"}
            prefix="US$"
            suffix="M"
            step={10}
            value={nav}
            onChange={setNav}
            note="Latest reported net asset value."
          />
        </div>
        <QuestionList
          questions={QUESTIONS}
          answers={answers}
          onAnswer={(id, i) => setAnswers((a) => ({ ...a, [id]: i }))}
          onExample={example}
          onReset={() => setAnswers({})}
        />

        <div id="result" style={{ marginTop: 56 }}>
          {!complete ? (
            <div className="t-result">
              <p className="t-label">Your eligibility read</p>
              <p className="t-mute" style={{ marginTop: 10 }}>
                Answer all {QUESTIONS.length} questions to see the read, an indicative facility size and next steps.
              </p>
            </div>
          ) : (
            <div className="t-result">
              <p className="t-label">Eligibility read</p>
              <p className="t-big" style={{ fontWeight: 300, fontSize: "clamp(40px, 7vw, 64px)", lineHeight: 1.04, letterSpacing: "-0.03em", marginTop: 12 }}>
                {read.label}
              </p>
              <div className="t-meter" aria-hidden style={{ marginTop: 16 }}>
                <span style={{ width: `${pct}%` }} />
              </div>
              <p className="t-note" style={{ marginTop: 8 }}>
                {pct} / 100 across nine factors
              </p>
              <p style={{ marginTop: 16 }}>{read.sub}</p>

              {!blocked && (
                <div className="t-cards" style={{ marginTop: 32 }}>
                  <div className="t-card">
                    <p className="t-label">Indicative facility at your requested LTV</p>
                    <p className="t-big" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>
                      {usdShort(facLo)} to {usdShort(facHi)}
                    </p>
                    <p className="t-mute t-small">
                      {Math.round(band[0] * 100)}% to {Math.round(band[1] * 100)}% of {usdShort(navM * 1e6)} NAV. Illustrative
                      only; lenders size on their own haircuts and tests.
                    </p>
                  </div>
                </div>
              )}

              <div style={{ marginTop: 44 }}>
                <p className="t-label" style={{ marginBottom: 14 }}>
                  Factor by factor
                </p>
                <div className="t-rows">
                  <div className="t-row">
                    <span className="n">{sizePts}/3</span>
                    <div>
                      <h3>Size</h3>
                      <p>{sizeNote}</p>
                    </div>
                  </div>
                  {QUESTIONS.map((q) => (
                    <div className="t-row" key={q.id}>
                      <span className="n">{opt(q).pts}/3</span>
                      <div>
                        <h3>
                          {q.factor}
                          {opt(q).block && <span className="t-tag solid">Blocker</span>}
                        </h3>
                        <p>{opt(q).note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 44 }}>
                <p className="t-label" style={{ marginBottom: 14 }}>
                  Next steps
                </p>
                <div className="t-rows">
                  {steps.map((s, i) => (
                    <div className="t-row" key={s}>
                      <span className="n">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <p style={{ marginTop: 0, color: "var(--t-ink)" }}>{s}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 48 }}>
                <SendPanel
                  slug={SLUG}
                  toolName={NAME}
                  answers={[`Role: ${role.toUpperCase()}`, `NAV: US$${navM}M`, answerLines(qsForLines, answers)].join("\n")}
                  result={resultText}
                />
              </div>
              <ToolFine>
                A self-assessment, not an offer or a commitment to finance. Zenith arranges with lending partners and
                is not currently running a fund. Any financing is subject to diligence, fund documents and each
                lending partner's requirements.
              </ToolFine>
            </div>
          )}
        </div>
      </Block>

      <HowZenithHelps to="/investment-management/lp-liquidity-and-nav-financing" linkLabel="LP Liquidity and NAV Financing at Zenith">
        <p>
          Zenith arranges and structures NAV facilities, LP financing against fund interests and GP commitment
          financing with lending partners. We read the fund documents, build the lender pack, run several lenders
          on one timeline and compare LTV, tests and pricing side by side.
        </p>
        <p className="t-mute">
          Zenith is not currently running a fund. This is arranging and structuring with lending partners, not a
          pooled investment product or a promise of financing.
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <ToolCTA
        toolName={NAME}
        title="Liquidity against the portfolio, on your terms."
        body="Send us the read and the fund details. We will tell you which lending partners fit the portfolio, and if a secondary or preferred equity is the better answer, we will say so."
      />
    </ToolPage>
  );
}
