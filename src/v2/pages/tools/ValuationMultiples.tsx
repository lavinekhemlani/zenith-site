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
  gfdata: { label: "GF Data Q4 2025 M&A report, via ACG", url: "https://www.acg.org/news-trends/news/gf-data-releases-q4-2025-ma-and-leverage-reports", year: "February 2026" },
  gfsize: { label: "GF Data H1 2025 report, via ACG Middle Market Growth", url: "https://middlemarketgrowth.org/gf-data-report-h1-2025/", year: "September 2025" },
  saascap: { label: "SaaS Capital, 2025 Private SaaS Company Valuations", url: "https://www.saas-capital.com/blog-posts/private-saas-company-valuations-multiples/", year: "2025" },
  damodaran: { label: "Aswath Damodaran, NYU Stern, EV/EBITDA by industry (US), January 2026 dataset", url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/vebitda.html", year: "January 2026" },
};

type Basis = "sde" | "ebitda" | "revenue" | "saas";

/* Team-run EBITDA band: slides smoothly with size, no step. Three anchors, interpolated on a log scale between
   them and flat outside: US$1M of EBITDA (4x to 6.5x, below GF Data's coverage, illustrative), US$10M (6x to 9x,
   around GF Data's 7.2x 2025 average) and US$25M (8x to 12x, around GF Data's 10.0x for US$100M to US$250M deals,
   H1 2025). The middle runs through GF Data's sub-US$25M deal tiers (6.3x and 6.9x, H1 2025). */
const EB_ANCHORS = [
  { e: 1e6, lo: 4, hi: 6.5 },
  { e: 1e7, lo: 6, hi: 9 },
  { e: 2.5e7, lo: 8, hi: 12 },
];
const EB_SMALL = EB_ANCHORS[0];
const EB_TOP = EB_ANCHORS[EB_ANCHORS.length - 1];
function ebitdaBand(e: number): [number, number] {
  if (e <= EB_SMALL.e) return [EB_SMALL.lo, EB_SMALL.hi];
  if (e >= EB_TOP.e) return [EB_TOP.lo, EB_TOP.hi];
  const k = e < EB_ANCHORS[1].e ? 0 : 1;
  const a = EB_ANCHORS[k], b = EB_ANCHORS[k + 1];
  const t = Math.log10(e / a.e) / Math.log10(b.e / a.e);
  return [a.lo + (b.lo - a.lo) * t, a.hi + (b.hi - a.hi) * t];
}

/** GF Data multiples by deal size (total enterprise value / EBITDA), as published. */
const GF_TIERS: [string, string, string][] = [
  ["Under US$25M (two tiers)", "6.3x and 6.9x", "H1 2025"],
  ["US$100M to US$250M", "10.0x", "H1 2025"],
  ["US$250M to US$500M", "8.0x (small sample)", "H1 2025"],
  ["All deals, US$10M to US$500M", "7.2x", "Full year 2025"],
];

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
  ebitda: {
    who: "Team-run companies, valued on EBITDA",
    metric: "EBITDA",
    short: "EBITDA",
    lo: EB_SMALL.lo,
    hi: EB_TOP.hi,
    range: "4x to 6.5x at US$1M EBITDA, 6x to 9x at US$10M, 8x to 12x from US$25M",
    anchor: "GF Data: 6.3x and 6.9x for sub-US$25M deal tiers (H1 2025); 7.2x average across US$10M to US$500M deals (2025)",
    note: "A management team runs the business. The band rises smoothly with EBITDA: there is no single size where the multiple jumps.",
  },
  revenue: {
    who: "Small businesses priced on revenue",
    metric: "Revenue",
    short: "revenue",
    lo: 0.4,
    hi: 1.5,
    range: "0.4x to 1.5x revenue",
    anchor: "BizBuySell 2025 average: 0.69x revenue",
    note: "Used when profit is reinvested, so earnings understate the business. BizBuySell's 0.69x averages small business sales of all kinds, not high-growth companies, which can sell for far more.",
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
const LADDER: Basis[] = ["sde", "ebitda", "revenue", "saas"];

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
  const yOf = (i: number) => y0 + i * rowH + (i >= 2 ? gapLabel : 0);
  const H = yOf(LADDER.length - 1) + 50 + 34;
  const short: Record<Basis, string> = {
    sde: "Owner-run",
    ebitda: "Team-run: band slides with EBITDA size",
    revenue: "Reinvesting profit",
    saas: "Recurring software (SaaS)",
  };
  const rangeTxt: Record<Basis, string> = {
    sde: BASES.sde.range,
    ebitda: "4x to 6.5x at US$1M up to 8x to 12x at US$25M",
    revenue: BASES.revenue.range,
    saas: BASES.saas.range,
  };
  return (
    <figure style={{ maxWidth: 620 }}>
      <svg viewBox={`0 0 360 ${H}`} role="img" aria-labelledby="vm-ladder-t" style={{ width: "100%", height: "auto", display: "block" }}>
        <title id="vm-ladder-t">
          The earnings-basis ladder. Owner-run: 1.5x to 3.5x SDE. Team-run: an EBITDA band that slides from 4x to 6.5x at US$1M of EBITDA to 6x to 9x at US$10M and 8x to 12x at US$25M. Reinvesting profit: 0.4x to 1.5x revenue. Private SaaS: 3x to 8x ARR.
        </title>
        <text x="28" y="15" fontSize="12" fontWeight={500} fill="#6b6b6b" letterSpacing="1.2">
          VALUED ON EARNINGS
        </text>
        <text x="28" y={yOf(2) - 11} fontSize="12" fontWeight={500} fill="#6b6b6b" letterSpacing="1.2">
          VALUED ON REVENUE
        </text>
        {/* ladder order: top rung = largest earnings basis, so draw earnings rungs reversed */}
        {[1, 0, 2, 3].map((li, slot) => {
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
                {rangeTxt[k]}
              </text>
            </g>
          );
        })}
        <path d={`M12 ${yOf(1) + 44} L12 ${yOf(0) + 6}`} stroke="#161616" strokeWidth="1.25" fill="none" />
        <path d={`M7 ${yOf(0) + 13} L12 ${yOf(0) + 5} L17 ${yOf(0) + 13}`} stroke="#161616" strokeWidth="1.25" fill="none" />
        <text x="28" y={H - 10} fontSize="12" fill="#6b6b6b">
          Up the ladder: less owner dependence, more scale.
        </text>
      </svg>
      <figcaption className="t-note">
        Which multiple applies to you. The dark rung follows your answers in the estimator. Ranges are anchored on
        BizBuySell, GF Data and SaaS Capital data (sources below). The EBITDA band has no step: it moves smoothly with size.
      </figcaption>
    </figure>
  );
}

/** The team-run EBITDA band against size, on a log axis: smooth, with no step. The dot is the user's EBITDA. */
function BandCurve({ earnings, low, high }: { earnings: number; low: number; high: number }) {
  const W = 360, H = 210, L = 34, R = 350, T = 12, B = 170;
  const eMin = 5e5, eMax = 4e7, xMin = 3, xMax = 13;
  const px = (e: number) => L + ((Math.log10(e) - Math.log10(eMin)) / (Math.log10(eMax) - Math.log10(eMin))) * (R - L);
  const py = (m: number) => B - ((m - xMin) / (xMax - xMin)) * (B - T);
  const pts = Array.from({ length: 41 }, (_, i) => eMin * Math.pow(eMax / eMin, i / 40));
  const lo = pts.map((e) => `${px(e).toFixed(1)},${py(ebitdaBand(e)[0]).toFixed(1)}`);
  const hi = pts.map((e) => `${px(e).toFixed(1)},${py(ebitdaBand(e)[1]).toFixed(1)}`);
  const e = Math.min(eMax, Math.max(eMin, earnings));
  const ticks: [number, string][] = [[1e6, "US$1M"], [3e6, "US$3M"], [1e7, "US$10M"], [2.5e7, "US$25M"]];
  return (
    <figure style={{ marginTop: 28 }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="vm-curve-t" style={{ width: "100%", height: "auto", display: "block" }}>
        <title id="vm-curve-t">{`EBITDA multiple band by company size: 4x to 6.5x at US$1M of EBITDA rising smoothly to 6x to 9x at US$10M and 8x to 12x at US$25M. At ${usdShort(earnings)} your range is ${fmtX(low)} to ${fmtX(high)}.`}</title>
        <polygon points={[...hi, ...lo.slice().reverse()].join(" ")} fill="#e4e2dc" />
        <polyline points={hi.join(" ")} fill="none" stroke="#161616" strokeWidth="1.25" />
        <polyline points={lo.join(" ")} fill="none" stroke="#9a9893" strokeWidth="1.25" />
        {[4, 6, 8, 10, 12].map((m) => (
          <g key={m}>
            <line x1={L} x2={R} y1={py(m)} y2={py(m)} stroke="#CFCDC7" strokeWidth="0.5" />
            <text x={L - 6} y={py(m) + 4} fontSize="11" textAnchor="end" fill="#6b6b6b">{`${m}x`}</text>
          </g>
        ))}
        {ticks.map(([v, t]) => (
          <text key={t} x={px(v)} y={B + 16} fontSize="11" textAnchor="middle" fill="#6b6b6b">{t}</text>
        ))}
        <line x1={px(e)} x2={px(e)} y1={py(high) - 3} y2={py(low) + 3} stroke="#161616" strokeWidth="5" />
        <circle cx={px(e)} cy={py((low + high) / 2)} r="4" fill="#fff" stroke="#161616" strokeWidth="1.5" />
        <text x={L} y={H - 6} fontSize="11" fill="#6b6b6b">EBITDA, log scale. Shaded: the band. Dark bar: your range.</text>
      </svg>
      <figcaption className="t-note">The band rises smoothly with size, so no single dollar of EBITDA moves you into a different band.</figcaption>
    </figure>
  );
}

export default function ValuationMultiples() {
  const [runBy, setRunBy] = useState<"owner" | "team">("owner");
  const [model, setModel] = useState<"profit" | "reinvest" | "saas">("profit");
  const [earnings, setEarnings] = useState(500000);
  const [factors, setFactors] = useState<Record<string, boolean>>({});
  useExample(() => {
    setRunBy("team");
    setModel("profit");
    setEarnings(2400000);
    setFactors({ recurring: true, financials: true, team: true });
  });

  const basis: Basis =
    model === "saas" ? "saas" : model === "reinvest" ? "revenue" : runBy === "owner" ? "sde" : "ebitda";
  const b0 = BASES[basis];
  const [eLo, eHi] = ebitdaBand(earnings);
  const b =
    basis === "ebitda"
      ? { ...b0, lo: eLo, hi: eHi, range: `${fmtX(eLo)} to ${fmtX(eHi)} EBITDA` }
      : b0;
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
      title="SDE, EBITDA and Revenue Multiples (2025 Data) | Zenith"
      description="What private businesses sold for in 2025, the latest full year of data: SDE, EBITDA and revenue multiples from BizBuySell, GF Data and SaaS Capital."
      eyebrow="Free tool / Valuation"
      h1="Valuation Multiples: SDE, EBITDA and Revenue (2025 data)"
      intro="Private businesses sell for a multiple of earnings, and which earnings depends on size and model: SDE for owner-run firms, EBITDA for team-run companies, revenue or ARR when profit is reinvested. See the published ranges, then place your own business within them."
      answer="Most US private businesses sell for a multiple of earnings. Small owner-run firms averaged 2.61x seller's discretionary earnings in 2025 (BizBuySell). Companies worth US$10M to US$500M averaged 7.2x adjusted EBITDA (GF Data). Revenue multiples apply when profit is reinvested; SaaS Capital's 2025 model puts private SaaS near 4.8x to 5.3x ARR."
      meta={["Full-year 2025 data", "Sources: BizBuySell, GF Data, SaaS Capital, Damodaran", "No sign-up"]}
    >
      <Block label="The table" title="Which multiple applies, and what the data says." lead="Four earnings bases, each with the published 2025 figure it is anchored on.">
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
          <a href={SRC.saascap.url}>SaaS Capital</a> (January 2025 model). The EBITDA band slides with size through three
          anchors: 4x to 6.5x at US$1M of EBITDA (illustrative), 6x to 9x at US$10M (around{" "}
          <a href={SRC.gfsize.url}>GF Data's sub-US$25M deal tiers</a> of 6.3x and 6.9x and its 7.2x average) and 8x to
          12x from US$25M (around GF Data's 10.0x for US$100M to US$250M deals).
        </ToolFine>
      </Block>

      <Block label="By size" title="EBITDA multiples by deal size." lead="GF Data's published averages for US private equity deals, by total enterprise value. Larger deals price higher up to about US$250M, which is why the estimator's EBITDA band rises with size.">
        <div className="t-table-wrap">
          <table className="t-table">
            <thead>
              <tr>
                <th>Deal size (enterprise value)</th>
                <th className="num">Average EV/EBITDA</th>
                <th>Period</th>
              </tr>
            </thead>
            <tbody>
              {GF_TIERS.map(([k, v, d]) => (
                <tr key={k}>
                  <td>{k}</td>
                  <td className="num">{v}</td>
                  <td>{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ToolFine>
          Sources: <a href={SRC.gfsize.url}>GF Data H1 2025 report via ACG Middle Market Growth</a> (September 2025) and{" "}
          <a href={SRC.gfdata.url}>GF Data full-year 2025 via ACG</a> (February 2026). These are private equity deals; a
          company sold to a private buyer or strategic can price differently.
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

                {basis === "ebitda" && <BandCurve earnings={earnings} low={low} high={high} />}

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
                  {basis === "sde" && earnings > 1000000 && (
                    <p className="t-small" style={{ marginTop: 14 }}>
                      <strong>Check the basis.</strong> SDE multiples come from main-street sales. Above about US$1M of
                      SDE, buyers usually price on EBITDA after a market salary for the owner's role; if a team could run
                      it, switch to "A management team".
                    </p>
                  )}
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
              profitable business is valued on SDE. A team-run business is valued on EBITDA, on a band that slides up
              smoothly with size: 4x to 6.5x at US$1M of EBITDA, 6x to 9x at US$10M and 8x to 12x at US$25M, on a log
              scale in between. There is
              no cut-off where one more dollar of EBITDA changes the band. A business reinvesting its profit is valued on
              revenue, and recurring software on ARR.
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
            <span className="f">{"Team-run EBITDA band, anchors: US$1M = 4x to 6.5x; US$10M = 6x to 9x; US$25M = 8x to 12x\nBetween anchors: straight line on a log scale of EBITDA; flat below US$1M and above US$25M\n(no step at any size)\nPosition q = drivers present / 5\nCentre = bottom + (top - bottom) x q\nYour range = centre +/- 20% of the band, kept inside the band\nValue = earnings x multiple\nPreparation gap = earnings x top - earnings x midpoint (shown only when drags exist)"}</span>
          </>
        }
        example={
          <>
            <p>
              A team-run, profitable company with US$2.4M of EBITDA, recurring revenue, clean books and a management
              team, but one large customer and lumpy growth, has 3 of 5 drivers. At US$2.4M of EBITDA the band is 4.8x
              to 7.5x (t = 0.38). Centre 6.4x, range 5.8x to 6.9x, so about US$14.0M to US$16.6M. The top of the band,
              7.5x, is about US$17.9M, which puts the preparation gap at about US$2.6M.
            </p>
            <p>
              An owner-run business with US$400,000 of SDE and only clean books in place has 1 of 5 drivers: 1.5x to
              2.3x SDE, or US$600,000 to US$920,000. There is no cliff on the EBITDA side: between US$1.99M and US$2.01M of
              EBITDA the band moves by about 0.01x, so the extra US$20,000 of EBITDA adds about US$110,000 to US$170,000
              of value across the band, including that small rise in the multiple, not millions. Building a team that runs without the owner is the biggest lever,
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
          { label: `${SRC.gfsize.label}: sub-US$25M enterprise value tiers averaged 6.3x and 6.9x in the first half of 2025`, url: SRC.gfsize.url, year: SRC.gfsize.year },
          { label: `${SRC.saascap.label}: predicted 4.8x ARR (bootstrapped), 5.3x (equity-backed)`, url: SRC.saascap.url, year: SRC.saascap.year },
          { label: SRC.damodaran.label, url: SRC.damodaran.url, year: SRC.damodaran.year },
        ]}
        note="The ranges used by the estimator are illustrative spreads around these figures. The EBITDA band slides smoothly through its three anchors; its small-company end is illustrative."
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
