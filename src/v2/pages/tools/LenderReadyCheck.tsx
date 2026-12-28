import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Block,
  FaqBlock,
  FlowDiagram,
  HowZenithHelps,
  MethodBlock,
  QuestionList,
  SourcesBlock,
  ToolCTA,
  ToolFine,
  ToolPage,
  mailtoHref,
  useExample,
  type Question,
  type Source,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { sendLead } from "@/lib/sendContact";

export const TOOL_PATH = "/lender-ready-check";
const SLUG = "lender-ready-check";
const NAME = "Lender-Ready Check";
/** Lavine's calendar (same link as the Valuation Services page, services.json cta). */
const BOOK_URL = "https://calendly.com/hemlani-lavine";
/** The 13-document lender checklist already published with the Credit Readiness Score. */
const CHECKLIST_FILE = "/downloads/zenith-business-loan-document-checklist.xlsx";

/* Source for the document lines (read 28 Dec 2026): JPMorgan Chase, "Business loan application checklist".
   Quoted facts used below: a lender wants to know "how much money you need, how you'll use it and, most importantly,
   how you plan to repay it"; "Most loan programs will require these forms for the previous three years" (tax returns);
   "Common collateral includes real estate, business equipment, inventory and other business assets"; forecasted cash
   inflows and outflows; legal documents. Everything else in the "want" lines is common lender practice with no figures. */
const SOURCES: Source[] = [
  {
    label: "JPMorgan Chase, Business loan application checklist (loan proposal, tax returns, financial statements, collateral and legal documents)",
    url: "https://www.chase.com/business/knowledge-center/start/business-loan-application-checklist",
    year: "page read December 2026",
  },
];

const OPTIONS = [{ label: "Yes" }, { label: "Partly" }, { label: "No" }];
const POINTS = [1, 0.5, 0];

type Q = Question & { short: string; want: string };
const QUESTIONS: Q[] = [
  {
    id: "audit",
    short: "Audited accounts",
    text: "Are your year-end accounts audited?",
    help: "Reviewed by an outside accountant, but not audited, counts as partly.",
    options: OPTIONS,
    want: "Year-end accounts signed by an outside auditor. Unaudited numbers get re-tested in diligence, and that takes time.",
  },
  {
    id: "mgmt",
    short: "Monthly management accounts",
    text: "Do you produce management accounts every month?",
    help: "Profit and loss, balance sheet and cash flow, closed on a fixed day.",
    options: OPTIONS,
    want: "Monthly profit and loss, balance sheet and cash flow, so the lender sees this year as well as last year.",
  },
  {
    id: "forecast",
    short: "Forecast with repayments",
    text: "Do you have a forecast with the new repayments in it?",
    help: "A forecast with no downside case counts as partly.",
    options: OPTIONS,
    want: "A forecast of cash in and out that includes the new repayments, with a downside case beside the base case.",
  },
  {
    id: "request",
    short: "The request on one page",
    text: "Can you state the amount, the use and the repayment on one page?",
    options: OPTIONS,
    want: "How much you need, how you will use it and how you plan to repay it. Chase calls repayment the most important of the three.",
  },
  {
    id: "security",
    short: "Security",
    text: "Do you know which assets you can pledge, and what they are worth?",
    help: "Assets already pledged to another lender do not count.",
    options: OPTIONS,
    want: "A list of what you can pledge and its value. Chase lists real estate, equipment, inventory and other business assets as common collateral.",
  },
  {
    id: "covenants",
    short: "Covenant headroom",
    text: "Are you inside every covenant on your current facilities, with room to spare?",
    help: "No existing facilities counts as yes. A waiver in the last year counts as no.",
    options: OPTIONS,
    want: "A covenant test for each period showing headroom, on actual numbers and on the forecast. A new lender asks about breaches and waivers early.",
  },
  {
    id: "schedule",
    short: "Schedule of existing borrowings",
    text: "Do you keep one schedule of every existing facility?",
    help: "No existing facilities counts as yes.",
    options: OPTIONS,
    want: "Each lender, balance, rate, maturity and security on one sheet, matching the balance sheet.",
  },
  {
    id: "coverage",
    short: "Cash flow cover",
    text: "Does your cash flow cover the new repayments with room to spare?",
    help: "Covered in the base case but not in a downside case counts as partly.",
    options: OPTIONS,
    want: "Cash flow after tax and capital spending that covers interest and principal, in the base case and in the downside case.",
  },
  {
    id: "customers",
    short: "Customers and contracts",
    text: "Could you lose your largest customer and still make repayments?",
    options: OPTIONS,
    want: "Revenue by customer, the share that comes from your largest customer, and the signed contracts behind it.",
  },
  {
    id: "legal",
    short: "Tax and company documents",
    text: "Are your tax filings current and your company documents ready to share?",
    help: "Incorporation documents, licences, registrations and the lease or deed for your premises.",
    options: OPTIONS,
    want: "Recent tax returns and the company's legal documents. Chase says most loan programs ask for returns for the previous three years.",
  },
];

const BANDS = [
  { min: 8.5, label: "Lender-ready", sub: "Your papers answer what a lender asks first. The work now is choosing lenders and comparing terms." },
  { min: 6, label: "Close, with gaps", sub: "Expect a lender to ask for the items below. Fix them before the first call and the process is shorter." },
  { min: 0, label: "Not lender-ready yet", sub: "Going out now means answering these gaps one at a time, with the lender setting the pace. Fix the noes before you approach a lender." },
];

const fmtScore = (n: number) => String(n).replace(/\.0$/, "");

const FAQ: ToolFaq[] = [
  {
    question: "What does lender-ready mean?",
    answer:
      "It means a lender can test your business from your own papers without waiting on you: audited year-end accounts, monthly management accounts, a forecast that includes the new repayments, a clear request, security you can pledge, and existing facilities that are inside their covenants.",
  },
  {
    question: "What does a lender ask for first?",
    answer:
      "Chase's published checklist starts with a loan proposal: how much you need, how you will use it and how you plan to repay it. It then lists tax returns, which most loan programs want for the previous three years, financial statements, credit reports, legal documents and collateral documents.",
  },
  {
    question: "Do I need audited accounts to raise credit?",
    answer:
      "It depends on the lender and the size of the facility. Audited accounts remove a question in diligence. Without them, expect the lender to test the numbers itself, which adds time.",
  },
  {
    question: "How is the score worked out?",
    answer:
      "Each of the ten questions is worth one point: yes scores 1, partly scores 0.5 and no scores 0. A score of 8.5 or more reads as lender-ready, 6 to 8 as close with gaps, and under 6 as not lender-ready yet. The bands are this tool's own and are not a lender's policy.",
  },
  {
    question: "What happens to my answers?",
    answer:
      "Your answers stay in your browser unless you request the checklist. Then your email address, score and gaps are emailed to the Zenith partners through our form provider. You are not added to a mailing list.",
  },
  {
    question: "How is this different from the Credit Readiness Score?",
    answer:
      "This check takes two minutes and covers the papers and controls a lender asks for. The Credit Readiness Score is the longer read: 12 questions on how a credit committee will see the business itself, with the lender types that fit.",
  },
];

export default function LenderReadyCheck() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const example = () =>
    setAnswers({ audit: 1, mgmt: 0, forecast: 1, request: 0, security: 0, covenants: 0, schedule: 2, coverage: 0, customers: 1, legal: 0 });
  useExample(example);

  const complete = QUESTIONS.every((q) => answers[q.id] !== undefined);
  const score = QUESTIONS.reduce((s, q) => s + (answers[q.id] !== undefined ? POINTS[answers[q.id]] : 0), 0);
  const band = BANDS.find((b) => score >= b.min)!;
  // Gaps: every "No" first, then every "Partly", in question order.
  const gaps = QUESTIONS.filter((q) => answers[q.id] === 2).concat(QUESTIONS.filter((q) => answers[q.id] === 1));

  const resultText = [
    `${NAME}: ${fmtScore(score)}/10 (${band.label}).`,
    gaps.length ? `Gaps: ${gaps.map((g) => `${g.short} (${OPTIONS[answers[g.id]].label})`).join("; ")}.` : "No gaps flagged.",
  ].join("\n");

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Are You Lender-Ready? 10-Question Check | Zenith"
      description="Ten questions on what a lender asks for: audited accounts, management accounts, forecasts, security and covenant headroom. A score out of 10 and your gaps."
      eyebrow="Free tool / Credit"
      h1="Lender-readiness check for business owners"
      intro="Ten questions on what a lender asks for before it lends. You get a score out of 10 and a list of your gaps, each with one line on what a lender will want."
      answer="A business is lender-ready when a lender can test it from its own papers: audited year-end accounts, monthly management accounts, a forecast that includes the new repayments, a one-page request, security it can pledge, headroom on existing covenants, a schedule of current facilities, cash flow that covers repayments, no reliance on one customer and current tax filings."
      meta={["10 questions", "2 minutes", "Runs in your browser", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The check" title="Are you lender-ready?">
        <QuestionList
          inline
          questions={QUESTIONS}
          answers={answers}
          onAnswer={(id, i) => setAnswers((a) => ({ ...a, [id]: i }))}
          onExample={example}
          onReset={() => setAnswers({})}
        />

        <div id="result" style={{ marginTop: 56 }}>
          {!complete ? (
            <div className="t-result">
              <p className="t-label">Your score</p>
              <p className="t-mute" style={{ marginTop: 10 }}>
                Answer all {QUESTIONS.length} questions to see your score out of 10 and your gaps.
              </p>
            </div>
          ) : (
            <div className="t-result">
              <p className="t-label">Your lender-ready score</p>
              <p className="t-score" style={{ marginTop: 12 }}>
                {fmtScore(score)}
                <small>/ 10</small>
              </p>
              <div className="t-meter" aria-hidden>
                <span style={{ width: `${score * 10}%` }} />
              </div>
              <span className="t-band solid">{band.label}</span>
              <p style={{ marginTop: 16 }}>{band.sub}</p>

              <div style={{ marginTop: 48 }}>
                <p className="t-label" style={{ marginBottom: 14 }}>
                  {gaps.length ? `Your gaps: ${gaps.length}` : "Your gaps"}
                </p>
                <div className="t-rows">
                  {gaps.length === 0 ? (
                    <div className="t-row">
                      <span className="n">00</span>
                      <div>
                        <h3>No gaps</h3>
                        <p>You answered yes to all ten. What is left is the lender process: which lenders, one timeline, full terms compared.</p>
                      </div>
                    </div>
                  ) : (
                    gaps.map((q, i) => (
                      <div className="t-row" key={q.id}>
                        <span className="n">{String(i + 1).padStart(2, "0")}</span>
                        <div>
                          <h3>
                            {q.short}
                            <span className={`t-tag${answers[q.id] === 2 ? " solid" : ""}`}>{OPTIONS[answers[q.id]].label}</span>
                          </h3>
                          <p>
                            <strong>What a lender will want.</strong> {q.want}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div style={{ marginTop: 48 }}>
                <ChecklistForm result={resultText} />
              </div>

              <div className="t-btns" style={{ marginTop: 32 }}>
                <a className="t-btn ghost" href={BOOK_URL} target="_blank" rel="noopener noreferrer">
                  Book a call →
                </a>
              </div>
              <ToolFine>
                A self-assessment on your own answers, not an offer of credit or a credit decision. Each lender has its
                own requirements.
              </ToolFine>
            </div>
          )}
        </div>
      </Block>

      <Block label="About" title="What it is and who it is for.">
        <div className="t-cards">
          <div className="t-card">
            <p className="t-label">What it is</p>
            <p style={{ marginTop: 10 }}>
              A two-minute check of the papers and controls a lender asks for, scored out of 10, with a list of what is
              missing.
            </p>
          </div>
          <div className="t-card">
            <p className="t-label">Who it is for</p>
            <p style={{ marginTop: 10 }}>
              Owners and CFOs who plan to raise or refinance a credit facility in the next 12 months and want to find
              the gaps before a lender does.
            </p>
          </div>
          <div className="t-card">
            <p className="t-label">Who it is not for</p>
            <p style={{ marginTop: 10 }}>
              Businesses with no trading history. A lender has no accounts to test yet, so most of the ten questions do
              not apply.
            </p>
          </div>
        </div>
      </Block>

      <MethodBlock
        title="How the score works."
        diagram={
          <FlowDiagram
            title="How the score is built."
            steps={[
              { k: "01", title: "Ten questions", text: "Accounts, forecast, the request, security, covenants, cash flow, customers and documents." },
              { k: "02", title: "A score out of 10", text: "Yes scores 1, partly scores 0.5, no scores 0." },
              { k: "03", title: "Your gaps", text: "Every no and partly, with what a lender will want in its place." },
            ]}
          />
        }
        how={
          <>
            <p>
              You answer ten questions with yes, partly or no. Each covers one thing a lender asks for: audited accounts,
              monthly management accounts, a forecast, the request, security, covenant headroom, a schedule of existing
              facilities, cash flow cover, customers and contracts, and tax and company documents.
            </p>
            <p>Every answer that is not a yes becomes a gap. Noes are listed first, then partlies.</p>
          </>
        }
        formula={
          <>
            <span className="f">{"Score = number of yes answers + 0.5 × number of partly answers"}</span>
            <span className="f">{"Bands: 8.5 to 10 lender-ready · 6 to 8 close, with gaps · under 6 not lender-ready yet"}</span>
          </>
        }
        example={
          <>
            <p>
              A company answers yes to six questions, partly to three (reviewed accounts, a forecast with no downside
              case, one large customer) and no to one (no schedule of existing facilities).
            </p>
            <p>
              That is 6 + 1.5 = 7.5 out of 10: close, with gaps. The gap list shows the missing schedule first, then the
              three partlies.
            </p>
          </>
        }
        limits={
          <>
            <p>
              It is a self-assessment. The ten questions carry equal weight, while a real lender weights them by facility
              type: an asset-based lender cares most about security, a cash-flow lender about cover and covenants.
            </p>
            <p>
              The check covers papers and controls. It does not read your numbers, so a score of 10 does not mean a
              lender will lend. A company with no existing facilities scores yes on two questions by default.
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
          <Link className="t-link" to="/credit-capacity-calculator">
            Next: see how much credit you could raise →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={SOURCES}
        note="Lines that name Chase follow its published checklist. The rest describe common lender requests and carry no figures. Score bands are this tool's own."
      />

      <ToolCTA
        toolName={NAME}
        bookUrl={BOOK_URL}
        title="Close the gaps before a lender finds them."
        body="Bring your score and your gap list. We will tell you what to fix first and which lender types to approach once it is fixed."
      />
    </ToolPage>
  );
}

/**
 * Email step. Same delivery as the Contact form (FormSubmit via sendLead in src/lib/sendContact.ts): the visitor's
 * email, score and gaps go to the Zenith partners, and the checklist download opens on the page. If the post fails,
 * the visitor's mail app opens with the checklist request filled in. No other service or script.
 */
function ChecklistForm({ result }: { result: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [emailError, setEmailError] = useState(false);
  const mail = mailtoHref(NAME, `Please send me the lender document checklist.\n\n${result}`);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const em = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) {
      setEmailError(true);
      return;
    }
    setEmailError(false);
    setState("sending");
    try {
      await sendLead(SLUG, em, { answers: "Checklist requested.", result });
      setState("sent");
    } catch {
      setState("error");
    }
  };

  return (
    <div className="t-send t-noprint">
      <p className="t-label">The checklist</p>
      <h2 style={{ marginTop: 12, fontSize: "clamp(24px, 3.2vw, 32px)" }}>Get the lender document checklist.</h2>
      <p className="t-mute" style={{ marginTop: 12 }}>
        Thirteen documents a lender asks for, one row each, as a spreadsheet. Enter your work email to download it.
        Your score and gaps go to the Zenith partners, who will reply by email.
      </p>
      {state === "sent" ? (
        <div style={{ marginTop: 24 }} aria-live="polite">
          <p>
            <strong>Sent.</strong> Your checklist is ready.
          </p>
          <div className="t-btns" style={{ marginTop: 16 }}>
            <a className="t-btn" href={CHECKLIST_FILE} download>
              Download the checklist (.xlsx) →
            </a>
          </div>
          <p className="t-note" style={{ marginTop: 12 }}>
            A Zenith partner will reply from a zenith-grp.co address.
          </p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate style={{ marginTop: 24, display: "grid", gap: 14 }}>
          <label className="t-field" style={{ maxWidth: 420 }}>
            <span className="t-label">Work email</span>
            <input
              className="t-input t-input-plain"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={emailError}
            />
          </label>
          {emailError && <p className="t-small">Please enter a valid email address.</p>}
          {state === "error" && (
            <p className="t-small">
              The form did not go through. <a href={mail}>Email us the request</a> and we will send the checklist.
            </p>
          )}
          <div className="t-btns" style={{ marginTop: 6 }}>
            <button className="t-btn" type="submit" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Send me the checklist →"}
            </button>
          </div>
          <p className="t-note" style={{ marginTop: 4 }}>
            Your email, score and gaps are emailed to the Zenith partners through our form provider. No mailing list.
          </p>
        </form>
      )}
    </div>
  );
}
