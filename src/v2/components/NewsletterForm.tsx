import { useState } from "react";
import { sendContact } from "@/lib/sendContact";

export type NewsletterData = { title: string; line: string; consent: string; note: string };

const field: React.CSSProperties = {
  width: "100%",
  border: "1px solid var(--line-2)",
  background: "var(--paper)",
  padding: "12px 14px",
  fontFamily: "var(--font-body)",
  fontSize: 15,
  color: "var(--ink)",
  borderRadius: 0,
};

/** Newsletter sign-up (2 Jan 2027). Sends through the contact form route, tagged so sign-ups can be listed. Words come from theses.json. */
export function NewsletterForm({ d, source }: { d: NewsletterData; source: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    const fd = new FormData(e.currentTarget);
    try {
      await sendContact({
        firstName: (fd.get("firstName") as string) ?? "",
        lastName: "",
        email: (fd.get("email") as string) ?? "",
        company: (fd.get("company") as string) ?? "",
        message: `[Newsletter sign-up] ${d.title}, from ${source}. Confirmed: ${d.consent}`,
      });
      setState("done");
    } catch {
      setState("error");
    }
  };

  return (
    <div className="th-split">
      <div>
        <h2 className="th-h">{d.title}</h2>
        <p className="lede th-sister-text">{d.line}</p>
      </div>
      {state === "done" ? (
        <p className="lede">You are on the list.</p>
      ) : (
        <form onSubmit={onSubmit} style={{ display: "grid", gap: 14 }}>
          <label>
            <span className="mono">First name</span>
            <input name="firstName" required style={{ ...field, marginTop: 8 }} />
          </label>
          <label>
            <span className="mono">Work email</span>
            <input name="email" type="email" required style={{ ...field, marginTop: 8 }} />
          </label>
          <label>
            <span className="mono">Family office or firm</span>
            <input name="company" required style={{ ...field, marginTop: 8 }} />
          </label>
          <label style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            <input type="checkbox" name="consent" required style={{ marginTop: 4 }} />
            <span className="small">{d.consent}</span>
          </label>
          <div>
            <button type="submit" className="mlink" disabled={state === "sending"} style={{ background: "none", border: 0, padding: 0, cursor: "pointer" }}>
              {state === "sending" ? "Sending" : "Subscribe →"}
            </button>
          </div>
          {state === "error" && <p className="small">Could not send. Please try again.</p>}
          <p className="small th-risk">{d.note}</p>
        </form>
      )}
    </div>
  );
}
