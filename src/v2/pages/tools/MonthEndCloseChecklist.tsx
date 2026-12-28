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
  NumField,
  ResultRows,
  SourcesBlock,
  ToolCTA,
  ToolPage,
  BOOK_URL,
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { checklistScore } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/month-end-close-checklist";
const SLUG = "month-end-close-checklist";
const NAME = "Month-End Close Checklist";

/* Figures: user input only. No outside figure is used on this page; the days are the visitor's own.
   The list of 20 steps, and the 7 marked as feeding a lender's reporting pack, are Zenith's own summary.
   Maths (all in the browser, checklistScore in toolMath.ts):
     score = steps in place / 20, with the same count per phase and for the 7 marked steps
     room = reporting deadline − days to close */

type Item = { text: string; lender?: boolean };
const PHASES: { name: string; items: Item[] }[] = [
  {
    name: "Before month end",
    items: [
      { text: "A close calendar with an owner and a due day for each task" },
      { text: "A cut-off date for supplier invoices and expense claims, sent to the team" },
      { text: "Recurring journals set up: depreciation, prepayments and standing accruals" },
      { text: "New customers, suppliers and price changes entered in the system" },
      { text: "Payroll for the month processed and posted" },
    ],
  },
  {
    name: "Days 1 to 2: cash and ledgers",
    items: [
      { text: "Every bank and card account reconciled to its statement", lender: true },
      { text: "Sales invoices for the month issued, and revenue cut-off checked" },
      { text: "Aged receivables reviewed and the provision for doubtful accounts updated", lender: true },
      { text: "Supplier invoices posted and aged payables agreed to the ledger", lender: true },
      { text: "Inventory counted or rolled forward, and agreed to the ledger", lender: true },
    ],
  },
  {
    name: "Days 3 to 4: accruals and balance sheet",
    items: [
      { text: "Accruals posted for costs incurred and not yet invoiced" },
      { text: "Prepayments and deferred revenue released for the month" },
      { text: "Fixed asset additions, disposals and depreciation posted" },
      { text: "Loan balances and interest agreed to lender statements", lender: true },
      { text: "Intercompany balances agreed and tax accounts reconciled" },
    ],
  },
  {
    name: "Day 5: review and reporting",
    items: [
      { text: "Every balance sheet account reconciled and signed off by a reviewer" },
      { text: "Profit and loss compared with budget and prior month, with variances explained" },
      { text: "Management accounts issued: profit and loss, balance sheet and cash flow", lender: true },
      { text: "Covenant calculations prepared from the closed figures", lender: true },
      { text: "The period locked in the accounting system" },
    ],
  },
];

// The example a visitor sees on load: 12 of 20 in place, 4 of the 7 lender steps.
const EXAMPLE: boolean[][] = [
  [true, true, true, false, true],
  [true, true, false, true, false],
  [true, false, true, true, false],
  [false, true, true, false, false],
];
const EMPTY = PHASES.map((a) => a.items.map(() => false));

const FAQ: ToolFaq[] = [
  {
    question: "What should be on a month-end close checklist?",
    answer:
      "The steps that turn a month of transactions into accounts you can rely on, in the order they are done: preparation before month end, cash and ledgers, accruals and the balance sheet, then review and reporting. This checklist has five steps in each, 20 in all.",
  },
  {
    question: "How long should a month-end close take?",
    answer:
      "Short enough to meet the earliest deadline anyone has set for your accounts, with days to spare for review. That deadline may be in a loan agreement, a shareholder agreement or your own board calendar. Enter it in the checklist to see how much room you have.",
  },
  {
    question: "Which close steps matter most to a lender?",
    answer:
      "The ones behind the figures a lender receives: cash, receivables, payables, inventory, loan balances, the management accounts and the covenant calculations. The checklist marks these seven and counts them on their own.",
  },
  {
    question: "What slows a month-end close down?",
    answer:
      "Work that could have been done before month end and was left until after it. Late supplier invoices, bank accounts reconciled once a month and journals rebuilt by hand each time are examples. The first five steps on this list are all done before the month closes.",
  },
  {
    question: "Does a full score mean the accounts are right?",
    answer:
      "No. The score counts whether a step is done every month. It does not test how well. A reconciliation with old unexplained items in it is ticked here and may still be questioned by an auditor.",
  },
];

export default function MonthEndCloseChecklist() {
  // Example ticks are shown on load so the page reads as a worked example; the visitor replaces them.
  const [ticks, setTicks] = useState<boolean[][]>(EXAMPLE);
  const [days, setDays] = useState({ close: 18, deadline: 30 });
  const [touched, setTouched] = useState(false);
  const toggle = (a: number, i: number) => {
    setTouched(true);
    setTicks((p) => p.map((row, x) => (x === a ? row.map((t, y) => (y === i ? !t : t)) : row)));
  };
  const setDay = (k: keyof typeof days) => (n: number) => {
    setTouched(true);
    setDays((p) => ({ ...p, [k]: n }));
  };
  const r = checklistScore(PHASES.map((a, x) => ({ name: a.name, items: ticks[x], flags: a.items.map((i) => Boolean(i.lender)) })));
  const missing = PHASES.flatMap((a, x) => a.items.filter((_, y) => !ticks[x][y]).map((item) => ({ phase: a.name.split(":")[0], item })));
  const room = days.deadline - days.close;
  useCompleted(SLUG, touched);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Month-End Close Checklist for Finance Teams | Zenith"
      description="A 20-step month-end close checklist in four phases. Tick what you do every month and see a close score, the steps a lender relies on and your room against a reporting deadline."
      eyebrow="Free tool / CFO"
      h1="Month-end close checklist for finance teams"
      intro="Tick the steps your team completes every month, and enter how long your close takes. The checklist returns a close score, how many of the steps behind a lender's figures are in place, and your room against a reporting deadline."
      answer="A month-end close checklist covers preparation before month end, cash and ledgers, accruals and the balance sheet, then review and reporting. This one has five steps in each, 20 in all. A team that completes 12 of them scores 60%. If it closes in 18 days against a 30-day reporting deadline, it has 12 days of room."
      meta={["20 steps", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The checklist" title="How complete is my month-end close?">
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
        {PHASES.map((a, x) => (
          <div key={a.name} style={{ marginTop: 28 }}>
            <p className="t-label">
              {a.name} / {r.rows[x].have} of {r.rows[x].total}
            </p>
            <div style={{ marginTop: 8 }}>
              {a.items.map((item, y) => (
                <label className="t-checkrow" key={item.text}>
                  <input type="checkbox" className="t-check" checked={ticks[x][y]} onChange={() => toggle(x, y)} />
                  <span>
                    {item.text}
                    {item.lender && <span className="t-mute"> (lender pack)</span>}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
        <div className="t-fields" style={{ marginTop: 32 }}>
          <NumField label="Days your close takes" suffix="days" step={1} value={days.close} onChange={setDay("close")} note="Calendar days from month end to issued accounts." />
          <NumField label="Reporting deadline" suffix="days" step={1} value={days.deadline} onChange={setDay("deadline")} note="Days after month end your lender or board allows. Enter 0 if none." />
        </div>
        {!touched && (
          <p className="t-note" style={{ marginTop: 16 }}>
            Example ticks and days shown. Replace them with yours.
          </p>
        )}

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Close score</p>
          <BigFigure>{r.score}%</BigFigure>
          <p className="t-mute" style={{ marginTop: 10 }}>
            {r.have} of {r.total} steps done every month.
          </p>
          <p style={{ marginTop: 14 }}>
            <strong>Indicative only, not advice.</strong>
          </p>
          <ResultRows
            rows={[
              {
                title: `${r.flaggedHave} of the ${r.flagged} lender pack steps are in place`,
                text:
                  r.flaggedMissing === 0
                    ? "Cash, receivables, payables, inventory, loans, management accounts and covenants are all closed each month."
                    : `${r.flaggedMissing} of the figures a lender receives ${r.flaggedMissing === 1 ? "rests" : "rest"} on a step that is not done every month. They are marked in the list below.`,
              },
              ...(r.weakest && r.missing > 0
                ? [
                    {
                      title: `Weakest phase: ${r.weakest.name.split(":")[0]}, ${r.weakest.have} of ${r.weakest.total}`,
                      text: "Start here. It has the most gaps.",
                    },
                  ]
                : []),
              ...(days.deadline > 0
                ? [
                    room >= 0
                      ? {
                          title: `${room} ${room === 1 ? "day" : "days"} of room against the deadline`,
                          text: `The close takes ${days.close} days and accounts are due ${days.deadline} days after month end. That room is the time available for review and for anything that goes wrong.`,
                        }
                      : {
                          title: `The close runs ${-room} ${room === -1 ? "day" : "days"} past the deadline`,
                          text: `It takes ${days.close} days and accounts are due ${days.deadline} days after month end.`,
                        },
                  ]
                : []),
            ]}
          />
          {missing.length > 0 && (
            <div style={{ marginTop: 32 }}>
              <p className="t-label">Not yet done every month</p>
              <div className="t-table-wrap" style={{ marginTop: 10 }}>
                <table className="t-table">
                  <tbody>
                    {missing.map((m) => (
                      <tr key={m.item.text}>
                        <td style={{ whiteSpace: "nowrap" }}>{m.phase}</td>
                        <td>
                          {m.item.text}
                          {m.item.lender && <span className="t-mute"> (lender pack)</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          <BookStep slug={SLUG} line="Get this close reviewed by a Zenith partner before your next lender report is due." />
          <IndicativeFine kind="advice">The score counts steps. It does not judge how well each one is done.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A 20-step list of what a monthly close involves, in the order it is done, with a count of what your team already does."
        who="Finance managers, controllers and CFOs of private companies who report monthly to a board, an investor or a lender."
        notFor="Groups with many subsidiaries and a consolidation, which need more steps than this. Sole traders who only draw up accounts once a year."
      />

      <MethodBlock
        title="How the score is worked out"
        how={
          <>
            <p>
              Each of the 20 steps counts once. The score is the number you tick divided by 20. The checklist also
              counts each phase on its own and names the one with the lowest share in place.
            </p>
            <p>
              Seven steps are marked as lender pack steps, because they sit behind the cash, receivables, payables,
              inventory, loan, profit and covenant figures a lender is sent. They are counted a second time on their
              own. Room is the reporting deadline less the days your close takes.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Score = steps in place ÷ 20"}</span>
            <span className="f">{"Lender pack steps = marked steps in place, out of 7"}</span>
            <span className="f">{"Room = reporting deadline − days to close"}</span>
          </>
        }
        example={
          <>
            <p>
              A finance manager goes through the list. Four of the five preparation steps are in place: master data
              changes are not entered until after month end. Cash and ledgers has 3, accruals and balance sheet 3, and
              review and reporting 2.
            </p>
            <p>
              That is 12 of 20, a score of 60%. Of the seven lender pack steps, four are done: bank reconciliations,
              payables, loan balances and management accounts. The receivables review, the inventory reconciliation
              and the covenant calculations are not done every month.
            </p>
            <p>
              The close takes 18 days. The loan agreement asks for monthly accounts within 30 days, so there are 12
              days of room.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Twenty steps is a core list. A business with stock in several locations, foreign currency or project
              accounting will have more.
            </p>
            <p>
              The day labels are a guide to order. A five-day close is one way to run the list, and yours may take
              longer without anything being wrong.
            </p>
          </>
        }
      />

      <HowZenithHelps title="The Office of the CFO at Zenith" to="/office-of-the-cfo/finance-operations-and-bookkeeping" linkLabel="How Finance Operations and Bookkeeping works">
        <p>
          Zenith's Office of the CFO supports bookkeeping, reconciliations, management reporting and the monthly
          close for private companies.
        </p>
        <p className="t-mute">The scope is agreed around your systems, your reporting needs and your own finance team.</p>
        <p>
          <Link className="t-link" to="/audit-readiness-check">
            Next: check whether the year-end records are ready for an auditor →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="No outside figures are used. The list is Zenith's own summary of a monthly close, and the score is a count of your ticks."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out which close steps to fix first"
        body="Bring your close calendar and your last management accounts. We will tell you which gaps a lender or investor may notice and how to close faster."
      />
    </ToolPage>
  );
}
