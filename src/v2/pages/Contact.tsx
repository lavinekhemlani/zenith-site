import { useEffect, useState } from "react";
import { sendContact } from "@/lib/sendContact";
import { getAttribution } from "@/lib/attribution";
import { Section, SectionHead } from "@/v2/components/kit";
import { PageHero, V2Page } from "@/v2/components/pagekit";
import { useToast } from "@/hooks/use-toast";
import { IMG } from "@/v2/pages/homes/parts";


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

export default function Contact() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  // Hidden source fields, filled after hydration so the prerendered HTML matches the first client render.
  const [attr, setAttr] = useState({ landingPage: "", referrer: "" });
  useEffect(() => setAttr(getAttribution()), []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = {
      firstName: (fd.get("firstName") as string) ?? "",
      lastName: (fd.get("lastName") as string) ?? "",
      email: (fd.get("email") as string) ?? "",
      company: (fd.get("company") as string) ?? "",
      message: `[${fd.get("mandate")}] ${fd.get("message")}`,
      mandate: (fd.get("mandate") as string) ?? "",
      dealSize: (fd.get("dealSize") as string) ?? "",
      timeline: (fd.get("timeline") as string) ?? "",
      heardAbout: (fd.get("heardAbout") as string) ?? "",
      landingPage: (fd.get("landingPage") as string) || getAttribution().landingPage,
      referrer: (fd.get("referrer") as string) || getAttribution().referrer,
    };
    try {
      await sendContact(data);
      toast({ title: "Message sent", description: "We reply within one business day." });
      form.reset();
    } catch {
      toast({
        title: "Could not send",
        description: "Please try again, or email us directly.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <V2Page
      title="Contact | Zenith"
      description="Tell us the transaction and the timetable. Zenith replies within one business day."
    >
      <PageHero
        eyebrow="Contact"
        title="Start with the structure."
        lede="Tell us the transaction, the size and the timetable. If it is not a mandate we should run, we will say so and point you somewhere better."
        image={IMG.city}
        crumbs={[{ to: "/", label: "Zenith" }]}
      />

      <Section>
        <div style={{ display: "grid", gap: 56, gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
          <form onSubmit={onSubmit}>
            <SectionHead title="Send a note" />
            <input type="hidden" name="landingPage" value={attr.landingPage} />
            <input type="hidden" name="referrer" value={attr.referrer} />
            <div style={{ display: "grid", gap: 18 }}>
              <div style={{ display: "grid", gap: 18, gridTemplateColumns: "1fr 1fr" }}>
                <label>
                  <span className="mono">First name</span>
                  <input name="firstName" required style={{ ...field, marginTop: 8 }} />
                </label>
                <label>
                  <span className="mono">Last name</span>
                  <input name="lastName" required style={{ ...field, marginTop: 8 }} />
                </label>
              </div>
              <label>
                <span className="mono">Work email</span>
                <input name="email" type="email" required style={{ ...field, marginTop: 8 }} />
              </label>
              <label>
                <span className="mono">Company</span>
                <input name="company" style={{ ...field, marginTop: 8 }} />
              </label>
              <label>
                <span className="mono">Mandate type</span>
                <select name="mandate" defaultValue="Acquisition financing" style={{ ...field, marginTop: 8 }}>
                  <option>Acquisition financing</option>
                  <option>Credit placement</option>
                  <option>Private credit</option>
                  <option>Project finance</option>
                  <option>Fund placement</option>
                  <option>Fractional CFO</option>
                  <option>Transaction advisory</option>
                  <option>Embedded operators</option>
                  <option>Fundraise readiness</option>
                  <option>Something else</option>
                </select>
              </label>
              <div style={{ display: "grid", gap: 18, gridTemplateColumns: "1fr 1fr" }}>
                <label>
                  <span className="mono">Deal size</span>
                  <select name="dealSize" defaultValue="" style={{ ...field, marginTop: 8 }}>
                    <option value="">Select</option>
                    <option>Under US$10M</option>
                    <option>US$10–25M</option>
                    <option>US$25–100M</option>
                    <option>US$100M+</option>
                  </select>
                </label>
                <label>
                  <span className="mono">Timeline</span>
                  <select name="timeline" defaultValue="" style={{ ...field, marginTop: 8 }}>
                    <option value="">Select</option>
                    <option>Now</option>
                    <option>3 months</option>
                    <option>6+ months</option>
                  </select>
                </label>
              </div>
              <label>
                <span className="mono">The transaction and the timetable</span>
                <textarea name="message" required rows={6} style={{ ...field, marginTop: 8 }} />
              </label>
              <label>
                <span className="mono">How did you hear about us?</span>
                <select name="heardAbout" defaultValue="" style={{ ...field, marginTop: 8 }}>
                  <option value="">Select</option>
                  <option>Referral</option>
                  <option>Search</option>
                  <option>AI assistant (ChatGPT, Perplexity)</option>
                  <option>LinkedIn</option>
                  <option>Event</option>
                  <option>Other</option>
                </select>
              </label>
              <button
                type="submit"
                disabled={submitting}
                className="mono"
                style={{
                  border: "1px solid var(--ink)",
                  background: "var(--ink)",
                  color: "#fff",
                  padding: "14px 22px",
                  cursor: submitting ? "wait" : "pointer",
                  justifySelf: "start",
                }}
              >
                {submitting ? "Sending…" : "Send →"}
              </button>
              <p className="small" style={{ margin: 0, color: "var(--muted)" }}>
                We reply within one business day.
              </p>
            </div>
          </form>

          <div>
            <p className="small" style={{ marginTop: 0, color: "var(--ink-80)", maxWidth: "44ch" }}>
              Zenith acts as adviser and arranger. We do not lend our own balance sheet and we do not hold client
              money.
            </p>
          </div>
        </div>
      </Section>
    </V2Page>
  );
}
