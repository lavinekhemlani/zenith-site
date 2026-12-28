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
import { checklistScore } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/audit-readiness-check";
const SLUG = "audit-readiness-check";
const NAME = "Audit Readiness Check";

/* Figures: user input only. No outside figure is used on this page.
   The list of 20 items is Zenith's own summary of what a first audit asks for.
   Maths (all in the browser, checklistScore in toolMath.ts):
     score = items in place / 20, as a percentage, with the same count per area. */

const AREAS: { name: string; items: string[] }[] = [
  {
    name: "Reconciliations",
    items: [
      "Bank reconciliations for every account at year end, with the statements",
      "Receivables and payables ledgers agreed to the general ledger",
      "Inventory count sheets, and a reconciliation of the count to the ledger",
      "Loan balances agreed to lender statements or confirmations",
      "Intercompany and related-party balances agreed with the other side",
    ],
  },
  {
    name: "Accounting policies",
    items: [
      "A written revenue recognition policy, applied to your main contract types",
      "A capitalisation and depreciation policy for fixed assets",
      "A lease register, with the accounting treatment for each lease",
      "A written basis for provisions: doubtful receivables, slow stock and warranties",
      "A list of the main estimates and judgements, with who approved each",
    ],
  },
  {
    name: "Schedules",
    items: [
      "A trial balance that agrees to the draft financial statements",
      "A fixed asset register, with invoices for additions and disposals",
      "Accruals and prepayments schedules, with support for each line",
      "A tax computation, and reconciliations of each tax account",
      "An equity schedule: share register, movements and dividends, with resolutions",
    ],
  },
  {
    name: "Controls and records",
    items: [
      "Payments prepared by one person and approved by another",
      "An approval trail for journals posted by hand",
      "Signed contracts on file for major customers, suppliers and loans",
      "Board minutes for the year, including approval of major transactions",
      "Access to the accounting system limited by role, with a current user list",
    ],
  },
];

// The example a visitor sees on load: 11 of 20 in place.
const EXAMPLE: boolean[][] = [
  [true, true, false, true, true],
  [true, true, false, false, false],
  [true, true, true, false, false],
  [true, false, true, false, false],
];
const EMPTY = AREAS.map((a) => a.items.map(() => false));

const FAQ: ToolFaq[] = [
  {
    question: "How do you prepare for a first audit?",
    answer:
      "Get four things in order before the auditor arrives: year-end reconciliations, written accounting policies, supporting schedules for each balance, and evidence of your controls. This check lists five items in each area, 20 in all, and counts what you already have.",
  },
  {
    question: "What does an auditor ask for first?",
    answer:
      "A trial balance that agrees to the draft financial statements, and a schedule behind each significant balance. From there the auditor picks items to test and asks for the invoice, contract, bank statement or confirmation behind each one.",
  },
  {
    question: "When should a company start preparing for an audit?",
    answer:
      "Before the year being audited ends. The auditor may need to attend an inventory count at or near year end, and policies have to be in use during the year. Opening balances are also examined in a first audit, so last year's records matter too.",
  },
  {
    question: "Why would a private company need an audit?",
    answer:
      "Because someone outside the company asks for one. Lenders, institutional investors and buyers may require audited accounts, and some countries require them by law above a certain size. Check the rules where you are incorporated and the terms of your loan and shareholder agreements.",
  },
  {
    question: "Does a full score mean the audit will be clean?",
    answer:
      "No. The score counts whether a record exists. The auditor tests whether it is right. A complete set of records can make the audit faster and cut the number of questions.",
  },
];

export default function AuditReadinessCheck() {
  // Example ticks are shown on load so the page reads as a worked example; the visitor replaces them.
  const [ticks, setTicks] = useState<boolean[][]>(EXAMPLE);
  const [touched, setTouched] = useState(false);
  const toggle = (a: number, i: number) => {
    setTouched(true);
    setTicks((p) => p.map((row, x) => (x === a ? row.map((t, y) => (y === i ? !t : t)) : row)));
  };
  const r = checklistScore(AREAS.map((a, x) => ({ name: a.name, items: ticks[x] })));
  const missing = AREAS.flatMap((a, x) => a.items.filter((_, y) => !ticks[x][y]).map((item) => ({ area: a.name, item })));
    const tied = r.weakest ? r.rows.filter((a) => a.pct === r.weakest!.pct && a.name !== r.weakest!.name) : [];
  useCompleted(SLUG, touched);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Audit Readiness Checklist for a First Audit | Zenith"
      description="A 20-item audit readiness check for a first audit: reconciliations, accounting policies, schedules and controls. Tick what you have and see a score and the gaps by area."
      eyebrow="Free tool / CFO"
      h1="Audit readiness check for finance teams"
      intro="Tick the records you already have. The check returns a readiness score, the weakest area and a list of what is missing."
      answer="A first audit asks for year-end reconciliations, written accounting policies, a schedule behind each balance and evidence of controls. This check covers five items in each area, 20 in all. A company with 11 of the 20 in place scores 55%, with 9 records to prepare before the auditor asks for them."
      meta={["20 items", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The check" title="Am I ready for a first audit?">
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
          <p className="t-label">Audit readiness</p>
          <BigFigure>{r.score}%</BigFigure>
          <p className="t-mute" style={{ marginTop: 10 }}>
            {r.have} of {r.total} records in place.
          </p>
          <p style={{ marginTop: 14 }}>
            <strong>Indicative only, not advice.</strong>
          </p>
          <ResultRows
            rows={[
              {
                title: r.missing === 0 ? "Nothing on the list is missing" : `${r.missing} ${r.missing === 1 ? "record is" : "records are"} missing`,
                text: r.missing === 0 ? "An auditor's request list will go further, but the core of each area is there." : "Each one is a record an auditor may ask for. Preparing it now leaves less to do during the audit.",
              },
              ...(r.weakest && r.missing > 0
                ? [
                    {
                      title: `Weakest area: ${r.weakest.name}, ${r.weakest.have} of ${r.weakest.total}`,
                      text: tied.length > 0 ? `${tied.map((a) => a.name).join(" and ")} ${tied.length === 1 ? "is" : "are"} level with it. If you hold stock, deal with the inventory count first.` : "It has the most gaps. If you hold stock, deal with the inventory count first.",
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
              <p className="t-label">Still to prepare</p>
              <div className="t-table-wrap" style={{ marginTop: 10 }}>
                <table className="t-table">
                  <tbody>
                    {missing.map((m) => (
                      <tr key={m.item}>
                        <td>{m.area}</td>
                        <td>{m.item}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          <BookStep slug={SLUG} line="Get this readiness check reviewed by a Zenith partner before you appoint an auditor." />
          <IndicativeFine kind="advice">The score counts records. It does not judge what they contain.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A 20-item list of the records a first audit asks for, in four areas, with a count of what you already hold."
        who="CFOs and finance managers of private companies facing a first audit, because a lender, an investor or a buyer has asked for audited accounts."
        notFor="Listed companies and regulated firms, which have their own reporting and control rules. It is also not an audit or a review of your accounts: it tells you whether a record exists."
      />

      <MethodBlock
        title="How the score is worked out"
        how={
          <>
            <p>
              Each of the 20 items counts once. The score is the number you tick divided by 20. The check also counts
              each area on its own and names the one with the lowest share in place.
            </p>
            <p>
              Nothing is weighted. In a real audit some gaps matter more than others, and which ones depends on the
              business. A company that holds stock cannot do without a count.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Score = records in place ÷ 20"}</span>
            <span className="f">{"Area score = records in place in the area ÷ 5"}</span>
          </>
        }
        example={
          <>
            <p>
              A company's lender asks for audited accounts for the first time. The finance manager goes through the
              list. Reconciliations has 4 of 5: the inventory count was never reconciled to the ledger.
            </p>
            <p>
              Accounting policies has 2, schedules 3, and controls and records 2. That is 11 of 20, a score of 55%,
              with 9 records missing.
            </p>
            <p>
              Accounting policies is the weakest area. Revenue and fixed asset policies are written down, but there is
              no lease register, no written basis for provisions and no list of estimates.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Twenty items is a core list. An auditor's request list is longer and follows from what these records
              show.
            </p>
            <p>
              Requirements differ by country and by accounting framework. Your auditor will tell you which standards
              apply and what else they need.
            </p>
          </>
        }
      />

      <HowZenithHelps title="The Office of the CFO at Zenith" to="/office-of-the-cfo/finance-operations-and-bookkeeping" linkLabel="How Finance Operations and Bookkeeping works">
        <p>
          Zenith's Office of the CFO supports bookkeeping, reconciliations, management reporting and the monthly
          close. Those are the records an audit starts from.
        </p>
        <p className="t-mute">We are not an audit firm and do not sign audit opinions.</p>
        <p>
          <Link className="t-link" to="/month-end-close-checklist">
            Next: check the monthly close the year-end records are built on →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="No outside figures are used. The list is Zenith's own summary of the core records, and the score is a count of your ticks."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out what your first audit will ask for"
        body="Bring the list of what you have and what is missing. We will tell you which gaps to close first and how long it is likely to take."
      />
    </ToolPage>
  );
}
