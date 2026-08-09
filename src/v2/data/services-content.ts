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
    h1: "Bank terms are a starting point, not a ceiling.",
    h1_mark: "not a ceiling.",
    answer_block:
      "Private credit is capital lent bilaterally by credit funds rather than banks, priced higher in exchange for speed, structural flexibility and a covenant package built around one business. Zenith structures the instrument, shortlists the funds whose mandate actually fits, and negotiates terms from first approach through to funding.",
    lede:
      "Unitranche, second lien, mezzanine and holdco debt from funds that underwrite the business rather than the credit box — arranged where a bank process would stall or price the flexibility away.",
    audience: [
      {
        label: "Sponsor-backed companies",
        detail:
          "Portfolio businesses funding an acquisition, a recapitalisation or growth capex without returning to the equity holders.",
      },
      {
        label: "Founder-owned businesses at scale",
        detail:
          "Profitable companies that want capital without dilution and cannot fit a bank's leverage or track-record test.",
      },
      {
        label: "Special situations",
        detail:
          "Borrowers where timing, jurisdiction or an unusual asset rules out a bank process on any workable timetable.",
      },
      {
        label: "Holding companies",
        detail:
          "Groups raising structurally subordinated debt against distributions, dividends or a stake in an operating entity.",
      },
    ],
    phases: [
      {
        label: "Phase",
        title: "Position",
        items: [
          "Credit story, base case and the downside a fund will model",
          "Instrument choice: unitranche, second lien, mezzanine, holdco",
          "Security, guarantee and intercreditor mapping",
          "Leverage and fixed-charge capacity tested before approach",
        ],
      },
      {
        label: "Phase",
        title: "Process",
        items: [
          "Fund shortlist by mandate, cheque size and sector precedent",
          "Credit memo, model and data room built to committee standard",
          "Parallel processes run to a single timetable",
          "Investment committee support and management sessions",
        ],
      },
      {
        label: "Phase",
        title: "Close",
        items: [
          "Term sheet comparison on economics and control, not headline margin",
          "Covenant headroom and cure rights negotiated against the base case",
          "Documentation, conditions precedent and intercreditor",
          "Reporting pack stood up before the first test date",
        ],
      },
    ],
    parameters_table: [
      { parameter: "Facility size", range: "USD 10m – 100m" },
      { parameter: "Tenor", range: "2 – 5 years" },
      { parameter: "Structures", range: "Senior secured, unitranche, mezzanine, asset-based lending" },
      { parameter: "Security", range: "All-asset debenture, share pledge, structural subordination at holdco" },
      { parameter: "Lender types", range: "Private credit funds, special situations desks, family capital" },
      { parameter: "Indicative timeline", range: "12 – 24 weeks from mandate to funding" },
    ],
    commercial_model:
      "A monthly retainer covers structuring, the fund process and diligence management. A success fee is paid on capital drawn. Where a bank facility turns out to be the better answer, we say so and the retainer stands on its own.",
    industries: ["lending-and-fintech", "industrials-and-materials", "real-assets-and-shipping"],
    faq: [
      {
        question: "When is private credit the right answer over a bank?",
        answer:
          "When the timetable is short, the structure is unusual, or the earnings profile does not fit a bank credit box. The trade is price against certainty and flexibility, and it is worth making explicitly rather than by default.",
      },
      {
        question: "How much more expensive is it than bank debt?",
        answer:
          "Materially, and the all-in number matters more than the margin: arrangement fees, undrawn fees, exit fees and any PIK element belong in the same calculation. We compare offers on cost to the company over the expected life, not on the coupon.",
      },
      {
        question: "What covenant package should we expect?",
        answer:
          "Typically leverage and interest cover tested quarterly, with a clean-down or cash sweep depending on the structure. The negotiation that matters is headroom against the base case and the cure rights, not the length of the covenant list.",
      },
      {
        question: "Will a fund lend against a business with no hard assets?",
        answer:
          "Yes, where cash flows are contracted or demonstrably recurring. Security then attaches to the equity and the receivables rather than to plant, and the borrower pays for that in pricing and reporting.",
      },
      {
        question: "How many funds do you approach?",
        answer:
          "Enough to create genuine competition and no more — usually eight to fifteen, run to one timetable. A wide, untargeted approach circulates the name without producing better terms.",
      },
      {
        question: "Do you charge a retainer, a success fee, or both?",
        answer:
          "Both, agreed in writing before work begins. The retainer funds the desk; the success fee is paid on capital that actually funds. No equity component.",
      },
    ],
  },
  {
    slug: "project-finance",
    pillar: "capital-markets",
    name: "Project finance",
    h1: "Projects stall at debt sizing, not at equity.",
    h1_mark: "not at equity.",
    answer_block:
      "Project finance is limited-recourse debt raised against the contracted cash flows of a single asset or project company rather than a sponsor's balance sheet. Zenith builds the financial model, tests bankability against lender criteria, structures the debt around DSCR and risk allocation, and runs the process through to financial close.",
    lede:
      "Limited-recourse debt for energy, infrastructure and contracted-revenue assets — sized against a model a lender's technical adviser can take apart and still agree with.",
    audience: [
      {
        label: "Developers at financial close",
        detail:
          "Sponsors moving a project from development into construction and needing the debt sized, structured and committed.",
      },
      {
        label: "Emerging-technology projects",
        detail:
          "First-of-a-kind and early-commercial assets where the technology risk has to be made legible rather than argued away.",
      },
      {
        label: "Operating asset owners",
        detail:
          "Owners refinancing construction debt into long-term facilities or releasing equity from a performing asset.",
      },
      {
        label: "Industrial off-takers",
        detail:
          "Counterparties whose contract has to be shaped into something a lender will underwrite as revenue.",
      },
    ],
    phases: [
      {
        label: "Phase",
        title: "Bankability",
        items: [
          "Contract review: offtake, EPC, O&M, fuel and grid",
          "Financial model, base case and sculpted debt profile",
          "Debt sizing against DSCR and lender sensitivities",
          "Risk allocation map with the gaps named, not smoothed",
        ],
      },
      {
        label: "Phase",
        title: "Arrangement",
        items: [
          "Lender, ECA and DFI shortlist by mandate and country appetite",
          "Information memorandum and technical annexes",
          "Technical, legal, insurance and market adviser coordination",
          "Vendor finance and ECA cover structured in, not bolted on",
        ],
      },
      {
        label: "Phase",
        title: "Financial close",
        items: [
          "Term sheet, credit approval and hedging strategy",
          "Facility and security documentation",
          "Conditions precedent tracking to satisfaction",
          "Drawdown mechanics and construction-phase reporting",
        ],
      },
    ],
    parameters_table: [
      { parameter: "Project size", range: "USD 100m – 600m+" },
      { parameter: "Tenor", range: "7 – 18 years" },
      { parameter: "Structures", range: "Senior / subordinated / mezzanine, ECA-covered, vendor finance" },
      { parameter: "Gearing", range: "60 – 80% debt, technology and contract dependent" },
      { parameter: "DSCR", range: "1.20x – 1.45x base case" },
      { parameter: "Indicative timeline", range: "6 – 18 months from mandate to financial close" },
    ],
    commercial_model:
      "A retainer through bankability and structuring, where most of the work sits, and a success fee at financial close. Pre-bankability work is priced as a fixed scope — it is considerably cheaper than a failed process.",
    industries: ["infrastructure-and-energy", "industrials-and-materials", "real-assets-and-shipping"],
    faq: [
      {
        question: "What actually kills a project financing?",
        answer:
          "Unallocated risk. A gap between the offtake contract and the construction contract shows up as a lender condition nobody can satisfy, and it surfaces late — after the advisers are appointed and the timetable is public.",
      },
      {
        question: "Can a first-of-a-kind project be financed?",
        answer:
          "Yes, but not on the same terms as proven technology. Lenders size down, require completion support or an ECA wrap, and test the technology case through an independent engineer. The work is making the uncertainty legible rather than arguing it away.",
      },
      {
        question: "Will lenders finance merchant exposure?",
        answer:
          "Partly. Merchant revenue reduces the debt a lender will size, so structures usually blend contracted and merchant volumes with lower gearing and a stronger DSCR floor.",
      },
      {
        question: "How does ECA cover change the economics?",
        answer:
          "It extends tenor and lowers pricing in exchange for sourcing requirements and a premium. On emerging-market projects it is often the difference between a bankable structure and no structure at all, which makes it a design decision, not a fallback.",
      },
      {
        question: "When should we start talking to lenders?",
        answer:
          "Once the offtake is signed or near-final and the model can survive a technical adviser. Approaching earlier burns credibility with exactly the desks the project will need later.",
      },
      {
        question: "Do you replace the sponsor's internal team?",
        answer:
          "No. Zenith runs the debt workstream and the model, and coordinates the adviser set. The sponsor keeps the development and the relationships.",
      },
    ],
  },
  {
    slug: "fund-placement",
    pillar: "capital-markets",
    name: "Fund placement",
    h1: "Sub-scale funds fail on materials, not on merit.",
    h1_mark: "not on merit.",
    answer_block:
      "Fund placement is the raising of limited-partner capital for an investment vehicle. Zenith prepares the track-record attribution and the DDQ, maps investors by mandate, runs a sequenced outreach process and manages operational due diligence through to first and final close.",
    lede:
      "GP raises, first-time funds, top-ups and co-invest sleeves — built on attribution an LP can verify before the first meeting rather than after it.",
    audience: [
      {
        label: "First-time managers",
        detail:
          "Teams institutionalising an attributable track record built at a prior firm or deal by deal.",
      },
      {
        label: "Established GPs",
        detail:
          "Managers raising a successor vehicle or widening the LP base beyond the existing register.",
      },
      {
        label: "Top-ups into existing structures",
        detail:
          "Managers adding capital to a live vehicle — an underused route that skips most of the cost of a new raise.",
      },
      {
        label: "Single-asset and co-invest vehicles",
        detail:
          "Deal-by-deal syndication to a known investor base, often the honest first step toward a blind pool.",
      },
    ],
    phases: [
      {
        label: "Phase",
        title: "Readiness",
        items: [
          "Track-record attribution that survives reference checks",
          "Strategy, edge and portfolio construction articulated",
          "Terms benchmarked against comparable vehicles",
          "DDQ, ODD pack and data room built before outreach",
        ],
      },
      {
        label: "Phase",
        title: "Pipeline",
        items: [
          "Investor mapping by mandate, ticket size and stage of programme",
          "Sequenced outreach — anchors first, breadth second",
          "Meeting cadence with a recorded feedback loop",
          "Objection handling fed back into the materials",
        ],
      },
      {
        label: "Phase",
        title: "Close",
        items: [
          "Operational due diligence support",
          "LPA and side letter negotiation alongside counsel",
          "Anchor economics and first-close incentives",
          "First close, subsequent closes, final close",
        ],
      },
    ],
    parameters_table: [
      { parameter: "Vehicle size", range: "Vehicle-dependent — typically USD 25m – 500m" },
      { parameter: "Tenor", range: "Fund life, not applicable as a debt tenor" },
      { parameter: "Structures", range: "Successor vehicle, top-up, co-invest, SMA, deal-by-deal" },
      { parameter: "Investor types", range: "Family offices, endowments, funds of funds, institutions, DFIs" },
      { parameter: "Indicative timeline", range: "6 – 18 months to final close" },
    ],
    commercial_model:
      "A monthly work fee through readiness and process, plus a placement fee on capital closed, subject to local licensing and agreed in writing before any investor is approached.",
    industries: ["asset-managers-and-funds", "lending-and-fintech", "infrastructure-and-energy"],
    faq: [
      {
        question: "Will you take on a first-time fund?",
        answer:
          "Where there is attributable track record, yes. Without attribution the honest first step is a deal-by-deal vehicle or an SMA that builds one — a blind pool raised on an unverifiable record does not clear operational diligence.",
      },
      {
        question: "What is the single biggest failure point?",
        answer:
          "Starting outreach before the DDQ, the model and the attribution can survive a first diligence pass. The register is small and the first pass is remembered; a re-approach twelve months later starts behind where the first one did.",
      },
      {
        question: "What does an LP investment committee test that a deck does not answer?",
        answer:
          "Attribution at deal level, team stability and economics, the operational infrastructure behind the NAV, and what happens to the strategy when the market that produced the track record stops cooperating.",
      },
      {
        question: "How large should the anchor be?",
        answer:
          "Large enough to make the first close credible, small enough that the vehicle is not defined by one relationship. Anchor economics are worth conceding; anchor control usually is not.",
      },
      {
        question: "Do you guarantee introductions?",
        answer:
          "No. We build the target list, sequence the outreach and use relationships where they exist, but the process is designed to work without depending on any single one.",
      },
      {
        question: "How are placement fees handled across jurisdictions?",
        answer:
          "Strictly according to local licensing. Where a mandate requires a licensed placement agent in a given jurisdiction, that is arranged and disclosed rather than worked around.",
      },
    ],
  },
  {
    slug: "fractional-cfo",
    pillar: "advisory",
    name: "Fractional CFO",
    h1: "A finance function that answers to lenders.",
    h1_mark: "answers to lenders.",
    answer_block:
      "A fractional CFO is a senior finance leader engaged part-time on a fixed monthly cadence. Zenith embeds an operator who owns the model, the monthly close, cash and covenant management and the lender or investor relationship — the facility-grade finance function a company needs before it can afford a full-time hire.",
    lede:
      "A statutory finance function tells you what happened. A facility finance function answers a lender on the sixth working day, every month, without drama.",
    audience: [
      {
        label: "Post-facility lenders and originators",
        detail:
          "Businesses that have drawn a first facility and discovered the reporting obligation is a job, not a spreadsheet.",
      },
      {
        label: "Pre-Series B companies",
        detail:
          "Too complex for a bookkeeper, too early to carry a full-time CFO and the team beneath one.",
      },
      {
        label: "Sponsor-backed portfolio businesses",
        detail:
          "Companies where the investor needs reporting discipline installed quickly and permanently.",
      },
      {
        label: "Companies entering a process",
        detail:
          "Businesses preparing for a raise, a sale or a refinancing that cannot run the process and the month-end at once.",
      },
    ],
    phases: [
      {
        label: "Phase",
        title: "Diagnostic",
        items: [
          "Close process, chart of accounts and data quality review",
          "13-week cash view built from actuals",
          "Covenant and reporting obligations mapped to a calendar",
          "Gap list between what exists and what a lender expects",
        ],
      },
      {
        label: "Phase",
        title: "Build",
        items: [
          "Driver-based operating and cash model",
          "Monthly board and lender pack, one format, no rebuilds",
          "Budget, forecast and variance discipline",
          "Controls, approvals and treasury policy",
        ],
      },
      {
        label: "Phase",
        title: "Run",
        items: [
          "Monthly close inside ten working days",
          "Borrowing base, covenant certificates and cash monitoring",
          "Investor and lender reporting on the facility schedule",
          "Successor hire specification and structured handover",
        ],
      },
    ],
    parameters_table: [
      { parameter: "Typical duration", range: "6 – 24 months, minimum term 6 months" },
      { parameter: "Who embeds", range: "One CFO-level operator, supported by an analyst where scope requires" },
      { parameter: "Commitment", range: "2 – 8 days per month" },
      { parameter: "Reporting cadence", range: "Monthly close within 10 working days; weekly cash" },
      { parameter: "Deliverables", range: "Operating model, board pack, lender pack, covenant certificates, 13-week cash" },
      { parameter: "Handover point", range: "On a permanent CFO hire — specification, recruitment support, 4 – 8 week overlap" },
    ],
    commercial_model:
      "A fixed monthly fee set by cadence, agreed in writing. No equity, no lock-in beyond the agreed term, and no success fee — the incentive should sit on the reporting being right, not on a transaction happening.",
    industries: ["lending-and-fintech", "life-sciences-and-medtech", "industrials-and-materials"],
    faq: [
      {
        question: "How is this different from an outsourced accountant?",
        answer:
          "An accountant records what happened. A CFO decides what happens next — pricing, runway, capital structure, covenant headroom and the conversation with the people funding all of it.",
      },
      {
        question: "How quickly can an operator start?",
        answer:
          "Typically within two to three weeks of scope agreement, and the diagnostic runs in the first month alongside the existing close rather than replacing it.",
      },
      {
        question: "What happens when we hire in-house?",
        answer:
          "The engagement steps down into a documented handover and ends. That is the intended outcome, and the successor specification is written during the engagement rather than after it.",
      },
      {
        question: "Do you take equity instead of fees?",
        answer:
          "No. Fees are cash and fixed. An adviser whose reporting opinion is tied to their own equity outcome is worth less to a lender, which is the audience that matters here.",
      },
      {
        question: "Can the same operator run our fundraise?",
        answer:
          "They run the numbers and the diligence response inside it. Where the raise needs a full process, it is scoped separately under fundraise readiness or the relevant capital markets mandate.",
      },
      {
        question: "Will you work alongside our existing finance team?",
        answer:
          "Almost always. The team keeps the ledger; the operator owns the model, the pack and the external relationships, and lifts the standard of both over the term.",
      },
    ],
  },
  {
    slug: "transaction-advisory",
    pillar: "advisory",
    name: "Transaction advisory",
    h1: "Findings a buyer makes become price adjustments.",
    h1_mark: "become price adjustments.",
    answer_block:
      "Transaction advisory is the preparation and defence of financial information through a deal. Zenith produces quality-of-earnings analysis, builds and runs the data room, and answers buy-side or lender diligence directly — so the process moves on issues that are already understood rather than stalling on information that was never assembled.",
    lede:
      "Quality of earnings, data room and diligence response, run by the people who will still be answering the questions in week nine.",
    audience: [
      {
        label: "Sellers preparing a process",
        detail:
          "Companies that want the findings surfaced as housekeeping months before a buyer surfaces them as price.",
      },
      {
        label: "Buyers and acquirers",
        detail:
          "Investors needing independent analysis of a target's earnings quality and working capital before committing.",
      },
      {
        label: "Borrowers facing lender diligence",
        detail:
          "Companies where a financing turns on the defensibility of adjusted earnings and the borrowing base.",
      },
      {
        label: "Sponsor-backed groups",
        detail:
          "Portfolio companies running bolt-ons where the same diligence discipline is needed repeatedly.",
      },
    ],
    phases: [
      {
        label: "Phase",
        title: "Quality of earnings",
        items: [
          "Normalised EBITDA bridge with every add-back evidenced",
          "Revenue, cohort and margin analysis",
          "Working capital, net debt and debt-like items",
          "Issue list produced early, with remediation owners",
        ],
      },
      {
        label: "Phase",
        title: "Data room",
        items: [
          "Index build against a buyer's request list, not a generic one",
          "Document collection, gap list and remediation",
          "Access tiers, audit trail and disclosure control",
          "Consistency check between the room, the model and the accounts",
        ],
      },
      {
        label: "Phase",
        title: "Diligence response",
        items: [
          "Q&A management to a single log and one timetable",
          "Management presentation preparation and rehearsal",
          "Adviser coordination across legal, tax and technical",
          "Issue resolution through to signing and completion accounts",
        ],
      },
    ],
    parameters_table: [
      { parameter: "Typical duration", range: "QoE 3 – 6 weeks; full process support 3 – 9 months" },
      { parameter: "Who embeds", range: "Transaction finance partner plus a modelling lead" },
      { parameter: "Deal size", range: "USD 5m – 250m enterprise value" },
      { parameter: "Reporting cadence", range: "Weekly issue log; daily Q&A turnaround in live diligence" },
      { parameter: "Deliverables", range: "QoE report, EBITDA bridge, net debt and working capital analysis, data room, Q&A log" },
      { parameter: "Handover point", range: "Signing, or completion accounts where the mandate extends to them" },
    ],
    commercial_model:
      "A fixed fee by scope, agreed before work begins, with process support priced monthly where the deal runs long. No success fee on a diligence mandate — the analysis has to be capable of telling the client not to proceed.",
    industries: ["industrials-and-materials", "life-sciences-and-medtech", "lending-and-fintech"],
    faq: [
      {
        question: "When should sell-side quality of earnings start?",
        answer:
          "Before the process launches — ideally two to three months out. Findings discovered by a buyer become price adjustments; the same findings discovered early are housekeeping with time to fix them.",
      },
      {
        question: "Do you replace the auditor?",
        answer:
          "No. Quality of earnings is analysis prepared for a transaction, not an audit opinion, and it looks at different things: sustainability of earnings rather than compliance of statements.",
      },
      {
        question: "What makes an add-back defensible?",
        answer:
          "Evidence and consistency. A one-off cost that recurs in three consecutive years is not one-off, and a buyer's adviser will find it. We test add-backs the way the other side will before they appear in a bridge.",
      },
      {
        question: "How much of the data room work can our team do?",
        answer:
          "The collection, usually. The index, the gap list and the disclosure judgement are where processes go wrong, and those are the parts we own.",
      },
      {
        question: "Can you act on the buy side?",
        answer:
          "Yes, and not on both sides of the same transaction. Buy-side scope covers earnings quality, working capital, net debt and the commercial assumptions behind the model.",
      },
      {
        question: "What if the diligence finds something serious?",
        answer:
          "It gets written down plainly and early. The value of the exercise is the client deciding what to do with a finding on their own timetable, rather than responding to it in a call with the counterparty.",
      },
    ],
  },
  {
    slug: "embedded-operators",
    pillar: "advisory",
    name: "Embedded operators",
    h1: "Advice is cheap. Someone owning the outcome isn't.",
    h1_mark: "owning the outcome isn't.",
    answer_block:
      "An embedded operator is a senior commercial or finance professional placed inside a company to own a named outcome rather than advise on it. Zenith embeds operators in technically complex businesses — deep tech, life sciences, industrials — where the gap is execution capacity at a senior level, not analysis.",
    lede:
      "One operator, one named outcome, one timetable, inside the company's own cadence — with a handover written into the scope from the start.",
    audience: [
      {
        label: "Science-led companies",
        detail:
          "Technical founding teams that need commercial or financial ownership without hiring for it permanently.",
      },
      {
        label: "Post-raise companies",
        detail:
          "Businesses that must convert a closed round into execution before the next milestone is due.",
      },
      {
        label: "Sponsors placing capability",
        detail:
          "Investors putting senior capacity into a portfolio company for a defined period and a defined result.",
      },
      {
        label: "Companies between hires",
        detail:
          "Groups carrying a vacant senior seat where the wrong permanent hire costs more than the gap does.",
      },
    ],
    phases: [
      {
        label: "Phase",
        title: "Scope",
        items: [
          "Outcome defined as a deliverable with a date, not a workstream",
          "Success measures agreed with the board in advance",
          "Operator profile matched to the sector, not to availability",
          "Decision rights and reporting line settled before day one",
        ],
      },
      {
        label: "Phase",
        title: "Embed",
        items: [
          "Inside the team and the operating cadence, not alongside it",
          "Ownership of the workstream and its dependencies",
          "Weekly operating rhythm, monthly board visibility",
          "Escalation path agreed with the CEO",
        ],
      },
      {
        label: "Phase",
        title: "Hand over",
        items: [
          "Permanent hire specification and recruitment support",
          "Documentation, systems and relationship transfer",
          "Overlap period with the successor",
          "Structured exit on the agreed date",
        ],
      },
    ],
    parameters_table: [
      { parameter: "Typical duration", range: "3 – 12 months" },
      { parameter: "Who embeds", range: "One senior operator; commercial, finance, operations or regulatory" },
      { parameter: "Commitment", range: "2 – 5 days per week" },
      { parameter: "Reporting cadence", range: "Weekly to the CEO; monthly to the board" },
      { parameter: "Deliverables", range: "The named outcome, plus systems and documentation to sustain it" },
      { parameter: "Handover point", range: "Successor hired and overlapped, or outcome delivered and closed out" },
    ],
    commercial_model:
      "A monthly fee set by commitment level, with the handover included in scope rather than sold separately. No placement fee if the company hires the operator permanently — the engagement is meant to end.",
    industries: ["life-sciences-and-medtech", "industrials-and-materials", "infrastructure-and-energy"],
    faq: [
      {
        question: "Is this staffing or consulting?",
        answer:
          "Neither. A consultant produces a recommendation and leaves; a contractor fills a seat. An embedded operator carries a named outcome and reports inside the company's own cadence until it is delivered.",
      },
      {
        question: "Who does the operator report to?",
        answer:
          "The CEO or the board, agreed before the engagement starts. Ambiguity in the reporting line is the most reliable way to waste the first two months.",
      },
      {
        question: "What happens if the outcome turns out to be the wrong one?",
        answer:
          "It gets renegotiated in the open with the board. An operator who quietly keeps delivering an outcome that stopped mattering is worse than no operator.",
      },
      {
        question: "Can we hire the operator permanently?",
        answer:
          "Yes, and there is no placement fee. If the fit is right, that is the best available outcome for the company.",
      },
      {
        question: "How do you match an operator to a technical business?",
        answer:
          "By sector precedent. In science-led companies the commercial judgement only works if the person can hold a conversation with the technical team on its own terms.",
      },
      {
        question: "What is the minimum engagement?",
        answer:
          "Three months. Below that the operator is still learning the business on the company's money.",
      },
    ],
  },
  {
    slug: "fundraise-readiness",
    pillar: "advisory",
    name: "Fundraise readiness",
    h1: "The raise is decided before the first meeting.",
    h1_mark: "before the first meeting.",
    answer_block:
      "Fundraise readiness is the work completed before an investor process opens: the operating model, the narrative and materials, the data room and the target list. Zenith builds all four and sequences the outreach, so the raise runs to a timetable rather than to whichever investor replies first.",
    lede:
      "Model, materials, data room and target list, finished before outreach — because a process that starts unprepared is a process that gets priced for it.",
    audience: [
      {
        label: "Seed to Series B companies",
        detail:
          "Teams raising institutional equity for the first time against a metric set investors will define for them.",
      },
      {
        label: "Bootstrapped businesses",
        detail:
          "Profitable companies raising externally for the first time, where the accounts were never built to be read by an investor.",
      },
      {
        label: "Second-time raisers",
        detail:
          "Teams whose last round closed despite the process rather than because of it.",
      },
      {
        label: "Non-dilutive candidates",
        detail:
          "Companies that should be running grant, venture debt or strategic capital in parallel with the equity, not after it.",
      },
    ],
    phases: [
      {
        label: "Phase",
        title: "Foundation",
        items: [
          "Driver-based operating and cash model",
          "Metric definitions and cohort data an investor can reconcile",
          "Cap table, option pool and dilution scenarios",
          "Runway and raise sizing against the next credible milestone",
        ],
      },
      {
        label: "Phase",
        title: "Materials",
        items: [
          "Narrative and deck built around the model, not ahead of it",
          "Data room index and document collection",
          "FAQ and objection handling written in advance",
          "Reference and diligence readiness check",
        ],
      },
      {
        label: "Phase",
        title: "Process",
        items: [
          "Target investor list by thesis, stage and cheque size",
          "Outreach sequenced to create a real timetable",
          "Pipeline tracking and feedback captured weekly",
          "Term sheet comparison beyond headline valuation",
        ],
      },
    ],
    parameters_table: [
      { parameter: "Typical duration", range: "Preparation 4 – 8 weeks; process 8 – 16 weeks to term sheet" },
      { parameter: "Who embeds", range: "Fundraise readiness lead plus a modelling analyst" },
      { parameter: "Raise size", range: "USD 1m – 30m" },
      { parameter: "Reporting cadence", range: "Weekly pipeline review through the live process" },
      { parameter: "Deliverables", range: "Operating model, deck, data room, target list, FAQ, term sheet analysis" },
      { parameter: "Handover point", range: "Signed term sheet, with diligence support scoped separately" },
    ],
    commercial_model:
      "A fixed preparation fee, with an optional monthly fee to run the process. Where the mandate extends into a placement, that is documented separately and subject to local licensing.",
    industries: ["life-sciences-and-medtech", "lending-and-fintech", "asset-managers-and-funds"],
    faq: [
      {
        question: "How much runway should we have before starting?",
        answer:
          "Nine months. Below six the negotiating position is visibly weaker and the terms reflect it, regardless of how good the business is.",
      },
      {
        question: "Do you introduce investors?",
        answer:
          "We build the target list and sequence the outreach, and use relationships where they exist. The process is designed to work without depending on any single introduction.",
      },
      {
        question: "Is the deck or the model more important?",
        answer:
          "The model. The deck gets the first meeting; the model decides the second one, and an inconsistency between the two ends the process quietly.",
      },
      {
        question: "Should we run non-dilutive capital in parallel?",
        answer:
          "Usually yes. Grant, venture debt and strategic capital take longer to arrive, so starting them after the equity closes wastes the window in which they were most useful.",
      },
      {
        question: "What do investors ask for that companies never have ready?",
        answer:
          "Cohort data with stable definitions, a reconciliation from the management accounts to the model, and a clean cap table with the option pool already modelled.",
      },
      {
        question: "What if the honest answer is not to raise?",
        answer:
          "We say it. A company that raises six months too early on a metric set it cannot yet support spends the next round explaining the last one.",
      },
    ],
  },
];

export const serviceContentBySlug = (slug: string) => SERVICE_CONTENT.find((s) => s.slug === slug);
