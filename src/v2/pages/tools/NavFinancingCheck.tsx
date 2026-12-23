import { useState } from "react";
import {
  BarChart,
  Block,
  Chips,
  FaqBlock,
  HowZenithHelps,
  MethodBlock,
  NumField,
  QuestionList,
  SendPanel,
  ToolCTA,
  ToolFine,
  ToolPage,
  SourcesBlock,
  answerLines,
  usdShort,
  useExample,
  type Question,
  type Source,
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
      { label: "Buyout", pts: 3, note: "The deepest NAV lending market: cash-generating assets with established valuation practice." },
      { label: "Infrastructure or real estate", pts: 2, note: "Financeable with lenders who know real assets; asset-level borrowing is taken into account." },
      { label: "Growth equity", pts: 2, note: "Financeable, usually at lower LTVs than buyout portfolios." },
      { label: "Early-stage venture", pts: 0, note: "Hard to finance: valuations move, cash flows are distant. Few NAV lenders are active here." },
      { label: "Secondaries or fund of funds", pts: 3, note: "Diversified exposure that NAV lenders know well. Secondaries facilities run higher LTVs than primary ones." },
      { label: "Private credit (loan portfolios)", pts: 3, note: "Contractual cash flows; private credit NAV facilities can run far higher LTVs than private equity ones." },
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
      { label: "Over 30%", pts: 0, note: "Beyond typical for primary private equity NAV. Preferred equity, a secondary sale or a continuation vehicle may fit better; secondaries and private credit facilities are the exception." },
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
      { label: "Not formally valued", pts: 0, block: true, note: "A blocker until there is a valuation process a lender can rely on." },
    ],
  },
];

const SRC = {
  ilpa: { label: "ILPA, NAV-Based Facilities: Guidance for Limited Partners and General Partners", url: "https://ilpa.org/wp-content/uploads/2024/07/ILPA-Guidance-on-NAV-Facilities-2024.pdf", year: "July 2024" },
  proskauer: { label: "Proskauer, Insights on the NAV Financing Market, Full Year 2025 (survey of banks, non-bank lenders and borrowers)", url: "https://www.proskauer.com/report/insights-on-the-nav-financing-market-full-year-2025", year: "February 2026" },
  callan: { label: "Callan, NAV Loan Lenders: What Private Credit Investors Should Know (market estimate, LTV framework, lender types)", url: "https://www.callan.com/blog/nav-loan-lenders/", year: "March 2025" },
};
const SOURCES: Source[] = [
  SRC.ilpa,
  SRC.proskauer,
  SRC.callan,
  { label: "Macfarlanes, NAV facilities to private equity and private credit borrowers: PE NAV LTV covenants generally set below 30%; private credit NAV can reach up to 70%", url: "https://www.macfarlanes.com/insights/102lofm/nav-facilities-to-private-equity-and-private-credit-borrowers", year: "2024" },
  { label: "OakNorth, A complete guide to NAV finance: one lender's typical LTV support of about 10% to 15%", url: "https://oaknorth.co.uk/fund-finance/what-is-nav-finance/", year: "2026" },
  { label: "Ropes & Gray, NAV financing: a terrific tool for savvy fund sponsors (LTV test in place of a borrowing base)", url: "https://www.ropesgray.com/en/newsroom/alerts/2022/october/nav-financing-a-terrific-tool-for-savvy-fund-sponsors", year: "2022" },
];

/** Requested LTV bands, as a share of NAV. Illustrative, anchored on the sources above. */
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
      "Low. In Proskauer's survey of 2025 deals, most primary private equity NAV facilities closed below 25% LTV, with the largest share between 5% and 10%; secondaries facilities mostly closed at 25% to 50%. Callan (2025) frames a single primary fund at 10% to 20%. This tool uses 10% to 20% as an illustrative base case.",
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
    question: "What does NAV financing cost?",
    answer:
      "In Proskauer's 2025 survey, primary NAV facilities mostly priced under 5% over three-month Term SOFR, clustered at 4% to 5%, with upfront fees or OID mostly 1% to 2%. Secondaries facilities priced tighter, mostly under 3%. Pricing rises with LTV and concentration.",
  },
  {
    question: "Do LPs have to approve a NAV facility?",
    answer:
      "ILPA's 2024 guidance recommends that GPs seek LPAC consent before putting a NAV facility in place unless the LPA explicitly permits it, and seek LPAC consent for any facility used to fund a distribution, whatever the LPA says. It also recommends standard disclosures once a facility is in place.",
  },
  {
    question: "Does Zenith lend or run a fund?",
    answer:
      "No. Zenith arranges and structures NAV and LP financing with lending partners and is not running a fund. Any financing depends on diligence, fund documents and each lending partner's requirements.",
  },
];

/** Structure diagram: LPs → fund → holdco holding the portfolio, with the NAV lender secured on the holdco. */
function NavStructure() {
  const box = (x: number, y: number, w: number, h: number, t: string, sub?: string, ink?: boolean) => (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={ink ? "#161616" : "#FBFBF8"} stroke="#161616" strokeWidth="1" />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" fontSize="15" fontWeight="500" fill={ink ? "#FBFBF8" : "#161616"}>{t}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 16} textAnchor="middle" fontSize="12" fill={ink ? "#c4c2bc" : "#6b6b6b"}>{sub}</text>}
    </g>
  );
  const arrow = (x1: number, y1: number, x2: number, y2: number, dash?: boolean) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#161616" strokeWidth="1.25" strokeDasharray={dash ? "4 4" : undefined} markerEnd="url(#nav-ah)" />
  );
  const desc =
    "NAV financing structure: LPs commit to the fund; the fund owns a holdco that holds the portfolio companies; the NAV lender lends to the fund or holdco, secured on the holdco shares and distributions. Facility equals NAV times LTV, for example US$400M NAV at 15% is a US$60M facility.";
  return (
    <figure className="nav-struct">
      <style>{`.nav-struct .nav-phone{display:none}@media (max-width:640px){.nav-struct .nav-desk{display:none}.nav-struct .nav-phone{display:block}}`}</style>
      <svg className="nav-desk" viewBox="0 0 760 400" role="img" aria-labelledby="nav-t">
        <title id="nav-t">{desc}</title>
        <defs>
          <marker id="nav-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10" fill="none" stroke="#161616" strokeWidth="1.25" />
          </marker>
        </defs>
        {box(40, 20, 200, 56, "LPs", "Commitments, mostly called")}
        {arrow(140, 76, 140, 122)}
        {box(40, 124, 200, 56, "The fund", "GP manages")}
        {arrow(140, 180, 140, 226)}
        {box(40, 228, 200, 56, "Holdco or SPV", "Owns the portfolio")}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <line x1={140} y1={284} x2={40 + i * 66 + 22} y2={326} stroke="#9a9893" strokeWidth="1" />
            <rect x={40 + i * 66} y={326} width={44} height={36} fill="#F4F3F0" stroke="#9a9893" />
            <text x={40 + i * 66 + 22} y={349} textAnchor="middle" fontSize="12" fill="#474747">{["Co A", "Co B", "Co C", "…"][i]}</text>
          </g>
        ))}
        {box(500, 124, 220, 56, "NAV lender", "Bank or private credit fund", true)}
        {arrow(500, 152, 244, 152)}
        <text x="372" y="142" textAnchor="middle" fontSize="13" fill="#161616">Facility = NAV × LTV</text>
        {arrow(500, 170, 244, 248, true)}
        <text x="400" y="232" textAnchor="middle" fontSize="12" fill="#6b6b6b">Secured on holdco shares</text>
        <text x="400" y="248" textAnchor="middle" fontSize="12" fill="#6b6b6b">and distribution accounts</text>
        <rect x="500" y="228" width="220" height="134" fill="#F4F3F0" />
        <text x="516" y="252" fontSize="12" fontWeight="500" fill="#6b6b6b" letterSpacing="1">WORKED EXAMPLE</text>
        <text x="516" y="280" fontSize="15" fill="#161616">NAV US$400M</text>
        <text x="516" y="304" fontSize="15" fill="#161616">× LTV 15%</text>
        <line x1="516" x2="704" y1="316" y2="316" stroke="#161616" />
        <text x="516" y="342" fontSize="17" fontWeight="500" fill="#161616">= US$60M facility</text>
      </svg>
      <svg className="nav-phone" viewBox="0 0 340 520" role="img" aria-label={desc}>
        <defs>
          <marker id="nav-ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10" fill="none" stroke="#161616" strokeWidth="1.25" />
          </marker>
        </defs>
        {[
          ["LPs", "Commitments, mostly called", false],
          ["The fund", "GP manages", false],
          ["Holdco or SPV", "Owns the portfolio companies", false],
          ["NAV lender", "Lends against the holdco, NAV × LTV", true],
        ].map(([t, sub, ink], i) => (
          <g key={String(t)}>
            <rect x="20" y={10 + i * 96} width="300" height="60" fill={ink ? "#161616" : "#FBFBF8"} stroke="#161616" />
            <text x="170" y={36 + i * 96} textAnchor="middle" fontSize="17" fontWeight="500" fill={ink ? "#FBFBF8" : "#161616"}>{String(t)}</text>
            <text x="170" y={56 + i * 96} textAnchor="middle" fontSize="13" fill={ink ? "#c4c2bc" : "#6b6b6b"}>{String(sub)}</text>
            {i < 3 && <line x1="170" y1={72 + i * 96} x2="170" y2={102 + i * 96} stroke="#161616" strokeWidth="1.25" markerEnd="url(#nav-ah2)" markerStart={i === 2 ? "url(#nav-ah2)" : undefined} />}
          </g>
        ))}
        <rect x="20" y="404" width="300" height="104" fill="#F4F3F0" />
        <text x="36" y="428" fontSize="12" fontWeight="500" fill="#6b6b6b" letterSpacing="1">WORKED EXAMPLE</text>
        <text x="36" y="456" fontSize="15" fill="#161616">NAV US$400M × LTV 15%</text>
        <text x="36" y="488" fontSize="20" fontWeight="500" fill="#161616">= US$60M facility</text>
      </svg>
      <figcaption className="t-note">
        A typical fund-level NAV facility. LP financing works the same way one level up: the borrower is the LP and
        the collateral is its fund interests.
      </figcaption>
    </figure>
  );
}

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
  const opt0 = (q: Q) => q.options[answers[q.id]];
  /* Secondaries and private credit portfolios close at higher LTVs (Proskauer 2026: secondaries mostly 25% to 50%;
     Macfarlanes 2024: private credit up to 70%), so 20%+ requests are scored as typical for them. */
  const highLtvOK = answers.strategy === 4 || answers.strategy === 5;
  const opt = (q: Q): Opt => {
    const o = opt0(q);
    if (q.id === "ltv" && highLtvOK && answers.ltv >= 2)
      return {
        ...o,
        pts: answers.ltv === 2 ? 3 : 2,
        note:
          answers.ltv === 2
            ? "Typical for a secondaries or private credit portfolio: Proskauer's 2025 survey found most secondaries facilities closed at 25% to 50% LTV."
            : "Possible for a secondaries or private credit portfolio (most secondaries facilities closed at 25% to 50% in 2025; private credit NAV can reach about 70%), with tighter tests above that.",
      };
    return o;
  };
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
  // Disqualifying shapes cap the read: very few assets, one asset over 40%, or early-stage venture.
  const capped = complete && (answers.count === 0 || answers.largest === 0 || answers.strategy === 3);
  const read = blocked
    ? { label: "Not eligible as structured", sub: "Something in the answers rules out NAV financing today. The next steps below show what would need to change, and the alternatives." }
    : pct >= 75 && !capped
      ? { label: "Strong candidate", sub: "The portfolio and documents look like what NAV lenders finance. The work now is the pack and a competitive lender process." }
      : pct >= 55
        ? {
          label: "Possible, with conditions",
          sub: capped
            ? "The rest of the profile is strong, but the portfolio's shape (very few assets, one dominant asset, or early-stage venture) limits NAV lending to a few lenders at low LTVs. A secondary sale or a facility on a diversified subset may fit better."
            : "Financeable, but expect a lower LTV, tighter concentration tests or conditions on documents or valuations.",
        }
        : { label: "Unlikely today", sub: "Several factors work against NAV lending. Alternatives such as a secondary sale or preferred equity may fit better." };

  // Over 30% is beyond typical NAV lending: show the 10-20% base case. Concentrated portfolios are capped at 10%.
  const overReach = complete && answers.ltv === 3 && !highLtvOK;
  const concentrated = complete && (answers.count <= 1 || answers.largest <= 1);
  let band: [number, number] = complete
    ? overReach
      ? LTV_BAND[1]
      : highLtvOK && answers.ltv === 3
        ? [0.3, 0.5]
        : LTV_BAND[answers.ltv]
    : LTV_BAND[1];
  if (concentrated) band = [Math.min(band[0], 0.05), Math.min(band[1], 0.1)];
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
    if (answers.ltv >= 2 && highLtvOK) steps.push("Approach lenders who specialise in secondaries or private credit NAV: they size at higher LTVs than primary private equity lenders, with tighter LTV tests and cash sweeps.");
    if (answers.ltv >= 2 && !highLtvOK) steps.push("Model the facility at 10% to 20% LTV as the base case. Above that, compare the cost with preferred equity or a continuation vehicle.");
    if (answers.strategy === 3) steps.push("Early-stage venture NAV is hard to finance. A secondary sale of fund interests or of a strip of the portfolio may be the practical route.");
    if (answers.valuation >= 2) steps.push("Move to quarterly valuations with independent support; most lenders will make it a condition.");
    if (answers.purpose === 1) steps.push("Prepare the LP communication: why borrowing to distribute is in the LPs' interest, and how the facility is repaid.");
    if (navM < 50) steps.push("At this size, a lender focused on smaller portfolios or a secondary sale is often the better route.");
    steps.push("Run a competitive process with several NAV lenders on the same timeline, and compare LTV, pricing, tests and cash sweep terms, not only the margin.");
  }

  const qsForLines = QUESTIONS as Question[];
  const resultText = complete
    ? `${NAME}: ${read.label} (${pct}/100). ${role === "gp" ? "GP" : "LP"}, NAV ${usdShort(navM * 1e6)}. Indicative facility: ${usdShort(facLo)} to ${usdShort(facHi)} (${Math.round(band[0] * 100)}% to ${Math.round(band[1] * 100)}% of NAV).`
    : "";

  return (
    <ToolPage
      path={TOOL_PATH}
      title="NAV Financing Check: Eligibility and LTV for GPs | Zenith"
      description="Free NAV financing check for GPs and LPs: an eligibility read across nine factors, an indicative facility size from NAV and LTV, and next steps."
      eyebrow="Free tool / Fund finance"
      h1="NAV Financing Eligibility Check"
      intro="NAV financing lends against the value of a fund's portfolio, and lenders mainly look at size, fund life, diversification, strategy, documents and the LTV you want. Enter the NAV and answer eight questions to get an eligibility read, an indicative facility size and next steps, for GPs and LPs."
      answer="NAV financing is a loan to a private fund, or to an investor in funds, secured on the value of the portfolio rather than on uncalled LP commitments. Most primary NAV facilities closed below 25% loan-to-value in 2025, often at 5% to 10%, mostly priced under 5% over SOFR. Specialist private credit funds provide most of it."
      meta={["For GPs and LPs", "NAV plus 8 questions", "No sign-up"]}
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
                    <p className="t-label">
                      {overReach || concentrated ? "Indicative facility, base case" : "Indicative facility at your requested LTV"}
                    </p>
                    <p className="t-big" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>
                      {usdShort(facLo)} to {usdShort(facHi)}
                    </p>
                    <p className="t-mute t-small">
                      {Math.round(band[0] * 100)}% to {Math.round(band[1] * 100)}% of {usdShort(navM * 1e6)} NAV.
                      {overReach && " Your requested LTV is beyond typical NAV lending, so this shows the 10% to 20% base case."}
                      {concentrated && " Capped at 10% because the portfolio is concentrated."} Illustrative only; lenders
                      size on their own haircuts and tests.
                    </p>
                  </div>
                </div>
              )}

              <BarChart
                title="Factor scores out of 3. Darker bars are the factors that hold the read back."
                max={3}
                format={(n) => `${n}/3`}
                rows={[
                  { label: "Size", value: sizePts, highlight: sizePts <= 1 },
                  ...QUESTIONS.map((q) => ({ label: q.factor, value: opt(q).pts, highlight: opt(q).pts <= 1 })),
                ]}
              />
              {!blocked && (
                <BarChart
                  title={`Facility against NAV: the indicative range is ${Math.round(band[0] * 100)}% to ${Math.round(band[1] * 100)}% of ${usdShort(navM * 1e6)}.`}
                  format={(n) => usdShort(n)}
                  rows={[
                    { label: "Fund NAV", value: navM * 1e6 },
                    { label: "Facility, high end", value: facHi, highlight: true },
                    { label: "Facility, low end", value: facLo, highlight: true },
                  ]}
                />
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
                is not running a fund. Any financing is subject to diligence, fund documents and each
                lending partner's requirements.
              </ToolFine>
            </div>
          )}
        </div>
      </Block>

      <Block tone="panel" label="NAV financing explained" title="What it is, what it costs, who lends." lead="The market in numbers, from ILPA's 2024 guidance, Proskauer's survey of 2025 deals and Callan's 2025 lender review. Figures describe the market, not any facility Zenith is arranging.">
        <div className="t-cards">
          {[
            ["What it is", "A loan to a fund, or to an LP, sized on the net asset value of the portfolio. If the loan grows past the agreed LTV, the borrower repays part of it or cash from the assets is swept to bring it back, and LTV tends to fall as assets are sold (ILPA, 2024)."],
            ["Typical LTV", "Low. Most primary PE facilities closed below 25% LTV in 2025, the largest share at 5% to 10%. Secondaries facilities mostly closed at 25% to 50% (Proskauer, 2026). Callan frames a single primary fund at 10% to 20%."],
            ["Pricing", "Primary facilities mostly under 5% over three-month Term SOFR, clustered at 4% to 5%; upfront fees or OID mostly 1% to 2%. Secondaries priced tighter, mostly under 3% (Proskauer, 2026). Tenors are typically 3 to 5 years (Callan, 2025)."],
            ["Who lends", "Mainly specialist private credit funds: stand-alone NAV managers and large private credit platforms. Banks have largely pulled back because of capital requirements; insurers lend to larger funds (Callan, 2025)."],
            ["Market size", "Estimates depend on the definition. Callan put the market at around US$50 billion in early 2025, growing about 20% a year towards US$150 billion by 2030. Other published estimates run higher."],
            ["What it funds", "Follow-on investments are the most cited use in primary facilities, with portfolio company debt a distant second; secondaries facilities mainly fund portfolio acquisitions. The most common primary facility size was US$100M to US$250M (Proskauer, 2026)."],
          ].map(([t, d], i) => (
            <div className="t-card" key={t}>
              <p className="t-label">{String(i + 1).padStart(2, "0")}</p>
              <h3 style={{ marginTop: 10 }}>{t}</h3>
              <p className="t-mute t-small" style={{ marginTop: 8 }}>
                {d}
              </p>
            </div>
          ))}
        </div>

        <div className="t-table-wrap" style={{ marginTop: 40 }}>
          <table className="t-table">
            <thead>
              <tr>
                <th>Compared on</th>
                <th>Subscription line</th>
                <th>NAV facility</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Secured on", "Uncalled LP commitments", "The portfolio's value: holdco shares, distributions"],
                ["Fund stage", "Investment period, while capital is still being called", "Built portfolio, harvest years or later"],
                ["Sized by", "Commitments of eligible LPs", "NAV × LTV, with concentration haircuts"],
                ["Repaid from", "Capital calls", "Distributions and exits, often with a cash sweep"],
                ["Typical use", "Bridging capital calls", "Follow-ons, portfolio debt, liquidity"],
              ].map(([k, a, b]) => (
                <tr key={k}>
                  <td><strong style={{ fontWeight: 500 }}>{k}</strong></td>
                  <td>{a}</td>
                  <td>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="t-card" style={{ marginTop: 40 }}>
          <p className="t-label">ILPA guidance, July 2024</p>
          <ul className="t-list" style={{ marginTop: 12 }}>
            <li>Seek LPAC consent before putting a NAV facility in place, unless the LPA explicitly permits one.</li>
            <li>Seek LPAC consent for any facility used to fund a distribution, whatever the LPA says.</li>
            <li>New LPAs should define NAV facilities and set guardrails on their use.</li>
            <li>Once a facility is in place, disclose its rationale, size, amounts drawn and LTV at first drawing.</li>
          </ul>
          <p className="t-note" style={{ marginTop: 12 }}>
            The guidance covers private equity funds borrowing at fund level, not secondaries, private credit or
            closed-end real estate funds.
          </p>
        </div>
        <ToolFine>
          Sources: <a href={SRC.ilpa.url}>ILPA (July 2024)</a>, <a href={SRC.proskauer.url}>Proskauer (February 2026)</a>,{" "}
          <a href={SRC.callan.url}>Callan (March 2025)</a>. Survey results describe respondents' facilities and may not
          match the whole market.
        </ToolFine>
      </Block>

      <MethodBlock
        title="How the check works."
        diagram={<NavStructure />}
        how={
          <>
            <p>
              The check scores nine factors from 0 to 3: size, from the NAV you enter, and eight answers on fund life,
              diversification, concentration, strategy, the LTV you want, fund documents, use of proceeds and
              valuations. Each answer carries a short note on how NAV lenders usually read it.
            </p>
            <p>
              Two answers block the read outright: fund documents that restrict borrowing or transfer, and assets that
              are not formally valued. Three shapes cap the read at "Possible, with conditions" however strong the rest
              is: one to three assets, a single asset over 40% of NAV, or an early-stage venture portfolio.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">Score = (sum of nine factor points ÷ 27) × 100</span>
            <span className="f">Read: 75 or more = strong candidate; 55 to 74 = possible, with conditions; below 55 = unlikely today</span>
            <span className="f">Indicative facility = NAV × LTV band (10% to 20% base case; capped at 10% for concentrated portfolios)</span>
            <span className="f">Secondaries or private credit: 20% to 30% scores 3 and over 30% scores 2, sized at 30% to 50%; other strategies above 30% fall back to the 10% to 20% base case</span>
          </>
        }
        example={
          <>
            <p>
              A GP with a US$400M buyout fund in its harvest years, 10 to 19 companies, the largest at 10% to 25% of
              NAV, asking for 10% to 20% LTV to fund follow-ons, with LPAC consent still to obtain and quarterly GP
              valuations audited annually.
            </p>
            <p>
              Points: size 3, fund life 3, diversification 2, concentration 2, strategy 3, LTV 3, documents 1, use of
              proceeds 3, valuations 2. That is 22 of 27, a score of 81: a strong candidate. The indicative facility is
              US$400M × 10% to 20% = US$40M to US$80M. The tool lists three next steps, in this order: assemble the
              lender pack, have counsel read the LPA's borrowing and pledge limits and plan the LPAC consent (the step
              triggered by the consent answer), then run a competitive process with several NAV lenders.
            </p>
          </>
        }
        limits={
          <>
            <p>
              This is a self-assessment against how NAV lenders commonly look at a portfolio. Real sizing depends on
              each lender's haircuts by asset, concentration limits, eligibility rules and cash sweep, and on the
              valuations a lender is prepared to rely on.
            </p>
            <p>
              The LTV bands are illustrative, anchored on Proskauer's survey of 2025 facilities and on public law-firm
              and lender material, not on any lender's credit policy. Secondaries and private credit portfolios are
              scored for higher LTVs, in line with the same sources (30% to 50% for a request above 30%), but private
              credit facilities can run higher still, so a credit fund should treat those bands as conservative.
            </p>
          </>
        }
      />

      <HowZenithHelps to="/investment-management/lp-liquidity-and-nav-financing" linkLabel="LP Liquidity and NAV Financing at Zenith">
        <p>
          Zenith arranges and structures NAV facilities, LP financing against fund interests and GP commitment
          financing with lending partners. We read the fund documents, build the lender pack, run several lenders
          on one timeline and compare LTV, tests and pricing side by side.
        </p>
        <p className="t-mute">
          Zenith is not running a fund. This is arranging and structuring with lending partners, not a
          pooled investment product or a promise of financing.
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={SOURCES}
        note="The LTV bands and the 0 to 3 factor scores are Zenith's illustrative method, anchored on the sources above; they are not a survey of closed facilities."
      />

      <ToolCTA
        toolName={NAME}
        title="Liquidity against the portfolio, on your terms."
        body="Send us the read and the fund details. We will tell you which lending partners fit the portfolio, and if a secondary or preferred equity is the better answer, we will say so."
      />
    </ToolPage>
  );
}
