// Prefilled email links: the fallback when the contact form cannot send, and
// the "Email us" buttons. lavine@ with shreyas@ in cc.
export const CONTACT_EMAIL = "lavine@zenith-grp.co";
export const CONTACT_CC = "shreyas@zenith-grp.co";
export const WHATSAPP_URL = "https://wa.me/971508874608";

const DEFAULT_SUBJECT = "Enquiry via zenithglobal.io";
const DEFAULT_BODY = "Hi Zenith team,\n\nName:\nCompany:\nWhat I'm working on:\n\nThanks,\n";

export function mailtoHref(subject = DEFAULT_SUBJECT, body = DEFAULT_BODY) {
  return `mailto:${CONTACT_EMAIL}?cc=${CONTACT_CC}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function contactMailto(p: { firstName?: string; lastName?: string; email?: string; company?: string; message?: string }) {
  const name = [p.firstName, p.lastName].filter(Boolean).join(" ");
  return mailtoHref(
    DEFAULT_SUBJECT,
    `Hi Zenith team,\n\nName: ${name}\nCompany: ${p.company ?? ""}\nEmail: ${p.email ?? ""}\nWhat I'm working on:\n${p.message ?? ""}\n\nThanks,\n${name}\n`,
  );
}

export function scoreMailto(score: number, tier: string) {
  return mailtoHref(
    `Transaction Readiness Score: ${score}/100`,
    `Hi Zenith team,\n\nI took the Transaction Readiness Score on zenithglobal.io.\n\nScore: ${score}/100\nTier: ${tier}\n\nName:\nCompany:\nWhat I'm working on:\n\nThanks,\n`,
  );
}
