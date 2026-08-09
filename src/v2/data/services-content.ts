import type { Service } from "./types";

/**
 * Service page content. Process, parameter and audience copy describes how the
 * firm works. Anything that would be a claim about results stays out — the
 * transaction record lives in content.ts and renders as tombstones.
 */
export const SERVICE_CONTENT: Service[] = [
  {
    slug: "debt-placement",
    pillar: "capital-markets",
    name: "Debt placement",
    answer_block:
      "Debt placement is the arrangement of borrowed capital from banks, funds and institutional lenders on behalf of a company or platform. Zenith structures the facility, prepares the lender materials, runs a competitive process and negotiates terms through to signing and first drawdown.",
    lede:
      "Warehouse lines, onward-lending facilities and asset-backed structures, arranged against cash flows a lender can underwrite.",
    audience: [
      { label: "Lending platforms", detail: "Originators that need a warehouse before scaling the book." },
      { label: "Asset owners", detail: "Companies financing equipment, receivables or contracted revenue." },
      { label: "Growth companies", detail: "Businesses that prefer debt to further equity dilution." },
    ],
    phases: [
      {
        label: "Phase 01",
        title: "Structure",
        items: [
          "Collateral and cash-flow review",
          "Facility sizing and structure options",
          "Borrowing base and eligibility criteria",
          "Indicative terms and pricing bands",
        ],
      },
      {
        label: "Phase 02",
        title: "Process",
        items: [
          "Lender materials and financial model",
          "Targeted lender list, staged outreach",
          "Management sessions and Q&A",
          "Term sheet comparison and selection",
        ],
      },
      {
        label: "Phase 03",
        title: "Close",
        items: [
          "Diligence response and data room",
          "Documentation and covenant negotiation",
          "Conditions precedent tracking",
          "Signing and first drawdown",
        ],
      },
    ],
    parameters_table: [
      { parameter: "Facility size", range: "USD 5m – 250m" },
      { parameter: "Structure", range: "Senior secured, revolving or amortising" },
      { parameter: "Security", range: "Receivables, equipment, contracted cash flows" },
      { parameter: "Timeline to term sheet", range: "6 – 10 weeks" },
      { parameter: "Timeline to drawdown", range: "3 – 6 months" },
    ],
    commercial_model:
      "A monthly work fee for the structuring and process phases, plus a success fee on funds drawn. Fees are agreed in writing before work starts.",
    industries: ["lending-and-fintech", "real-assets-and-shipping", "infrastructure-and-energy"],
    faq: [
      {
        question: "How early is too early for a warehouse facility?",
        answer:
          "Lenders underwrite performance data. If the book has not yet produced enough vintage data to show loss rates, the sensible first step is a smaller forward-flow or a structured facility with tighter eligibility, then a refinance once the data exists.",
      },
      {
        question: "Do you lend your own balance sheet?",
        answer: "No. Zenith acts as arranger and adviser. Capital comes from third-party lenders.",
      },
      {
        question: "What does a lender ask for first?",
        answer:
          "A loan-level data tape, the credit policy, static-pool loss curves, and a model that ties the facility mechanics to the borrowing base.",
      },
    ],
  },
  {
    slug: "private-credit",
    pillar: "capital-markets",
    name: "Private credit",
    answer_block:
      "Private credit is borrowing arranged bilaterally with credit funds rather than banks. It trades higher pricing for speed, structural flexibility and covenant packages built around a specific business. Zenith structures the instrument, approaches the relevant funds and negotiates terms.",
    lede: "Bilateral and club facilities from credit funds, where a bank process would not clear.",
    audience: [
      { label: "Sponsor-backed companies", detail: "Acquisition or growth debt alongside an equity story." },
      { label: "Special situations", detail: "Businesses where timing or structure rules out bank debt." },
      { label: "Holding companies", detail: "Structural or holdco-level debt against distributions." },
    ],
    phases: [
      {
        label: "Phase 01",
        title: "Position",
        items: [
          "Credit story and downside case",
          "Instrument choice: unitranche, mezzanine, holdco",
          "Security and intercreditor mapping",
        ],
      },
      {
        label: "Phase 02",
        title: "Process",
        items: [
          "Fund shortlist by mandate and cheque size",
          "Credit memo and model",
          "Investment committee support",
        ],
      },
      {
        label: "Phase 03",
        title: "Close",
        items: ["Term sheet negotiation", "Covenant and headroom testing", "Documentation to funding"],
      },
    ],
    parameters_table: [
      { parameter: "Facility size", range: "USD 10m – 150m" },
      { parameter: "Instrument", range: "Unitranche, second lien, mezzanine, holdco" },
      { parameter: "Tenor", range: "3 – 7 years" },
      { parameter: "Timeline", range: "8 – 16 weeks" },
    ],
    commercial_model: "Monthly work fee plus a success fee on committed capital.",
    industries: ["lending-and-fintech", "industrials-and-materials", "asset-managers-and-funds"],
    faq: [
      {
        question: "When is private credit the right answer over a bank?",
        answer:
          "When the timetable is short, the structure is unusual, or the borrower's earnings profile does not fit a bank credit box. The trade is price against certainty and flexibility.",
      },
      {
        question: "What covenant package should we expect?",
        answer:
          "Typically leverage and interest cover tested quarterly, with headroom negotiated against the base case. The negotiation that matters is headroom and cure rights, not the covenant list itself.",
      },
    ],
  },
  {
    slug: "project-finance",
    pillar: "capital-markets",
    name: "Project finance",
    answer_block:
      "Project finance is limited-recourse debt raised against the contracted cash flows of a single asset or project company. Lenders look to the project's revenue contracts, not the sponsor's balance sheet. Zenith builds the model, tests bankability and arranges the debt.",
    lede: "Limited-recourse debt for energy, infrastructure and contracted-revenue assets.",
    audience: [
      { label: "Developers", detail: "Sponsors moving a project from development to financial close." },
      { label: "Sponsors and funds", detail: "Owners financing or refinancing operating assets." },
      { label: "Off-takers", detail: "Counterparties structuring contracted revenue into a financeable shape." },
    ],
    phases: [
      {
        label: "Phase 01",
        title: "Bankability",
        items: [
          "Contract review: offtake, EPC, O&M",
          "Financial model and base case",
          "Debt sizing against DSCR",
          "Risk allocation map",
        ],
      },
      {
        label: "Phase 02",
        title: "Arrangement",
        items: [
          "Lender and DFI shortlist",
          "Information memorandum",
          "Technical, legal and insurance advisers",
        ],
      },
      {
        label: "Phase 03",
        title: "Financial close",
        items: ["Term sheet and credit approval", "Facility documentation", "CP satisfaction and close"],
      },
    ],
    parameters_table: [
      { parameter: "Project size", range: "USD 20m – 500m" },
      { parameter: "Gearing", range: "60 – 80% debt" },
      { parameter: "DSCR", range: "1.20x – 1.45x base case" },
      { parameter: "Tenor", range: "7 – 20 years" },
      { parameter: "Timeline to close", range: "6 – 14 months" },
    ],
    commercial_model: "Retainer through bankability, success fee at financial close.",
    industries: ["infrastructure-and-energy", "real-assets-and-shipping", "industrials-and-materials"],
    faq: [
      {
        question: "What kills a project financing?",
        answer:
          "Unallocated risk. A gap between the offtake contract and the construction contract almost always shows up as a lender condition that cannot be satisfied.",
      },
      {
        question: "Can you finance a merchant project?",
        answer:
          "Partly. Merchant exposure reduces the debt a lender will size, so structures usually blend contracted and merchant revenue with a lower gearing.",
      },
    ],
  },
  {
    slug: "fund-placement",
    pillar: "capital-markets",
    name: "Fund placement",
    answer_block:
      "Fund placement is the raising of limited-partner capital for an investment vehicle. Zenith prepares the fund materials, builds the investor pipeline, manages the diligence process and supports the manager through to close.",
    lede: "GP raises, first-time funds and top-ups to existing vehicles.",
    audience: [
      { label: "First-time managers", detail: "Teams institutionalising a track record into a fund." },
      { label: "Established GPs", detail: "Managers raising a successor vehicle or a co-invest sleeve." },
      { label: "Single-asset vehicles", detail: "Deal-by-deal syndication to a known investor base." },
    ],
    phases: [
      {
        label: "Phase 01",
        title: "Readiness",
        items: ["Track record attribution", "Strategy and edge articulation", "Terms benchmarking", "DDQ build"],
      },
      {
        label: "Phase 02",
        title: "Pipeline",
        items: ["Investor mapping by mandate", "Staged outreach", "Meeting cadence and feedback loop"],
      },
      {
        label: "Phase 03",
        title: "Close",
        items: ["Operational due diligence", "Side letters and LPA negotiation", "First and final closes"],
      },
    ],
    parameters_table: [
      { parameter: "Fund size", range: "USD 25m – 500m" },
      { parameter: "Investor type", range: "Family offices, endowments, funds of funds, institutions" },
      { parameter: "Timeline to first close", range: "6 – 12 months" },
    ],
    commercial_model: "Monthly work fee plus placement fee on capital closed, subject to local licensing.",
    industries: ["asset-managers-and-funds", "lending-and-fintech", "infrastructure-and-energy"],
    faq: [
      {
        question: "Will you raise a first-time fund?",
        answer:
          "Yes, where there is attributable track record. Without attribution, the honest first step is a deal-by-deal vehicle that builds one.",
      },
      {
        question: "What is the single biggest failure point?",
        answer: "Starting outreach before the DDQ, model and attribution can survive a first diligence pass.",
      },
    ],
  },
  {
    slug: "fractional-cfo",
    pillar: "advisory",
    name: "Fractional CFO",
    answer_block:
      "A fractional CFO is a senior finance leader engaged part-time on a monthly cadence. Zenith places an operator who owns the model, the reporting pack, cash management and the investor relationship, without the cost of a full-time hire.",
    lede: "A senior finance function on a monthly cadence, run by an operator who has done the job before.",
    audience: [
      { label: "Pre-Series B companies", detail: "Too complex for a bookkeeper, too early for a full-time CFO." },
      { label: "Sponsor-backed businesses", detail: "Portfolio companies needing reporting discipline." },
      { label: "Companies in a process", detail: "Businesses preparing for a raise, sale or refinancing." },
    ],
    phases: [
      {
        label: "Phase 01",
        title: "Diagnostic",
        items: ["Close process review", "Chart of accounts and data quality", "13-week cash view", "Reporting gaps"],
      },
      {
        label: "Phase 02",
        title: "Build",
        items: ["Driver-based model", "Monthly board pack", "Budget and variance discipline", "Controls and approvals"],
      },
      {
        label: "Phase 03",
        title: "Run",
        items: ["Monthly close and reporting", "Cash and covenant monitoring", "Investor and lender reporting"],
      },
    ],
    parameters_table: [
      { parameter: "Cadence", range: "2 – 8 days per month" },
      { parameter: "Minimum term", range: "6 months" },
      { parameter: "Reporting", range: "Monthly close within 10 working days" },
    ],
    commercial_model: "Fixed monthly fee by cadence. No equity, no lock-in beyond the agreed term.",
    industries: ["lending-and-fintech", "life-sciences-and-medtech", "industrials-and-materials"],
    faq: [
      {
        question: "How is this different from an outsourced accountant?",
        answer:
          "An accountant records what happened. A CFO decides what happens next: pricing, runway, capital structure and the investor conversation.",
      },
      {
        question: "What happens when we hire in-house?",
        answer: "The engagement steps down to a handover period and ends. That is the intended outcome.",
      },
    ],
  },
  {
    slug: "transaction-advisory",
    pillar: "advisory",
    name: "Transaction advisory",
    answer_block:
      "Transaction advisory is the preparation and defence of financial information through a deal. Zenith produces quality-of-earnings analysis, builds and runs the data room, and answers buy-side or lender diligence so the process does not stall on missing information.",
    lede: "Quality of earnings, diligence response and data rooms, run by the team that will answer the questions.",
    audience: [
      { label: "Sellers", detail: "Companies preparing for a sale or an investment process." },
      { label: "Buyers", detail: "Acquirers who need independent analysis before committing." },
      { label: "Borrowers", detail: "Companies facing lender diligence on a financing." },
    ],
    phases: [
      {
        label: "Phase 01",
        title: "Quality of earnings",
        items: ["Normalised EBITDA bridge", "Revenue and margin analysis", "Working capital and net debt", "Add-back defensibility"],
      },
      {
        label: "Phase 02",
        title: "Data room",
        items: ["Index build and document collection", "Gap list and remediation", "Access and audit controls"],
      },
      {
        label: "Phase 03",
        title: "Diligence response",
        items: ["Q&A management", "Management presentation support", "Issue resolution to signing"],
      },
    ],
    parameters_table: [
      { parameter: "Deal size", range: "USD 5m – 250m" },
      { parameter: "QoE timeline", range: "3 – 6 weeks" },
      { parameter: "Period covered", range: "Trailing 24 – 36 months" },
    ],
    commercial_model: "Fixed fee by scope, agreed before work begins.",
    industries: ["industrials-and-materials", "life-sciences-and-medtech", "lending-and-fintech"],
    faq: [
      {
        question: "When should sell-side QoE start?",
        answer:
          "Before the process launches. Findings discovered by a buyer become price adjustments; findings discovered early become housekeeping.",
      },
      {
        question: "Do you replace the auditor?",
        answer: "No. Quality of earnings is analysis for a transaction, not an audit opinion.",
      },
    ],
  },
  {
    slug: "embedded-operators",
    pillar: "advisory",
    name: "Embedded operators",
    answer_block:
      "An embedded operator is a senior commercial or finance professional placed inside a company to own an outcome rather than advise on it. Zenith embeds operators in science-heavy and technically complex businesses where generic consulting does not translate into execution.",
    lede: "Operators inside the business, accountable for an outcome and a timetable.",
    audience: [
      { label: "Science-led companies", detail: "Technical teams that need commercial ownership." },
      { label: "Post-raise companies", detail: "Businesses that must convert capital into execution." },
      { label: "Sponsors", detail: "Investors placing capability into a portfolio company." },
    ],
    phases: [
      {
        label: "Phase 01",
        title: "Scope",
        items: ["Outcome definition", "Success measures and timetable", "Operator profile and match"],
      },
      {
        label: "Phase 02",
        title: "Embed",
        items: ["Inside the team, not alongside it", "Ownership of the workstream", "Weekly operating cadence"],
      },
      {
        label: "Phase 03",
        title: "Hand over",
        items: ["Permanent hire specification", "Documentation and systems handover", "Structured exit"],
      },
    ],
    parameters_table: [
      { parameter: "Engagement length", range: "3 – 12 months" },
      { parameter: "Commitment", range: "2 – 5 days per week" },
      { parameter: "Disciplines", range: "Commercial, finance, operations, regulatory" },
    ],
    commercial_model: "Monthly fee by commitment level, with a defined handover at the end of the term.",
    industries: ["life-sciences-and-medtech", "industrials-and-materials", "infrastructure-and-energy"],
    faq: [
      {
        question: "Is this staffing or consulting?",
        answer: "Neither. The operator carries a named outcome and reports inside the company's own cadence.",
      },
      {
        question: "Who does the operator report to?",
        answer: "The CEO or the board, depending on the mandate. That is agreed before the engagement starts.",
      },
    ],
  },
  {
    slug: "fundraise-readiness",
    pillar: "advisory",
    name: "Fundraise readiness",
    answer_block:
      "Fundraise readiness is the work done before an investor process opens: the model, the materials, the data room and the target list. Zenith builds all four so the raise runs to a timetable rather than reacting to whichever investor replies first.",
    lede: "Model, materials and investor process, built before the first meeting.",
    audience: [
      { label: "Seed to Series B", detail: "Companies raising institutional equity for the first time." },
      { label: "Bootstrapped businesses", detail: "Profitable companies raising for the first time." },
      { label: "Second-time raisers", detail: "Teams whose last process ran without structure." },
    ],
    phases: [
      {
        label: "Phase 01",
        title: "Foundation",
        items: ["Driver-based model", "Metric definitions and cohort data", "Cap table and dilution scenarios"],
      },
      {
        label: "Phase 02",
        title: "Materials",
        items: ["Narrative and deck", "Data room index", "FAQ and objection handling"],
      },
      {
        label: "Phase 03",
        title: "Process",
        items: ["Target investor list", "Outreach sequencing", "Pipeline tracking to term sheet"],
      },
    ],
    parameters_table: [
      { parameter: "Raise size", range: "USD 1m – 30m" },
      { parameter: "Preparation", range: "4 – 8 weeks" },
      { parameter: "Process", range: "8 – 16 weeks to term sheet" },
    ],
    commercial_model: "Fixed preparation fee, with an optional monthly fee to run the process.",
    industries: ["lending-and-fintech", "life-sciences-and-medtech", "asset-managers-and-funds"],
    faq: [
      {
        question: "Do you introduce investors?",
        answer:
          "We build the target list and sequence the outreach. Where a relationship exists it is used, but the process is designed to work without depending on one.",
      },
      {
        question: "How much runway should we have before starting?",
        answer: "Nine months. Below six, the negotiating position is visibly weaker and terms reflect it.",
      },
    ],
  },
];

export const serviceContentBySlug = (slug: string) => SERVICE_CONTENT.find((s) => s.slug === slug);
