import type { Industry, IndustrySlug } from "./types";

export const INDUSTRY_IMAGE: Record<IndustrySlug, string> = {
  "lending-and-fintech":
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=80",
  "infrastructure-and-energy":
    "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1600&q=80",
  "life-sciences-and-medtech":
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
  "real-assets-and-shipping":
    "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1600&q=80",
  "asset-managers-and-funds":
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
  "industrials-and-materials":
    "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1600&q=80",
};

export const INDUSTRY_CONTENT: Industry[] = [
  {
    slug: "lending-and-fintech",
    name: "Lending and fintech",
    thesis: "A lending group isn't one credit. It's several, stacked.",
    thesis_mark: "It's several, stacked.",
    lede:
      "Originators are financed entity by entity, tranche by tranche, against a book a credit committee can take apart line by line — not against a story about growth.",
    answer_block:
      "Lending and fintech businesses raise debt against a loan book rather than a balance sheet, which makes the loan tape — not the pitch — the thing that gets underwritten. Zenith structures and places warehouse, onward-lending and corporate facilities for originators from first institutional facility through programmatic debt, and runs the borrowing-base and covenant reporting those facilities require.",
    pov_body: [
      "A cross-border lending group cannot be financed as a single credit. A USD senior tranche at a holding company and a local-currency or ECB-eligible tranche at an operating NBFC answer to different regulatory perimeters, different lender universes and different pricing logic. Run as one process with one deck, both tranches underperform: the offshore lender discounts for structural subordination it was never walked through, and the onshore lender prices country and currency risk that the group has, in fact, already hedged operationally. Financed entity by entity, with the intercreditor position drawn before the first approach, each tranche is priced by the lenders who actually compete for it.",
      "A credit committee tests the tape. Cohort and vintage performance, static-pool loss curves, roll rates between delinquency buckets, the provisioning policy and — above all — whether the reporting behind those numbers can be trusted month after month. Growth is a reason to look; it is never a reason to approve. The tapes that fail are rarely the ones showing losses. They are the ones where field definitions moved between extracts, where the tape cannot be reconciled to the statutory accounts, or where the credit policy on paper is not the policy the underwriting engine actually applies.",
      "Between a statutory finance function and a facility finance function there is a gap that no organisation chart shows. Statutory finance closes the month for the auditor. Facility finance produces a borrowing-base certificate on a contractual date, tests covenants before the lender does, and can explain a variance in an eligibility bucket the same afternoon it is asked about. The gap only becomes visible at the first missed or restated certificate — at which point it stops being an internal capability question and becomes a lender conversation, on the lender's terms, usually attached to a waiver fee.",
      "The second tranche is priced by the first tranche's reporting history. Every clean monthly report is diligence for the next raise, completed in advance and at no incremental cost. Twelve months of certificates delivered on time, reconciled and never restated does more for the next facility's margin than any amount of negotiation at the term-sheet stage. It is the cheapest pricing leverage a borrower will ever hold, and it is the one lever that cannot be pulled retrospectively.",
    ],
    service_routes: [
      { service: "debt-placement", detail: "Warehouse and forward-flow facilities against the loan book." },
      { service: "private-credit", detail: "Fund-provided facilities where a bank process will not clear." },
      { service: "fractional-cfo", detail: "Reporting and covenant discipline a lender will accept." },
      { service: "transaction-advisory", detail: "Earnings quality and tape defence through a sale or a financing." },
      { service: "fundraise-readiness", detail: "Equity to sit beneath the debt structure." },
    ],
    faq: [
      {
        question: "How much origination history do lenders want?",
        answer:
          "Enough vintages for a loss curve to flatten — usually 12 to 24 months, depending on tenor. Shorter books can still be financed, at tighter eligibility criteria and lower advance rates, and refinanced once the data exists.",
      },
      {
        question: "Equity or debt first?",
        answer:
          "Equity funds the first-loss piece and the operating company; debt funds the book. Raising equity to lend is the most expensive way to run a lending business, and lenders read it as a signal that the structure was never designed.",
      },
      {
        question: "What does a warehouse facility actually cost?",
        answer:
          "Margin is the smallest part of it. Undrawn fees, the eligibility haircut, the excess-spread trap and the cost of the reporting infrastructure the facility requires all belong in the same number. A cheap facility with a 60% advance rate is usually more expensive than a dearer one at 85%.",
      },
      {
        question: "Can a lender in one market finance a book in another?",
        answer:
          "Sometimes, and rarely quickly. A lender learning a new jurisdiction prices the uncertainty and moves at committee speed. The shortlist should lead with desks that have underwritten comparable books, with new entrants run in parallel rather than instead.",
      },
      {
        question: "What breaks a facility after close?",
        answer:
          "Reporting, almost always — a late certificate, a restated tape, or an eligibility breach nobody modelled. Covenant breaches driven by performance are negotiable; breaches driven by administration are expensive because they put the lender's confidence in the borrower's numbers into question.",
      },
    ],
  },
  {
    slug: "infrastructure-and-energy",
    name: "Infrastructure and energy",
    thesis: "Contracted cash flow is the asset. Everything else is construction risk.",
    pov_body: [
      "An infrastructure financing is a risk-allocation exercise written down as documents. Where the offtake, the construction contract and the O&M agreement leave a gap, the lender prices it or refuses it.",
      "Sponsors underestimate how long bankability takes and overestimate what a model proves. The model follows the contracts; it does not substitute for them.",
    ],
    service_routes: [
      { service: "project-finance", detail: "Limited-recourse debt against contracted project revenue." },
      { service: "debt-placement", detail: "Holding-company and portfolio-level facilities." },
      { service: "fund-placement", detail: "Vehicles raised to hold operating assets." },
      { service: "embedded-operators", detail: "Commercial capability inside development teams." },
    ],
    faq: [
      {
        question: "At what stage should the debt process start?",
        answer:
          "Once the offtake is signed or in binding form. Before that, lender feedback is indicative and does not survive to credit committee.",
      },
      {
        question: "Do you work with development-stage projects?",
        answer:
          "Yes, on bankability: contract structure, model and risk allocation. The arrangement mandate follows once the project is financeable.",
      },
    ],
  },
  {
    slug: "life-sciences-and-medtech",
    name: "Life sciences and medtech",
    thesis: "Scientific validity and commercial validity are not the same milestone.",
    pov_body: [
      "Science-led companies are usually well advised on regulation and badly served on commercialisation. Reimbursement pathway, pricing and route to market determine the value of the asset long before the clinical data does.",
      "Generic commercial consulting does not translate here. What works is an operator who understands the regulatory constraint and owns the commercial plan inside the company.",
    ],
    service_routes: [
      { service: "embedded-operators", detail: "Commercial and finance operators inside technical teams." },
      { service: "fundraise-readiness", detail: "Model and materials for a milestone-driven raise." },
      { service: "fractional-cfo", detail: "Runway management against clinical and regulatory milestones." },
      { service: "transaction-advisory", detail: "Diligence support in licensing and sale processes." },
    ],
    faq: [
      {
        question: "Can you help before revenue exists?",
        answer:
          "Yes. Pre-revenue work is about pathway and runway: what the next milestone costs, what it proves, and what it unlocks in a financing.",
      },
      {
        question: "Do you advise on clinical or regulatory strategy?",
        answer: "No. That sits with specialist advisers. Zenith works on the commercial and financing layer around it.",
      },
    ],
  },
  {
    slug: "real-assets-and-shipping",
    name: "Real assets and shipping",
    thesis: "Financeability follows the collateral, the charter and the jurisdiction.",
    pov_body: [
      "Asset-backed lending is a question of enforceability. Where the asset sits, which flag it carries, who the charterer is and how the security is perfected drive both the advance rate and the lender list.",
      "Cycles matter more than presentations. Structures that survive a downturn are sized against a mid-cycle valuation, not the last transacted price.",
    ],
    service_routes: [
      { service: "debt-placement", detail: "Asset-backed facilities against vessels, fleets and equipment." },
      { service: "private-credit", detail: "Fund capital where bank appetite has withdrawn." },
      { service: "project-finance", detail: "Newbuild and terminal financing against contracted revenue." },
      { service: "transaction-advisory", detail: "Diligence on asset and portfolio acquisitions." },
    ],
    faq: [
      {
        question: "What advance rate is realistic?",
        answer:
          "Typically 50 to 70 percent of an independently assessed value, adjusted for charter cover, asset age and jurisdiction.",
      },
      {
        question: "Does a charter improve terms?",
        answer:
          "A creditworthy long-term charter improves both gearing and tenor, because the lender can size debt against contracted revenue rather than residual value.",
      },
    ],
  },
  {
    slug: "asset-managers-and-funds",
    name: "Asset managers and funds",
    thesis: "Attribution, not narrative, is what an allocator diligences.",
    pov_body: [
      "Allocators fund a process they can verify. That means attributable track record, defensible marks, a DDQ that survives operational due diligence, and terms benchmarked to comparable vehicles.",
      "Most first-time raises stall on operational readiness rather than strategy. The fix is unglamorous: numbers, references and documents assembled before outreach begins.",
    ],
    service_routes: [
      { service: "fund-placement", detail: "LP raises for first-time and successor vehicles." },
      { service: "fundraise-readiness", detail: "Attribution, DDQ and materials before the process opens." },
      { service: "fractional-cfo", detail: "Fund and management-company finance operations." },
      { service: "private-credit", detail: "NAV and subscription-line style facilities." },
    ],
    faq: [
      {
        question: "How long does a first close take?",
        answer:
          "Six to twelve months from a ready data room. Starting outreach early rarely accelerates it and often burns the best-fit investors.",
      },
      {
        question: "Deal-by-deal or blind pool?",
        answer:
          "Without attributable track record, deal-by-deal builds one. With it, a blind pool is the more efficient vehicle.",
      },
    ],
  },
  {
    slug: "industrials-and-materials",
    name: "Industrials and materials",
    thesis: "Margin quality decides the multiple. Working capital decides the timetable.",
    pov_body: [
      "Industrial businesses are bought and financed on normalised earnings. The bridge from reported to normalised — owner costs, one-offs, inventory policy — is where value is won or lost in a process.",
      "Working capital is the second lever. Facilities sized without a seasonal view leave companies drawn to the limit at exactly the wrong point in the cycle.",
    ],
    service_routes: [
      { service: "transaction-advisory", detail: "Quality of earnings and diligence defence." },
      { service: "debt-placement", detail: "Working capital, equipment and acquisition facilities." },
      { service: "fractional-cfo", detail: "Costing, margin analysis and reporting discipline." },
      { service: "private-credit", detail: "Acquisition and buyout debt from credit funds." },
    ],
    faq: [
      {
        question: "How far ahead of a sale should preparation start?",
        answer: "Twelve months. Add-backs are defensible when they are documented in advance, not asserted in diligence.",
      },
      {
        question: "Can you finance an acquisition and the working capital together?",
        answer:
          "Usually as separate facilities from different providers, coordinated into one timetable with an agreed intercreditor position.",
      },
    ],
  },
];

export const industryContentBySlug = (slug: string) =>
  INDUSTRY_CONTENT.find((i) => i.slug === slug);
