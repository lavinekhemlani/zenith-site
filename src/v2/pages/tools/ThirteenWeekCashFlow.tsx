import {
  Block,
  FaqBlock,
  HowZenithHelps,
  SendPanel,
  ToolCTA,
  ToolFine,
  ToolPage,
  type ToolFaq,
} from "@/v2/components/toolkit";

export const TOOL_PATH = "/13-week-cash-flow-template";
const SLUG = "13-week-cash-flow-template";
const NAME = "13-Week Cash Flow Template";
const FILE = "/downloads/zenith-13-week-cash-flow-template.xlsx";

/* The illustrative example that ships in the workbook (scripts/build-13-week-cash-flow.py). */
const PREVIEW: { week: string; receipts: number; payments: number; closing: number }[] = [
  { week: "1", receipts: 118000, payments: 74500, closing: 223500 },
  { week: "2", receipts: 121000, payments: 138000, closing: 206500 },
  { week: "3", receipts: 124000, payments: 55000, closing: 275500 },
  { week: "4", receipts: 102000, payments: 156500, closing: 221000 },
  { week: "5", receipts: 131000, payments: 79500, closing: 272500 },
  { week: "6", receipts: 129000, payments: 194000, closing: 207500 },
  { week: "7", receipts: 88000, payments: 149000, closing: 146500 },
  { week: "8", receipts: 133000, payments: 153500, closing: 126000 },
  { week: "9", receipts: 104000, payments: 69500, closing: 160500 },
];
const MIN_BUFFER = 150000;

const STEPS: [string, string][] = [
  ["Set the starting point", "Enter the first week-ending date, today's bank balance, the minimum cash you never want to go below, and any undrawn credit line."],
  ["Forecast receipts by the week cash lands", "Not the week you invoice. Work from your receivables aging, customer payment habits, deposits and expected new sales."],
  ["Forecast payments by the week cash leaves", "Payroll dates, rent, supplier terms, tax deadlines, loan payments and planned capital spending, each in its own row."],
  ["Read the bottom rows", "Closing cash, the cushion above your buffer, undrawn credit and total liquidity. Weeks below the buffer turn red, and the summary shows the lowest week."],
  ["Act on the low weeks early", "Move a payment, pull a collection forward, ask for a deposit, or arrange a draw on the line while you still have weeks to do it."],
  ["Roll it every week", "Enter last week's actuals in the Actual vs Forecast sheet, explain any variance over 10%, then add a new week thirteen. The forecast gets more accurate each week."],
];

const FAQ: ToolFaq[] = [
  {
    question: "What is a 13-week cash flow forecast?",
    answer:
      "A week-by-week forecast of cash receipts and payments for the next quarter. It shows how much cash the business will have at the end of each week, and which weeks fall below a safe minimum, so there is time to act.",
  },
  {
    question: "Why 13 weeks?",
    answer:
      "Thirteen weeks is one quarter: long enough to see payroll cycles, tax dates and loan payments, short enough to forecast by real invoices and bills rather than assumptions. Lenders commonly ask for one, especially when a business is tight on cash or covenants.",
  },
  {
    question: "Is the template free?",
    answer: "Yes. It is a free direct download with no sign-up. It works in Microsoft Excel, Google Sheets and Apple Numbers.",
  },
  {
    question: "How is it different from a monthly forecast or a P&L budget?",
    answer:
      "A budget shows profit by month. A 13-week cash flow shows cash by week, on the dates money actually moves. A profitable month can still contain a week when cash runs short, and that is the week this template is built to catch.",
  },
  {
    question: "Do the example figures mean anything?",
    answer:
      "No. They are illustrative only, to show how the formulas behave. Replace every blue cell with your own figures.",
  },
];

export default function ThirteenWeekCashFlow() {
  const lowest = PREVIEW.reduce((a, b) => (b.closing < a.closing ? b : a));
  return (
    <ToolPage
      title="13-Week Cash Flow Template (Free Excel Download) | Zenith"
      description="Free 13-week cash flow forecast template in Excel with working formulas: weekly receipts and payments, minimum cash flags, credit line liquidity and an actual vs forecast sheet."
      eyebrow="Free template / Office of the CFO"
      h1="13-Week Cash Flow Template"
      intro="A 13-week cash flow forecast shows your cash at the end of every week for the next quarter, so you see a shortfall while there is still time to fix it. Download the free Excel template below, with working formulas, minimum-cash flags and an actual vs forecast sheet."
      meta={["Free .xlsx", "Excel, Google Sheets, Numbers", "No sign-up"]}
    >
      <Block label="Download" title="The template." narrow>
        <div className="t-card" style={{ display: "grid", gap: 18 }}>
          <p>
            <strong>zenith-13-week-cash-flow-template.xlsx</strong>
            <span className="t-mute"> &nbsp;·&nbsp; 3 sheets &nbsp;·&nbsp; 13 KB</span>
          </p>
          <ul className="t-list">
            <li>
              <strong>How to use.</strong> The six steps below, in the file.
            </li>
            <li>
              <strong>13-Week Cash Flow.</strong> Three receipt lines, nine payment lines, credit line draws, closing
              cash, cushion above your buffer, undrawn line and total liquidity, with a summary of the lowest week.
            </li>
            <li>
              <strong>Actual vs Forecast.</strong> Weekly actuals against the forecast, with variances over 10%
              flagged.
            </li>
          </ul>
          <div className="t-btns">
            <a className="t-btn" href={FILE} download>
              Download the template (.xlsx) →
            </a>
          </div>
          <p className="t-note">Blue cells are inputs; black cells are formulas. Example figures are illustrative.</p>
        </div>
      </Block>

      <Block tone="panel" label="What it shows" title="The example, at a glance." lead={`In the illustrative example, a tax payment in week 7 takes cash under the US$150,000 buffer for two weeks. The template flags it six weeks ahead, while there is still time to move a payment or arrange a draw.`}>
        <div className="t-table-wrap">
          <table className="t-table">
            <thead>
              <tr>
                <th>Week</th>
                <th className="num">Receipts</th>
                <th className="num">Payments</th>
                <th className="num">Closing</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {PREVIEW.map((r) => (
                <tr key={r.week} className={r.closing < MIN_BUFFER ? "is-on" : undefined}>
                  <td className="t-num">{r.week}</td>
                  <td className="num">{r.receipts.toLocaleString("en-US")}</td>
                  <td className="num">{r.payments.toLocaleString("en-US")}</td>
                  <td className="num">{r.closing.toLocaleString("en-US")}</td>
                  <td style={{ whiteSpace: "nowrap" }}>{r.closing < MIN_BUFFER ? <strong>Low</strong> : <span className="t-mute">OK</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ToolFine>
          First nine of 13 weeks shown, in US$. Low = closing cash under the US$150,000 buffer. Lowest week in the example: week {lowest.week}, closing cash{" "}
          {lowest.closing.toLocaleString("en-US")}.
        </ToolFine>
      </Block>

      <Block label="How to use it" title="Six steps, then every Monday." narrow>
        <div className="t-rows">
          {STEPS.map(([t, d], i) => (
            <div className="t-row" key={t}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 48 }}>
          <SendPanel
            slug={SLUG}
            toolName={NAME}
            answers="Downloaded or viewed the 13-week cash flow template."
            result="13-Week Cash Flow Template: would like a review of our forecast or help building one."
            title="Want a second pair of eyes on it?"
            body="Optional. Send your details and a Zenith partner will reply. If you share your completed forecast by email, we will tell you where it is most likely to be wrong."
          />
        </div>
      </Block>

      <HowZenithHelps to="/office-of-the-cfo/fractional-cfo" linkLabel="Fractional CFO at Zenith">
        <p>
          A Zenith fractional CFO runs the 13-week cash flow every week as part of the engagement: weekly cash,
          a monthly close within ten working days, covenant tracking and the lender pack, so cash surprises surface
          weeks ahead rather than on payroll day.
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <ToolCTA
        toolName={NAME}
        title="Cash you can see thirteen weeks out."
        body="If the forecast shows a gap, we can help close it: working capital, a credit line sized to the low week, or a finance function that runs the forecast for you."
      />
    </ToolPage>
  );
}
