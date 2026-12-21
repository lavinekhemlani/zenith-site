import { Section } from "@/v2/components/kit";
import { V2Page } from "@/v2/components/pagekit";
import { Hero } from "@/v2/components/editorial";
import { ContactForm } from "@/v2/components/ContactForm";
import { CONTACT_CC, CONTACT_EMAIL, WHATSAPP_URL, mailtoHref } from "@/lib/mailto";

export default function Contact() {
  return (
    <V2Page
      title="Contact | Zenith"
      description="Tell us the transaction and the timetable. Zenith replies within one business day from Dubai."
    >
      <Hero
        eyebrow="Contact"
        title="Start with the structure."
        lede="Tell us the transaction, the size and the timetable. If it is not a mandate we should run, we will say so and point you somewhere better."
      />
      <Section>
        <div className="two-col">
          <div>
            <p className="mono eyebrow">Email</p>
            <p className="statement" style={{ fontSize: "clamp(22px, 2.2vw, 30px)" }}>{CONTACT_EMAIL}</p>
            <p className="small" style={{ color: "var(--muted)", marginTop: 10 }}>Copy to {CONTACT_CC}</p>
            <p style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-solid" href={mailtoHref()}>Email us</a>
              <a className="btn" href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp</a>
            </p>
            <p className="small" style={{ marginTop: 40, color: "var(--ink-80)", maxWidth: "44ch" }}>
              Zenith acts as adviser and arranger. We do not lend our own balance sheet and we do not hold client money.
            </p>
          </div>
          <div>
            <p className="mono eyebrow">Send a note</p>
            <ContactForm />
          </div>
        </div>
      </Section>
    </V2Page>
  );
}
