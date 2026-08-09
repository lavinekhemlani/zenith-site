import type { IndustrySlug, ServiceSlug } from "./types";

/**
 * PROMPT 5 — the cross-link system.
 *
 * One string, two renders. `copy` is rendered identically on the service page
 * ("Sectors") and on the industry page ("Where Zenith fits"). Only the tile
 * heading changes by context. Never store two versions; they drift.
 *
 * Only the cells in the published matrix exist. The omissions are deliberate:
 * a service page claiming all six sectors reads worse than one claiming three.
 * Ordering is by `weight`, descending — never alphabetical.
 */
export interface CrossLink {
  service: ServiceSlug;
  industry: IndustrySlug;
  copy: string;
  weight: number;
}

export const CROSS_LINKS: CrossLink[] = [
  // ---------- Debt placement ----------
  {
    service: "debt-placement",
    industry: "lending-and-fintech",
    weight: 100,
    copy: "Warehouse and onward-lending facilities placed against a performing book. The work is the loan tape, the cohort curves and the borrowing base — the deck is the last thing a credit committee reads.",
  },
  {
    service: "debt-placement",
    industry: "real-assets-and-shipping",
    weight: 80,
    copy: "Facilities secured on assets that move or sit under lease. Advance rates follow valuation methodology and charter or occupancy cover, not the sponsor's balance sheet.",
  },
  {
    service: "debt-placement",
    industry: "industrials-and-materials",
    weight: 70,
    copy: "Corporate and asset-backed lines for producers with contracted offtake. Lenders size against the offtake counterparty and the cost curve, so both go into the pack before outreach opens.",
  },

  // ---------- Private credit ----------
  {
    service: "private-credit",
    industry: "lending-and-fintech",
    weight: 95,
    copy: "Where a bank warehouse will not clear the credit box, a fund will — at a price. We structure the instrument, test the downside case, and take it to the desks that underwrite originators.",
  },
  {
    service: "private-credit",
    industry: "infrastructure-and-energy",
    weight: 75,
    copy: "Holdco and mezzanine tranches sitting behind project debt, sized on distributions rather than project cash flow, with intercreditor terms negotiated before the senior lender is asked.",
  },
  {
    service: "private-credit",
    industry: "life-sciences-and-medtech",
    weight: 55,
    copy: "Royalty, revenue-interest and venture-debt structures for companies with approved products or contracted milestones, where equity at the current mark is the expensive option.",
  },
  {
    service: "private-credit",
    industry: "real-assets-and-shipping",
    weight: 70,
    copy: "Unitranche and second-lien against hard collateral, structured so the security package survives a leasehold, a flag change or a sale of the underlying asset.",
  },
  {
    service: "private-credit",
    industry: "asset-managers-and-funds",
    weight: 65,
    copy: "NAV, GP-commitment and subscription-line facilities for managers who need liquidity without selling into a soft market. Pricing follows the concentration profile of the book.",
  },
  {
    service: "private-credit",
    industry: "industrials-and-materials",
    weight: 60,
    copy: "Acquisition and growth debt for producers whose earnings profile is too cyclical for a bank credit box. The negotiation that matters is covenant headroom, not the covenant list.",
  },

  // ---------- Project finance ----------
  {
    service: "project-finance",
    industry: "infrastructure-and-energy",
    weight: 100,
    copy: "Limited-recourse debt sized to DSCR against contracted revenue. Most projects stall at debt sizing rather than at equity, and that is a bankability problem, not a marketing one.",
  },
  {
    service: "project-finance",
    industry: "real-assets-and-shipping",
    weight: 70,
    copy: "Asset-level facilities against charters, leases and long-term utilisation contracts, with the residual-value assumption tested before a lender tests it.",
  },
  {
    service: "project-finance",
    industry: "industrials-and-materials",
    weight: 75,
    copy: "Plant and processing facilities financed on offtake and cost-curve position, with commodity scenarios run as a matrix rather than one variable at a time.",
  },

  // ---------- Fund placement ----------
  {
    service: "fund-placement",
    industry: "infrastructure-and-energy",
    weight: 70,
    copy: "Vehicle raises for managers deploying into contracted energy and infrastructure assets, where LPs test the pipeline and the attribution before they test the strategy.",
  },
  {
    service: "fund-placement",
    industry: "real-assets-and-shipping",
    weight: 65,
    copy: "Single-asset vehicles, co-invest sleeves and top-ups into existing structures — usually a faster route to capital than a successor fund for a sub-scale manager.",
  },
  {
    service: "fund-placement",
    industry: "asset-managers-and-funds",
    weight: 100,
    copy: "First-time and successor vehicles. Two failure modes dominate: relationships without materials, and materials without relationships. The readiness work fixes the first before outreach begins.",
  },

  // ---------- Fractional CFO ----------
  {
    service: "fractional-cfo",
    industry: "lending-and-fintech",
    weight: 95,
    copy: "A facility finance function, not a statutory one: borrowing-base certificates, covenant testing before the lender tests it, and monthly reporting on the facility's schedule rather than the audit's.",
  },
  {
    service: "fractional-cfo",
    industry: "infrastructure-and-energy",
    weight: 60,
    copy: "Model ownership through development and construction, with drawdown mechanics, CP tracking and lender reporting run by someone who has closed a financing before.",
  },
  {
    service: "fractional-cfo",
    industry: "life-sciences-and-medtech",
    weight: 70,
    copy: "Runway, grant and milestone accounting, and a board pack that survives a diligence pass — for science teams where the finance function has not yet caught up with the raise.",
  },
  {
    service: "fractional-cfo",
    industry: "real-assets-and-shipping",
    weight: 50,
    copy: "Asset-level reporting, covenant monitoring and cash management across owning entities, consolidated into one view a lender can read without a call.",
  },
  {
    service: "fractional-cfo",
    industry: "industrials-and-materials",
    weight: 55,
    copy: "Costing, working-capital discipline and a driver-based model that ties volume, price and input cost together — the three things a credit committee will move against you.",
  },

  // ---------- Transaction advisory ----------
  {
    service: "transaction-advisory",
    industry: "lending-and-fintech",
    weight: 85,
    copy: "Quality of earnings on a lending book means the loan tape, the provisioning policy and the vintage curves. Buyers price what they cannot verify, so verification comes first.",
  },
  {
    service: "transaction-advisory",
    industry: "infrastructure-and-energy",
    weight: 60,
    copy: "Diligence on contracted assets: revenue contracts, availability history, O&M cost base, and the gap between the model and the as-built reality.",
  },
  {
    service: "transaction-advisory",
    industry: "life-sciences-and-medtech",
    weight: 65,
    copy: "Separating funded research from commercial earnings, defending grant and milestone recognition, and building a data room a strategic acquirer's team can work through unassisted.",
  },
  {
    service: "transaction-advisory",
    industry: "real-assets-and-shipping",
    weight: 55,
    copy: "Normalising earnings across owning entities, charters and management agreements, and reconciling asset values to the numbers in the accounts.",
  },
  {
    service: "transaction-advisory",
    industry: "asset-managers-and-funds",
    weight: 50,
    copy: "Track-record attribution, fee-income normalisation and operational due diligence readiness — the three findings that reprice a manager stake.",
  },
  {
    service: "transaction-advisory",
    industry: "industrials-and-materials",
    weight: 70,
    copy: "EBITDA bridges that hold up through a commodity cycle, add-backs a buyer will accept, and a working-capital peg negotiated on evidence rather than assertion.",
  },

  // ---------- Embedded operators ----------
  {
    service: "embedded-operators",
    industry: "infrastructure-and-energy",
    weight: 60,
    copy: "An operator inside the development team owning a financeable outcome — permits, offtake, or the bankability workstream — reporting on the project's cadence, not a consultant's.",
  },
  {
    service: "embedded-operators",
    industry: "life-sciences-and-medtech",
    weight: 100,
    copy: "Science-led companies rarely need advice; they need someone commercially accountable inside the team. The operator carries a named outcome and hands over to a permanent hire.",
  },
  {
    service: "embedded-operators",
    industry: "industrials-and-materials",
    weight: 55,
    copy: "Commercial and operational ownership through a scale-up or a post-acquisition integration, where the plan exists and the execution capacity does not.",
  },

  // ---------- Fundraise readiness ----------
  {
    service: "fundraise-readiness",
    industry: "lending-and-fintech",
    weight: 80,
    copy: "Equity and debt investors read the same cohort data. Building it once, properly, is what lets a company run both processes without contradicting itself.",
  },
  {
    service: "fundraise-readiness",
    industry: "infrastructure-and-energy",
    weight: 55,
    copy: "Development-stage raises where the model, the risk allocation map and the permitting timetable have to agree before the first investor meeting.",
  },
  {
    service: "fundraise-readiness",
    industry: "life-sciences-and-medtech",
    weight: 75,
    copy: "Translating a technical programme into a financeable plan: milestone-linked use of proceeds, dilution scenarios, and a data room that answers the second question as well as the first.",
  },
  {
    service: "fundraise-readiness",
    industry: "real-assets-and-shipping",
    weight: 45,
    copy: "Equity for acquisition programmes, where the pipeline, the financing plan and the return maths need to be one document rather than three.",
  },
  {
    service: "fundraise-readiness",
    industry: "industrials-and-materials",
    weight: 50,
    copy: "Getting credit for equity already in the ground: capex spent, plant commissioned and contracts signed, presented as de-risking rather than as sunk cost.",
  },
];

/** Ordered by weight, descending — never alphabetically. */
export function crossLinksForService(service: ServiceSlug): CrossLink[] {
  return CROSS_LINKS.filter((c) => c.service === service).sort((a, b) => b.weight - a.weight);
}

export function crossLinksForIndustry(industry: IndustrySlug): CrossLink[] {
  return CROSS_LINKS.filter((c) => c.industry === industry).sort((a, b) => b.weight - a.weight);
}

export function hasCrossLink(service: ServiceSlug, industry: IndustrySlug) {
  return CROSS_LINKS.some((c) => c.service === service && c.industry === industry);
}
