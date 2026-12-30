import { Section } from "@/v2/components/kit";
import { V2Page } from "@/v2/components/pagekit";

/* Legal pages. Wording approved by Lavine, 21 Dec 2026. Plain text only, no hero image. */
type Block = { h: string; p: string };

function Legal({ title, description, heading, blocks }: { title: string; description: string; heading: string; blocks: Block[] }) {
  return (
    <V2Page title={title} description={description}>
      <Section>
        <div className="legal">
          <p className="mono">Legal</p>
          <h1>{heading}</h1>
          {blocks.map((b) => (
            <div key={b.h} className="legal-block">
              <h2>{b.h}</h2>
              <p>{b.p}</p>
            </div>
          ))}
        </div>
      </Section>
    </V2Page>
  );
}

export function LegalDisclaimer() {
  return (
    <Legal
      title="Legal and disclaimer | Zenith"
      description="Zenith Group legal notice and disclaimer."
      heading="Legal and disclaimer"
      blocks={[
        { h: "Not an offer or advice", p: "The content on this site is for information only. It is not an offer to sell, or a solicitation of an offer to buy, any security, loan or other financial product. It is not investment, legal, tax or accounting advice." },
        { h: "Licensed partners", p: "Where a credit or equity placement requires a licence, it is carried out by or through licensed partners in the relevant jurisdiction." },
        { h: "Past transactions", p: "Case studies and figures describe past mandates. They do not predict future outcomes. Some details are withheld or summarised to protect client confidentiality." },
      ]}
    />
  );
}

export function Privacy() {
  return (
    <Legal
      title="Privacy policy | Zenith"
      description="How Zenith Group handles the details you send us."
      heading="Privacy policy"
      blocks={[
        { h: "What we collect and why", p: "We collect what you send us through the contact and readiness forms: name, email, company and your message, and on the contact form the deal size, timing and how you heard about us if you choose to give them. When you send the contact form we also record the page you first landed on and the site that referred you, so we know how you found us. We use it only to reply to you and to discuss a possible mandate. It goes by email to our partners and is not sold or shared for marketing. You can ask us to see, correct or delete your details at any time at lavine@zenith-grp.co." },
      ]}
    />
  );
}

export function Terms() {
  return (
    <Legal
      title="Terms of use | Zenith"
      description="Terms of use for zenithglobal.io."
      heading="Terms of use"
      blocks={[
        { h: "Terms", p: "Using this site means you accept the Legal and disclaimer terms. Content is © Zenith Group and may not be copied for commercial use without permission. These terms are governed by the laws of the UAE (Dubai)." },
      ]}
    />
  );
}
