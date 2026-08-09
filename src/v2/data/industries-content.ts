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
    thesis: "A lending business is only as financeable as its data tape.",
    pov_body: [
      "Lenders underwrite the book, not the brand. Before a warehouse conversation is worth having, the originator needs loan-level data, a stable credit policy and static-pool loss curves that hold up across vintages.",
      "The common failure is sequencing. Platforms approach banks with a growth narrative and no eligibility criteria, and spend two quarters learning what the borrowing base should have been. The work is to define the structure first, then find the lender whose credit box already fits it.",
    ],
    service_routes: [
      { service: "debt-placement", detail: "Warehouse and forward-flow facilities against the loan book." },
      { service: "private-credit", detail: "Fund-provided facilities where a bank process will not clear." },
      { service: "fractional-cfo", detail: "Reporting and covenant discipline a lender will accept." },
      { service: "fundraise-readiness", detail: "Equity to sit beneath the debt structure." },
    ],
    faq: [
      {
        question: "How much origination history do lenders want?",
        answer:
          "Enough vintages to see a loss curve flatten — usually 12 to 24 months, depending on tenor. Shorter books can still be financed, at tighter eligibility and lower advance rates.",
      },
      {
        question: "Equity or debt first?",
        answer:
          "Equity funds the first-loss and the operating company; debt funds the book. Raising equity to lend is the most expensive way to run a lending business.",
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
