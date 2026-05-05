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
      whoFor={{
        intro: "Built for growth-stage founders who can run a business — but haven't yet learned to speak the investor's language.",
        items: [
          "Founder or owner, 30–55, GCC-based",
          "Revenue $1M–$10M (AED 4M–36M)",
          "Raising equity $500K–$5M or debt $1M–$10M",
          "Has tried investors informally and been ignored or ghosted",
        ],
        situations: [
          "Clinic groups seeking PE backing for multi-site expansion",
          "Family-owned businesses bringing in their first institutional investor",
        ],
      }}
      painPointsSubtitle={<>The exact words <span className="italic-emphasis">founders use.</span></>}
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
          "A business that could justify a $4M valuation, unprepared, often raises $1.5M at 40% dilution. The same business, Capital Ready, raises $2M at 25% dilution — at a $6M valuation. The founder retains 15% more equity and walks away with terms they can actually live with.",
      }}
      delivers={{
        heading: "Three months. From cold deck to signed term sheet.",
        phases: [
          {
            label: "Phase 01 · Month 1 · Investment Thesis & Financials",
            bullets: [
              "Business valuation (EBITDA-based + live transaction comparables)",
              "3-year financial model with base, upside and downside scenarios",
              "Investment thesis: the 2-paragraph story that makes an investor say yes",
              "Right investor class identified (family office, VC, PE, strategic)",
              "50 qualified, GCC-native, sector-matched investor targets",
            ],
          },
          {
            label: "Phase 02 · Month 2 · Deal Materials",
            bullets: [
              "Information Memorandum: 25–40 page investor-grade document",
              "Investor pitch deck — 12–15 slides, built for the room, not for the designer's portfolio",
              "Data room build: financial, legal, operational, KPIs",
              "Management presentation: rehearsed, objection-hardened",
            ],
          },
          {
            label: "Phase 03 · Month 3 · Investor Activation",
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
        subtitle: <>The fee comes out of the raise, <span className="italic-emphasis">not your operating account.</span></>,
        rows: [
          { structure: "Monthly retainer", amount: "$6,000–$8,000/month", when: "Upfront, monthly (3-month sprint)" },
          { structure: "Success fee", amount: "2–3% of capital raised", when: "At close only" },
          { structure: "Minimum engagement", amount: "3 months", when: "—" },
        ],
        example: [
          "Retainer: $7,000/mo × 3 = $21,000",
          "Raise $3M · 2.5% = $75,000",
          "Total Zenith fee: $96,000",
          "Founder raises $3M (vs. $2M unprepared) at lower dilution — net effect: 15–20% more equity retained for the founder",
        ],
        note:
          "The fee comes out of the raise — you're typically not writing a cheque from your pocket. If we don't raise, you owe us nothing on the success side.",
      }}
      proofPoints={[
        "GCC family offices and PE funds are actively deploying into growth-stage SMEs.",
        "Saudi PIF and Vision 2030 are building a generational capital-deployment ecosystem.",
        "Healthcare PE consolidation in the GCC is in full swing — buyers exist; SMEs just can't reach them.",
        "Big 4 mandates start at $50M+ — every SME below that is unserved.",
        "Captive buyer and investor pool from Zenith Acquisition School — a network of trained, capital-ready GCC backers no broker can replicate.",
        "Our team has executed deals on both sides — fluent in GCC investor and buyer psychology.",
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
