import type { Tombstone } from "./types";

/**
 * The published case library. Every record is anonymised under the rules in the
 * content brief: structures, regions, counterparty types and real numbers are
 * named; clients, lenders, funds and rating agencies never are.
 *
 * Do not add a record here without a publishable, verified source.
 */
export const cases: Tombstone[] = [
  {
    slug: "integrated-steel-complex-west-africa",
    amount: 553_000_000,
    currency: "USD",
    amount_label: "total project cost",
    headline: "Restructuring the funding plan for a three-phase integrated steel build",
    structure_line:
      "Phased project finance — senior, subordinated, mezzanine and vendor debt against a brownfield revival and capacity expansion to 1.84 MTPA",
    sector: ["industrials-and-materials"],
    service: ["project-finance"],
    geography: "West Africa",
    role: "Financial modelling lead",
    counterparty_type: "Sovereign equity participant · international project lenders · ECAs",
    status: "advised",
    status_label: "Advised",
    is_live: false,
    is_named: false,
    published_at: "2026-08-09",
    updated_at: "2026-08-09",
    body_sections: [
      {
        heading: "The situation",
        paragraphs: [
          "A brownfield integrated steel complex being revived in three phases. Phase 1 — a 0.36 MTPA rolling mill — had been commissioned and then idled under force majeure, waiting on in-house billet supply that didn't exist yet. Phase 2 required revamping a 1.44 MTPA pellet plant and a 1.0 MTPA DRI and steelmaking facility at USD 147.7m over roughly 18 months. Phase 3 added a second DRI line, a new steel melting shop, upgraded utilities, a rail spur to the plant gate, a 100 TPD oxygen plant, and a 1.0 MTPA structural mill at USD 215.5m over 21–24 months, taking the complex to approximately 1.84 MTPA.",
          "The sponsor came to us with what looked like an equity problem. At a 70/30 target on USD 366m of remaining capex, the arithmetic said another USD 151.65m of equity. They wanted to know how to avoid writing that cheque.",
        ],
      },
      {
        heading: "The constraint",
        paragraphs: [
          "The arithmetic was answering the wrong question. The sponsor had already funded a USD 187m acquisition at 100% equity. Measured against the full USD 553m project cost, the project was already 33.8% equity — over-equitised against its own target. Nobody had asked the lenders to give credit for equity that was already in the ground.",
          "That reframing was the entire mandate. Not \u201chow much more equity,\u201d but \u201chow do we get the capital structure to recognise what's already been contributed.\u201d",
        ],
      },
      {
        heading: "What Zenith built",
        paragraphs: [
          "An integrated three-phase capacity build-up model: production ramp by phase, in-house billet substitution, and the interaction between Phase 2 commissioning and Phase 1 restart.",
          "Debt sizing and sculpting to DSCR across each phase, with the sculpted profile tested against commodity price and production scenarios rather than a single base case.",
          "Covenant modelling — DSCR, LLCR, and lock-up tests — built so the sponsor could see which scenario broke which covenant, and by how much.",
          "A treatment of the pre-spent acquisition equity as qualifying sponsor contribution, with the supporting analysis lenders would need to accept it.",
          "A financing route map across senior, subordinated and mezzanine debt, vendor financing on imported equipment, and export credit agency cover.",
          "Quantification of available government support: viability gap funding and applicable tax incentives, modelled rather than asserted.",
        ],
      },
      {
        heading: "Where it landed",
        paragraphs: [
          "The restructured plan showed the remaining USD 318.5m of construction cost could be substantially funded through debt instruments and vendor arrangements without a further equity call — a materially different answer from the one the original ratio arithmetic produced.",
        ],
      },
      {
        heading: "The transferable point",
        paragraphs: [
          "At this scale, the model isn't a deliverable. It's the argument. Every number in it is something a lender will test, and the sponsor's negotiating position is only as good as the analysis underneath it.",
        ],
      },
    ],
  },
  {
    slug: "consumer-lending-debt-programme-southeast-asia",
    amount: 100_000_000,
    currency: "USD",
    headline: "A two-tranche club facility for a multi-market emerging-markets lender",
    structure_line:
      "USD senior tranche at the Singapore holdco · local-currency and ECB tranche at the India NBFC subsidiary",
    sector: ["lending-and-fintech"],
    service: ["debt-placement"],
    geography: "Southeast Asia · South Asia",
    role: "Debt advisory · placement",
    counterparty_type: "International banks · private credit funds · special situations desks",
    status: "live",
    status_label: "LIVE — in market",
    is_live: true,
    is_named: false,
    published_at: "2026-08-09",
    updated_at: "2026-08-09",
    body_sections: [
      {
        heading: "The situation",
        paragraphs: [
          "A Singapore-headquartered consumer lender originating across multiple emerging markets, with an Indian NBFC subsidiary as its largest book. Originations were strong and the book performed. The constraint was capital: growing the loan book meant institutional debt, and the group's existing funding was neither large enough nor structured for the next stage.",
          "The raise had to work as two different transactions at once. A USD senior tranche at the Singapore holding company answers to one set of lenders and one set of documents. A local-currency and external commercial borrowing tranche at the India NBFC answers to a completely different regulatory perimeter, a different lender universe, and different pricing logic.",
        ],
      },
      {
        heading: "The constraint",
        paragraphs: [
          "Partway into the process, a domestic rating agency placed the Indian entity on an Issuer Not Cooperating designation. For a credit process, this is close to the worst timing possible: it is a public signal that reads as a governance flag whether or not the underlying credit has changed, and it lands in every lender's first screen.",
          "Running a clean process around that flag — explaining it before it was discovered, evidencing what it did and didn't mean, and keeping momentum while it was resolved — became a core part of the mandate rather than an aside.",
        ],
      },
      {
        heading: "What Zenith built",
        paragraphs: [
          "A lender universe mapped by mandate fit rather than by size: which funds have SEA consumer credit appetite, which have India ECB capability, which will take holdco senior and which need asset-level security.",
          "A negative-list protocol run jointly with the borrower's India CFO, so no lender was approached who was already in dialogue or off-limits.",
          "The full diligence pack: loan tape, cohort and vintage performance, loss curves, underwriting policy documentation, and portfolio analytics structured the way credit committees test them.",
          "DDQ management across simultaneous, non-identical processes — every fund asks a different set of questions and expects a different format.",
          "A live pipeline tracker maintained as the single source of truth between Zenith and the borrower, updated on a fixed weekly cadence.",
        ],
      },
      {
        heading: "Where it stands",
        paragraphs: [
          "More than fifty funds engaged across the process, with roughly twenty in active dialogue at any point. Live NDAs, submitted DDQs, and structuring conversations with international banks, specialist private credit funds, and special situations desks. The mandate is in market.",
        ],
      },
      {
        heading: "The transferable point",
        paragraphs: [
          "A cross-border lending group is not one credit. It's several, stacked, and the placement strategy has to be built entity by entity — not run as a single process with a single deck.",
        ],
      },
    ],
  },
  {
    slug: "green-hydrogen-ammonia-programme-mena",
    amount: null,
    currency: "USD",
    headline: "Debt structuring for a green hydrogen and ammonia production programme",
    structure_line:
      "Project finance debt structuring for a green hydrogen and ammonia production programme — debt sizing, sculpting, and DSCR covenant design",
    sector: ["infrastructure-and-energy"],
    service: ["project-finance"],
    geography: "MENA",
    role: "Financial modelling lead",
    counterparty_type: "Not disclosed",
    status: "advised",
    status_label: "Advised",
    is_live: false,
    is_named: false,
    published_at: "2026-08-09",
    updated_at: "2026-08-09",
    body_sections: [
      {
        heading: "The situation",
        paragraphs: [
          "A large-scale green hydrogen and ammonia production programme in the Gulf. Projects of this type carry a specific financing problem: the capital intensity is conventional project finance, but the revenue side is not. Offtake markets are immature, pricing benchmarks are thin, and the technology risk sits in equipment with limited operating history at scale.",
        ],
      },
      {
        heading: "The constraint",
        paragraphs: [
          "Lenders will size debt against contracted cash flows. When a meaningful share of production has no long-dated offtake at a bankable price, the sizing conversation stalls — and the sponsor's instinct is usually to argue about the discount rate rather than to fix the underlying evidence.",
        ],
      },
      {
        heading: "What Zenith built",
        paragraphs: [
          "Debt sizing and sculpting to a DSCR profile that held across the production ramp rather than only at steady state.",
          "DSCR and lock-up covenant modelling with headroom tested scenario by scenario.",
          "Commodity price and production scenario analysis spanning hydrogen, ammonia, and input power cost, run as a matrix rather than as three separate sensitivities.",
          "Cash flow waterfall structuring across the debt stack.",
          "Capital structure optimisation across senior and subordinated tranches.",
        ],
      },
      {
        heading: "The transferable point",
        paragraphs: [
          "On emerging-technology infrastructure, the modelling job is to make the uncertainty legible rather than to argue it away. A lender that can see exactly which assumption breaks the covenant, and by how much, can price it. A lender who can't, declines.",
        ],
      },
    ],
  },
  {
    slug: "tin-smelting-facility-west-africa",
    amount: null,
    currency: "USD",
    headline: "Pre-bankability model for a greenfield tin smelting facility",
    structure_line:
      "Pre-bankability project finance model and funding framework for a greenfield tin smelting facility",
    sector: ["industrials-and-materials"],
    service: ["project-finance"],
    geography: "West Africa",
    role: "Financial modelling lead",
    counterparty_type: "Not disclosed",
    status: "advised",
    status_label: "Advised",
    is_live: false,
    is_named: false,
    published_at: "2026-08-09",
    updated_at: "2026-08-09",
    body_sections: [
      {
        heading: "The situation",
        paragraphs: [
          "A greenfield tin smelting facility in West Africa, at the stage where the sponsor had a technical plan and a resource story but nothing a lender could underwrite.",
        ],
      },
      {
        heading: "The constraint",
        paragraphs: [
          "Smelting economics live or die on concentrate supply and treatment charges — two variables that move independently and are frequently modelled as if they don't. A model that assumes stable feedstock at a stable TC/RC is not a bankable model; it's a brochure.",
        ],
      },
      {
        heading: "What Zenith built",
        paragraphs: [
          "A project finance model built to lender standards: capex phasing, concentrate feed assumptions, treatment and refining charge economics, recovery rates, and working capital through the ramp.",
          "A funding framework across the debt stack, sized to sculpted cash flows.",
          "Scenario analysis across tin price, concentrate availability, and processing recovery.",
          "The financial architecture required for bankability review and investor engagement.",
        ],
      },
      {
        heading: "The transferable point",
        paragraphs: [
          "Pre-bankability work is cheaper than a failed process. Most sponsors discover which assumptions they can't defend during diligence. It is considerably better to discover it beforehand.",
        ],
      },
    ],
  },
  {
    slug: "battery-materials-processing-plant-apac",
    amount: null,
    currency: "USD",
    headline: "Equity raise preparation for a coated spherical graphite pilot plant",
    structure_line:
      "Equity raise financial model and group financial preparation for a pilot coated spherical graphite processing plant, with associated upstream mining operations",
    sector: ["industrials-and-materials"],
    service: ["fundraise-readiness"],
    geography: "Asia-Pacific",
    role: "Sole external consultant",
    counterparty_type: "Not disclosed",
    status: "advised",
    status_label: "Advised",
    is_live: false,
    is_named: false,
    published_at: "2026-08-09",
    updated_at: "2026-08-09",
    body_sections: [
      {
        heading: "The situation",
        paragraphs: [
          "An Asia-Pacific mining and processing group raising equity for a pilot coated spherical graphite plant, with upstream mining operations in a separate jurisdiction from the processing facility.",
        ],
      },
      {
        heading: "The constraint",
        paragraphs: [
          "A pilot plant is a hard equity story. It is too capital-intensive to be venture, too early to be project finance, and the returns case depends on a downstream qualification process — battery manufacturers qualifying the material — that the sponsor doesn't control and can't schedule.",
          "Compounding it: the group's financials sat across multiple entities and jurisdictions, and had never been prepared as a single consolidated investor-facing picture.",
        ],
      },
      {
        heading: "What Zenith built",
        paragraphs: [
          "Group financial preparation across the mining and processing entities, working directly with the Chairman and CEO.",
          "An investor-grade model covering production ramp-up, cost structure, and returns.",
          "Qualification-timeline sensitivity, so the returns case was explicit about what it assumed rather than burying it in a terminal value.",
          "Zenith was the sole external consultant on the mandate.",
        ],
      },
      {
        heading: "The transferable point",
        paragraphs: [
          "When a company's structure spans jurisdictions, the first fundraising deliverable is almost never the deck. It's a consolidated financial picture that survives being asked questions about.",
        ],
      },
    ],
  },
  {
    slug: "facility-reporting-as-a-service-emerging-markets-lender",
    amount: null,
    currency: "USD",
    headline: "Facility reporting operated as an ongoing service for an emerging-markets lender",
    structure_line:
      "Borrowing-base calculation, covenant compliance testing, and monthly lender reporting operated as an ongoing service",
    sector: ["lending-and-fintech"],
    service: ["fractional-cfo"],
    geography: "Asia",
    role: "Transaction finance partner",
    counterparty_type: "Institutional facility lender",
    status: "ongoing",
    status_label: "Ongoing",
    is_live: false,
    is_named: false,
    published_at: "2026-08-09",
    updated_at: "2026-08-09",
    body_sections: [
      {
        heading: "The situation",
        paragraphs: [
          "A lending business that had closed its first institutional facility and discovered what closing one actually commits you to: a borrowing base recalculated monthly, covenant certificates delivered on a schedule, and portfolio reporting a credit committee will read.",
        ],
      },
      {
        heading: "The constraint",
        paragraphs: [
          "Most lenders at this stage have a finance function built for statutory reporting, not facility reporting. The two are not the same discipline, and the gap only becomes visible after the first missed certificate — by which point it's a lender conversation rather than an internal one.",
        ],
      },
      {
        heading: "What Zenith runs",
        paragraphs: [
          "Borrowing-base calculation and certificate production against eligibility criteria and advance rates.",
          "Covenant compliance tested internally before it's tested externally, with breaches modelled forward rather than reported backward.",
          "Monthly lender reporting delivered on the facility's schedule.",
          "Portfolio analytics — cohort performance, roll rates, loss curves — in a form the credit committee already recognises.",
        ],
      },
      {
        heading: "The transferable point",
        paragraphs: [
          "Clean reporting history is the cheapest pricing leverage a lender-borrower will ever have. Every month of it is diligence for the next tranche, done in advance.",
        ],
      },
    ],
  },
  {
    slug: "clinical-ai-platform-series-a-extension",
    amount: 45_000_000,
    currency: "USD",
    amount_label: "pre-money valuation",
    headline: "Rebuilding the finance function underneath a Series A extension",
    structure_line: "Equity round with a parallel non-dilutive debt workstream",
    sector: ["life-sciences-and-medtech"],
    service: ["fundraise-readiness"],
    geography: "United States",
    role: "Fundraise readiness · investor introductions",
    counterparty_type: "Strategic and financial venture investors · venture debt providers",
    status: "live",
    status_label: "LIVE — in market",
    is_live: true,
    is_named: false,
    published_at: "2026-08-09",
    updated_at: "2026-08-09",
    body_sections: [
      {
        heading: "The situation",
        paragraphs: [
          "An FDA-cleared clinical AI platform with roughly USD 11m raised across earlier rounds, opening a Series A extension. The clinical validation was real and the regulatory position was strong.",
        ],
      },
      {
        heading: "The constraint",
        paragraphs: [
          "The finance function hadn't kept pace with the science. Accounting needed cleanup before any serious investor would get through diligence, and there was no data room in a state that could survive a term sheet.",
          "There was a second, less obvious problem: the company was treating the round as a purely dilutive event when part of the requirement — working capital against contracted revenue — was better served by debt.",
        ],
      },
      {
        heading: "What Zenith built",
        paragraphs: [
          "Accounting cleanup to a diligence-ready standard.",
          "The data room, structured and indexed for institutional review.",
          "The financial model, built around the regulatory and commercial milestones investors actually price.",
          "Investor introductions into the relevant strategic and financial universe.",
          "A parallel venture debt and non-dilutive financing workstream, run alongside the equity process rather than after it.",
        ],
      },
      {
        heading: "The transferable point",
        paragraphs: [
          "Running the debt conversation in parallel with the equity round changes the equity negotiation. Run sequentially, it changes nothing, because by then the round is priced.",
        ],
      },
    ],
  },
  {
    slug: "seed-diagnostics-data-room-and-raise-resizing",
    amount: null,
    currency: "USD",
    headline: "A resized seed raise behind a 103-item diligence tracker",
    structure_line:
      "103-item diligence tracker, data room build, and a resized seed raise following indication prioritisation",
    sector: ["life-sciences-and-medtech"],
    service: ["fundraise-readiness"],
    geography: "United States",
    role: "Fundraise readiness",
    counterparty_type: "Seed-stage life sciences investors",
    status: "live",
    status_label: "LIVE — in market",
    is_live: true,
    is_named: false,
    published_at: "2026-08-09",
    updated_at: "2026-08-09",
    body_sections: [
      {
        heading: "The situation",
        paragraphs: [
          "A seed-stage liquid biopsy diagnostics company with a novel biomarker platform and a founding team out of an academic lab. The science was differentiated. The raise was not going well.",
        ],
      },
      {
        heading: "The constraint",
        paragraphs: [
          "Two problems, both common and both fatal if left alone. The story spanned diagnostics and a longevity thesis, which meant every investor conversation started with the investor trying to work out which company they were being pitched. And the raise had been sized to the ambition rather than to a milestone — a number that required believing the whole roadmap rather than the next eighteen months of it.",
        ],
      },
      {
        heading: "What Zenith built",
        paragraphs: [
          "A 103-item diligence tracker across twelve sections, with a companion guide setting the evidence standard expected at this stage for each item — so the founders could see the gap between what they had and what a seed investor would ask for.",
          "A consolidation memo reducing that inventory to the small number of items that were actually blocking.",
          "Support through narrowing the deck to the diagnostics thesis alone, and prioritising a single lead indication.",
          "A resized raise, sized to a defined milestone rather than to the roadmap.",
          "An investor FAQ mapped item by item to the data room, so every anticipated question had a document behind it before it was asked.",
        ],
      },
      {
        heading: "The transferable point",
        paragraphs: [
          "Most seed rounds that stall aren't underpriced. They're under-specified. Narrowing the ask is usually the fastest way to make it fundable.",
        ],
      },
    ],
  },
  {
    slug: "diagnostics-analyser-fundraise-readiness-review",
    amount: null,
    currency: "USD",
    headline: "A pre-raise review that found the cash shortfall the growth model concealed",
    structure_line:
      "Pre-raise financial review — identified a projected cash shortfall in the out-year that the growth model concealed",
    sector: ["life-sciences-and-medtech"],
    service: ["transaction-advisory"],
    geography: "United States",
    role: "Fundraise readiness",
    counterparty_type: "Not disclosed",
    status: "advised",
    status_label: "Advised",
    is_live: false,
    is_named: false,
    published_at: "2026-08-09",
    updated_at: "2026-08-09",
    body_sections: [
      {
        heading: "The situation",
        paragraphs: [
          "A diagnostics business with a placed-instrument model: analysers deployed into clinics generating recurring test-kit revenue. Revenue was growing convincingly — roughly USD 1.5m the prior year, with a several-fold increase projected. The company was preparing to raise.",
        ],
      },
      {
        heading: "The constraint",
        paragraphs: [
          "The growth curve was real. The cash line was not survivable. Modelled forward, the projections put cash negative in the out-year, driven by three things stacking in the same period: a one-time regulatory application expense of approximately USD 2m, a receivables build tracking the revenue ramp, and capex on placed instruments that had to be funded ahead of the revenue they generate.",
          "There was a structural issue underneath it too — the entity was an LLC taxed as a partnership, carrying negative book equity and an accumulated deficit. That combination changes both the instrument and the investor universe, and it is not something to discover mid-process.",
        ],
      },
      {
        heading: "What Zenith built",
        paragraphs: [
          "A full scrub of the historical P&L and balance sheet against the projections.",
          "A cash-based reforecast isolating the timing of the regulatory expense, the working capital build, and the instrument capex cycle.",
          "Identification of the funding gap, its size, and its timing — before the raise launched rather than during it.",
          "A structuring assessment of the entity and capital position ahead of investor conversations.",
        ],
      },
      {
        heading: "The transferable point",
        paragraphs: [
          "A revenue model and a cash model answer different questions. Companies raise on the first and run out of money on the second.",
        ],
      },
    ],
  },
  {
    slug: "flex-office-operator-buy-side-debt-diligence",
    amount: null,
    currency: "USD",
    headline: "Debt diligence on a multi-site flexible workspace operator",
    structure_line:
      "Debt diligence on a multi-site flexible workspace operator — group structure, site-level unit economics, lease book, and pledgeable security",
    sector: ["real-assets-and-shipping"],
    service: ["private-credit"],
    geography: "Asia",
    role: "Buy-side diligence",
    counterparty_type: "Private credit lender",
    status: "live",
    status_label: "LIVE",
    is_live: true,
    is_named: false,
    published_at: "2026-08-09",
    updated_at: "2026-08-09",
    body_sections: [
      {
        heading: "The situation",
        paragraphs: [
          "A flexible workspace operator running multiple sites, seeking debt against a business whose asset base is almost entirely leasehold.",
        ],
      },
      {
        heading: "The constraint",
        paragraphs: [
          "Flex-office is a lease-arbitrage business wearing a real estate costume. The operator holds long leases and sells short occupancy, which means the security package a lender actually gets is thinner than the property portfolio implies, and the covenant that matters is occupancy rather than loan-to-value.",
        ],
      },
      {
        heading: "What Zenith built",
        paragraphs: [
          "A structured information request covering group structure and intercompany flows, financials disaggregated to site level, the full lease book with expiry and break profile, occupancy and revenue quality by site, unit economics per location, pledgeable security, and use of proceeds — issued as a single indexed request against a shared repository rather than as an email thread.",
        ],
      },
      {
        heading: "The transferable point",
        paragraphs: [
          "The information request is the first real diligence event. What a borrower can produce in two weeks, and how, tells a lender more about operational control than the financials do.",
        ],
      },
    ],
  },
  {
    slug: "trade-finance-receivables-platforms-asia",
    amount: null,
    currency: "USD",
    headline: "Debt placement for trade finance and commodity receivables platforms",
    structure_line:
      "Debt placement mandates for trade finance and commodity receivables platforms — facility structuring and lender engagement",
    sector: ["lending-and-fintech"],
    service: ["debt-placement"],
    geography: "Hong Kong · Greater China",
    role: "Debt advisory",
    counterparty_type: "Banks · specialty credit funds with trade finance appetite",
    status: "advised",
    status_label: "Advised",
    is_live: false,
    is_named: false,
    published_at: "2026-08-09",
    updated_at: "2026-08-09",
    body_sections: [
      {
        heading: "The situation",
        paragraphs: [
          "Platforms financing trade receivables and commodity flows, each seeking facilities to scale a book that turns over rapidly and is secured against underlying trade documents rather than against a balance sheet.",
        ],
      },
      {
        heading: "The constraint",
        paragraphs: [
          "Receivables lending is priced on the quality of the underlying obligor, not the borrower — which means the diligence burden falls on data the platform holds about its customers' customers. Most platforms at this stage have that data. Very few have it in a form a credit committee can test.",
        ],
      },
      {
        heading: "What Zenith built",
        paragraphs: [
          "Facility structuring appropriate to a short-duration self-liquidating asset, eligibility and concentration frameworks, and lender engagement across banks and specialty credit funds with trade finance appetite.",
        ],
      },
    ],
  },
  {
    slug: "gp-placement-private-funds",
    amount: null,
    currency: "USD",
    headline: "LP placement support for sub-scale GPs",
    structure_line:
      "LP placement support for fund managers raising a successor vehicle and placing additional capital into existing structures",
    sector: ["asset-managers-and-funds"],
    service: ["fund-placement"],
    geography: "Global",
    role: "Placement support",
    counterparty_type: "Institutional LPs · family offices",
    status: "ongoing",
    status_label: "Ongoing",
    is_live: false,
    is_named: false,
    published_at: "2026-08-09",
    updated_at: "2026-08-09",
    body_sections: [
      {
        heading: "The situation",
        paragraphs: [
          "Fund managers raising a next vehicle, or seeking additional capital into an existing structure, without an in-house investor relations function and without the LP relationships to run a process at institutional standard.",
        ],
      },
      {
        heading: "The constraint",
        paragraphs: [
          "LP fundraising is a relationship business with a materials problem attached. Most sub-scale GPs have one or the other. The ones who have relationships often have a deck that doesn't survive an investment committee. The ones with polished materials often have no way into the rooms.",
        ],
      },
      {
        heading: "What Zenith does",
        paragraphs: [
          "A senior advisor with an established global LP network is placed on the mandate and backs the GP and the strategy personally, making introductions direct to decision-makers rather than to gatekeepers, and working on the fundraise materials alongside the process.",
        ],
      },
    ],
  },
];
