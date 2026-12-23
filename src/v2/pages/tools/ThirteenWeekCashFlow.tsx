import { useState } from "react";
import {
  Block,
  FaqBlock,
  HowZenithHelps,
  MethodBlock,
  NumField,
  SendPanel,
  ToolCTA,
  ToolFine,
  ToolPage,
  usd,
  usdShort,
  type ToolFaq,
} from "@/v2/components/toolkit";

export const TOOL_PATH = "/13-week-cash-flow-template";
/** US$-95K reads badly; show -US$95K. */
const money = (n: number) => (n < 0 ? `-${usdShort(-n)}` : usdShort(n));
const SLUG = "13-week-cash-flow-template";
const NAME = "13-Week Cash Flow Template";
const FILE = "/downloads/zenith-13-week-cash-flow-template.xlsx";

/* The illustrative example that ships in the workbook (scripts/build-13-week-cash-flow.py), as weekly totals.
   Payments exclude the one-off week 7 tax payment, which the page treats as its own input. */
const REC_BASE = [118000, 121000, 124000, 102000, 131000, 129000, 88000, 133000, 104000, 152000, 98000, 133000, 110000];
const PAY_BASE = [74500, 138000, 55000, 156500, 79500, 194000, 54000, 153500, 69500, 146000, 50000, 155500, 71500];
const REC_TOTAL = REC_BASE.reduce((a, b) => a + b, 0); // 1,543,000
const PAY_TOTAL = PAY_BASE.reduce((a, b) => a + b, 0); // 1,397,500
const DEFAULTS = { opening: 180000, buffer: 150000, receipts: REC_TOTAL, payments: PAY_TOTAL, oneOffWeek: 7, oneOff: 95000 };

const STEPS: [string, string][] = [
  ["Set the starting point", "Enter the first week-ending date, today's bank balance, the minimum cash you never want to go below, and any undrawn credit line."],
  ["Forecast receipts by the week cash lands", "Use the date the money reaches the bank. Work from your receivables aging, customer payment habits, deposits and expected new sales."],
  ["Forecast payments by the week cash leaves", "Payroll dates, rent, supplier terms, tax deadlines, loan payments and planned capital spending, each in its own row."],
  ["Read the bottom rows", "Closing cash, the cushion above your buffer, undrawn credit and total liquidity. Weeks below the buffer turn red, and the summary shows the lowest week."],
  ["Act on the low weeks early", "Move a payment, pull a collection forward, ask for a deposit, or arrange a draw on the line while you still have weeks to do it."],
  ["Roll it every week", "Paste each week's forecast into the Actual vs Forecast sheet as values, enter last week's actuals, explain any variance over 10%, then shift the inputs one column left and add a new week thirteen."],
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
      "Thirteen weeks is one quarter: long enough to see payroll cycles, tax dates and loan payments, and short enough to forecast from real invoices and bills. Lenders commonly ask for one, especially when a business is tight on cash or covenants.",
  },
  {
    question: "How do I roll a 13-week cash flow forward each week?",
    answer:
      "Paste the current forecast into the Actual vs Forecast sheet as values, enter last week's actuals and explain any variance over 10%. Then add 7 days to the first week-ending date, set opening cash to the actual closing cash, move the inputs one column left and forecast a new week 13.",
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

/** Same logic as the workbook: closing = opening + receipts - payments, week by week. */
function forecast(v: typeof DEFAULTS) {
  const rs = REC_TOTAL ? v.receipts / REC_TOTAL : 0;
  const ps = PAY_TOTAL ? v.payments / PAY_TOTAL : 0;
  let cash = v.opening;
  return REC_BASE.map((r, i) => {
    const receipts = Math.round(r * rs);
    const payments = Math.round(PAY_BASE[i] * ps) + (i + 1 === v.oneOffWeek ? v.oneOff : 0);
    cash = cash + receipts - payments;
    return { week: i + 1, receipts, payments, closing: cash };
  });
}

export default function ThirteenWeekCashFlow() {
  const [v, setV] = useState(DEFAULTS);
  const set = (k: keyof typeof DEFAULTS) => (n: number) => setV((o) => ({ ...o, [k]: n }));
  const rows = forecast(v);
  const lowest = rows.reduce((a, b) => (b.closing < a.closing ? b : a));
  const below = rows.filter((r) => r.closing < v.buffer);
  const firstLow = below[0];

  const resultText = [
    `${NAME} preview: opening ${usd(v.opening)}, buffer ${usd(v.buffer)}, receipts ${usd(v.receipts)} and payments ${usd(v.payments)} over 13 weeks, one-off ${usd(v.oneOff)} in week ${v.oneOffWeek}.`,
    `Lowest week ${lowest.week} at ${usd(lowest.closing)}; ${below.length} week(s) below the buffer; week 13 closing ${usd(rows[12].closing)}.`,
  ].join("\n");

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Free 13-Week Cash Flow Template (Excel) | Zenith"
      description="Free 13-week cash flow forecast template in Excel: working formulas, minimum-cash flags, credit line liquidity and an actual vs forecast sheet. No sign-up."
      eyebrow="Free template / Office of the CFO"
      h1="13-Week Cash Flow Template"
      intro="A 13-week cash flow forecast shows your cash at the end of every week for the next quarter, so you see a shortfall while there is still time to fix it. Download the free Excel template below, or try your own numbers in the live preview first."
      answer="A 13-week cash flow template forecasts cash receipts and payments week by week for one quarter, so you can see the week cash falls below your minimum while there is still time to act. This free Excel file has working formulas, a minimum-cash flag, credit line liquidity and an actual vs forecast sheet for weekly variance."
      meta={["Free .xlsx", "Excel, Google Sheets, Numbers", "Live preview", "No sign-up"]}
      schema="HowTo"
      howTo={STEPS.map(([name, text]) => ({ name, text }))}
    >
      <Block label="Download" title="The template." narrow>
        <div className="t-card" style={{ display: "grid", gap: 18 }}>
          <p>
            <strong>zenith-13-week-cash-flow-template.xlsx</strong>
            <span className="t-mute"> &nbsp;·&nbsp; 3 sheets &nbsp;·&nbsp; 13 KB</span>
          </p>
          <ul className="t-list">
            <li>
              <strong>How to use.</strong> Eight steps, including how to roll the forecast forward each week.
            </li>
            <li>
              <strong>13-Week Cash Flow.</strong> Three receipt lines, nine payment lines, credit line draws, closing
              cash, cushion above your buffer, undrawn line (capped at the facility limit) and total liquidity, with a
              summary of the lowest week.
            </li>
            <li>
              <strong>Actual vs Forecast.</strong> Forecasts held as values, weekly actuals beside them, and variances
              over 10% flagged.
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

      <Block
        tone="panel"
        id="result"
        label="Live preview"
        title="Try your numbers."
        lead="The preview runs the workbook's logic on the example's weekly pattern, scaled to your totals. Defaults reproduce the example in the file."
      >
        <div className="t-fields">
          <NumField label="Opening cash" prefix="US$" step={5000} value={v.opening} onChange={set("opening")} />
          <NumField label="Minimum cash buffer" prefix="US$" step={5000} value={v.buffer} onChange={set("buffer")} />
          <NumField label="Receipts, 13 weeks" prefix="US$" step={10000} value={v.receipts} onChange={set("receipts")} />
          <NumField label="Regular payments, 13 weeks" prefix="US$" step={10000} value={v.payments} onChange={set("payments")} />
          <NumField label="One-off payment" prefix="US$" step={5000} value={v.oneOff} onChange={set("oneOff")} note="Example: a tax payment" />
          <NumField
            label="In week"
            min={1}
            value={v.oneOffWeek}
            onChange={(n) => set("oneOffWeek")(Math.min(13, Math.max(1, Math.round(n))))}
          />
        </div>
        <p style={{ marginTop: 16 }}>
          <button type="button" className="t-chip" onClick={() => setV(DEFAULTS)}>
            Reset to the example
          </button>
        </p>

        <div className="t-cards" style={{ marginTop: 40 }}>
          <div className="t-card">
            <p className="t-label">Lowest week</p>
            <p className="t-big">{money(lowest.closing)}</p>
            <p className="t-mute t-small">Week {lowest.week} closing cash.</p>
          </div>
          <div className="t-card">
            <p className="t-label">Weeks below the buffer</p>
            <p className="t-big">{below.length}</p>
            <p className="t-mute t-small">
              {firstLow ? `First in week ${firstLow.week}, ${firstLow.week - 1} weeks from now.` : "None in the 13 weeks."}
            </p>
          </div>
          <div className="t-card">
            <p className="t-label">Week 13 closing cash</p>
            <p className="t-big">{money(rows[12].closing)}</p>
            <p className="t-mute t-small">Net {money(rows[12].closing - v.opening)} over the quarter.</p>
          </div>
        </div>

        <CashLine rows={rows} buffer={v.buffer} />

        <div className="t-table-wrap" style={{ marginTop: 40 }}>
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
              {rows.map((r) => (
                <tr key={r.week} className={r.closing < v.buffer ? "is-on" : undefined}>
                  <td className="t-num">{r.week}</td>
                  <td className="num">{r.receipts.toLocaleString("en-US")}</td>
                  <td className="num">{r.payments.toLocaleString("en-US")}</td>
                  <td className="num">{r.closing.toLocaleString("en-US")}</td>
                  <td style={{ whiteSpace: "nowrap" }}>{r.closing < v.buffer ? <strong>Low</strong> : <span className="t-mute">OK</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ToolFine>
          In US$. Low = closing cash under your buffer. In the example (defaults), the week 7 tax payment takes cash
          under the US$150,000 buffer for weeks 7 and 8, and the lowest week is week 8 at 126,000. Illustrative figures.
        </ToolFine>

        <div style={{ marginTop: 48 }}>
          <SendPanel
            slug={SLUG}
            toolName={NAME}
            answers={resultText}
            result="13-Week Cash Flow Template: would like a review of our forecast or help building one."
            title="Want a second pair of eyes on it?"
            body="Optional. Send your details and a Zenith partner will reply. If you share your completed forecast by email, we will tell you where it is most likely to be wrong."
          />
        </div>
      </Block>

      <MethodBlock
        title="How a 13-week cash flow works."
        diagram={<WeekSevenWaterfall />}
        how={
          <>
            <p>
              Each column is one week. Receipts are entered in the week the money reaches the bank, payments in the week
              it leaves. Each week's closing cash becomes the next week's opening cash, so one late collection or early
              payment moves every week after it.
            </p>
            <p>
              The bottom rows compare closing cash with the minimum buffer you set, and add any undrawn credit line to
              give total liquidity. Weeks under the buffer turn red, and the summary names the lowest week.
            </p>
          </>
        }
        formula={
          <span className="f">{`Opening cash (week 1) = today's bank balance
Opening cash (week n) = closing cash (week n-1)
Net cash flow = total receipts - total payments
Closing cash = opening cash + net cash flow + credit line draw
Cushion = closing cash - minimum buffer
Undrawn line = limit - draws to date, kept between 0 and the limit
Total liquidity = closing cash + undrawn line`}</span>
        }
        example={
          <>
            <p>
              Week 7 of the example opens with US$207,500. Collections of US$88,000 come in. Regular payments of
              US$54,000 and a US$95,000 tax payment go out, so net cash flow is minus US$61,000 and closing cash is
              US$146,500.
            </p>
            <p>
              That is US$3,500 under the US$150,000 buffer. Week 8 falls to US$126,000 before collections recover in
              week 9. The template shows the gap six weeks ahead, in time to move a payment or arrange a draw.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The forecast is only as good as its timing. A customer who pays two weeks late changes every week after,
              which is why the actual vs forecast sheet and the weekly roll matter more than the first draft.
            </p>
            <p>
              It is a cash tool, so it says nothing about profit, accruals or covenants on its own. The live preview keeps
              the example's weekly pattern and scales it to your totals; the workbook takes every line, every week.
            </p>
          </>
        }
      />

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
      </Block>

      <HowZenithHelps to="/office-of-the-cfo/fractional-cfo" linkLabel="Fractional CFO at Zenith">
        <p>
          A Zenith fractional CFO runs the 13-week cash flow every week as part of the engagement: weekly cash, a
          monthly close within ten working days, covenant tracking and the lender pack, so cash surprises surface weeks
          before payroll day.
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

/** Results chart: 13 weeks of closing cash against the buffer. Redraws from the preview inputs. */
function CashLine({ rows, buffer }: { rows: { week: number; closing: number }[]; buffer: number }) {
  const W = 640;
  const H = 280;
  const L = 76;
  const R = 16;
  const T = 16;
  const B = 40;
  const vals = rows.map((r) => r.closing).concat(buffer, 0);
  const max = Math.max(...vals) * 1.08 || 1;
  const min = Math.min(...vals);
  const lo = min < 0 ? min * 1.08 : 0;
  const x = (i: number) => L + (i * (W - L - R)) / 12;
  const y = (n: number) => T + ((max - n) * (H - T - B)) / (max - lo);
  const path = rows.map((r, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(r.closing).toFixed(1)}`).join(" ");
  const ticks = [lo, (lo + max) / 2, max].map((t) => Math.round(t / 10000) * 10000);
  return (
    <figure className="t-chart">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Closing cash by week against a ${usd(buffer)} buffer: ${rows.map((r) => `week ${r.week} ${money(r.closing)}`).join(", ")}`}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="#CFCDC7" strokeWidth="1" />
            <text x={L - 8} y={y(t) + 4} textAnchor="end" className="t-ch-l">
              {money(t)}
            </text>
          </g>
        ))}
        <line x1={L} x2={W - R} y1={y(buffer)} y2={y(buffer)} stroke="#161616" strokeWidth="1" strokeDasharray="4 4" />
        <text x={W - R} y={y(buffer) - 6} textAnchor="end" className="t-ch-l">
          Buffer {money(buffer)}
        </text>
        <path d={path} fill="none" stroke="#161616" strokeWidth="2" />
        {rows.map((r, i) => (
          <g key={r.week}>
            <circle
              cx={x(i)}
              cy={y(r.closing)}
              r={r.closing < buffer ? 5 : 3}
              fill={r.closing < buffer ? "#161616" : "#FBFBF8"}
              stroke="#161616"
              strokeWidth="1.25"
            />
            <text x={x(i)} y={H - 16} textAnchor="middle" className="t-ch-l">
              {r.week}
            </text>
          </g>
        ))}
        <text x={L} y={H - 2} className="t-ch-l">
          Week
        </text>
      </svg>
      <figcaption className="t-note">Closing cash each week, from your inputs. Filled dots are weeks below the buffer.</figcaption>
    </figure>
  );
}

/** Method diagram: the week 7 cash bridge from the example, opening cash to closing cash against the buffer.
    Desktop: a vertical waterfall. Phones: the same bridge as horizontal bars, so the labels stay legible. */
const WK7 = [
  { label: "Opening cash", from: 0, to: 207.5, fill: "#474747", note: "US$207.5K" },
  { label: "Receipts", from: 207.5, to: 295.5, fill: "#c4c2bc", note: "+US$88K" },
  { label: "Regular payments", from: 295.5, to: 241.5, fill: "#9a9893", note: "-US$54K" },
  { label: "Tax payment", from: 241.5, to: 146.5, fill: "#6b6b6b", note: "-US$95K" },
  { label: "Closing cash", from: 0, to: 146.5, fill: "#161616", note: "US$146.5K" },
];
const WK7_TITLE =
  "Week 7 cash bridge: opening cash US$207,500, plus receipts US$88,000, less regular payments US$54,000, less a US$95,000 tax payment, gives closing cash of US$146,500, below the US$150,000 buffer.";

function WeekSevenWaterfall() {
  const k = 0.8; // px per US$1K
  const base = 290;
  const y = (n: number) => base - n * k;
  const bw = 88;
  const gap = 28;
  const x0 = 64;
  return (
    <figure>
      <style>{`.wk7-m{display:none}@media (max-width:640px){.wk7-d{display:none}.wk7-m{display:block}}`}</style>
      <svg className="wk7-d" viewBox="0 0 740 350" role="img" aria-labelledby="wk7-t" style={{ width: "100%", height: "auto", maxWidth: 860 }}>
        <title id="wk7-t">{WK7_TITLE}</title>
        <line x1="40" x2="620" y1={base} y2={base} stroke="#161616" strokeWidth="1" />
        <line x1="40" x2="620" y1={y(150)} y2={y(150)} stroke="#161616" strokeWidth="1" strokeDasharray="4 4" />
        <text x="628" y={y(150) + 4} fontSize="12" fill="#474747">
          Buffer US$150K
        </text>
        {WK7.map((s, i) => {
          const x = x0 + i * (bw + gap);
          const top = y(Math.max(s.from, s.to));
          const h = Math.abs(s.to - s.from) * k;
          return (
            <g key={s.label}>
              <rect x={x} y={top} width={bw} height={h} fill={s.fill} />
              <text x={x + bw / 2} y={top - 8} textAnchor="middle" fontSize="13" fontWeight="500" fill="#161616">
                {s.note}
              </text>
              <text x={x + bw / 2} y={base + 20} textAnchor="middle" fontSize="12" fill="#6b6b6b">
                {s.label}
              </text>
              {i < WK7.length - 2 && <line x1={x + bw} x2={x + bw + gap} y1={y(s.to)} y2={y(s.to)} stroke="#9a9893" strokeWidth="1" />}
            </g>
          );
        })}
        <text x="40" y="340" fontSize="12" fill="#6b6b6b">
          Illustrative example from the template. Closing cash lands US$3.5K under the buffer.
        </text>
      </svg>
      <svg className="wk7-m" viewBox="0 0 340 300" role="img" aria-labelledby="wk7-tm" style={{ width: "100%", height: "auto" }}>
        <title id="wk7-tm">{WK7_TITLE}</title>
        {WK7.map((s, i) => {
          const k2 = 1; // px per US$1K
          const x = 12 + Math.min(s.from, s.to) * k2;
          const w = Math.abs(s.to - s.from) * k2;
          const yy = 20 + i * 52;
          return (
            <g key={s.label}>
              <text x="12" y={yy} fontSize="13" fill="#474747">
                {s.label}
              </text>
              <text x="328" y={yy} textAnchor="end" fontSize="13" fontWeight="500" fill="#161616">
                {s.note}
              </text>
              <rect x={x} y={yy + 8} width={w} height="18" fill={s.fill} />
            </g>
          );
        })}
        <line x1={12 + 150} x2={12 + 150} y1="4" y2="272" stroke="#161616" strokeDasharray="4 4" />
        <text x={12 + 150} y="292" textAnchor="middle" fontSize="12" fill="#474747">
          Buffer US$150K
        </text>
      </svg>
      <figcaption className="t-note">One week of the forecast as a bridge: how a tax payment takes cash under the buffer.</figcaption>
    </figure>
  );
}
