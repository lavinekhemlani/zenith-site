import { PackageLanding } from "@/components/PackageLanding";
import heroImg from "@/assets/zenith-capital-ready-hero.jpg";

export default function CapitalReady() {
  return (
    <PackageLanding
      eyebrow="Zenith · Capital Ready"
      title={<>You don't have a funding problem. You have a <span className="italic-emphasis text-foreground/60">preparation problem.</span></>}
      subtitle="A 3-month sprint to make your business investor-grade — model, materials, target list, warm intros — and close your raise on the right terms."
      heroImage={heroImg}
      heroAlt="Founder presenting to investors with a Gulf skyline behind"
      metaTitle="Capital Ready | Zenith — Raise growth capital in the GCC"
      metaDescription="A 3-month investor-readiness sprint for GCC founders raising $500K–$5M. Financial model, IM, deck, data room, GCC family office introductions."
      pullQuote="You don't have a funding problem. You have a preparation problem."
      whoFor={{
        intro: "Built for growth-stage founders who can run a business but can't yet speak investor.",
        items: [
          "Founder or owner, 30–55, GCC-based",
          "Revenue $1M–$10M (AED 4M–36M)",
          "Raising equity $500K–$5M or debt $1M–$10M",
          "Has tried investors informally and been ignored or ghosted",
          "Clinic groups seeking PE backing for multi-site expansion",
          "Family-owned businesses bringing in their first institutional investor",
        ],
      }}
      painPoints={[
        {
          heading: "On preparation",
          quotes: [
            "I've been talking to investors but nobody's moved forward. I don't know what I'm doing wrong.",
            "I have a deck but it was made by a designer — investors don't seem convinced.",
            "I sent my deck to 30 people. Two responded. One said 'interesting' and disappeared.",
            "I've never built a proper financial model. I just show them my P&L.",
          ],
        },
        {
          heading: "On investor access",
          quotes: [
            "I don't know how to find the right investors for my type of business.",
            "I get meetings with people who aren't actually decision-makers.",
            "Everyone says 'get warm intros' but I don't have those relationships.",
            "Matchmaking events are a complete waste of time.",
          ],
        },
        {
          heading: "On process",
          quotes: [
            "I don't know what investors actually want to see.",
            "How do I know if their term sheet is fair?",
            "I'm negotiating this alone — I have no leverage.",
            "I don't want to give away too much equity and regret it later.",
          ],
        },
        {
          heading: "On confidence",
          quotes: [
            "I freeze up when investors push back in meetings.",
            "I'm an operator, not a finance person. I feel out of my depth.",
            "I've been bootstrapping for 8 years. I'm not sure investors will take me seriously.",
          ],
        },
      ]}
      costTable={{
        heading: "Unprepared founders raise less, at worse terms — or not at all.",
        intro: "Here's where founders quietly bleed value during a raise:",
        rows: [
          { gap: "No proper financial model — investor doesn't trust the numbers", impact: "Raise falls through, or significant extra dilution" },
          { gap: "Weak narrative — investor can't explain it to their partners", impact: "Polite rejection: 'interesting, but not for us now'" },
          { gap: "No comparables or sector benchmarks", impact: "Investor anchors valuation 30–40% below fair value" },
          { gap: "Single investor process — no competitive tension", impact: "Terms dictated entirely by the investor" },
          { gap: "Owner doesn't understand the term sheet", impact: "Signs away controls, anti-dilution, liquidation prefs" },
        ],
        close:
          "A business worth $3M, unprepared, often raises $1.5M at 40% dilution. The same business, Capital Ready, raises $2.5M at 20–25% dilution — and the founder keeps control.",
      }}
      delivers={{
        heading: "Three months. From idea to closed round.",
        phases: [
          {
            label: "Month 1 · Investment Thesis & Financials",
            bullets: [
              "Business valuation (EBITDA-based + live transaction comparables)",
              "3-year financial model with base, upside and downside scenarios",
              "Investment thesis: the 2-paragraph story that makes an investor say yes",
              "Right investor class identified (family office, VC, PE, strategic)",
              "50 qualified, GCC-native, sector-matched investor targets",
            ],
          },
          {
            label: "Month 2 · Deal Materials",
            bullets: [
              "Information Memorandum: 25–40 page investor-grade document",
              "Investor-version pitch deck (12–15 slides)",
              "Data room build: financial, legal, operational, KPIs",
              "Management presentation: rehearsed, objection-hardened",
            ],
          },
          {
            label: "Month 3+ · Investor Activation",
            bullets: [
              "Warm introductions via our GCC network — family offices, PE, strategics",
              "Investor meeting management: scheduling, follow-up, info requests",
              "Term sheet analysis — Zenith red-flags any unfair clauses",
              "Negotiation advisory: leverage, competitive tension, close",
            ],
          },
        ],
      }}
      pricing={{
        rows: [
          { structure: "Monthly retainer", amount: "$6,000–$8,000/month", when: "Upfront, monthly (3-month sprint)" },
          { structure: "Success fee", amount: "2–3% of capital raised", when: "At close only" },
          { structure: "Minimum engagement", amount: "3 months", when: "—" },
        ],
        example: [
          "Retainer: $7,000/mo × 3 = $21,000",
          "Raise $3M · 2.5% = $75,000",
          "Total Zenith fee: $96,000",
          "Founder raises $3M (vs. $2M unprepared) — $500K+ in retained value",
        ],
        note:
          "The fee comes out of the raise — you're typically not writing a cheque from your pocket. If we don't raise, you owe us nothing on the success side.",
      }}
      proofPoints={[
        "Direct access to GCC family offices, PE funds and strategic acquirers.",
        "Acquisition School buyer pool: pre-qualified, active capital deployers.",
        "Big 4 mandates start at $50M+ — every SME below that is unserved.",
        "Saudi PIF and Vision 2030 are actively building a capital-deployment ecosystem.",
        "Healthcare PE consolidation in the GCC is in full swing — the buyers exist; SMEs just can't reach them.",
        "Lavine has executed deals on both sides — fluent in GCC investor psychology.",
      ]}
      closingHeadline={
        <>
          The capital is here.{" "}
          <span className="italic-emphasis text-zenith-lime">We help you reach it.</span>
        </>
      }
    />
  );
}
