/**
 * Shared kit for the Zenith tool pages (src/v2/pages/tools/*.tsx).
 *
 * Every tool page is open: the full result shows on screen, downloads are free.
 * An optional "send me this" form posts the answers and result to the team via
 * FormSubmit (sendLead); if that fails it falls back to a prefilled mailto.
 * A tool page is routed and added to the sitemap automatically: drop a file in
 * src/v2/pages/tools/ that exports TOOL_PATH and a default component.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { V2Page } from "@/v2/components/pagekit";
import { sendLead } from "@/lib/sendContact";
import "@/v2/styles/tools.css";

export type ToolFaq = { question: string; answer: string };

export const WHATSAPP = "https://wa.me/971508874608";
const MAIL_TO = "lavine@zenith-grp.co";
const MAIL_CC = "shreyas@zenith-grp.co";

export const usd = (n: number) =>
  `US$${Math.round(n).toLocaleString("en-US")}`;

/** Compact money: US$1.2M, US$850K. */
export const usdShort = (n: number) => {
  const a = Math.abs(n);
  if (a >= 1e9) return `US$${(n / 1e9).toFixed(a >= 1e10 ? 0 : 1)}B`;
  if (a >= 1e6) return `US$${(n / 1e6).toFixed(a >= 1e7 ? 0 : 1)}M`;
  if (a >= 1e3) return `US$${Math.round(n / 1e3)}K`;
  return `US$${Math.round(n)}`;
};

export function mailtoHref(toolName: string, body?: string) {
  const subject = `${encodeURIComponent(toolName)}%20via%20zenithglobal.io`;
  const b = body ? `&body=${encodeURIComponent(body.slice(0, 1600))}` : "";
  return `mailto:${MAIL_TO}?cc=${MAIL_CC}&subject=${subject}${b}`;
}

export function whatsappHref(text?: string) {
  return text ? `${WHATSAPP}?text=${encodeURIComponent(text.slice(0, 600))}` : WHATSAPP;
}

/* ---------------- page shell ---------------- */

export function ToolPage({
  title,
  description,
  eyebrow,
  h1,
  intro,
  meta,
  children,
}: {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  /** Answer-first intro: two sentences. Prerendered. */
  intro: string;
  meta?: string[];
  children: ReactNode;
}) {
  return (
    <V2Page title={title} description={description}>
      <div className="lmt">
        <section className="t-hero">
          <div className="t-wrap">
            <p className="t-label">{eyebrow}</p>
            <h1>{h1}</h1>
            <p className="t-lead">{intro}</p>
            {meta && meta.length > 0 && (
              <div className="t-hero-meta">
                {meta.map((m) => (
                  <span key={m} className="t-label">
                    {m}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
        {children}
      </div>
    </V2Page>
  );
}

export function Block({
  label,
  title,
  lead,
  tone,
  id,
  narrow,
  children,
}: {
  label?: string;
  title?: ReactNode;
  lead?: ReactNode;
  tone?: "panel" | "dark";
  id?: string;
  narrow?: boolean;
  children?: ReactNode;
}) {
  return (
    <section id={id} className={`t-block${tone ? ` ${tone}` : ""}`}>
      <div className={`t-wrap${narrow ? " t-narrow" : ""}`}>
        {(label || title || lead) && (
          <div className="t-head">
            {label && <p className="t-label">{label}</p>}
            {title && <h2>{title}</h2>}
            {lead && <p className="t-lead">{lead}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/* ---------------- questions ---------------- */

export type Option = { label: string };
export type Question = { id: string; text: string; help?: string; options: Option[] };

export function QuestionList({
  questions,
  answers,
  onAnswer,
  onExample,
  onReset,
}: {
  questions: Question[];
  answers: Record<string, number>;
  onAnswer: (id: string, index: number) => void;
  onExample?: () => void;
  onReset?: () => void;
}) {
  const done = questions.filter((q) => answers[q.id] !== undefined).length;
  return (
    <div>
      <div className="t-progress t-noprint" aria-live="polite">
        <span className="t-label">
          {done} / {questions.length} answered
        </span>
        <span className="t-bar">
          <span style={{ width: `${(done / questions.length) * 100}%` }} />
        </span>
        {onExample && done === 0 && (
          <button
            type="button"
            className="t-chip"
            onClick={() => {
              onExample();
              scrollToResult();
            }}
          >
            See an example
          </button>
        )}
        {onReset && done > 0 && (
          <button type="button" className="t-chip" onClick={onReset}>
            Reset
          </button>
        )}
      </div>
      <div style={{ marginTop: 24 }}>
        {questions.map((q, qi) => (
          <div key={q.id} className="t-q">
            <div className="t-q-head">
              <span className="t-label">{String(qi + 1).padStart(2, "0")}</span>
              <h3 id={`q-${q.id}`}>{q.text}</h3>
              {q.help && <p className="t-q-help">{q.help}</p>}
            </div>
            <div className="t-opts" role="group" aria-labelledby={`q-${q.id}`}>
              {q.options.map((o, oi) => (
                <button
                  key={o.label}
                  type="button"
                  className="t-opt"
                  aria-pressed={answers[q.id] === oi}
                  onClick={() => onAnswer(q.id, oi)}
                >
                  <span>{o.label}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Scroll to the result block once it has rendered. */
export function scrollToResult() {
  if (typeof window === "undefined") return;
  window.setTimeout(() => document.getElementById("result")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
}

/** Prefill an example on "?example" (used for previews and the "see an example" button). */
export function useExample(apply: () => void) {
  const ran = useRef(false);
  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    if (new URLSearchParams(window.location.search).has("example")) apply();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** "Question: answer" lines for the send form, mailto and WhatsApp. */
export function answerLines(questions: Question[], answers: Record<string, number>) {
  return questions
    .filter((q) => answers[q.id] !== undefined)
    .map((q) => `${q.text} ${q.options[answers[q.id]].label}`)
    .join("\n");
}

/* ---------------- fields ---------------- */

export function NumField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  note,
  step = 1,
  min = 0,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  prefix?: string;
  suffix?: string;
  note?: string;
  step?: number;
  min?: number;
}) {
  return (
    <label className="t-field">
      <span className="t-label">{label}</span>
      <span className="t-input-row">
        {prefix && <span>{prefix}</span>}
        <input
          className="t-input"
          type="number"
          inputMode="decimal"
          min={min}
          step={step}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
        />
        {suffix && <span className="suf">{suffix}</span>}
      </span>
      {note && <span className="t-note">{note}</span>}
    </label>
  );
}

export function Chips<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label?: string;
  value: T;
  options: { value: NoInfer<T>; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div style={{ display: "grid", gap: 10 }}>
      {label && <span className="t-label">{label}</span>}
      <div className="t-chips" role="group" aria-label={label}>
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            className="t-chip"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- send panel ---------------- */

/**
 * Optional: name, email, company. Posts the tool slug, answers and result via
 * FormSubmit; on error opens a prefilled mailto instead. WhatsApp is the second
 * button. Nothing on the page is gated behind it.
 */
export function SendPanel({
  slug,
  toolName,
  answers,
  result,
  title = "Send me this / talk to Zenith",
  body = "Optional. Leave your details and a Zenith partner will reply with a view on your result. Nothing above is gated.",
}: {
  slug: string;
  toolName: string;
  answers: string;
  result: string;
  title?: string;
  body?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [emailError, setEmailError] = useState(false);

  const mailBody = `${result}\n\n${answers}`.trim();
  const mail = mailtoHref(toolName, mailBody);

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
      await sendLead(slug, em, { name: name.trim(), company: company.trim(), answers, result });
      setState("sent");
    } catch {
      setState("error");
      if (typeof window !== "undefined") window.location.href = mail;
    }
  };

  return (
    <div className="t-send t-noprint">
      <p className="t-label">{toolName}</p>
      <h2 style={{ marginTop: 12, fontSize: "clamp(24px, 3.2vw, 32px)" }}>{title}</h2>
      <p className="t-mute" style={{ marginTop: 12 }}>
        {body}
      </p>
      {state === "sent" ? (
        <div style={{ marginTop: 24 }} aria-live="polite">
          <p>
            <strong>Sent.</strong> Lavine or Shreyas will reply from a zenith-grp.co address, usually within one
            business day.
          </p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate style={{ marginTop: 24, display: "grid", gap: 14 }}>
          <div className="t-fields">
            <label className="t-field">
              <span className="t-label">Name</span>
              <input className="t-input t-input-plain" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="t-field">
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
            <label className="t-field">
              <span className="t-label">Company</span>
              <input className="t-input t-input-plain" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
            </label>
          </div>
          {emailError && <p className="t-small">Please enter a valid email address.</p>}
          {state === "error" && (
            <p className="t-small">
              The form did not go through. Your email app should open with the result filled in; if not,{" "}
              <a href={mail}>email us here</a>.
            </p>
          )}
          <div className="t-btns" style={{ marginTop: 6 }}>
            <button className="t-btn" type="submit" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Send me this →"}
            </button>
            <a className="t-btn ghost" href={whatsappHref(`${toolName}: ${result.split("\n")[0]}`)} target="_blank" rel="noopener noreferrer">
              WhatsApp Zenith
            </a>
          </div>
          <p className="t-note" style={{ marginTop: 4 }}>
            Your answers and result go to Lavine and Shreyas at Zenith only. No mailing list.
          </p>
        </form>
      )}
    </div>
  );
}

/* ---------------- how Zenith helps ---------------- */

export function HowZenithHelps({
  title = "How Zenith helps",
  children,
  to,
  linkLabel,
}: {
  title?: string;
  children: ReactNode;
  to: string;
  linkLabel: string;
}) {
  return (
    <Block tone="panel" label="How Zenith helps" title={title}>
      <div style={{ display: "grid", gap: 18, maxWidth: "64ch" }}>{children}</div>
      <p style={{ marginTop: 28 }}>
        <Link className="t-link" to={to}>
          {linkLabel} →
        </Link>
      </p>
    </Block>
  );
}

/* ---------------- FAQ ---------------- */

export function FaqBlock({ faq, title = "Questions" }: { faq: ToolFaq[]; title?: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <Block label="FAQ" title={title} narrow>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(data)}</script>
      </Helmet>
      <div className="t-faq">
        {faq.map((f) => (
          <details key={f.question}>
            <summary>
              <h3>{f.question}</h3>
              <span className="t-plus" aria-hidden>
                +
              </span>
            </summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </Block>
  );
}

/* ---------------- closing CTA ---------------- */

export function ToolCTA({
  title,
  body,
  toolName,
}: {
  title: string;
  body: string;
  toolName: string;
}) {
  return (
    <Block tone="dark">
      <div className="t-split" style={{ alignItems: "end" }}>
        <h2>{title}</h2>
        <div>
          <p className="t-lead">{body}</p>
          <div className="t-btns" style={{ marginTop: 28 }}>
            <Link className="t-btn" to="/contact">
              Contact Zenith →
            </Link>
            <a className="t-btn ghost" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
          <p className="t-note" style={{ marginTop: 18, color: "#b9b7b1" }}>
            Or email <a href={mailtoHref(toolName)}>lavine@zenith-grp.co</a>
          </p>
        </div>
      </div>
    </Block>
  );
}

/** Small print used at the foot of every tool. */
export function ToolFine({ children }: { children: ReactNode }) {
  return <p className="t-fine">{children}</p>;
}
