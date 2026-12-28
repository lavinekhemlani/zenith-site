import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AboutCards,
  BarChart,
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
  money,
  pct,
  times,
  useCompleted,
  type Source,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { SECTOR_LEVERAGE, leverageRatio } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/leverage-ratio-calculator";
const SLUG = "leverage-ratio-calculator";
const NAME = "Leverage Ratio Calculator";

/* Figures: the visitor's own, plus one public table: total borrowings to EBITDA for listed US companies by industry,
   Aswath Damodaran, NYU Stern, data last updated 9 January 2026, read 28 Dec 2026 (SECTOR_LEVERAGE in toolMath.ts).
   The lender's maximum is the visitor's own; no market maximum is assumed. */
const SRC: Source = {
  label: "Aswath Damodaran, NYU Stern, capital structure by industry, US companies (total borrowings to EBITDA)",
  url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/dbtfund.htm",
  year: "data as of January 2026",
};

const SECTORS = SECTOR_LEVERAGE.map((s) => ({ value: s[1], label: s[0] }));

const FAQ: ToolFaq[] = [
  {
    question: "How do you calculate net borrowings to EBITDA?",
    answer:
      "Take everything the business has borrowed, subtract cash, and divide by EBITDA for the last 12 months. With US$12.0M borrowed, US$2.0M of cash and US$4.0M of EBITDA, net borrowings are US$10.0M and the ratio is 2.50x. Bankers call it net debt to EBITDA.",
  },
  {
    question: "What is the difference between gross and net leverage?",
    answer:
      "Gross leverage divides all borrowings by EBITDA. Net leverage takes cash off first. The same company can be 3.00x gross and 2.50x net. Check which one your facility agreement tests, and whether it caps the cash you may deduct.",
  },
  {
    question: "Is my leverage too high?",
    answer:
      "It is too high when it sits close to the maximum in your facility agreement, or when a modest fall in EBITDA would take it there. Published sector figures give a second reference: Damodaran's January 2026 data shows 3.01x for listed US companies outside financial services, with wide differences between sectors.",
  },
  {
    question: "What counts as borrowings?",
    answer:
      "Bank loans, drawn credit lines, bonds and notes, shareholder loans that rank as borrowings, and finance leases. Many agreements also count operating leases, earn-outs and guarantees. Read the definition in your agreement before you test a covenant.",
  },
  {
    question: "What is gearing?",
    answer:
      "Gearing sets borrowings against shareholders' equity on the balance sheet. A company with US$12.0M of borrowings and US$8.0M of equity has gearing of 150%. ",
  },
];

export default function LeverageRatioCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ borrowings: 12000000, cash: 2000000, ebitda: 4000000, equity: 8000000, max: 3.5 });
  const [sector, setSector] = useState(SECTOR_LEVERAGE[0][1]);
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = leverageRatio(v);
  const s = SECTOR_LEVERAGE.find((x) => x[1] === sector) ?? SECTOR_LEVERAGE[0];
  const sectorName = s[1] === "Total Market (without financials)" ? "listed US companies outside financial services" : `listed US companies in ${s[0].toLowerCase()}`;
  const problem =
    v.ebitda <= 0
      ? "EBITDA is zero or negative, so leverage on EBITDA has no meaning. A lender will look at assets and cash runway."
      : v.borrowings <= 0
        ? "Enter the total the business has borrowed."
        : null;
  const over = v.max > 0 && r.netLev > v.max;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Leverage Ratio Calculator: Net Borrowings to EBITDA | Zenith"
      description="Work out gross and net borrowings to EBITDA and gearing, compare with published sector levels from Damodaran, and see your room under a lender's maximum."
      eyebrow="Free tool / Credit"
      h1="Leverage ratio calculator for borrowers"
      intro="Enter borrowings, cash, EBITDA and equity. The calculator returns net and gross leverage, gearing, a comparison with listed US companies in your sector, and the room left under your lender's maximum."
      answer="Net leverage is borrowings less cash, divided by EBITDA for the last 12 months. A business with US$12.0M of borrowings, US$2.0M of cash and US$4.0M of EBITDA is at 2.50x net and 3.00x gross. Against a lender's maximum of 3.50x, it could borrow US$4.0M more, or lose 28.6% of EBITDA, before reaching it."
      meta={["5 inputs", "Sector data: January 2026", "Runs in your browser", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is your net borrowings to EBITDA?">
        <div className="t-fields">
          <NumField label="Total borrowings" prefix="US$" step={100000} value={v.borrowings} onChange={set("borrowings")} note="Loans, drawn lines, notes and finance leases." />
          <NumField label="Cash" prefix="US$" step={100000} value={v.cash} onChange={set("cash")} />
          <NumField label="EBITDA, last 12 months" prefix="US$" step={100000} value={v.ebitda} onChange={set("ebitda")} />
          <NumField label="Shareholders' equity" prefix="US$" step={100000} value={v.equity} onChange={set("equity")} note="From the balance sheet. Enter 0 to skip gearing." />
          <NumField label="Lender's maximum net leverage" suffix="x" step={0.25} value={v.max} onChange={set("max")} note="From your term sheet or facility agreement. Enter 0 to skip." />
        </div>
        <div style={{ marginTop: 24 }}>
          <Chips
            label="Compare with listed US companies in"
            value={sector}
            options={SECTORS}
            onChange={(k) => {
              setTouched(true);
              setSector(k);
            }}
          />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Net borrowings to EBITDA</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{times(r.netLev)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {money(r.net)} of net borrowings ({money(v.borrowings)} less {money(v.cash)} of cash) against {money(v.ebitda)} of EBITDA.
                {v.max > 0 ? ` Your lender's maximum is ${times(v.max)}.` : ""}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Gross leverage is ${times(r.gross)}, against ${times(s[3])} for ${sectorName}`,
                    text: `Damodaran's January 2026 data covers ${s[2].toLocaleString("en-US")} listed companies in this group. They are larger than most private borrowers, so read the figure as a reference point and your lender's maximum as the test.`,
                  },
                  ...(v.max > 0
                    ? [
                        {
                          title: over ? `Net borrowings are ${money(-r.room)} above your lender's maximum` : `Room to borrow ${money(r.room)} more at your lender's maximum`,
                          text: `At ${times(v.max)}, ${money(v.ebitda)} of EBITDA carries ${money(v.max * v.ebitda)} of net borrowings. You have ${money(r.net)}.`,
                        },
                        {
                          title: over ? `EBITDA has to rise ${pct(-r.fallPct)} to get back to the maximum` : `EBITDA can fall ${pct(r.fallPct)} before you reach the maximum`,
                          text: `${money(r.net)} of net borrowings divided by ${times(v.max)} is ${money(r.breachEbitda)} of EBITDA.`,
                        },
                      ]
                    : []),
                  ...(v.equity > 0
                    ? [
                        {
                          title: `Gearing: borrowings are ${pct(r.gearingPct, 0)} of equity`,
                          text: `${money(v.borrowings)} of borrowings against ${money(v.equity)} of equity. Borrowings fund ${pct(r.shareOfCapitalPct, 0)} of the two together.`,
                        },
                      ]
                    : []),
                ]}
              />
              <div style={{ maxWidth: 440 }}>
                <BarChart
                  title="Borrowings to EBITDA: yours against the sector and your lender's maximum."
                  format={(n) => times(n)}
                  rows={[
                    { label: "Your net leverage", value: r.netLev, highlight: true },
                    { label: "Your gross leverage", value: r.gross },
                    { label: `${s[0]}, listed US companies (gross)`, value: s[3] },
                    ...(v.max > 0 ? [{ label: "Your lender's maximum (net)", value: v.max }] : []),
                  ]}
                />
              </div>
            </>
          )}
          <BookStep
            slug={SLUG}
            line={
              !problem && over
                ? "Leverage is above the maximum. Talk through the options with a Zenith partner before your lender tests it."
                : "Get this leverage reviewed by a Zenith partner before you ask a lender for more."
            }
          />
          <IndicativeFine>Your facility agreement's definitions of borrowings, cash and EBITDA may differ from the ones used here.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A check of how many years of EBITDA it would take to repay what the business owes, before and after cash, set against published sector levels and your own lender's limit."
        who="CFOs and owners who are sizing a new facility, testing a leverage covenant, or preparing for a lender's first question."
        notFor="Banks, insurers and lenders, which are judged on capital ratios. Also early-stage companies with no EBITDA."
      />

      <Block label="Published sector levels" title="Borrowings to EBITDA for listed US companies">
        <div className="t-table-wrap">
          <table className="t-table">
            <thead>
              <tr>
                <th>Sector</th>
                <th className="num">Companies</th>
                <th className="num">Borrowings to EBITDA</th>
              </tr>
            </thead>
            <tbody>
              {SECTOR_LEVERAGE.map((row) => (
                <tr key={row[1]} className={row[1] === sector ? "is-on" : undefined}>
                  <td>{row[0]}</td>
                  <td className="num">{row[2].toLocaleString("en-US")}</td>
                  <td className="num">{times(row[3])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="t-fine">
          Total borrowings divided by EBITDA for each industry group. Aswath Damodaran, NYU Stern, data as of January
          2026. These are gross figures for listed companies. The source table does not say how leases are counted, so sectors that rent their sites may not compare like for like. They describe what companies carry and are no
          guide to what a lender will offer a private business.
        </p>
      </Block>

      <MethodBlock
        title="How leverage is worked out"
        how={
          <>
            <p>
              The calculator divides total borrowings by EBITDA for the last 12 months to get gross leverage. It takes
              cash off borrowings and divides again to get net leverage.
            </p>
            <p>
              It multiplies EBITDA by your lender's maximum to find the most net borrowings the business can carry, and
              divides net borrowings by the maximum to find the EBITDA at which the limit is reached. Gearing is
              borrowings divided by equity.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Gross leverage = total borrowings ÷ EBITDA"}</span>
            <span className="f">{"Net leverage = (total borrowings − cash) ÷ EBITDA"}</span>
            <span className="f">{"Room to borrow = maximum × EBITDA − net borrowings"}</span>
            <span className="f">{"Gearing = total borrowings ÷ shareholders' equity"}</span>
          </>
        }
        example={
          <>
            <p>
              A company owes US$12.0M and holds US$2.0M of cash, so net borrowings are US$10.0M. EBITDA is US$4.0M.
              Gross leverage is 3.00x and net leverage is 2.50x.
            </p>
            <p>
              Its lender allows 3.50x net. That is US$14.0M of net borrowings, US$4.0M more than today. Seen the other
              way, EBITDA could drop to US$2.86M, a fall of 28.6%, before the limit is hit. With US$8.0M of equity,
              gearing is 150%.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Leverage says nothing about when the borrowings fall due or what they cost. Two companies at 2.50x can be
              in very different positions if one has to refinance next year.
            </p>
            <p>
              EBITDA in a facility agreement may be adjusted, and the cash you may deduct may be capped. Check your agreement. Seasonal
              businesses should test the month when borrowings peak, since a year-end figure can flatter the ratio.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges credit facilities and runs the lender process for founders, sponsors and owners. Leverage is
          the first number each lender sizes against, so we settle the EBITDA definition and the adjustments before the
          lender pack goes out.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/covenant-headroom-calculator">
            Next: check headroom on all three covenants →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[SRC]}
        note="The sector figures are Damodaran's, for listed US companies. The lender's maximum is your own. Every other number on this page is one you enter."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Take your leverage to the right lenders"
        body="Bring your borrowings, EBITDA and the use of funds. We will tell you which kinds of lender work at your leverage."
      />
    </ToolPage>
  );
}
