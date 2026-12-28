import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AboutCards,
  BigFigure,
  Block,
  BookStep,
  FaqBlock,
  HowZenithHelps,
  IndicativeFine,
  MethodBlock,
  ResultRows,
  SourcesBlock,
  ToolCTA,
  ToolPage,
  BOOK_URL,
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { dataRoomScore } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/due-diligence-checklist";
const SLUG = "due-diligence-checklist";
const NAME = "Due Diligence Data Room Checklist";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, dataRoomScore in toolMath.ts):
     score = items in place / 25, as a percentage, with the same count per area. */

const AREAS: { name: string; items: string[] }[] = [
  {
    name: "Finance",
    items: [
      "Annual financial statements for the last three years",
      "Monthly management accounts for the last 24 months",
      "A bridge from reported profit to adjusted EBITDA, with support for each adjustment",
      "Aged receivables and payables at the latest month end",
      "A schedule of every loan, lease and guarantee, with the agreements",
    ],
  },
  {
    name: "Legal",
    items: [
      "Incorporation documents, articles and an up-to-date share register",
      "Board and shareholder minutes and resolutions",
      "Material contracts, with change-of-control and assignment clauses marked",
      "Intellectual property registrations, licences and assignments from staff and contractors",
      "A list of claims, disputes and regulator correspondence, open and closed",
    ],
  },
  {
    name: "Tax",
    items: [
      "Income tax returns and computations for the last three years",
      "Sales tax or VAT filings, reconciled to the accounts",
      "Payroll tax filings and proof of payment",
      "Correspondence with tax authorities, including open audits and rulings",
      "Transfer pricing documents for related-party and cross-border dealings",
    ],
  },
  {
    name: "Commercial",
    items: [
      "Revenue by customer for the last three years, top 20 named",
      "Customer contracts with renewal dates, pricing and notice periods",
      "Top suppliers with terms, and any sole-source dependencies",
      "The order book or pipeline, and the current year budget",
      "Property titles and leases, and a register of the main equipment",
    ],
  },
  {
    name: "People",
    items: [
      "An organisation chart and a staff list with role, start date and pay",
      "Employment contracts for key staff, with notice and non-compete terms",
      "Bonus, commission and share option plans, with what has been granted",
      "Agreements with contractors and consultants",
      "Pension and benefit plans, and any open employment disputes",
    ],
  },
];

// The example a visitor sees on load: 16 of 25 in place.
const EXAMPLE: boolean[][] = [
  [true, true, true, true, false],
  [true, true, true, false, false],
  [true, true, true, true, false],
  [true, true, true, false, false],
  [true, true, false, false, false],
];
const EMPTY = AREAS.map((a) => a.items.map(() => false));

const FAQ: ToolFaq[] = [
  {
    question: "What goes in a due diligence data room?",
    answer:
      "The documents a buyer needs to confirm what it is paying for, in five groups: finance, legal, tax, commercial and people. This checklist names five core items in each group, 25 in all. A buyer's own request list will be longer and will follow from what these show.",
  },
  {
    question: "When should a seller start building the data room?",
    answer:
      "Before the business is taken to buyers. Gaps found in advance can be fixed or explained. Gaps found by the buyer during diligence slow the sale and give the buyer grounds to ask for a lower price.",
  },
  {
    question: "What is a virtual data room?",
    answer:
      "A secure online folder where the seller uploads documents and controls who can see each one. It keeps a log of who opened what. The five areas in this checklist are a workable starting index for the folders.",
  },
  {
    question: "Which documents should be ready first?",
    answer:
      "The financial statements, the monthly accounts and the bridge to adjusted EBITDA, because they support the earnings figure the price is negotiated on. Customer concentration and the change-of-control clauses in the main contracts come soon after.",
  },
  {
    question: "Does a full score mean the business is ready to sell?",
    answer:
      "No. The score counts whether a document exists, and a buyer tests what it says. A complete data room shortens diligence. It does not replace a quality of earnings review or legal advice.",
  },
];

export default function DueDiligenceChecklist() {
  // Example ticks are shown on load so the page reads as a worked example; the visitor replaces them.
  const [ticks, setTicks] = useState<boolean[][]>(EXAMPLE);
  const [touched, setTouched] = useState(false);
  const toggle = (a: number, i: number) => {
    setTouched(true);
    setTicks((p) => p.map((row, x) => (x === a ? row.map((t, y) => (y === i ? !t : t)) : row)));
  };
  const r = dataRoomScore(AREAS.map((a, x) => ({ name: a.name, items: ticks[x] })));
  const missing = AREAS.flatMap((a, x) => a.items.filter((_, y) => !ticks[x][y]).map((item) => ({ area: a.name, item })));
  useCompleted(SLUG, touched);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Due Diligence Checklist: Data Room for Business Sellers | Zenith"
      description="A 25-item due diligence checklist for selling a business: finance, legal, tax, commercial and people. Tick what you have and see a readiness score and what is missing."
      eyebrow="Free tool / M&A"
      h1="Data room checklist for business sellers"
      intro="Tick the documents you already have. The checklist returns a readiness score, the weakest area and a list of what is missing."
      answer="A due diligence data room holds the documents a buyer uses to confirm the business: finance, legal, tax, commercial and people. This checklist covers five core items in each, 25 in all. A seller with 16 of the 25 in place scores 64%, with 9 documents to find before buyers ask for them."
      meta={["25 items", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The checklist" title="How ready is my data room?">
        <div className="t-chips t-noprint" style={{ marginBottom: 8 }}>
          <button
            type="button"
            className="t-chip"
            onClick={() => {
              setTouched(true);
              setTicks(EMPTY);
            }}
          >
            Clear all
          </button>
        </div>
        {AREAS.map((a, x) => (
          <div key={a.name} style={{ marginTop: 28 }}>
            <p className="t-label">
              {a.name} / {r.rows[x].have} of {r.rows[x].total}
            </p>
            <div style={{ marginTop: 8 }}>
              {a.items.map((item, y) => (
                <label className="t-checkrow" key={item}>
                  <input type="checkbox" className="t-check" checked={ticks[x][y]} onChange={() => toggle(x, y)} />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
        {!touched && (
          <p className="t-note" style={{ marginTop: 16 }}>
            Example ticks shown. Replace them with yours.
          </p>
        )}

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Data room readiness</p>
          <BigFigure>{r.score}%</BigFigure>
          <p className="t-mute" style={{ marginTop: 10 }}>
            {r.have} of {r.total} documents in place.
          </p>
          <p style={{ marginTop: 14 }}>
            <strong>Indicative only, not advice.</strong>
          </p>
          <ResultRows
            rows={[
              {
                title: r.missing === 0 ? "Nothing on the list is missing" : `${r.missing} ${r.missing === 1 ? "document is" : "documents are"} missing`,
                text: r.missing === 0 ? "A buyer's request list will go further, but the core of each area is there." : "Each one is a request a buyer will make. Those you cannot produce need an explanation ready.",
              },
              ...(r.weakest && r.missing > 0
                ? [
                    {
                      title: `Weakest area: ${r.weakest.name}, ${r.weakest.have} of ${r.weakest.total}`,
                      text: "Start here. It has the most gaps.",
                    },
                  ]
                : []),
              {
                title: `${r.complete} of ${r.rows.length} areas complete`,
                text: r.rows.map((a) => `${a.name} ${a.have}/${a.total}`).join(", ") + ".",
              },
            ]}
          />
          {missing.length > 0 && (
            <div style={{ marginTop: 32 }}>
              <p className="t-label">Still to find</p>
              <div className="t-table-wrap" style={{ marginTop: 10 }}>
                <table className="t-table">
                  <tbody>
                    {missing.map((m) => (
                      <tr key={m.item}>
                        <td style={{ whiteSpace: "nowrap" }}>{m.area}</td>
                        <td>{m.item}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          <BookStep slug={SLUG} line="Get this data room reviewed by a Zenith partner before you go to buyers." />
          <IndicativeFine kind="advice">The score counts documents. It does not judge what they contain.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A 25-item list of the core documents a buyer asks for when it examines a private business, with a count of what you already hold."
        who="Owners and CFOs who expect to sell a business, or raise from an institutional investor, in the next 6 to 24 months."
        notFor="Buyers of land or a single property, who need a different list. It is also not a legal or tax review: it tells you whether a document exists."
      />

      <MethodBlock
        title="How the score is worked out"
        how={
          <>
            <p>
              Each of the 25 items counts once. The score is the number you tick divided by 25. The checklist also
              counts each area on its own and names the one with the lowest share in place.
            </p>
            <p>
              Nothing is weighted. In a real sale some gaps matter more than others, and which ones depends on the
              business.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Score = documents in place ÷ 25"}</span>
            <span className="f">{"Area score = documents in place in the area ÷ 5"}</span>
          </>
        }
        example={
          <>
            <p>
              An owner planning a sale next year goes through the list. Finance has 4 of 5: there is no schedule of
              loans and leases. Legal has 3, tax 4, commercial 3 and people 2.
            </p>
            <p>
              That is 16 of 25, a score of 64%, with 9 documents missing. People is the weakest area at 2 of 5:
              option grants were never written up, contractor agreements are unsigned and there is no summary of
              benefit plans.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Twenty-five items is a core list. A buyer's request list is longer, and many of its lines are
              follow-ups to these documents.
            </p>
            <p>
              Regulated sectors add their own requirements, such as licences, permits, and environmental or data
              protection records. Add those for your industry.
            </p>
          </>
        }
      />

      <HowZenithHelps title="M&A at Zenith" to="/investment-banking/transaction-advisory" linkLabel="How M&A at Zenith works">
        <p>
          Zenith prepares owners for a sale: a clean monthly close, an adjusted EBITDA with evidence behind each
          adjustment, and a data room organised to a buyer's request list before the process opens.
        </p>
        <p className="t-mute">When the business is ready, the same team runs the sale process.</p>
        <p>
          <Link className="t-link" to="/quality-of-earnings-precheck">
            Next: see what a buyer's diligence team is likely to raise →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="No outside figures are used. The list is Zenith's own summary of the core documents, and the score is a count of your ticks."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out what a buyer will ask your business for"
        body="Bring the list of what you have and what is missing. We will tell you which gaps to close first and how long it is likely to take."
      />
    </ToolPage>
  );
}
