import { useState } from "react";
import {
  BarChart,
  Block,
  Chips,
  FaqBlock,
  HowZenithHelps,
  MethodBlock,
  NumField,
  SendPanel,
  SourcesBlock,
  ToolCTA,
  ToolFine,
  ToolPage,
  usdShort,
  useExample,
  type ToolFaq,
} from "@/v2/components/toolkit";

export const TOOL_PATH = "/valuation-multiples";
const SLUG = "valuation-multiples";
const NAME = "Valuation Multiples: SDE, EBITDA and Revenue";

/** Public sources behind every number on this page. */
const SRC = {
  bizbuysell: { label: "BizBuySell, 2025 Year in Review (Insight Report)", url: "https://www.bizbuysell.com/blog/2025-year-in-review/", year: "2026" },
  gfdata: { label: "GF Data Q4 2025 M&A report, via ACG", url: "https://www.acg.org/news-trends/news/gf-data-releases-q4-2025-ma-and-leverage-reports", year: "2026" },
  saascap: { label: "SaaS Capital, 2025 Private SaaS Company Valuations", url: "https://www.saas-capital.com/blog-posts/private-saas-company-valuations-multiples/", year: "2025" },
  damodaran: { label: "Aswath Damodaran, EV/EBITDA by industry (US), January 2026", url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/vebitda.html", year: "2026" },
};

type Basis = "sde" | "ebitdaS" | "ebitdaL" | "revenue" | "saas";
const BASES: Record<Basis, { who: string; metric: string; short: string; lo: number; hi: number; range: string; anchor: string; note: string }> = {
  sde: {
    who: "Small, owner-operated businesses",
    metric: "SDE (seller's discretionary earnings)",
    short: "SDE",
    lo: 1.5,
    hi: 3.5,
    range: "1.5x to 3.5x SDE",
    anchor: "BizBuySell 2025 average: 2.61x cash flow (SDE)",
    note: "Adds the owner's salary and perks back to profit, because a new owner could take that compensation.",
  },
  ebitdaS: {
    who: "Team-run companies with EBITDA under US$2M",
    metric: "EBITDA",
    short: "EBITDA",
    lo: 3,
    hi: 6,
    range: "3x to 6x EBITDA",
    anchor: "Illustrative rule of thumb: below the deal sizes GF Data tracks",
    note: "Too large for SDE, smaller than most private equity platform deals. Pricing sits between the two data sets.",
  },
  ebitdaL: {
    who: "Team-run companies with EBITDA of US$2M or more",
    metric: "EBITDA",
    short: "EBITDA",
    lo: 5,
    hi: 8.5,
    range: "5x to 8.5x EBITDA",
    anchor: "GF Data 2025 average: 7.2x adjusted EBITDA (US$10M to US$500M deals)",
    note: "A management team runs the business. Scale, recurring revenue and clean books push toward the top.",
  },
  revenue: {
    who: "Businesses reinvesting profit into growth",
    metric: "Revenue",
    short: "revenue",
    lo: 0.4,
    hi: 1.5,
    range: "0.4x to 1.5x revenue",
    anchor: "BizBuySell 2025 average: 0.69x revenue",
    note: "Used when profit is deliberately reinvested, so earnings understate the business.",
  },
  saas: {
    who: "Recurring-revenue software (private SaaS)",
    metric: "ARR (annual recurring revenue)",
    short: "ARR",
    lo: 3,
    hi: 8,
    range: "3x to 8x ARR",
    anchor: "SaaS Capital 2025 model: 4.8x ARR bootstrapped, 5.3x equity-backed",
    note: "Retention and growth set the position. Weak retention or slowing growth pulls toward the bottom.",
  },
};
const LADDER: Basis[] = ["sde", "ebitdaS", "ebitdaL", "revenue", "saas"];

/** Damodaran, January 2026, US public companies, EV/EBITDA for positive-EBITDA firms. Context for relative standing only. */
const SECTORS: { name: string; x: number }[] = [
  { name: "Software (system and application)", x: 24.48 },
  { name: "Restaurant and dining", x: 17.49 },
  { name: "Retail (general)", x: 17.38 },
  { name: "Engineering and construction", x: 17.18 },
  { name: "Machinery", x: 16.22 },
  { name: "Business and consumer services", x: 14.26 },
  { name: "Building materials", x: 11.61 },
  { name: "Healthcare support services", x: 11.17 },
  { name: "Trucking", x: 10.41 },
  { name: "Hospitals and healthcare facilities", x: 8.86 },
];
const MARKET_X = 19.73;

const FACTORS: { id: string; yes: string; drag: string }[] = [
  { id: "recurring", yes: "Recurring revenue with high retention", drag: "Revenue is mostly one-off" },
  { id: "concentration", yes: "No single customer that could sink the business", drag: "Customer or supplier concentration" },
  { id: "financials", yes: "Clean, diligence-ready financials", drag: "Messy or inconsistent financials" },
  { id: "team", yes: "A management team that runs it without the founder", drag: "Founder dependence" },
  { id: "growth", yes: "Steady growth with documented levers a buyer can pull", drag: "Declining or lumpy revenue" },
];

const FAQ: ToolFaq[] = [
  {
    question: "What multiple is my business worth?",
    answer:
      "It depends on size and how the business earns. Small owner-run businesses sold on BizBuySell averaged 2.61x seller's discretionary earnings in 2025. US companies worth US$10M to US$500M averaged 7.2x adjusted EBITDA in 2025 according to GF Data. SaaS Capital's 2025 model puts private SaaS at about 4.8x to 5.3x ARR. Your position within a range is set by the quality of your earnings.",
  },
  {
    question: "Should my business be valued on SDE, EBITDA or revenue?",
    answer:
      "SDE for smaller owner-operated businesses, EBITDA for businesses run by a management team, and revenue or ARR when profit is deliberately reinvested into growth, as in much of software.",
  },
  {
    question: "Why is an EBITDA multiple higher than an SDE multiple?",
    answer:
      "SDE adds the owner's pay back to profit, so the earnings base is larger and the multiple applied to it is smaller. The same business can look like 2.5x SDE or 4x EBITDA. Larger, team-run companies also carry less key-person risk, which buyers pay more for.",
  },
  {
    question: "What moves a multiple up or down?",
    answer:
      "Premiums go to recurring revenue, low customer concentration, clean diligence-ready financials, a management team that runs the business without the founder, and credible growth levers. Founder dependence, messy financials, concentration and declining or lumpy revenue drag it down.",
  },
  {
    question: "Does industry matter?",
    answer:
      "Yes, but less than most owners expect. Damodaran's January 2026 data shows US public software companies at about 24x EBITDA against roughly 9x for hospitals, so sectors differ. Private company multiples sit far below public ones, and within a sector the spread between a diligence-ready company and a messy one is wide.",
  },
  {
    question: "Is the estimator a valuation?",
    answer:
      "No. It places your business within ranges anchored on the published data above, based on your answers. A real valuation depends on your financials, the buyer universe and market conditions at the time of sale.",
  },
];

const fmtX = (x: number) => `${x.toFixed(1).replace(/\.0$/, "")}x`;

/** The earnings-basis ladder: which multiple applies, highlighted for the user's answers. */
function BasisLadder({ active }: { active: Basis }) {
  const rowH = 60;
  const gapLabel = 30;
  const y0 = 26;
  const yOf = (i: number) => y0 + i * rowH + (i >= 3 ? gapLabel : 0);
  const H = yOf(LADDER.length - 1) + 50 + 34;
  const short: Record<Basis, string> = {
    sde: "Owner-run",
    ebitdaS: "Team-run, EBITDA under US$2M",
    ebitdaL: "Team-run, EBITDA US$2M or more",
    revenue: "Reinvesting profit",
    saas: "Recurring software (SaaS)",
  };
  return (
    <figure style={{ maxWidth: 620 }}>
      <svg viewBox={`0 0 360 ${H}`} role="img" aria-labelledby="vm-ladder-t" style={{ width: "100%", height: "auto", display: "block" }}>
        <title id="vm-ladder-t">
          The earnings-basis ladder. Owner-run: 1.5x to 3.5x SDE. Team-run under US$2M EBITDA: 3x to 6x. Team-run US$2M or more: 5x to 8.5x EBITDA. Reinvesting profit: 0.4x to 1.5x revenue. Private SaaS: 3x to 8x ARR.
        </title>
        <text x="28" y="15" fontSize="12" fontWeight={500} fill="#6b6b6b" letterSpacing="1.2">
          VALUED ON EARNINGS
        </text>
        <text x="28" y={yOf(3) - 11} fontSize="12" fontWeight={500} fill="#6b6b6b" letterSpacing="1.2">
          VALUED ON REVENUE
        </text>
        {/* ladder order: top rung = largest earnings basis, so draw earnings rungs reversed */}
        {[2, 1, 0, 3, 4].map((li, slot) => {
          const k = LADDER[li];
          const b = BASES[k];
          const y = yOf(slot);
          const on = k === active;
          return (
            <g key={k}>
              <rect x="28" y={y} width="331" height="50" fill={on ? "#161616" : "#fff"} stroke="#161616" strokeWidth="1" />
              <text x="40" y={y + 21} fontSize="13" fontWeight={500} fill={on ? "#fff" : "#161616"}>
                {short[k]}
              </text>
              <text x="40" y={y + 39} fontSize="12" fill={on ? "#c4c2bc" : "#6b6b6b"}>
                {b.range}
              </text>
            </g>
          );
        })}
        <path d={`M12 ${yOf(2) + 44} L12 ${yOf(0) + 6}`} stroke="#161616" strokeWidth="1.25" fill="none" />
        <path d={`M7 ${yOf(0) + 13} L12 ${yOf(0) + 5} L17 ${yOf(0) + 13}`} stroke="#161616" strokeWidth="1.25" fill="none" />
        <text x="28" y={H - 10} fontSize="12" fill="#6b6b6b">
          Up the ladder: less owner dependence, more scale.
        </text>
      </svg>
      <figcaption className="t-note">
        Which multiple applies to you. The dark rung follows your answers in the estimator. Ranges are anchored on
        BizBuySell, GF Data and SaaS Capital data (sources below); the US$2M EBITDA band is an illustrative rule of thumb.
      </figcaption>
    </figure>
  );
}

export default function ValuationMultiples() {
  const [runBy, setRunBy] = useState<"owner" | "team">("owner");
  const [model, setModel] = useState<"profit" | "reinvest" | "saas">("profit");
  const [earnings, setEarnings] = useState(1500000);
  const [factors, setFactors] = useState<Record<string, boolean>>({});
  useExample(() => {
    setRunBy("team");
    setModel("profit");
    setEarnings(2400000);
    setFactors({ recurring: true, financials: true, team: true });
  });

  const basis: Basis =
    model === "saas" ? "saas" : model === "reinvest" ? "revenue" : runBy === "owner" ? "sde" : earnings >= 2000000 ? "ebitdaL" : "ebitdaS";
  const b = BASES[basis];
  const yes = FACTORS.filter((f) => factors[f.id]).length;
  const q = yes / FACTORS.length;

  const span = b.hi - b.lo;
  const c = b.lo + span * q;
  const low = Math.max(b.lo, c - span * 0.2);
  const high = Math.min(b.hi, c + span * 0.2);
  const mid = (low + high) / 2;
  const valid = earnings > 0;
  const valueLow = earnings * low;
  const valueHigh = earnings * high;
  const top = earnings * b.hi;
  const drags = FACTORS.filter((f) => !factors[f.id]);
  const gap = drags.length > 0 ? top - earnings * mid : 0;

  const resultText = valid
    ? `${NAME}: ${fmtX(low)} to ${fmtX(high)} ${b.short} (range ${b.range}; ${b.anchor}). On ${usdShort(earnings)} of ${b.short}: ${usdShort(valueLow)} to ${usdShort(valueHigh)}.`
    : `${NAME}: no positive earnings entered.`;
  const answers = [
    `Run by: ${runBy === "owner" ? "owner" : "management team"}`,
    `Model: ${model}`,
    `${b.short}: ${usdShort(earnings)}`,
    `Value drivers present: ${FACTORS.filter((f) => factors[f.id]).map((f) => f.yes).join("; ") || "none"}`,
  ].join("\n");

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Valuation Multiples 2026: SDE, EBITDA, Revenue | Zenith"
      description="What private businesses sell for: SDE, EBITDA and revenue multiples from BizBuySell, GF Data and SaaS Capital, plus a free value estimator."
      eyebrow="Free tool / Valuation"
      h1="Valuation Multiples: SDE, EBITDA and Revenue"
      intro="Private businesses sell for a multiple of earnings, and which earnings depends on size and model: SDE for owner-run firms, EBITDA for team-run companies, revenue or ARR when profit is reinvested. See the published ranges, then place your own business within them."
      answer="Most US private businesses sell for a multiple of earnings. Small owner-run firms averaged 2.61x seller's discretionary earnings in 2025 (BizBuySell). Companies worth US$10M to US$500M averaged 7.2x adjusted EBITDA (GF Data). Revenue multiples apply when profit is reinvested; SaaS Capital's 2025 model puts private SaaS near 4.8x to 5.3x ARR."
      meta={["Sources: BizBuySell, GF Data, SaaS Capital, Damodaran", "No sign-up"]}
    >
      <Block label="The table" title="Which multiple applies, and what the data says." lead="Five earnings bases, each with the published figure it is anchored on.">
        <div className="t-table-wrap">
          <table className="t-table">
            <thead>
              <tr>
                <th>Business</th>
                <th>Multiple of</th>
                <th className="num">Range used</th>
                <th>Anchor</th>
              </tr>
            </thead>
            <tbody>
              {LADDER.map((k) => {
                const row = BASES[k];
                return (
                  <tr key={k} className={k === basis ? "is-on" : undefined}>
                    <td>
                      {row.who}
                      <div className="t-note" style={{ marginTop: 4 }}>
                        {row.note}
                      </div>
                    </td>
                    <td>{row.metric}</td>
                    <td className="num">{row.range}</td>
                    <td>{row.anchor}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <ToolFine>
          Ranges used by the estimator are spreads around the published figures and are illustrative: the averages are
          from <a href={SRC.bizbuysell.url}>BizBuySell</a> (2025 small business sales),{" "}
          <a href={SRC.gfdata.url}>GF Data</a> (2025, US$10M to US$500M enterprise value) and{" "}
          <a href={SRC.saascap.url}>SaaS Capital</a> (January 2025 model). The band for EBITDA under US$2M is an
          illustrative rule of thumb with no single public data set behind it.
        </ToolFine>
      </Block>

      <Block tone="panel" id="estimator" label="The estimator" title="What is my business worth?">
        <div className="t-split">
          <div style={{ display: "grid", gap: 26, alignContent: "start" }}>
            <Chips<"owner" | "team">
              label="Who runs the business day to day?"
              value={runBy}
              onChange={setRunBy}
              options={[
                { value: "owner", label: "The owner" },
                { value: "team", label: "A management team" },
              ]}
            />
            <Chips<"profit" | "reinvest" | "saas">
              label="How does it make money?"
              value={model}
              onChange={setModel}
              options={[
                { value: "profit", label: "Profitable, profit kept" },
                { value: "reinvest", label: "Reinvesting profit into growth" },
                { value: "saas", label: "Recurring software (SaaS)" },
              ]}
            />
            <NumField
              label={`Annual ${b.short} (US$)`}
              prefix="US$"
              step={50000}
              value={earnings}
              onChange={setEarnings}
              note={basis === "saas" ? "Current annual recurring revenue." : `Trailing 12-month ${b.metric.split(" (")[0]}.`}
            />
            <div>
              <p className="t-label" style={{ marginBottom: 6 }}>
                Which of these are true today?
              </p>
              {FACTORS.map((f) => (
                <label className="t-checkrow" key={f.id}>
                  <input
                    type="checkbox"
                    className="t-check"
                    checked={!!factors[f.id]}
                    onChange={(e) => setFactors((x) => ({ ...x, [f.id]: e.target.checked }))}
                  />
                  <span>{f.yes}</span>
                </label>
              ))}
            </div>
          </div>

          <div id="result" className="t-result" style={{ alignSelf: "start" }}>
            <p className="t-label">Estimated value range</p>
            {!valid ? (
              <p className="t-mute" style={{ marginTop: 12 }}>
                Enter positive trailing {b.short}. A business with no earnings is valued on assets, revenue or a strategic
                case, which this estimator does not cover.
              </p>
            ) : (
              <>
                <p className="t-big" style={{ fontWeight: 300, fontSize: "clamp(40px, 6vw, 64px)", lineHeight: 1.05, letterSpacing: "-0.03em", marginTop: 12 }}>
                  {usdShort(valueLow)} to {usdShort(valueHigh)}
                </p>
                <p className="t-mute" style={{ marginTop: 10 }}>
                  {fmtX(low)} to {fmtX(high)} {b.short}, within the {b.range} range. Basis: {b.who}.
                </p>
                <div className="t-meter" aria-hidden style={{ marginTop: 18 }}>
                  <span style={{ width: `${Math.round(q * 100)}%` }} />
                </div>
                <p className="t-note" style={{ marginTop: 8 }}>
                  Position in the range: {yes} of {FACTORS.length} value drivers.
                </p>

                <BarChart
                  title={`Your estimate against the ${b.range} range, on ${usdShort(earnings)} of ${b.short}.`}
                  format={usdShort}
                  rows={[
                    { label: `Bottom (${fmtX(b.lo)})`, value: earnings * b.lo },
                    { label: `Your low (${fmtX(low)})`, value: valueLow, highlight: true },
                    { label: `Your high (${fmtX(high)})`, value: valueHigh, highlight: true },
                    { label: `Top (${fmtX(b.hi)})`, value: top },
                  ]}
                />

                {gap > 0 && (
                  <div className="t-card" style={{ marginTop: 28 }}>
                    <p className="t-label">Preparation gap</p>
                    <p className="t-big" style={{ fontSize: "clamp(32px, 4.5vw, 48px)" }}>
                      {usdShort(gap)}
                    </p>
                    <p className="t-mute t-small">
                      The difference between the middle of your estimate ({fmtX(mid)}) and the top of the range (
                      {fmtX(b.hi)}, {usdShort(top)}), closed by fixing the drags below.
                    </p>
                  </div>
                )}

                <div style={{ marginTop: 28 }}>
                  <p className="t-label" style={{ marginBottom: 10 }}>
                    {drags.length ? "What is holding the number down" : "What is holding it up"}
                  </p>
                  <ul className="t-list">
                    {(drags.length ? drags.map((d) => d.drag) : FACTORS.map((f) => f.yes)).map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  {basis === "sde" && (
                    <p className="t-small" style={{ marginTop: 14 }}>
                      <strong>Biggest lever.</strong> Moving from an SDE multiple to an EBITDA multiple usually means
                      building a business that runs without you.
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
        <div style={{ marginTop: 48 }}>
          <SendPanel slug={SLUG} toolName={NAME} answers={answers} result={resultText} />
        </div>
        <ToolFine>An estimate within illustrative ranges anchored on published data, not a valuation or fairness opinion.</ToolFine>
      </Block>

      <MethodBlock
        title="How the estimator places your business."
        diagram={<BasisLadder active={basis} />}
        how={
          <>
            <p>
              Two answers pick the earnings basis: who runs the business and how it makes money. An owner-run,
              profitable business is valued on SDE. A team-run business is valued on EBITDA, in a lower band under
              US$2M of EBITDA and a higher band above it. A business reinvesting its profit is valued on revenue, and
              recurring software on ARR.
            </p>
            <p>
              Five value drivers then place you inside that range. Each one a buyer can verify (recurring revenue, low
              concentration, clean books, a team that runs without the founder, documented growth) moves you a fifth of
              the way from the bottom to the top. Every driver you lack is listed as a drag, and the preparation gap
              shows what closing them is worth.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Position q = drivers present / 5\nCentre = bottom + (top - bottom) x q\nYour range = centre +/- 20% of the band, kept inside the band\nValue = earnings x multiple\nPreparation gap = earnings x top - earnings x midpoint (shown only when drags exist)"}</span>
          </>
        }
        example={
          <>
            <p>
              A team-run, profitable company with US$2.4M of EBITDA, recurring revenue, clean books and a management
              team, but one large customer and lumpy growth, has 3 of 5 drivers. It sits in the 5x to 8.5x band: centre
              7.1x, range 6.4x to 7.8x, so about US$15.4M to US$18.7M. The top of the band, 8.5x, is US$20.4M, which
              puts the preparation gap at about US$3.4M.
            </p>
            <p>
              An owner-run business with US$400,000 of SDE and only clean books in place has 1 of 5 drivers: 1.5x to
              2.3x SDE, or US$600,000 to US$920,000. Building a team that runs without the owner is the biggest lever,
              because it moves the business onto an EBITDA basis.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The published figures are averages across many deals and sectors, and the ranges around them are
              illustrative. Averages hide wide spreads: two companies with the same EBITDA can sell turns apart.
            </p>
            <p>
              The estimator ignores net debt, working capital, deal structure (earnouts, rollover, seller notes),
              interest rates and buyer type. A strategic buyer can pay above any range here. Use it to see which
              drivers matter, then test the number with an adviser and real comparables.
            </p>
          </>
        }
      />

      <Block label="Sector context" title="How sectors compare on public markets." lead="US public company EV/EBITDA, January 2026. Private companies trade well below these levels; use the table for a sector's standing relative to the market.">
        <div className="t-table-wrap">
          <table className="t-table">
            <thead>
              <tr>
                <th>Sector (Damodaran)</th>
                <th className="num">EV/EBITDA</th>
                <th className="num">Versus market</th>
              </tr>
            </thead>
            <tbody>
              {SECTORS.map((s) => (
                <tr key={s.name}>
                  <td>{s.name}</td>
                  <td className="num">{s.x.toFixed(1)}x</td>
                  <td className="num">{Math.round((s.x / MARKET_X) * 100)}%</td>
                </tr>
              ))}
              <tr className="total">
                <td>Total US market</td>
                <td className="num">{MARKET_X.toFixed(1)}x</td>
                <td className="num">100%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ToolFine>
          Source: <a href={SRC.damodaran.url}>Damodaran, EV/EBITDA by industry, January 2026</a>, positive-EBITDA firms.
        </ToolFine>
      </Block>

      <SourcesBlock
        sources={[
          { label: `${SRC.bizbuysell.label}: average 2.61x cash flow (SDE) and 0.69x revenue for 2025`, url: SRC.bizbuysell.url, year: SRC.bizbuysell.year },
          { label: `${SRC.gfdata.label}: average 7.2x trailing adjusted EBITDA in 2025, US$10M to US$500M deals`, url: SRC.gfdata.url, year: SRC.gfdata.year },
          { label: `${SRC.saascap.label}: predicted 4.8x ARR (bootstrapped), 5.3x (equity-backed)`, url: SRC.saascap.url, year: SRC.saascap.year },
          { label: SRC.damodaran.label, url: SRC.damodaran.url, year: SRC.damodaran.year },
        ]}
        note="The ranges used by the estimator are illustrative spreads around these figures. The US$2M EBITDA band is a rule of thumb."
      />

      <HowZenithHelps to="/investment-banking/transaction-advisory" linkLabel="M&A at Zenith">
        <p>
          Zenith pressure-tests your financials against how buyers value companies, then helps fix what holds the
          multiple down before anyone else sees it: add-backs with evidence, concentration, founder dependence, a clean
          close and a data room. When you are ready, the same team runs the sale.
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <ToolCTA
        toolName={NAME}
        title="Know your number before a buyer sets it."
        body="Send us your estimate. We will tell you which drivers move your multiple most, and what it would take to reach the top of your range."
      />
    </ToolPage>
  );
}
