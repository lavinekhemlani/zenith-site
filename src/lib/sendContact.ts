// Contact form delivery (20 Dec 2026). Replaces the Lovable/Supabase "send-contact-email" function so the
// site has no Lovable dependency. Posts to FormSubmit, which emails lavine@ and shreyas@zenith-grp.co.
// The first submission sends a one-time activation email to lavine@zenith-grp.co; click it once.
export type ContactPayload = {
  firstName?: string;
  lastName?: string;
  email: string;
  company?: string;
  message: string;
  // Added 26 Dec 2026 (enquiry source and deal fit). All optional so older callers keep working.
  mandate?: string;
  dealSize?: string;
  timeline?: string;
  heardAbout?: string;
  landingPage?: string;
  referrer?: string;
};

const ENDPOINT = "https://formsubmit.co/ajax/lavine@zenith-grp.co";

export async function sendContact(p: ContactPayload): Promise<void> {
  const name = [p.firstName, p.lastName].filter(Boolean).join(" ").trim();
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: name || p.email,
      email: p.email,
      company: p.company ?? "",
      message: p.message,
      ...(p.mandate ? { mandate: p.mandate } : {}),
      ...(p.dealSize ? { deal_size: p.dealSize } : {}),
      ...(p.timeline ? { timeline: p.timeline } : {}),
      ...(p.heardAbout ? { heard_about: p.heardAbout } : {}),
      ...(p.landingPage ? { landing_page: p.landingPage } : {}),
      ...(p.referrer ? { referrer: p.referrer } : {}),
      _subject: `New enquiry from ${name || p.email}${p.company ? ` (${p.company})` : ""}`,
      _cc: "shreyas@zenith-grp.co",
      _replyto: p.email,
      _template: "table",
      _captcha: "false",
      _honey: "",
    }),
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok || String((out as { success?: unknown }).success) !== "true") {
    throw new Error("contact form send failed");
  }
}

// Transaction Readiness Score leads (20 Dec 2026): email each unlocked score to the team. Fire and forget so the
// visitor's result never waits on the email.
export function sendScoreLead(lead: {
  email: string;
  score: number;
  tier: string;
  dimensions: unknown;
}): void {
  fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      email: lead.email,
      score: `${lead.score}/100`,
      tier: lead.tier,
      dimensions: JSON.stringify(lead.dimensions),
      _subject: `Readiness score lead: ${lead.email} scored ${lead.score}/100`,
      _cc: "shreyas@zenith-grp.co",
      _replyto: lead.email,
      _template: "table",
      _captcha: "false",
    }),
  }).catch(() => {});
}

// Tool leads (lead-magnet pages under src/v2/pages/tools). Optional "send me this" form: the visitor's answers and
// result go to the team. Throws on failure so the page can fall back to a mailto.
export async function sendLead(
  tool: string,
  email: string,
  payload: { name?: string; company?: string; answers: string; result: string },
): Promise<void> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: payload.name || email,
      email,
      company: payload.company ?? "",
      tool,
      result: payload.result,
      answers: payload.answers,
      _subject: `Tool lead (${tool}): ${payload.name || email}${payload.company ? ` (${payload.company})` : ""}`,
      _cc: "shreyas@zenith-grp.co",
      _replyto: email,
      _template: "table",
      _captcha: "false",
      _honey: "",
    }),
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok || String((out as { success?: unknown }).success) !== "true") {
    throw new Error("tool lead send failed");
  }
}
