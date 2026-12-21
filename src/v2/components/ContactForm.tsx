import { useState, type FormEvent } from "react";
import { sendContact } from "@/lib/sendContact";
import { contactMailto } from "@/lib/mailto";

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; href: string };

const get = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

/**
 * Contact form: first name, last name, email, company and "what are you
 * working on". Sends through FormSubmit (src/lib/sendContact.ts, same as
 * midascfo.com); on any error it offers the note as a prefilled email.
 */
const MANDATES = [
  "Credit placement",
  "Private credit",
  "Project finance",
  "Fund placement",
  "Fractional CFO",
  "Transaction advisory",
  "Embedded operators",
  "Fundraise readiness",
  "Valuation and Quality of Earnings",
  "Restructuring and special situations",
  "Something else",
];

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const p = {
      firstName: get(fd, "firstName"),
      lastName: get(fd, "lastName"),
      email: get(fd, "email"),
      company: get(fd, "company"),
      message: `[${get(fd, "mandate")}] ${get(fd, "message")}`,
    };
    // Honeypot: people never see this field; bots fill it. Pretend success, send nothing.
    if (get(fd, "website")) {
      setState({ kind: "sent" });
      return;
    }
    setState({ kind: "sending" });
    try {
      await sendContact(p);
      setState({ kind: "sent" });
    } catch {
      // FormSubmit failed: offer the same note as a prefilled email.
      setState({ kind: "error", href: contactMailto(p) });
    }
  };

  if (state.kind === "sent") {
    return (
      <div className="form-state" role="status">
        <p className="mono">Message sent</p>
        <h3>Thank you. Your note is with the team.</h3>
        <p>We reply within one business day.</p>
      </div>
    );
  }
  return (
    <form className="zform" onSubmit={onSubmit} noValidate={false}>
      <div className="zform-row">
        <label>
          <span>First name</span>
          <input name="firstName" autoComplete="given-name" required />
        </label>
        <label>
          <span>Last name</span>
          <input name="lastName" autoComplete="family-name" required />
        </label>
      </div>
      <label>
        <span>Work email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        <span>Company</span>
        <input name="company" autoComplete="organization" />
      </label>
      <label>
        <span>Mandate type</span>
        <select name="mandate" defaultValue="Credit placement">
          {MANDATES.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </label>
      <label>
        <span>The transaction and the timetable</span>
        <textarea name="message" rows={6} required />
      </label>
      {/* Honeypot: hidden from people, filled by bots. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state.kind === "error" && (
        <p className="zform-error" role="alert">
          Could not send. Please try again, or <a className="mlink" href={state.href}>email us directly</a>.
        </p>
      )}
      <div>
        <button type="submit" className="btn btn-solid" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "Sending…" : "Send →"}
        </button>
      </div>
    </form>
  );
}
