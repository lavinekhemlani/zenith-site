import { useState } from "react";
import { Section, SectionHead } from "@/v2/components/kit";
import { PageHero, V2Page } from "@/v2/components/pagekit";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { IMG } from "@/v2/pages/homes/parts";

const OFFICE_ADDRESSES: { city: string; address: string }[] = [
  { city: "Hong Kong", address: "12B Wing Cheong Commercial Building, Jervois Street, Hong Kong" },
  { city: "Dubai", address: "[Address — TO BE SUPPLIED]" },
  { city: "New York", address: "235 West 48th Street, New York" },
];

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

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const fd = new FormData(e.currentTarget);
    const data = {
      firstName: (fd.get("firstName") as string) ?? "",
      lastName: (fd.get("lastName") as string) ?? "",
      email: (fd.get("email") as string) ?? "",
      company: (fd.get("company") as string) ?? "",
      message: `[${fd.get("mandate")}] ${fd.get("message")}`,
    };
    try {
      const { error } = await supabase.functions.invoke("send-contact-email", { body: data });
      if (error) throw error;
      toast({ title: "Message sent", description: "We reply within one business day." });
      e.currentTarget.reset();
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
      description="Tell us the transaction and the timetable. Zenith replies within one business day from Hong Kong, Dubai or New York."
    >
      <PageHero
        eyebrow="Contact"
        title="Start with the structure."
        lede="Tell us the transaction, the size and the timetable. If it is not a mandate we should run, we will say so and point you somewhere better."
        image={IMG.city}
        crumbs={[{ to: "/v2", label: "Zenith" }]}
      />

      <Section>
        <div style={{ display: "grid", gap: 56, gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
          <form onSubmit={onSubmit}>
            <SectionHead title="Send a note" />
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
                <select name="mandate" defaultValue="Debt placement" style={{ ...field, marginTop: 8 }}>
                  <option>Debt placement</option>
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
              <label>
                <span className="mono">The transaction and the timetable</span>
                <textarea name="message" required rows={6} style={{ ...field, marginTop: 8 }} />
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
            </div>
          </form>

          <div>
            <SectionHead title="Offices" />
            <div style={{ borderTop: "2px solid var(--ink)" }}>
              {OFFICE_ADDRESSES.map((o) => (
                <div key={o.city} style={{ borderBottom: "1px solid var(--line)", padding: "18px 0" }}>
                  <p style={{ fontSize: 19, fontWeight: 600, margin: 0 }}>{o.city}</p>
                  <p className="mono" style={{ marginTop: 6 }}>
                    {o.address}
                  </p>
                </div>
              ))}
            </div>
            <p className="small" style={{ marginTop: 28, color: "var(--ink-80)", maxWidth: "44ch" }}>
              Zenith acts as adviser and arranger. We do not lend our own balance sheet and we do not hold client
              money.
            </p>
          </div>
        </div>
      </Section>
    </V2Page>
  );
}
