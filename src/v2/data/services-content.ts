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
    h1: "Debt for companies that lend.",
    h1_mark: "that lend.",
    answer_block:
      "Debt placement is the process of structuring a credit facility and taking it to the lenders most likely to fund it. It applies to lending businesses and asset-backed originators that have outgrown their existing funding. Zenith structures warehouse, onward-lending and corporate facilities from USD 10m to USD 150m and runs the placement process across banks, private credit funds and development finance institutions.",
    lede:
      "Lending businesses live and die by their facilities. Zenith structures the debt, builds what credit funds actually diligence, and runs the reporting the facility requires — so the first tranche is never the last.",
    audience: [
      {
        label: "Consumer and embedded lenders",
        detail:
          "Platforms originating across one or more markets, moving past founder and family capital into institutional debt.",
      },
      {
        label: "SME and working capital lenders",
        detail:
          "Invoice, revenue-based and supply-chain originators with a performing book and no warehouse.",
      },
      {
        label: "Specialty finance originators",
        detail:
          "Litigation, royalty, trade, equipment and tax-credit strategies that need institutional-grade reporting before institutional money arrives.",
      },
      {
        label: "Marketplaces adding credit",
        detail:
          "Platforms bolting on a lending product and discovering they now need a credit finance function.",
      },
    ],
    phases: [
      {
        label: "Phase",
        title: "Structure",
        items: [
          "Facility strategy and sizing",
          "Portfolio model: cohorts, loss curves, cash flows",
          "Eligibility criteria and advance rates",
          "Lender-grade data room and loan tape",
        ],
      },
      {
        label: "Phase",
        title: "Place",
        items: [
          "Lender universe mapped by mandate fit",
          "Negative-list protocol agreed with the borrower",
          "DDQ management across parallel processes",
          "Term sheet and covenant negotiation support",
        ],
      },
      {
        label: "Phase",
        title: "Hold",
        items: [
          "Borrowing-base calculation and certificates",
          "Covenant compliance tested before it's tested",
          "Monthly lender reporting on the facility schedule",
          "Track-record packaging for the next tranche",
        ],
      },
    ],
    parameters_table: [
      { parameter: "Facility size", range: "USD 10m – 150m" },
      { parameter: "Tenor", range: "1 – 4 years" },
      { parameter: "Structures", range: "Warehouse, onward-lending, corporate, forward-flow" },
      { parameter: "Security", range: "Borrowing base against receivables; share pledge; account control" },
      {
        parameter: "Lender types",
        range: "International banks, private credit funds, DFIs, special situations desks",
      },
      { parameter: "Indicative timeline", range: "12 – 20 weeks from mandate to first close" },
    ],
    commercial_model:
      "A monthly retainer covers the desk — facility strategy, lender relationships, and the diligence pack maintained live. A success fee is paid on closed tranches. Banks staff a debt capital markets desk; lenders at this scale rent one.",
    industries: ["lending-and-fintech", "real-assets-and-shipping", "industrials-and-materials"],
    faq: [
      {
        question: "What size facility can you realistically place?",
        answer:
          "USD 10m to USD 150m is the working range. Below USD 10m the institutional lender universe thins out and a forward-flow or a smaller structured line is usually the honest answer; above USD 150m the process becomes a syndicated one and the timetable extends accordingly.",
      },
      {
        question: "How long does a debt placement process take?",
        answer:
          "Twelve to twenty weeks from mandate to first close, assuming the loan tape and the portfolio model exist. Where the reporting has to be rebuilt first, add four to eight weeks — and do that work before outreach rather than during it.",
      },
      {
        question: "Do you work with lenders that have no track record with the borrower's market?",
        answer:
          "Sometimes, but it is rarely the fastest route. A lender learning a new jurisdiction prices the uncertainty and moves at committee speed. The shortlist leads with desks that have already underwritten comparable books, with new entrants run in parallel rather than instead.",
      },
      {
        question: "What does a credit committee actually test in a loan tape?",
        answer:
          "Cohort and vintage performance, loss curves, roll rates, the provisioning policy, and whether field definitions are consistent month to month. What sinks a tape is not weak performance; it is a tape that cannot be reconciled to the accounts.",
      },
      {
        question: "What happens if a rating agency flags the borrower mid-process?",
        answer:
          "It gets disclosed to the lenders in the process immediately, with the analysis behind it. Withheld information found in diligence costs the facility; disclosed information costs a conversation and, occasionally, a covenant.",
      },
      {
        question: "Do you charge a retainer, a success fee, or both?",
        answer:
          "Both. The retainer funds the structuring, the data room and the lender process; the success fee is paid on tranches that actually close. Both are agreed in writing before work starts, and there is no equity component.",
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
