import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BarChart,
  Block,
  Chips,
  FaqBlock,
  FlowDiagram,
  HowZenithHelps,
  MethodBlock,
  NumField,
  SourcesBlock,
  ToolCTA,
  ToolFine,
  ToolPage,
  type Source,
  type ToolFaq,
} from "@/v2/components/toolkit";

export const TOOL_PATH = "/credit-capacity-calculator";
const NAME = "Credit Capacity Calculator";
/** Lavine's calendar (same link as the Valuation Services page, services.json cta). */
const BOOK_URL = "https://calendly.com/hemlani-lavine";

/* ---------------- sources: every multiple on this page comes from one of these (all read 28 Dec 2026) ---------------- */

const SRC: Record<"spp" | "damodaran" | "fed" | "fedOut", Source> = {
  // SPP Capital Partners, "Market At A Glance", November 2026, page 1 tables "Leverage: Senior Debt/EBITDA" and
  // "Leverage: Total Debt/EBITDA". PDF linked from https://sppcapital.com/market-update/ (November 2026 edition:
  // https://www.sppcapital.com/_files/ugd/9aa613_aa48aff5f40a436f99b9b99b6d9f9922.pdf).
  spp: {
    label: "SPP Capital Partners, Market At A Glance: senior and total leverage by EBITDA size, US middle market",
    url: "https://sppcapital.com/market-update/",
    year: "November 2026",
  },
  // Aswath Damodaran, NYU Stern, "Debt fundamentals by sector (US)", column "Debt to EBITDA", data as of January 2026.
  damodaran: {
    label: "Aswath Damodaran, NYU Stern, capital structure by industry (US listed companies), borrowings to EBITDA",
    url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/dbtfund.html",
    year: "January 2026",
  },
  // OCC, Federal Reserve and FDIC, Interagency Guidance on Leveraged Lending, 78 FR 17766, 22 March 2013:
  // "a leverage level after planned asset sales ... in excess of 6X Total Debt/EBITDA raises concerns for most industries".
  fed: {
    label: "OCC, Federal Reserve and FDIC, Interagency Guidance on Leveraged Lending (leverage above 6 times EBITDA raised concerns for most industries)",
    url: "https://www.govinfo.gov/content/pkg/FR-2013-03-22/html/2013-06567.htm",
    year: "22 March 2013; withdrawn by the OCC and FDIC, December 2025",
  },
  // OCC News Release 2025-119, 5 December 2025: the OCC and FDIC "are rescinding the 'Interagency Guidance on
  // Leveraged Lending'". The Federal Reserve is not part of that release.
  fedOut: {
    label: "OCC and FDIC, Interagency Statement on withdrawal from the leveraged lending guidance",
    url: "https://occ.gov/news-issuances/news-releases/2025/nr-ia-2025-119.html",
    year: "5 December 2025",
  },
};

/** SPP Capital, November 2026. Multiples of EBITDA, exactly as published for each EBITDA size bucket. */
type Tier = { id: string; size: string; short: string; senior: [number, number]; total: [number, number] };
const TIERS: Tier[] = [
  { id: "lt10", size: "Under US$10M", short: "under US$10M of EBITDA", senior: [2.0, 2.5], total: [2.5, 3.25] },
  { id: "gt10", size: "US$10M to US$25M", short: "US$10M to US$25M of EBITDA", senior: [2.25, 3.75], total: [4.0, 5.5] },
  { id: "gt25", size: "Over US$25M", short: "over US$25M of EBITDA", senior: [4.25, 5.25], total: [5.0, 6.5] },
];
const tierFor = (ebitda: number) => (ebitda < 10e6 ? TIERS[0] : ebitda <= 25e6 ? TIERS[1] : TIERS[2]);
/** Interagency guidance, 2013 (withdrawn by the OCC and FDIC in December 2025): above this, total leverage "raises concerns for most industries". */
const FED_CEILING = 6;

/** The site's industries (src/content/industries.json). refs = Damodaran, January 2026, borrowings to EBITDA of US
 *  listed companies in the closest industry groups. general = no sector figure applies; the page says so. */
type SectorId =
  | "industrials-and-materials"
  | "consumer-and-cpg"
  | "ecommerce-and-dtc"
  | "life-sciences-and-medtech"
  | "infrastructure-and-energy"
  | "real-assets-and-shipping"
  | "lending-and-fintech"
  | "asset-managers-and-funds";
type Sector = { id: SectorId; name: string; refs: [string, number][]; general?: boolean; note: string; link?: { to: string; label: string } };
const SECTORS: Sector[] = [
  {
    id: "industrials-and-materials",
    name: "Industrials & Materials",
    refs: [["Machinery", 2.3], ["Steel", 2.2], ["Building materials", 2.52], ["Chemicals (basic)", 3.75]],
    note: "Cyclical earnings pull a lender toward the low end. Plant and equipment can add asset-based credit on top.",
  },
  {
    id: "consumer-and-cpg",
    name: "Consumer & CPG",
    refs: [["Household products", 2.17], ["Food processing", 3.01], ["Beverages (soft)", 3.23], ["Apparel", 3.47]],
    note: "Lenders look at customer concentration before they settle on a multiple.",
  },
  {
    id: "ecommerce-and-dtc",
    name: "E-commerce & DTC",
    refs: [["Retail (general)", 1.58], ["Retail (special lines)", 2.88]],
    note: "Much of the credit in this sector is sized on inventory and receivables, which this calculator does not take as inputs.",
  },
  {
    id: "life-sciences-and-medtech",
    name: "Life Sciences & Medtech",
    refs: [["Healthcare products", 2.74], ["Drugs (pharmaceutical)", 2.43], ["Drugs (biotechnology)", 6.2]],
    note: "The range applies to companies with product revenue and positive EBITDA. Before that, credit is tied to milestones and cash runway.",
  },
  {
    id: "infrastructure-and-energy",
    name: "Infrastructure & Energy",
    refs: [["Power", 5.74], ["Green and renewable energy", 7.28], ["Oil and gas distribution", 4.97]],
    note: "Project lenders size on contracted cash flows over the life of the asset, so a project can carry more than a company-level multiple suggests.",
  },
  {
    id: "real-assets-and-shipping",
    name: "Real Assets & Shipping",
    refs: [["Shipbuilding and marine", 1.61], ["Transportation", 4.7], ["Real estate (operations and services)", 7.69]],
    note: "Lenders in this sector also size on the value of the asset and the lease or charter behind it. Treat the EBITDA range as one of two tests.",
  },
  {
    id: "lending-and-fintech",
    name: "Lending & Fintech",
    refs: [],
    general: true,
    note: "A lending business borrows against its loan book and how that book performs. EBITDA is not the test, so no sector figure is shown.",
  },
  {
    id: "asset-managers-and-funds",
    name: "Asset Managers & Funds",
    refs: [],
    general: true,
    note: "Fund-level credit is sized on net asset value and uncalled commitments. EBITDA applies only to the management company, so no sector figure is shown.",
    link: { to: "/nav-financing-check", label: "Use the NAV Financing Eligibility Check" },
  },
];

const fmtX = (x: number) => `${x.toFixed(2).replace(/\.?0+$/, "")}x`;
/** US$19.5M, US$150M, US$850K: one decimal under US$100M so both ends of a range stay distinct. */
const money = (n: number) => {
  if (n >= 1e9) return `US$${(n / 1e9).toFixed(2).replace(/\.?0+$/, "")}B`;
  if (n >= 1e6) return `US$${(n / 1e6).toFixed(n >= 1e8 ? 0 : 1).replace(/\.0$/, "")}M`;
  return `US$${Math.round(n / 1e3)}K`;
};

const FAQ: ToolFaq[] = [
  {
    question: "How much credit can a business raise?",
    answer:
      "Cash-flow lenders size credit as a multiple of EBITDA, and the multiple rises with size. SPP Capital's November 2026 read of the US middle market is 2.5 to 3.25 times EBITDA in total credit under US$10M of EBITDA, 4 to 5.5 times from US$10M to US$25M, and 5 to 6.5 times above US$25M.",
  },
  {
    question: "What is the difference between senior and total credit?",
    answer:
      "Senior credit is the first-ranking facility, usually from a bank or a private credit fund. Total credit adds junior layers such as second lien and mezzanine on top. For companies under US$10M of EBITDA, SPP Capital shows senior credit at 2 to 2.5 times EBITDA and total credit at 2.5 to 3.25 times.",
  },
  {
    question: "Does my sector change the number?",
    answer:
      "Not in this calculator. With a real lender it moves you within the range, and in some sectors it changes the test. The calculator shows what listed US industry groups closest to your sector carry, from Damodaran's January 2026 data, as a reference. Lending businesses, funds, shipping and real assets are sized on assets as well as, or instead of, EBITDA.",
  },
  {
    question: "What if my EBITDA is negative?",
    answer:
      "Then a cash-flow lender has nothing to size on, and the calculator shows no range. Credit for a company without EBITDA is sized on assets such as receivables, inventory, equipment or contracts. Book a call and we will tell you which route fits.",
  },
  {
    question: "Is there a ceiling on how much a company can borrow?",
    answer:
      "No fixed ceiling. US bank guidance from 2013 said total borrowings above 6 times EBITDA raised concerns for most industries. The OCC and FDIC withdrew that guidance in December 2025. The calculator still flags any range that runs above 6 times.",
  },
  {
    question: "Is the result an offer of credit?",
    answer:
      "No. It is an indicative range from published market multiples. A lender decides on your accounts, cash flow, security, customers and existing facilities. The calculation runs in your browser and nothing you enter is stored or sent.",
  },
];

export default function CreditCapacityCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [revenueM, setRevenueM] = useState(40);
  const [ebitdaM, setEbitdaM] = useState(6);
  const [sectorId, setSectorId] = useState<SectorId>("industrials-and-materials");
  const [touched, setTouched] = useState(false);

  const revenue = revenueM * 1e6;
  const ebitda = ebitdaM * 1e6;
  const sector = SECTORS.find((s) => s.id === sectorId)!;
  const problem =
    revenue <= 0
      ? "Enter annual revenue above zero."
      : ebitda <= 0
        ? "Cash-flow lenders size credit on EBITDA. With no EBITDA, credit is sized on assets such as receivables, inventory, equipment or contracts, which this calculator does not cover. Book a call and we will tell you which route fits."
        : ebitda > revenue
          ? "EBITDA cannot be larger than revenue. Check the two figures."
          : null;

  const tier = tierFor(ebitda);
  // Within 20% below a bucket line (US$10M or US$25M), point to the next bucket.
  const ti = TIERS.indexOf(tier);
  const line = ti === 0 ? 10e6 : ti === 1 ? 25e6 : 0;
  const next = line && ebitda >= line * 0.8 ? TIERS[ti + 1] : null;
  const low = ebitda * tier.total[0];
  const high = ebitda * tier.total[1];
  const margin = revenue > 0 ? Math.round((ebitda / revenue) * 100) : 0;
  const refLo = sector.refs.length ? Math.min(...sector.refs.map((r) => r[1])) : 0;
  const refHi = sector.refs.length ? Math.max(...sector.refs.map((r) => r[1])) : 0;
  const set = (fn: (v: number) => void) => (v: number) => {
    setTouched(true);
    fn(v);
  };

  return (
    <ToolPage
      path={TOOL_PATH}
      title="How Much Credit Can Your Business Raise? Calculator | Zenith"
      description="Enter revenue, EBITDA and sector for an indicative range of the credit a company could raise, from published US market multiples. Indicative only."
      eyebrow="Free tool / Credit"
      h1="Credit capacity calculator for owners and CFOs"
      intro="Enter annual revenue, EBITDA and sector for an indicative range of the credit a company of your size could raise. The range comes from EBITDA and published US middle market multiples. Revenue shows your margin and sector adds a reference."
      answer="Cash-flow lenders size credit as a multiple of EBITDA. In November 2026, SPP Capital put total credit for US middle market companies at 2.5 to 3.25 times EBITDA under US$10M of EBITDA, 4 to 5.5 times from US$10M to US$25M, and 5 to 6.5 times above US$25M. On US$6M of EBITDA that is about US$15M to US$19.5M."
      meta={["3 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How much credit could you raise?">
        <div className="t-fields">
          <NumField label="Annual revenue" prefix="US$" suffix="M" step={0.5} value={revenueM} onChange={set(setRevenueM)} />
          <NumField
            label="EBITDA (last 12 months)"
            prefix="US$"
            suffix="M"
            step={0.1}
            min={-100000}
            value={ebitdaM}
            onChange={set(setEbitdaM)}
          />
        </div>
        <div style={{ marginTop: 24 }}>
          <Chips label="Sector" value={sectorId} options={SECTORS.map((s) => ({ value: s.id, label: s.name }))} onChange={(v) => {
              setTouched(true);
              setSectorId(v);
            }}
          />
        </div>
        {!touched && (
          <p className="t-note" style={{ marginTop: 16 }}>
            Example figures shown. Replace them with yours.
          </p>
        )}

        <div id="result" className="t-result" style={{ marginTop: 48 }}>
          <p className="t-label">{sector.general && !problem ? "General range, not specific to this sector" : "Indicative range"}</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>
              {problem}
            </p>
          ) : (
            <>
              <p
                className="t-num"
                style={{ fontWeight: 300, fontSize: "clamp(40px, 6vw, 64px)", lineHeight: 1.05, letterSpacing: "-0.03em", marginTop: 12, maxWidth: "none" }}
              >
                {money(low)} to {money(high)}
              </p>
              <p className="t-mute" style={{ marginTop: 10 }}>
                Total credit of {fmtX(tier.total[0])} to {fmtX(tier.total[1])} EBITDA, SPP Capital's November 2026 range
                for US middle market companies with {tier.short}. EBITDA margin: {margin}%.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>

              {sector.general && (
                <p style={{ marginTop: 14 }}>
                  <strong>General range.</strong> {sector.note}
                </p>
              )}
              {ebitda < 5e6 && (
                <p className="t-mute" style={{ marginTop: 14 }}>
                  Under US$5M of EBITDA, SPP reports that lenders are tightening and credit capacity is contracting.
                  Expect the low end or below.
                </p>
              )}
              {next && (
                <p className="t-mute" style={{ marginTop: 14 }}>
                  You are close to SPP's next size bucket ({next.size} of EBITDA), where the published total multiples
                  are {fmtX(next.total[0])} to {fmtX(next.total[1])}. A lender will not apply a hard step at the line.
                </p>
              )}

              <div className="t-rows" style={{ marginTop: 32 }}>
                <div className="t-row">
                  <span className="n">01</span>
                  <div>
                    <h3>
                      Senior credit: {money(ebitda * tier.senior[0])} to {money(ebitda * tier.senior[1])}
                    </h3>
                    <p>
                      {fmtX(tier.senior[0])} to {fmtX(tier.senior[1])} EBITDA. The first-ranking facility, usually from a
                      bank or a private credit fund.
                    </p>
                  </div>
                </div>
                <div className="t-row">
                  <span className="n">02</span>
                  <div>
                    <h3>
                      Total credit: {money(low)} to {money(high)}
                    </h3>
                    <p>
                      {fmtX(tier.total[0])} to {fmtX(tier.total[1])} EBITDA. Senior credit plus junior layers such as
                      second lien or mezzanine.
                    </p>
                    {tier.total[1] > FED_CEILING && (
                      <p>
                        <strong>Above 6 times.</strong> US bank guidance from 2013 said total leverage over 6 times EBITDA
                        raised concerns for most industries. The OCC and FDIC withdrew it in December 2025, but a
                        lender will still ask what supports the top of this range.
                      </p>
                    )}
                  </div>
                </div>
                <div className="t-row">
                  <span className="n">03</span>
                  <div>
                    <h3>
                      {sector.name}
                      <span className="t-tag">{sector.general ? "General range" : "Sector reference"}</span>
                    </h3>
                    {!sector.general && (
                      <p>
                        Listed US industry groups closest to this sector carry {fmtX(refLo)} to {fmtX(refHi)} EBITDA in
                        borrowings ({sector.refs.map(([n, x]) => `${n} ${fmtX(x)}`).join(", ")}). Listed companies are
                        larger and borrow differently, so this shows where the sector sits and is not a lending range.
                      </p>
                    )}
                    {!sector.general && <p>{sector.note}</p>}
                    {sector.link && (
                      <p>
                        <Link className="t-link" to={sector.link.to}>
                          {sector.link.label} →
                        </Link>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div style={{ maxWidth: 440 }}>
              <BarChart
                title={`Senior and total credit on ${money(ebitda)} of EBITDA, at the published multiples for ${tier.short}.`}
                format={money}
                rows={[
                  { label: `Senior, low (${fmtX(tier.senior[0])})`, value: ebitda * tier.senior[0] },
                  { label: `Senior, high (${fmtX(tier.senior[1])})`, value: ebitda * tier.senior[1] },
                  { label: `Total, low (${fmtX(tier.total[0])})`, value: low, highlight: true },
                  { label: `Total, high (${fmtX(tier.total[1])})`, value: high, highlight: true },
                ]}
              />
              </div>
            </>
          )}

          <div className="t-btns" style={{ marginTop: 32 }}>
            <a className="t-btn" href={BOOK_URL} target="_blank" rel="noopener noreferrer">
              Book a call →
            </a>
          </div>
          <p className="t-note" style={{ marginTop: 12 }}>
            Talk to a Zenith partner about what lenders would size your business on.
          </p>
          <ToolFine>
            Indicative only, not an offer of credit or a commitment to lend. Multiples are published US market ranges as
            of November 2026 and change with the market. The calculation runs in your browser; nothing you enter is
            stored or sent.
          </ToolFine>
        </div>
      </Block>

      <Block label="About" title="What it is and who it is for.">
        <div className="t-cards">
          <div className="t-card">
            <p className="t-label">What it is</p>
            <p style={{ marginTop: 10 }}>
              A first read of credit capacity. It multiplies your EBITDA by the range SPP Capital published for companies
              of your size, and shows a sector reference beside it.
            </p>
          </div>
          <div className="t-card">
            <p className="t-label">Who it is for</p>
            <p style={{ marginTop: 10 }}>
              Owners, CFOs and sponsors of companies with positive EBITDA who want a number before they speak to a
              lender.
            </p>
          </div>
          <div className="t-card">
            <p className="t-label">Who it is not for</p>
            <p style={{ marginTop: 10 }}>
              Pre-revenue companies, and businesses that borrow against assets alone. Their credit is sized on the
              asset, and a multiple of EBITDA will mislead.
            </p>
          </div>
        </div>
      </Block>

      <Block tone="panel" label="The ranges" title="Published multiples by company size.">
        <div className="t-rows">
          {TIERS.map((t, i) => (
            <div className="t-row" key={t.id}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>
                  {t.size} of EBITDA
                  {!problem && t.id === tier.id && <span className="t-tag solid">Your size</span>}
                </h3>
                <p>
                  Senior credit {fmtX(t.senior[0])} to {fmtX(t.senior[1])} · Total credit {fmtX(t.total[0])} to{" "}
                  {fmtX(t.total[1])}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="t-note" style={{ marginTop: 12 }}>
          Multiples of EBITDA. Source: SPP Capital Partners, Market At A Glance, November 2026, US middle market.
        </p>

        <div className="t-table-wrap" style={{ marginTop: 48 }}>
          <table className="t-table">
            <thead>
              <tr>
                <th>Sector</th>
                <th style={{ whiteSpace: "normal" }}>US listed companies, borrowings as times EBITDA</th>
              </tr>
            </thead>
            <tbody>
              {SECTORS.map((s) => (
                <tr key={s.id} className={s.id === sectorId ? "is-on" : undefined}>
                  <td>
                    {s.name}
                    {s.id === sectorId && <span className="t-tag solid">Your sector</span>}
                  </td>
                  <td>
                    {s.general
                      ? "No sector figure. Lenders size these on assets."
                      : s.refs.map(([n, x]) => `${n} ${fmtX(x)}`).join(" · ")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="t-note" style={{ marginTop: 12 }}>
          Source: Aswath Damodaran, NYU Stern, January 2026 data, total borrowings to EBITDA by industry group. Listed
          companies are larger and borrow differently from private ones, so these are references, not lending terms.
        </p>
      </Block>

      <MethodBlock
        title="How the range is worked out."
        diagram={
          <FlowDiagram
            title="How the inputs are used."
            steps={[
              { k: "01", title: "Your EBITDA", text: "The last 12 months, in US dollars. Revenue is used to show your margin." },
              { k: "02", title: "Your size bucket", text: "Under US$10M, US$10M to US$25M, or over US$25M of EBITDA." },
              { k: "03", title: "Published multiples", text: "EBITDA times the senior and total multiples for that bucket." },
            ]}
          />
        }
        how={
          <>
            <p>
              The calculator places your EBITDA in one of three size buckets and applies the senior and total leverage
              multiples SPP Capital published for that bucket in November 2026. The headline is the total credit range.
            </p>
            <p>
              Your sector does not move the range. It adds a reference: what US listed companies in the closest industry
              groups carry, from Damodaran's January 2026 data. Two sectors, lending businesses and funds, have no
              reference because lenders size them on assets.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Indicative range = EBITDA × total credit multiple, low to high, for your size"}</span>
            <span className="f">{"Under US$10M of EBITDA: senior 2x to 2.5x · total 2.5x to 3.25x"}</span>
            <span className="f">{"US$10M to US$25M: senior 2.25x to 3.75x · total 4x to 5.5x"}</span>
            <span className="f">{"Over US$25M: senior 4.25x to 5.25x · total 5x to 6.5x"}</span>
          </>
        }
        example={
          <>
            <p>
              An industrial company with US$40M of revenue and US$6M of EBITDA, a 15% margin. It sits in the under US$10M
              bucket: senior credit of 2x to 2.5x is US$12M to US$15M, and total credit of 2.5x to 3.25x is US$15M to
              US$19.5M.
            </p>
            <p>
              US listed machinery, steel, building materials and basic chemicals companies carry 2.2x to 3.75x EBITDA. That shows where the sector sits; it is not a lending range.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The multiples are one firm's published read of the US middle market in one month. Other markets, other
              months and other lenders differ. SPP notes that lenders are tightening on companies with under US$5M of
              EBITDA, on highly cyclical borrowers and on software.
            </p>
            <p>
              A multiple ignores what a lender tests next: how much cash is left after tax and capital spending, the
              security on offer, customer concentration and the covenants on existing facilities. Asset-based credit can
              add to the range or replace it.
            </p>
          </>
        }
      />

      <HowZenithHelps to="/investment-banking/debt-placement" linkLabel="Credit placement at Zenith">
        <p>
          Zenith arranges credit facilities and runs the lender process for founders, sponsors and owners: the lender
          pack, a shortlist across banks, asset-based lenders, private credit funds and family offices, one timeline,
          and a line-by-line comparison of term sheets.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. We do not lend our own balance sheet.
        </p>
        <p>
          <Link className="t-link" to="/lender-ready-check">
            Next: check if you are lender-ready →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[SRC.spp, SRC.damodaran, SRC.fed, SRC.fedOut]}
        note="Size multiples are from SPP Capital's November 2026 market update. Sector references are from Damodaran's January 2026 dataset for US listed companies. No sector-specific private lending range is used; lending businesses and funds show a general range only."
      />

      <ToolCTA
        toolName={NAME}
        bookUrl={BOOK_URL}
        title="Turn the range into a lender process."
        body="Bring your numbers and the use of funds. We will tell you which lender types to approach first, and if credit is the wrong answer, we will say so."
      />
    </ToolPage>
  );
}
