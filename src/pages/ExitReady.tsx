import { PackageLanding } from "@/components/PackageLanding";
import heroImg from "@/assets/zenith-exit-ready-hero.jpg";

export default function ExitReady() {
  return (
    <PackageLanding
      eyebrow="Zenith · Exit Ready"
      title={<>Exit at <span className="italic-emphasis text-foreground/60">maximum value</span> — before you need to.</>}
      subtitle="A 12-month preparation programme for business owners in the US. We make your business sellable, then run a competitive process so you exit on your terms."
      heroImage={heroImg}
      heroAlt="Business owners closing an M&A handshake"
      metaTitle="Exit Ready | Zenith — Prepare your business to exit at maximum value"
      metaDescription="A 12-month exit preparation programme for US business owners. Valuation, EBITDA improvement, data room, buyer process."
      whoFor={{
        intro: "Built for owners 5–15 years in, who can feel the next chapter coming.",
        items: [
          "Business owner, 40–60 years old, US-based",
          "Revenue $500K–$5M; EBITDA $100K–$1.5M",
          "Owned the business 5–15 years",
          "Trigger event in play — burnout, succession gap, partnership dispute, health event, or relocation",
        ],
        situations: [
          "Clinic groups (2–5 locations) preparing for a PE or strategic buyer",
          "Owners approached unsolicited by a buyer and unsure what to do next",
        ],
      }}
      painPoints={[
        {
          heading: "On valuation",
          quotes: [
            "I have no idea what my business is actually worth.",
            "Someone offered me a number but I don't know if it's good or bad.",
            "I asked my accountant. He said 'maybe 1x revenue' but I don't trust that.",
          ],
        },
        {
          heading: "On readiness",
          quotes: [
            "If I had to sell tomorrow, I don't know what I'd show a buyer.",
            "Everything is in my head — it would fall apart without me.",
            "My financials are a mess. I mix personal and business expenses.",
          ],
        },
        {
          heading: "On timing & emotion",
          quotes: [
            "I know I should have started planning years ago.",
            "I'm burned out but I can't just walk away — people depend on me.",
            "My kids don't want to take over. I don't know what happens to this.",
          ],
        },
        {
          heading: "On brokers",
          quotes: [
            "A broker came to me but wanted to list immediately. I didn't trust him.",
            "Brokers here just want to close the deal. They don't care about my outcome.",
            "I don't want to sell to a competitor who'll destroy what I've built.",
          ],
        },
      ]}
      costTable={{
        heading: "Most owners who sell unprepared leave 30–50% on the table.",
        intro: "Here's how value evaporates in an unprepared exit:",
        rows: [
          { gap: "Owner-dependent revenue (buyer applies a risk discount)", impact: "−20–30% of value" },
          { gap: "Undocumented processes (due diligence risk)", impact: "−10–15%" },
          { gap: "Messy financials / personal-business mixing", impact: "−10–20%" },
          { gap: "No competitive buyer process (single offer)", impact: "−15–25%" },
          { gap: "Wrong timing (selling under duress)", impact: "−20–40%" },
        ],
        close:
          "A $2M business sold unprepared often closes at $1.2–1.4M. The same business, prepared over 12 months, closes at $2.4–3M. Most of our fee is success-based — we only earn the upside if you do.",
      }}
      delivers={{
        heading: "A 12-month engagement, four phases.",
        intro: "Each phase has a defined outcome, not a list of activities.",
        phases: [
          {
            label: "Phase 01 · Months 1–2 · Valuation & Gap Analysis",
            bullets: [
              "Full business valuation (EBITDA/SDE-based + comparable transactions)",
              "Exit gap analysis: the 5 things reducing your multiple right now",
              "Priority action plan to close the gaps before going to market",
            ],
          },
          {
            label: "Phase 02 · Months 3–6 · EBITDA Improvement",
            bullets: [
              "Operational documentation (processes, playbooks, org charts)",
              "Financial clean-up: separating personal expenses, normalising add-backs",
              "Owner-dependency reduction — making the business sellable without you",
              "Operational automation to lift EBITDA before going to market",
            ],
          },
          {
            label: "Phase 03 · Months 7–10 · Deal Readiness",
            bullets: [
              "3-year board-ready management accounts",
              "Data room build: legal, financial, operational, personnel",
              "Buyer profile definition: strategic vs. financial, domestic vs. international",
              "Information Memorandum — the document that sells the business",
            ],
          },
          {
            label: "Phase 04 · Months 11–12 · Buyer Activation",
            bullets: [
              "Confidential outreach to our captive buyer network — family offices, Zenith Acquisition School graduates, and strategic acquirers",
              "Competitive process management — multiple buyers means a higher price",
              "Term sheet negotiation support",
              "Introductions to legal and tax advisors for close",
            ],
          },
        ],
      }}
      pricing={{
        subtitle: <>You pay most of it <span className="italic-emphasis">only when you exit.</span></>,
        rows: [
          { structure: "Monthly retainer", amount: "$3,500–$5,000/month", when: "Upfront, monthly" },
          { structure: "Success fee", amount: "5% of exit value", when: "At close only" },
          { structure: "Minimum engagement", amount: "12 months", when: "—" },
        ],
        example: [
          "Retainer: $4,000/mo × 12 = $48,000",
          "Exit at $2.5M · 5% = $125,000",
          "Total Zenith fee: $173,000",
          "Client nets $2.5M vs. $1.5M unprepared — even after our fee, $827K more in pocket",
        ],
        note:
          "Most of the fee is paid only when the deal closes. We're aligned with your outcome: if your exit doesn't happen at the right price, we don't get paid the upside.",
      }}
      proofPoints={[
        "Most owner-operated businesses reach exit with no formal plan — and leave money on the table.",
        "Private equity consolidation in healthcare and services is accelerating — buyers are active and acquisitive.",
        "Sale-ready, well-documented businesses command a premium to unprepared peers.",
        "Big 4 advisors (KPMG, Deloitte) won't engage on deals below $50M. We are built for the lower-middle-market tier they ignore.",
        "Captive buyer pool from Zenith Acquisition School graduates — a network of trained, capital-ready acquirers no broker can replicate.",
        "The window for premium exits is open now. Macro headwinds will compress multiples in 2–3 years.",
      ]}
      closingHeadline={
        <>
          You only exit once.{" "}
          <span className="italic-emphasis text-zenith-lime">Make it count.</span>
        </>
      }
    />
  );
}
