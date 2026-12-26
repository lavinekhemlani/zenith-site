// Enquiry source capture (26 Dec 2026, R36 in zenith-geo/study/RULEBOOK.md). On the first page of a visit we keep
// the landing page (with any UTM tags) and the referrer, so the contact form can send them with the enquiry.
// sessionStorage only: nothing leaves the browser unless the visitor sends the form.
const KEY = "zen_attr_v1";

export type Attribution = { landingPage: string; referrer: string };

export function captureAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    if (window.sessionStorage.getItem(KEY)) return;
    const a: Attribution = {
      landingPage: window.location.pathname + window.location.search,
      referrer: document.referrer || "(direct)",
    };
    window.sessionStorage.setItem(KEY, JSON.stringify(a));
  } catch {
    /* storage blocked: the form falls back to the current page */
  }
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return { landingPage: "", referrer: "" };
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Attribution;
  } catch {
    /* fall through */
  }
  return { landingPage: window.location.pathname + window.location.search, referrer: document.referrer || "(direct)" };
}
