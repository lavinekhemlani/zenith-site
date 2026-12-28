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
  useCompleted,
  type Source,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { SYNTHETIC_RATINGS_LARGE, SYNTHETIC_RATINGS_SMALL, interestCover, syntheticRating } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/interest-coverage-ratio-calculator";
const SLUG = "interest-coverage-ratio-calculator";
const NAME = "Interest Cover Calculator";

/* Figures: the visitor's inputs, plus two public tables from one author (both read 28 Dec 2026).
   1. Aswath Damodaran, NYU Stern, "Ratings, Interest Coverage Ratios and Default Spread", web page, data as of
      January 2026: the table "For large non-financial service firms". The page says the link was "developed by looking
      at all rated companies in the United States" and that the spreads come from traded bonds.
   2. The workbook behind that page, ratings.xls (last saved 26 January 2026): the table "For smaller and riskier firms".
      The workbook's own note on firm type reads "Small: <$5 billion".
   Both tables are copied into src/v2/lib/toolMath.ts. The headline uses the smaller-firm table, because the companies
   this tool is for are under that size; the large-firm rating is shown beside it. */
const SRC: Source[] = [
  {
    label: "Aswath Damodaran, NYU Stern, Ratings, Interest Coverage Ratios and Default Spread (table for large non-financial firms)",
    url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/ratings.html",
    year: "data as of January 2026",
  },
  {
    label: "Aswath Damodaran, NYU Stern, ratings workbook (table for smaller and riskier firms, under US$5 billion)",
    url: "https://pages.stern.nyu.edu/~adamodar/pc/ratings.xls",
    year: "saved January 2026",
  },
];

const FAQ: ToolFaq[] = [
  {
    question: "What is the interest coverage ratio?",
    answer:
      "Interest cover is a year of earnings divided by a year of interest. Lenders test it on EBITDA or on EBIT. A company with US$5.0M of EBITDA and US$1.25M of interest has EBITDA interest cover of 4.00x.",
  },
  {
    question: "Should I use EBIT or EBITDA?",
    answer:
      "Use the one in your facility agreement. The Damodaran rating tables used here are set on EBIT, which is lower than EBITDA because depreciation and amortisation have been deducted. The calculator shows both.",
  },
  {
    question: "What is a good interest coverage ratio?",
    answer:
      "There is no single line. In Damodaran's January 2026 table for smaller and riskier firms, EBIT cover of 4.0x to 4.5x maps to Baa2/BBB, the lowest investment grade band shown, and cover under 1.5x maps to Caa/CCC or lower. His table for large firms sets lower cover for each rating.",
  },
  {
    question: "How far can interest rates rise before I breach?",
    answer:
      "Divide EBITDA by the minimum cover to get the most interest you can carry, then subtract today's interest. Divide the difference by your borrowings to turn it into percentage points. With US$5.0M of EBITDA, a 3.00x minimum, US$1.25M of interest and US$15M of floating-rate borrowings, the room is about 2.78 points.",
  },
  {
    question: "Is the synthetic rating a credit rating?",
    answer:
      "No. It is where your interest cover would sit in a published table built from rated US companies. A rating agency or lender looks at far more than one ratio, including size, sector, security and cash flow.",
  },
];

export default function InterestCoverCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ ebitda: 5000000, da: 1000000, interest: 1250000, borrowings: 15000000, min: 3 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = interestCover(v);
  const problem = v.interest <= 0 ? "Enter the interest you pay in a year." : v.ebitda <= 0 ? "With no EBITDA there is no interest cover to measure. A lender will look at assets and cash runway." : null;
  const rating = syntheticRating(r.onEbit, SYNTHETIC_RATINGS_SMALL);
  const large = syntheticRating(r.onEbit, SYNTHETIC_RATINGS_LARGE);
  const above = r.onEbitda >= v.min;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Interest Coverage Ratio Calculator for Borrowers | Zenith"
      description="Work out interest cover on EBITDA and EBIT, see the synthetic rating that cover maps to, and how far earnings or rates can move before you reach a covenant minimum."
      eyebrow="Free tool / Credit"
      h1="Interest cover calculator for CFOs and owners"
      intro="Enter earnings, interest and borrowings. The calculator returns interest cover on EBITDA and on EBIT, where that cover sits in a published rating table, and how far earnings can fall or rates can rise before you reach your lender's minimum."
      answer="Interest cover is a year of earnings divided by a year of interest. A company with US$5.0M of EBITDA and US$1.25M of interest has cover of 4.00x. On EBIT of US$4.0M the cover is 3.20x, which maps to Ba2/BB in Damodaran's January 2026 table for smaller and riskier firms."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is your interest cover?">
        <div className="t-fields">
          <NumField label="EBITDA, last 12 months" prefix="US$" step={10000} value={v.ebitda} onChange={set("ebitda")} />
          <NumField label="Depreciation and amortisation" prefix="US$" step={10000} value={v.da} onChange={set("da")} />
          <NumField label="Interest, last 12 months" prefix="US$" step={10000} value={v.interest} onChange={set("interest")} />
          <NumField label="Floating-rate borrowings" prefix="US$" step={100000} value={v.borrowings} onChange={set("borrowings")} note="Used to turn spare interest into rate points." />
          <NumField label="Lender's minimum EBITDA cover" suffix="x" step={0.25} value={v.min} onChange={set("min")} note="From your facility agreement. Enter 0 if none." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Interest cover on EBITDA</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{times(r.onEbitda)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {money(v.ebitda)} of EBITDA against {money(v.interest)} of interest.
                {v.min > 0 && (above ? ` Above your minimum of ${times(v.min)}.` : ` Below your minimum of ${times(v.min)}.`)}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not a credit rating or an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Interest cover on EBIT: ${times(r.onEbit)}`,
                    text: `${money(r.ebit)} of EBIT after ${money(v.da)} of depreciation and amortisation.`,
                  },
                  {
                    title: `Synthetic rating: ${rating[1]}`,
                    text: `Where EBIT cover of ${times(r.onEbit)} sits in Damodaran's January 2026 table for smaller and riskier firms, with a default spread of ${pct(rating[2], 2)}. His table for large firms puts the same cover at ${large[1]}.`,
                  },
                  ...(v.min > 0
                    ? [
                        {
                          title: above ? `EBITDA can fall ${pct(r.fallPct)} before the minimum` : `EBITDA is ${pct(-r.fallPct)} short of the minimum`,
                          text: `At ${times(v.min)}, ${money(v.interest)} of interest needs ${money(r.ebitdaAtMin)} of EBITDA.`,
                        },
                        {
                          title: above
                            ? `Interest can rise ${money(r.extraInterest)} a year${v.borrowings > 0 ? `, about ${r.ratePoints.toFixed(2)} percentage points on your floating-rate borrowings` : ""}`
                            : `Interest is ${money(-r.extraInterest)} a year above what the minimum allows`,
                          text: `The most interest ${money(v.ebitda)} of EBITDA carries at ${times(v.min)} is ${money(r.interestAtMin)}.`,
                        },
                      ]
                    : []),
                ]}
              />
            </>
          )}
          <BookStep
            slug={SLUG}
            line={
              !problem && v.min > 0 && !above
                ? "Cover is under the minimum. Talk through the options with a Zenith partner before the next test date."
                : "Get this interest cover reviewed by a Zenith partner before your next facility."
            }
          />
          <IndicativeFine>The rating tables are built from rated US companies and are a reference only.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A check of how many times earnings cover the interest bill, on the two measures lenders and rating tables use, with the room above your covenant minimum."
        who="CFOs and owners with floating-rate borrowings, a covenant test coming up, or a refinancing to plan."
        notFor="Banks, insurers and lending businesses. Interest is their cost of sales, and Damodaran publishes a separate table for financial firms."
      />

      <Block tone="panel" label="The table" title="Interest cover and synthetic rating">
        <div className="t-table-wrap">
          <table className="t-table">
            <thead>
              <tr>
                <th>EBIT cover</th>
                <th>Rating</th>
                <th className="num">Spread</th>
              </tr>
            </thead>
            <tbody>
              {SYNTHETIC_RATINGS_SMALL.map((row, i) => (
                <tr key={row[1]} className={!problem && row === rating ? "is-on" : undefined}>
                  <td>
                    {i === 0
                      ? `${row[0]}x and above`
                      : row[0] === -Infinity
                        ? `Under ${SYNTHETIC_RATINGS_SMALL[i - 1][0]}x`
                        : `${row[0]}x to under ${SYNTHETIC_RATINGS_SMALL[i - 1][0]}x`}
                    {!problem && row === rating && <span className="t-tag solid">Your cover</span>}
                  </td>
                  <td>{row[1]}</td>
                  <td className="num">{pct(row[2], 2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="t-note" style={{ marginTop: 12 }}>
          Source: Aswath Damodaran, NYU Stern, January 2026, table for smaller and riskier firms, which his workbook
          marks as under US$5 billion. The spread is added to a risk-free rate to estimate a pre-tax cost of borrowing.
          His table for large firms reaches each rating at lower cover: Baa2/BBB starts at 2.5x there, against 4x here.
        </p>
      </Block>

      <MethodBlock
        title="How interest cover is worked out"
        how={
          <>
            <p>
              The calculator divides EBITDA by interest for the cover your covenant is tested on. It then deducts
              depreciation and amortisation to get EBIT, and divides again for the cover rating tables use.
            </p>
            <p>
              It looks up the EBIT cover in Damodaran's table for smaller and riskier firms. For the covenant, it works
              out the EBITDA you need at your minimum and the most interest your EBITDA carries, and turns the spare
              interest into rate points on your floating-rate borrowings.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"EBITDA interest cover = EBITDA ÷ interest"}</span>
            <span className="f">{"EBIT interest cover = (EBITDA − depreciation and amortisation) ÷ interest"}</span>
            <span className="f">{"EBITDA needed at the minimum = interest × minimum cover"}</span>
            <span className="f">{"Rate room = (EBITDA ÷ minimum cover − interest) ÷ floating-rate borrowings"}</span>
          </>
        }
        example={
          <>
            <p>
              A company has US$5.0M of EBITDA, US$1.0M of depreciation and amortisation, US$1.25M of interest and US$15M
              of floating-rate borrowings. EBITDA cover is 4.00x. EBIT is US$4.0M, so EBIT cover is 3.20x. That sits in
              the 3x to 3.5x band for smaller firms: Ba2/BB, with a spread of 1.84%. The large-firm table would give
              A3/A-.
            </p>
            <p>
              Its lender asks for 3.00x on EBITDA. That needs US$3.75M of EBITDA, so EBITDA can fall 25%. At 3.00x the
              company can carry US$1.67M of interest, US$417K more than today, or about 2.78 percentage points on US$15M.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The rating tables come from rated US companies. A lender weighs size, sector, security and cash flow as
              well as cover, and a private company has no traded bonds to set its spread.
            </p>
            <p>
              The rate room assumes the borrowings you enter are floating and unhedged, and that EBITDA holds while
              rates rise. Interest cover also ignores principal. A business can cover its interest several times and
              still struggle with a repayment schedule, so check repayment cover as well.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges credit facilities and runs the lender process for founders, sponsors and owners: the lender
          pack, a shortlist across banks, asset-based lenders, private credit funds and family offices, one timeline,
          and a line-by-line comparison of term sheets.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/dscr-calculator">
            Next: check your repayment cover →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={SRC}
        note="The rating bands and spreads are Damodaran's. Every other number on this page is one you enter."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Plan the refinancing before cover gets tight"
        body="Bring your numbers and your facility terms. We will tell you which kinds of lender fit your cover."
      />
    </ToolPage>
  );
}
