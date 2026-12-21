// Programmatic SEO pages — "Fractional CFO for [Industry]" + "[City] Transaction Advisory".
// Rendered by src/pages/ProgrammaticPage.tsx, one route per entry.
// Every entry carries its own title, meta description, H1, sections, and FAQPage content —
// no shared boilerplate copy between pages.

export interface ProgrammaticFaq {
  q: string;
  a: string;
}

export interface ProgrammaticMetric {
  name: string;
  why: string;
}

export interface ProgrammaticTrap {
  trap: string;
  cost: string;
  fix: string;
}

export interface RelatedLink {
  label: string;
  path: string;
}

export interface ProgrammaticPageData {
  kind: "industry" | "city";
  slug: string;
  /** Route path, e.g. /cfo-for-saas or /dubai-transaction-advisory */
  path: string;
  /** Display name, e.g. "SaaS" or "Dubai" */
  name: string;
  title: string;
  metaDescription: string;
  h1: string;
  kicker: string;
  /** Answer-first opening paragraph (~100 words) */
  intro: string;
  metricsHeading: string;
  metrics: ProgrammaticMetric[];
  trapsHeading: string;
  traps: ProgrammaticTrap[];
  faqs: ProgrammaticFaq[];
  related: RelatedLink[];
}

const industryLink = (slug: string, name: string): RelatedLink => ({
  label: `Fractional CFO for ${name}`,
  path: `/cfo-for-${slug}`,
});

export const programmaticPages: ProgrammaticPageData[] = [
  /* =====================================================================
     INDUSTRY PAGES (15)
     ===================================================================== */
  {
    kind: "industry",
    slug: "saas",
    path: "/cfo-for-saas",
    name: "SaaS",
    title: "Fractional CFO for SaaS Companies | Zenith",
    metaDescription:
      "SaaS-specialist fractional CFOs and transaction advisory. Clean ARR, NDR and CAC data before investors ask. Matched in 24 hours.",
    h1: "Fractional CFO for SaaS Companies",
    kicker: "Industries · SaaS",
    intro:
      "A SaaS fractional CFO owns the financial layer investors actually price: ARR integrity, net dollar retention, CAC payback, and a three-statement model that reconciles to your billing system. Most SaaS companies need one between $1M and $20M ARR — earlier if a raise or exit sits inside 18 months. Zenith matches you with a CFO who has operated in SaaS at your stage, within 24 hours.",
    metricsHeading: "The metrics buyers and investors scrutinize",
    metrics: [
      { name: "ARR", why: "Recognized, not booked. The definition gap is the first thing diligence finds." },
      { name: "Net dollar retention", why: "Above 110% changes your multiple; the calculation method gets audited." },
      { name: "CAC payback", why: "Blended and paid-channel split — investors rebuild both." },
      { name: "Rule of 40", why: "Growth plus margin; the trade-off story must be deliberate." },
      { name: "Gross margin", why: "Hosting and support allocation done properly, not left in opex." },
      { name: "Logo vs revenue churn", why: "Conflating the two is a credibility hit that colors the rest of diligence." },
    ],
    trapsHeading: "The SaaS diligence traps",
    traps: [
      {
        trap: "ARR inconsistency — bookings counted as ARR, one-time services blended into recurring.",
        cost: "Weeks of extended diligence and a repriced round once the recurring base is restated.",
        fix: "Documented revenue definitions, reconciled monthly against the billing system.",
      },
      {
        trap: "Churn definition drift — logo and revenue churn conflated, cohort math that shifts between board decks.",
        cost: "Investors assume the worst reading and price it in.",
        fix: "Cohort tables investors can rebuild themselves from raw billing data.",
      },
      {
        trap: "Deferred revenue misstatement — annual prepays recognized upfront.",
        cost: "A balance-sheet restatement mid-process, the single fastest way to stall a term sheet.",
        fix: "A proper revenue recognition schedule driven from the billing system, not a spreadsheet.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for a SaaS company cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO — for the strategic layer that moves outcomes: the model, the board pack, and fundraise preparation. SaaS engagements price on scope: metrics cleanup and diligence prep ahead of a raise costs more upfront and less ongoing.",
      },
      {
        q: "When should a SaaS company hire a fractional CFO?",
        a: "Between $1M and $20M ARR, or the moment a raise, credit facility, or exit conversation sits within 18 months. The strongest trigger is a capital event on the horizon — ARR definitions, retention cohorts, and deferred revenue take months to clean up, not weeks.",
      },
      {
        q: "What does SaaS due diligence focus on?",
        a: "ARR quality, retention cohorts, CAC math, deferred revenue, and whether the model reconciles to the billing system. Investors rebuild your metrics from raw data — if their rebuild doesn't match your board deck, the rest of diligence gets slower and more adversarial.",
      },
      {
        q: "How fast can Zenith match a SaaS CFO?",
        a: "Within 24 hours, matched by stage and sector — a CFO who has operated inside a SaaS company at your revenue stage, not a generalist learning your metrics on your time.",
      },
    ],
    related: [
      industryLink("fintech", "Fintech"),
      industryLink("ecommerce", "E-commerce"),
      industryLink("education", "Education"),
    ],
  },
  {
    kind: "industry",
    slug: "biotech",
    path: "/cfo-for-biotech",
    name: "Biotech",
    title: "Fractional CFO for Biotech Companies | Zenith",
    metaDescription:
      "Biotech-specialist fractional CFOs and transaction advisory. Milestone rev rec, grant accounting, runway to readout. Matched in 24 hours.",
    h1: "Fractional CFO for Biotech Companies",
    kicker: "Industries · Biotech",
    intro:
      "A biotech fractional CFO manages the finance problems generalists get wrong: milestone-based revenue recognition, grant versus commercial revenue, and a burn profile that maps to clinical readouts rather than calendar quarters. Most biotech companies need one from their first institutional raise onward — and urgently when a partnering deal, licensing conversation, or Series B sits inside 18 months. Zenith matches you with a CFO who has operated in biotech at your stage, within 24 hours.",
    metricsHeading: "The numbers biotech investors scrutinize",
    metrics: [
      { name: "Burn multiple", why: "Capital consumed per unit of progress — investors benchmark it against your stage and modality." },
      { name: "Runway to data readout", why: "The only runway number that matters: does cash reach the next value inflection with margin to spare?" },
      { name: "Grant vs commercial revenue", why: "Mixing the two overstates the commercial story; diligence separates them on day one." },
      { name: "Milestone revenue schedule", why: "Licensing and partnership milestones need documented recognition logic, not deal-by-deal judgment calls." },
      { name: "Clinical spend by program", why: "Program-level burn tells investors which asset carries the valuation." },
    ],
    trapsHeading: "The biotech diligence traps",
    traps: [
      {
        trap: "Milestone revenue recognition — upfronts, milestones, and royalties recognized on inconsistent logic across deals.",
        cost: "A restated P&L mid-diligence, and a partner's BD team renegotiating from strength.",
        fix: "A written revenue recognition policy applied uniformly across every licensing and partnership contract.",
      },
      {
        trap: "Grant accounting blended into commercial revenue.",
        cost: "The commercial traction story collapses when diligence separates the two — and your credibility goes with it.",
        fix: "Separate revenue lines from the start, with grant terms and conditions indexed in the data room.",
      },
      {
        trap: "Runway math that ignores clinical timeline slippage.",
        cost: "Raising from weakness when the readout slips and cash runs short — the most expensive dilution in biotech.",
        fix: "Scenario-based runway modeling tied to trial milestones, refreshed monthly.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for a biotech company cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO. Biotech engagements are often heaviest around events — a raise, a licensing deal, a partnering process — where milestone rev rec and program-level financials need to be built or rebuilt before diligence starts.",
      },
      {
        q: "When should a biotech company hire a fractional CFO?",
        a: "From the first institutional raise onward, and urgently when a partnering, licensing, or Series B conversation sits within 18 months. Grant accounting and milestone revenue recognition take months to document properly — after a term sheet arrives is too late.",
      },
      {
        q: "What does biotech due diligence focus on?",
        a: "Burn multiple and runway to readout, program-level spend, grant versus commercial revenue separation, milestone revenue recognition across licensing deals, and whether the cap table cleanly reflects every SAFE, warrant, and option promise made along the way.",
      },
      {
        q: "How fast can Zenith match a biotech CFO?",
        a: "Within 24 hours — a CFO who has operated in biotech or life sciences at your stage. Zenith's life sciences practice focuses on companies at $2–20M ARR preparing for a raise, partnership, or exit.",
      },
    ],
    related: [
      industryLink("life-sciences", "Life Sciences"),
      industryLink("medical-devices", "Medical Devices"),
      industryLink("healthcare", "Healthcare"),
    ],
  },
  {
    kind: "industry",
    slug: "life-sciences",
    path: "/cfo-for-life-sciences",
    name: "Life Sciences",
    title: "Fractional CFO for Life Sciences Companies | Zenith",
    metaDescription:
      "Life sciences fractional CFOs and transaction advisory. Licensing revenue, grant accounting, clinical burn — diligence-ready. Matched in 24 hours.",
    h1: "Fractional CFO for Life Sciences Companies",
    kicker: "Industries · Life Sciences",
    intro:
      "A life sciences fractional CFO owns the layers generalist finance leaders miss: licensing and royalty revenue structures, grant accounting, clinical-stage burn profiles, and regulatory timelines that drive valuation. Companies at $2–20M ARR — Zenith's specialist depth — typically need one the moment a raise, licensing deal, or exit sits inside 18 months. Zenith matches you with a CFO who has operated in life sciences at your stage, within 24 hours.",
    metricsHeading: "The numbers life sciences investors scrutinize",
    metrics: [
      { name: "Licensing and royalty revenue", why: "Every stream needs documented recognition logic — upfronts, milestones, and royalties are audited separately." },
      { name: "Clinical burn profile", why: "Spend mapped to regulatory and clinical milestones, not calendar quarters." },
      { name: "Grant accounting", why: "Classification errors here are the most common life sciences diligence finding." },
      { name: "Revenue mix quality", why: "Recurring commercial revenue is priced differently from grants and one-time milestones — diligence separates them." },
      { name: "Regulatory timeline exposure", why: "Valuation hangs on timelines the finance function must model credibly." },
    ],
    trapsHeading: "The life sciences diligence traps",
    traps: [
      {
        trap: "Grant accounting misclassification — grants booked as commercial revenue or netted against R&D inconsistently.",
        cost: "A restatement that reprices the round; buyers discount everything else you've told them.",
        fix: "A documented grant accounting policy with each award's terms indexed in the data room.",
      },
      {
        trap: "Licensing revenue recognized on deal-by-deal judgment rather than a consistent policy.",
        cost: "Weeks of diligence rebuilding revenue from contracts — on the counterparty's assumptions.",
        fix: "A written rev rec policy applied uniformly across upfronts, milestones, and royalties.",
      },
      {
        trap: "Burn reporting disconnected from clinical and regulatory milestones.",
        cost: "Investors can't underwrite the runway story, so they price the uncertainty against you.",
        fix: "Program-level burn and scenario-based runway tied to milestone dates, refreshed monthly.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for a life sciences company cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO. Life sciences engagements concentrate effort where diligence concentrates: licensing rev rec, grant accounting, and milestone-mapped burn — built before an investor or acquirer starts asking.",
      },
      {
        q: "When should a life sciences company hire a fractional CFO?",
        a: "At $2–20M ARR, or the moment a raise, licensing deal, or exit conversation sits within 18 months. Life sciences diligence adds layers most advisors miss — milestone rev rec, grant accounting, clinical burn profiles — and each takes months to document properly.",
      },
      {
        q: "What does life sciences due diligence focus on?",
        a: "Grant versus commercial revenue separation, licensing and royalty recognition, program-level burn against regulatory timelines, IP assignment completeness, and cap table cleanliness. Generalist-prepared financials in this sector reliably fail on the first three.",
      },
      {
        q: "How fast can Zenith match a life sciences CFO?",
        a: "Within 24 hours. Life sciences at $2–20M ARR is Zenith's specialist depth — the bench includes operators with $200M IPO M&A experience and the former CFO of CoreWeave ($23B IPO).",
      },
    ],
    related: [
      industryLink("biotech", "Biotech"),
      industryLink("medical-devices", "Medical Devices"),
      industryLink("healthcare", "Healthcare"),
    ],
  },
  {
    kind: "industry",
    slug: "healthcare",
    path: "/cfo-for-healthcare",
    name: "Healthcare",
    title: "Fractional CFO for Healthcare Companies | Zenith",
    metaDescription:
      "Healthcare-specialist fractional CFOs and transaction advisory. Payer mix, reimbursement lag, revenue cycle — diligence-ready. Matched in 24 hours.",
    h1: "Fractional CFO for Healthcare Companies",
    kicker: "Industries · Healthcare",
    intro:
      "A healthcare fractional CFO owns the finance problems unique to the sector: payer mix analysis, reimbursement lag, revenue cycle management, and revenue that isn't real until the payer says it is. Most healthcare companies need one between $2M and $25M revenue — and immediately when a raise or acquisition conversation sits inside 18 months, because reimbursement-driven revenue timing is the first thing diligence attacks. Zenith matches you with a CFO who has operated in healthcare at your stage, within 24 hours.",
    metricsHeading: "The numbers healthcare investors scrutinize",
    metrics: [
      { name: "Payer mix", why: "Concentration in one payer or program type is priced as risk — diligence maps it immediately." },
      { name: "Reimbursement lag", why: "The gap between service delivered and cash collected drives working capital and gets modeled by every buyer." },
      { name: "Revenue cycle days", why: "Days in AR by payer is the operational health metric acquirers benchmark first." },
      { name: "Denial and write-off rates", why: "Rising denials signal revenue quality problems long before the P&L shows them." },
      { name: "Net vs gross revenue", why: "Contractual adjustments must be estimated consistently — this is where restatements happen." },
    ],
    trapsHeading: "The healthcare diligence traps",
    traps: [
      {
        trap: "Reimbursement revenue timing — revenue booked at gross charges with contractual adjustments estimated loosely.",
        cost: "A net revenue restatement that resets the valuation conversation entirely.",
        fix: "Documented net revenue methodology by payer, reconciled to actual collections quarterly.",
      },
      {
        trap: "Payer concentration buried in aggregate revenue reporting.",
        cost: "When diligence surfaces it late, investors assume you were hiding it and price accordingly.",
        fix: "Revenue by payer and program in the standard reporting pack — surfaced on your terms, with the mitigation story attached.",
      },
      {
        trap: "AR aging that hides uncollectible reimbursement claims.",
        cost: "A working capital adjustment at close that comes straight out of proceeds.",
        fix: "AR aged by payer with collection probability applied, cleaned quarterly rather than at deal time.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for a healthcare company cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO. Healthcare engagements front-load revenue cycle and payer-mix work — the net revenue methodology has to hold up before any capital conversation starts.",
      },
      {
        q: "When should a healthcare company hire a fractional CFO?",
        a: "Between $2M and $25M revenue, or the moment a raise or acquisition conversation sits within 18 months. Reimbursement revenue timing is the first thing healthcare diligence tests, and fixing it after a term sheet arrives means renegotiating from weakness.",
      },
      {
        q: "What does healthcare due diligence focus on?",
        a: "Net revenue methodology, payer mix and concentration, revenue cycle performance, AR quality, and regulatory compliance exposure. Buyers rebuild your revenue from claims data — if their number doesn't match yours, everything else slows down.",
      },
      {
        q: "How fast can Zenith match a healthcare CFO?",
        a: "Within 24 hours, matched by stage and sector — a CFO who has managed payer-driven revenue at your scale, not a generalist learning reimbursement on your time.",
      },
    ],
    related: [
      industryLink("life-sciences", "Life Sciences"),
      industryLink("medical-devices", "Medical Devices"),
      industryLink("biotech", "Biotech"),
    ],
  },
  {
    kind: "industry",
    slug: "medical-devices",
    path: "/cfo-for-medical-devices",
    name: "Medical Devices",
    title: "Fractional CFO for Medical Device Companies | Zenith",
    metaDescription:
      "Medical device fractional CFOs and transaction advisory. Regulatory milestones, inventory, distributor revenue quality. Matched in 24 hours.",
    h1: "Fractional CFO for Medical Device Companies",
    kicker: "Industries · Medical Devices",
    intro:
      "A medical device fractional CFO manages the intersection generalists struggle with: regulatory milestone timelines that drive valuation, physical inventory economics, and distributor channel revenue whose quality diligence always questions. Most device companies need one from first commercial revenue through $30M — and urgently when a raise, strategic partnership, or acquisition sits inside 18 months. Zenith matches you with a CFO who has operated in medical devices at your stage, within 24 hours.",
    metricsHeading: "The numbers device investors scrutinize",
    metrics: [
      { name: "Regulatory milestone timeline", why: "Clearance and approval dates carry the valuation — finance must model them with credible scenarios." },
      { name: "Inventory turns", why: "Slow-moving device inventory ties up cash and hides obsolescence risk buyers will find." },
      { name: "Distributor concentration", why: "Revenue through a few distributors is discounted until sell-through data proves end demand." },
      { name: "Gross margin by product line", why: "Blended margin hides which products actually carry the business." },
      { name: "ASP trend", why: "Average selling price erosion by channel signals competitive pressure before revenue does." },
    ],
    trapsHeading: "The medical device diligence traps",
    traps: [
      {
        trap: "Distributor channel revenue quality — sell-in booked as revenue with no visibility into sell-through.",
        cost: "Buyers discount channel revenue heavily when returns and stuffed inventory can't be ruled out.",
        fix: "Sell-through reporting from major distributors, plus a documented returns and rebate provision methodology.",
      },
      {
        trap: "Inventory valuation that ignores obsolescence across product generations.",
        cost: "A write-down surfaced in diligence comes off the purchase price twice — once in the number, once in trust.",
        fix: "Inventory reserves by product generation, reviewed quarterly against actual movement.",
      },
      {
        trap: "Regulatory milestone spending commingled with commercial opex.",
        cost: "Investors can't see the true cost of the next clearance, so they assume the worst case.",
        fix: "Program-level cost tracking that separates regulatory, R&D, and commercial spend.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for a medical device company cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO. Device engagements weight toward inventory, channel revenue quality, and milestone-mapped program spend — the three areas diligence tests hardest.",
      },
      {
        q: "When should a medical device company hire a fractional CFO?",
        a: "From first commercial revenue onward, and urgently when a raise, strategic partnership, or acquisition sits within 18 months. Distributor revenue quality and inventory valuation take quarters to clean up — not weeks.",
      },
      {
        q: "What does medical device due diligence focus on?",
        a: "Distributor sell-through versus sell-in, inventory valuation and obsolescence reserves, gross margin by product line, regulatory milestone cost and timeline, and quality system compliance exposure. Channel revenue is where device deals reprice.",
      },
      {
        q: "How fast can Zenith match a medical device CFO?",
        a: "Within 24 hours — a CFO who has run finance in a device or life sciences company at your stage, backed by a bench that includes operators with $200M IPO M&A experience.",
      },
    ],
    related: [
      industryLink("biotech", "Biotech"),
      industryLink("healthcare", "Healthcare"),
      industryLink("manufacturing", "Manufacturing"),
    ],
  },
  {
    kind: "industry",
    slug: "ecommerce",
    path: "/cfo-for-ecommerce",
    name: "E-commerce",
    title: "Fractional CFO for E-commerce Companies | Zenith",
    metaDescription:
      "E-commerce fractional CFOs and transaction advisory. Contribution margin, inventory, cohort LTV that survive diligence. Matched in 24 hours.",
    h1: "Fractional CFO for E-commerce Companies",
    kicker: "Industries · E-commerce",
    intro:
      "An e-commerce fractional CFO owns the unit economics investors actually underwrite: contribution margin after all variable costs, inventory turns, ROAS by channel, and cohort LTV that holds up when someone rebuilds it from order data. Most e-commerce companies need one between $3M and $30M revenue — and immediately when a raise, credit facility, or sale sits inside 18 months, because inventory and returns accounting is where diligence reprices deals. Zenith matches you with a CFO who has operated in e-commerce at your stage, within 24 hours.",
    metricsHeading: "The numbers e-commerce investors scrutinize",
    metrics: [
      { name: "Contribution margin", why: "After shipping, payment fees, returns, and fulfillment — the real number, not gross margin dressed up." },
      { name: "Inventory turns", why: "Cash conversion lives here; slow turns plus growth equals a financing problem buyers price in." },
      { name: "ROAS by channel", why: "Blended ROAS hides paid dependence — diligence splits it immediately." },
      { name: "Cohort LTV", why: "Repeat purchase behavior by cohort is the growth story; it gets rebuilt from raw order data." },
      { name: "Returns rate", why: "Under-provisioned returns overstate both revenue and margin — a classic restatement source." },
    ],
    trapsHeading: "The e-commerce diligence traps",
    traps: [
      {
        trap: "Inventory valuation and returns provisioning — landed cost incomplete, returns reserve estimated loosely.",
        cost: "A margin restatement that resets the multiple conversation on a lower base.",
        fix: "Full landed-cost inventory accounting and a returns provision reconciled to actuals monthly.",
      },
      {
        trap: "Cohort LTV built on blended averages rather than actual repeat behavior.",
        cost: "When diligence rebuilds cohorts from order data and gets a worse answer, the growth story is dead.",
        fix: "Cohort tables generated from raw transaction data that an investor can replicate exactly.",
      },
      {
        trap: "Channel profitability hidden in blended reporting — one marketplace subsidizing DTC, or vice versa.",
        cost: "Buyers price the weakest channel's economics across the whole business.",
        fix: "P&L by channel with fulfillment and marketing costs properly allocated.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for an e-commerce company cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO. E-commerce engagements weight toward unit economics and inventory accounting — the foundation every capital conversation gets built on.",
      },
      {
        q: "When should an e-commerce company hire a fractional CFO?",
        a: "Between $3M and $30M revenue, or the moment a raise, inventory credit facility, or sale conversation sits within 18 months. Landed cost, returns provisioning, and cohort data take months to rebuild properly.",
      },
      {
        q: "What does e-commerce due diligence focus on?",
        a: "Contribution margin integrity, inventory valuation, returns provisioning, cohort LTV rebuilt from order data, channel-level profitability, and paid-acquisition dependence. Inventory and returns are where e-commerce deals reprice.",
      },
      {
        q: "How fast can Zenith match an e-commerce CFO?",
        a: "Within 24 hours, matched by stage and sector — a CFO who has managed inventory-based unit economics at your scale.",
      },
    ],
    related: [
      industryLink("consumer-brands", "Consumer Brands"),
      industryLink("logistics", "Logistics"),
      industryLink("saas", "SaaS"),
    ],
  },
  {
    kind: "industry",
    slug: "fintech",
    path: "/cfo-for-fintech",
    name: "Fintech",
    title: "Fractional CFO for Fintech Companies | Zenith",
    metaDescription:
      "Fintech-specialist fractional CFOs and transaction advisory. Take rate, transaction volume, regulatory capital — diligence-ready. Matched in 24 hours.",
    h1: "Fractional CFO for Fintech Companies",
    kicker: "Industries · Fintech",
    intro:
      "A fintech fractional CFO manages what generalist finance leaders can't: take-rate economics, transaction volume quality, regulatory capital requirements, and the licensing dependencies that determine whether your business model is even durable. Most fintech companies need one between $2M and $25M revenue — and urgently when a raise or acquisition sits inside 18 months, because regulatory exposure is the first thing sector investors diligence. Zenith matches you with a CFO who has operated in fintech at your stage, within 24 hours.",
    metricsHeading: "The numbers fintech investors scrutinize",
    metrics: [
      { name: "Take rate", why: "Net revenue per transaction dollar, and whether it's compressing — the core of the model." },
      { name: "Transaction volume", why: "Growth, concentration, and quality; diligence separates organic volume from incentivized volume." },
      { name: "Regulatory capital", why: "Capital and liquidity requirements by license and geography — under-reserving is an existential finding." },
      { name: "Gross vs net revenue", why: "Interchange, processing costs, and partner splits must be presented consistently — restatements start here." },
      { name: "Loss rates", why: "For lending-adjacent models, credit and fraud losses by cohort get rebuilt by every serious investor." },
    ],
    trapsHeading: "The fintech diligence traps",
    traps: [
      {
        trap: "Regulatory licensing dependencies — operating on a partner's license or in gray zones without the exposure documented.",
        cost: "The deal-killer finding: investors walk entirely rather than price regulatory risk they can't bound.",
        fix: "A licensing and compliance map, by product and geography, maintained as a standing data room document.",
      },
      {
        trap: "Gross revenue presented where net is the real economics.",
        cost: "A revenue restatement mid-process that cuts the headline number — and the valuation anchored to it.",
        fix: "Consistent net revenue presentation with interchange and partner economics documented per contract.",
      },
      {
        trap: "Incentivized transaction volume blended with organic.",
        cost: "When diligence separates them, the growth rate investors priced disappears.",
        fix: "Volume reporting split by acquisition source, with promotion costs mapped against the cohorts they bought.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for a fintech company cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO. Fintech engagements carry extra weight on regulatory capital and revenue presentation — the two areas where sector diligence is most unforgiving.",
      },
      {
        q: "When should a fintech company hire a fractional CFO?",
        a: "Between $2M and $25M revenue, or the moment a raise or acquisition conversation sits within 18 months. Licensing exposure, net revenue presentation, and volume quality take months to document to institutional standard.",
      },
      {
        q: "What does fintech due diligence focus on?",
        a: "Regulatory licensing and capital requirements, net take-rate economics, transaction volume quality and concentration, loss rates for credit-adjacent models, and partner contract dependencies. Fintech-literate investors go straight to regulatory exposure.",
      },
      {
        q: "How fast can Zenith match a fintech CFO?",
        a: "Within 24 hours — a CFO who has operated inside a regulated fintech at your stage, not a generalist learning regulatory capital on your time.",
      },
    ],
    related: [
      industryLink("saas", "SaaS"),
      industryLink("professional-services", "Professional Services"),
      industryLink("real-estate", "Real Estate"),
    ],
  },
  {
    kind: "industry",
    slug: "logistics",
    path: "/cfo-for-logistics",
    name: "Logistics",
    title: "Fractional CFO for Logistics Companies | Zenith",
    metaDescription:
      "Logistics-specialist fractional CFOs and transaction advisory. Revenue per shipment, utilization, customer concentration. Matched in 24 hours.",
    h1: "Fractional CFO for Logistics Companies",
    kicker: "Industries · Logistics",
    intro:
      "A logistics fractional CFO owns the economics buyers of freight and fulfillment businesses actually price: revenue per shipment, asset utilization, fuel and rate exposure, and — above everything — customer concentration. Most logistics companies need one between $5M and $50M revenue, and immediately when a sale, recapitalization, or growth facility sits inside 18 months, because concentration and contract quality are where logistics deals reprice. Zenith matches you with a CFO who has operated in logistics at your stage, within 24 hours.",
    metricsHeading: "The numbers logistics investors scrutinize",
    metrics: [
      { name: "Revenue per shipment", why: "Trend and mix by lane and service type — the pricing power story lives here." },
      { name: "Asset utilization", why: "For asset-heavy models, utilization drives returns; buyers benchmark it against fleet age and capex needs." },
      { name: "Fuel exposure", why: "Whether surcharge mechanisms actually pass fuel risk through, contract by contract." },
      { name: "Customer concentration", why: "The defining logistics diligence issue — top-5 customer share gets computed on day one." },
      { name: "Contract vs spot mix", why: "Contracted revenue is priced as quality; spot revenue is priced as volatility." },
    ],
    trapsHeading: "The logistics diligence traps",
    traps: [
      {
        trap: "Customer concentration — a top customer above 20–30% of revenue without contractual protection.",
        cost: "A structural discount to the multiple, or an earnout that shifts the concentration risk back onto you.",
        fix: "Concentration surfaced on your terms with contract length, switching costs, and relationship depth documented.",
      },
      {
        trap: "Fuel and rate exposure without effective pass-through.",
        cost: "Buyers model margin at the worst point of the rate cycle and price accordingly.",
        fix: "Surcharge mechanisms documented per contract, with realized recovery rates reported quarterly.",
      },
      {
        trap: "Deferred fleet capex flattering current margins.",
        cost: "A capex normalization adjustment that cuts EBITDA — and the price — late in diligence.",
        fix: "A fleet age and replacement schedule in the standard reporting pack, with normalized maintenance capex stated openly.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for a logistics company cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO. Logistics engagements weight toward contract economics, concentration analysis, and capex normalization — the levers that set the multiple in a sale.",
      },
      {
        q: "When should a logistics company hire a fractional CFO?",
        a: "Between $5M and $50M revenue, or the moment a sale, recapitalization, or growth facility sits within 18 months. Concentration mitigation and contract documentation are quarters of work, not weeks.",
      },
      {
        q: "What does logistics due diligence focus on?",
        a: "Customer concentration, contract quality and duration, revenue per shipment trends, fuel pass-through effectiveness, fleet age and normalized capex, and driver or capacity dependency. Concentration is priced into every logistics deal — the question is on whose terms.",
      },
      {
        q: "How fast can Zenith match a logistics CFO?",
        a: "Within 24 hours, matched by stage and sector — a CFO who has run finance in freight, fulfillment, or supply chain at your scale.",
      },
    ],
    related: [
      industryLink("manufacturing", "Manufacturing"),
      industryLink("ecommerce", "E-commerce"),
      industryLink("energy", "Energy"),
    ],
  },
  {
    kind: "industry",
    slug: "manufacturing",
    path: "/cfo-for-manufacturing",
    name: "Manufacturing",
    title: "Fractional CFO for Manufacturing Companies | Zenith",
    metaDescription:
      "Manufacturing fractional CFOs and transaction advisory. Margin by line, capacity utilization, WIP valuation. Matched in 24 hours.",
    h1: "Fractional CFO for Manufacturing Companies",
    kicker: "Industries · Manufacturing",
    intro:
      "A manufacturing fractional CFO owns the numbers acquirers and lenders underwrite: gross margin by product line, capacity utilization, the working capital cycle, and inventory and WIP valuation that survives a physical count. Most manufacturers need one between $5M and $50M revenue — and urgently when a sale, succession event, or expansion facility sits inside 18 months, because inventory valuation is the single most common source of manufacturing deal repricing. Zenith matches you with a CFO who has operated in manufacturing at your stage, within 24 hours.",
    metricsHeading: "The numbers manufacturing investors scrutinize",
    metrics: [
      { name: "Gross margin by line", why: "Blended margin hides which products carry the plant — buyers price line-level economics." },
      { name: "Capacity utilization", why: "The growth-without-capex story depends on it; diligence tests the claimed headroom." },
      { name: "Working capital cycle", why: "Inventory days plus receivable days minus payable days — it sets the working capital peg at close." },
      { name: "Scrap and yield rates", why: "Operational discipline shows up here before it shows up in margin." },
      { name: "Customer and SKU concentration", why: "Both get computed on day one; both are priced as risk without a documented story." },
    ],
    trapsHeading: "The manufacturing diligence traps",
    traps: [
      {
        trap: "Inventory and WIP valuation — standard costs stale, overhead absorption inconsistent, obsolete stock unreserved.",
        cost: "A physical count adjustment during diligence that cuts EBITDA and price simultaneously.",
        fix: "Annual standard cost refresh, documented absorption methodology, and obsolescence reserves reviewed quarterly.",
      },
      {
        trap: "The working capital peg negotiated from weak data.",
        cost: "Getting the peg wrong hands back a meaningful slice of the purchase price at close.",
        fix: "Twelve months of clean, monthly working capital data before going to market — the peg is won before the LOI.",
      },
      {
        trap: "Deferred maintenance capex flattering EBITDA.",
        cost: "Buyers normalize it anyway — but on their assumptions, late in the process, with leverage.",
        fix: "A maintenance capex schedule stated openly in the CIM, on your numbers.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for a manufacturing company cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO. Manufacturing engagements weight toward cost accounting and working capital discipline — the two areas that decide the price in a sale.",
      },
      {
        q: "When should a manufacturing company hire a fractional CFO?",
        a: "Between $5M and $50M revenue, or the moment a sale, succession, or expansion facility sits within 18 months. Standard costs, absorption methodology, and twelve months of clean working capital data can't be reconstructed after a term sheet arrives.",
      },
      {
        q: "What does manufacturing due diligence focus on?",
        a: "Inventory and WIP valuation, gross margin by product line, working capital normalization, capacity and capex requirements, customer concentration, and quality of earnings adjustments. The physical count and the working capital peg are where manufacturing deals move.",
      },
      {
        q: "How fast can Zenith match a manufacturing CFO?",
        a: "Within 24 hours, matched by stage and sector — a CFO who has run plant-level cost accounting and a working capital cycle at your scale.",
      },
    ],
    related: [
      industryLink("logistics", "Logistics"),
      industryLink("energy", "Energy"),
      industryLink("medical-devices", "Medical Devices"),
    ],
  },
  {
    kind: "industry",
    slug: "professional-services",
    path: "/cfo-for-professional-services",
    name: "Professional Services",
    title: "Fractional CFO for Professional Services Firms | Zenith",
    metaDescription:
      "Professional services fractional CFOs and transaction advisory. Utilization, realization, key-person risk — diligence-ready. Matched in 24 hours.",
    h1: "Fractional CFO for Professional Services Firms",
    kicker: "Industries · Professional Services",
    intro:
      "A professional services fractional CFO owns the economics buyers of people businesses actually price: utilization, realization rate, revenue per head, and the key-person dependence that discounts every services deal. Most firms need one between $3M and $30M revenue — and urgently when a sale, merger, or partner buyout sits inside 18 months, because in services diligence, the question is never just the numbers; it's whether the revenue survives the founders' exit. Zenith matches you with a CFO who has operated in professional services at your stage, within 24 hours.",
    metricsHeading: "The numbers services investors scrutinize",
    metrics: [
      { name: "Utilization", why: "Billable hours against capacity, by level — the core profitability driver buyers benchmark." },
      { name: "Realization rate", why: "What you actually collect against standard rates; erosion here signals pricing weakness." },
      { name: "Revenue per head", why: "The scalability question in one number — and whether it holds as you add people." },
      { name: "Revenue by partner/rainmaker", why: "Origination concentration is the services version of customer concentration." },
      { name: "Recurring vs project revenue", why: "Retainers and multi-year engagements are priced at a premium to one-off projects." },
    ],
    trapsHeading: "The professional services diligence traps",
    traps: [
      {
        trap: "Key-person dependence — origination and delivery concentrated in one or two founders.",
        cost: "A structural discount, a long earnout, or both; buyers pay less for revenue that might walk out the door.",
        fix: "Documented account transitions, second-chair relationships, and origination data showing revenue beyond the founders.",
      },
      {
        trap: "Work-in-progress and unbilled revenue recognized aggressively.",
        cost: "A revenue quality adjustment when diligence tests WIP against what was actually billed and collected.",
        fix: "WIP policy documented and aged, with write-off history reported honestly.",
      },
      {
        trap: "Owner compensation and personal expenses entangled in the P&L.",
        cost: "Every addback you claim late is discounted; messy normalization erodes trust in the whole earnings base.",
        fix: "A clean, documented addback schedule maintained quarterly — not assembled the week before a process.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for a professional services firm cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO. Services engagements weight toward utilization economics, WIP discipline, and earnings normalization — the groundwork that separates a premium deal from a discounted one.",
      },
      {
        q: "When should a professional services firm hire a fractional CFO?",
        a: "Between $3M and $30M revenue, or the moment a sale, merger, or partner buyout sits within 18 months. De-risking key-person dependence is measured in years, not months — the finance groundwork should start equally early.",
      },
      {
        q: "What does professional services due diligence focus on?",
        a: "Utilization and realization trends, revenue and origination concentration by partner, WIP and unbilled revenue quality, client retention history, and owner addback normalization. Above all: whether the revenue survives the founders stepping back.",
      },
      {
        q: "How fast can Zenith match a professional services CFO?",
        a: "Within 24 hours, matched by stage and sector — a CFO who has run a leverage model and partner economics at your scale.",
      },
    ],
    related: [
      industryLink("education", "Education"),
      industryLink("fintech", "Fintech"),
      industryLink("healthcare", "Healthcare"),
    ],
  },
  {
    kind: "industry",
    slug: "consumer-brands",
    path: "/cfo-for-consumer-brands",
    name: "Consumer Brands",
    title: "Fractional CFO for Consumer Brands | Zenith",
    metaDescription:
      "Consumer brand fractional CFOs and transaction advisory. Velocity, channel mix, trade spend accounting. Matched in 24 hours.",
    h1: "Fractional CFO for Consumer Brands",
    kicker: "Industries · Consumer Brands",
    intro:
      "A consumer brand fractional CFO owns the numbers strategic acquirers and growth investors underwrite: velocity by door, retail versus DTC channel mix, and trade spend accounting — the single most common source of consumer deal restatements. Most brands need one between $5M and $50M revenue, and immediately when a raise or strategic sale sits inside 18 months, because trade spend and deduction accounting takes quarters to clean up. Zenith matches you with a CFO who has operated in consumer at your stage, within 24 hours.",
    metricsHeading: "The numbers consumer investors scrutinize",
    metrics: [
      { name: "Velocity", why: "Units per door per week — the number strategics price distribution-independent demand on." },
      { name: "Retail vs DTC mix", why: "Each channel carries different margin, working capital, and risk; blended reporting hides all three." },
      { name: "Trade spend", why: "Promotions, slotting, and deductions netted against revenue consistently — or restated in diligence." },
      { name: "Contribution margin by channel", why: "DTC after full acquisition and fulfillment cost, retail after full trade cost." },
      { name: "Repeat rate", why: "For DTC, cohort repeat behavior separates a brand from a paid-acquisition arbitrage." },
    ],
    trapsHeading: "The consumer brand diligence traps",
    traps: [
      {
        trap: "Trade spend accounting — promotions and retailer deductions booked as marketing expense instead of netted against revenue.",
        cost: "A gross-to-net restatement that cuts revenue and margin at once — and the valuation anchored to both.",
        fix: "A documented gross-to-net waterfall by retailer, reconciled to deduction actuals monthly.",
      },
      {
        trap: "Velocity claims built on load-in, not consumption.",
        cost: "Buyers who check syndicated consumption data and find sell-in ahead of sell-through walk or reprice.",
        fix: "Consumption-based reporting alongside shipments, with inventory-in-channel tracked by retailer.",
      },
      {
        trap: "DTC economics flattered by excluding fulfillment and returns from contribution margin.",
        cost: "Diligence rebuilds fully-loaded channel margins and prices the business on the worse answer.",
        fix: "Fully-loaded contribution margin by channel in the standard monthly pack.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for a consumer brand cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO. Consumer engagements weight toward gross-to-net discipline and channel-level margin — the accounting infrastructure strategic acquirers expect to find.",
      },
      {
        q: "When should a consumer brand hire a fractional CFO?",
        a: "Between $5M and $50M revenue, or the moment a raise or strategic sale sits within 18 months. Trade spend accounting and consumption-based reporting take quarters to build — after a strategic shows interest is too late.",
      },
      {
        q: "What does consumer brand due diligence focus on?",
        a: "Gross-to-net revenue integrity, trade spend and deduction accounting, velocity versus load-in, channel-level contribution margin, inventory freshness, and customer concentration by retailer. Trade spend is where consumer deals restate.",
      },
      {
        q: "How fast can Zenith match a consumer brand CFO?",
        a: "Within 24 hours, matched by stage and sector — a CFO who has managed gross-to-net and retail economics at your scale.",
      },
    ],
    related: [
      industryLink("ecommerce", "E-commerce"),
      industryLink("hospitality", "Hospitality"),
      industryLink("manufacturing", "Manufacturing"),
    ],
  },
  {
    kind: "industry",
    slug: "real-estate",
    path: "/cfo-for-real-estate",
    name: "Real Estate",
    title: "Fractional CFO for Real Estate Companies | Zenith",
    metaDescription:
      "Real estate fractional CFOs and transaction advisory. NOI, DSCR, occupancy — and clean related-party accounting. Matched in 24 hours.",
    h1: "Fractional CFO for Real Estate Companies",
    kicker: "Industries · Real Estate",
    intro:
      "A real estate fractional CFO owns the numbers lenders and equity partners underwrite: NOI integrity, repayment coverage, occupancy economics, and — the sector's defining diligence issue — related-party transactions that must be documented and priced at arm's length. Most real estate operators need one from their first institutional capital raise onward, and urgently when a refinancing, fund raise, or portfolio sale sits inside 18 months. Zenith matches you with a CFO who has operated in real estate at your stage, within 24 hours.",
    metricsHeading: "The numbers real estate investors scrutinize",
    metrics: [
      { name: "NOI", why: "The valuation base — every expense classification decision flows straight into the cap-rate math." },
      { name: "Repayment coverage", why: "DSCR by asset and at the portfolio level; covenant headroom gets stress-tested by every lender." },
      { name: "Occupancy", why: "Physical and economic occupancy diverge — diligence prices the gap." },
      { name: "Lease rollover schedule", why: "Concentrated expirations are refinancing risk; lenders model the worst year." },
      { name: "Same-asset performance", why: "Growth from acquisitions versus growth from operations — investors underwrite them differently." },
    ],
    trapsHeading: "The real estate diligence traps",
    traps: [
      {
        trap: "Related-party transactions — management fees, construction contracts, or leases with affiliated entities, undocumented or off-market.",
        cost: "Institutional capital walks, or reprices NOI with every related-party line adjusted against you.",
        fix: "Every related-party arrangement papered, benchmarked to market, and disclosed in a standing schedule.",
      },
      {
        trap: "Capital expenses classified as operating (or the reverse) to manage NOI.",
        cost: "A NOI restatement that moves valuation by the full cap-rate multiple of the adjustment.",
        fix: "A documented capex vs opex policy applied consistently and auditable by asset.",
      },
      {
        trap: "Entity structure sprawl — assets, credit, and guarantees across LLCs with no consolidated view.",
        cost: "Weeks of diligence just to establish what's owned and owed, with trust eroding the whole way.",
        fix: "Consolidated reporting with an entity map, credit schedule, and guarantee register maintained as standing documents.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for a real estate company cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO. Real estate engagements weight toward consolidated reporting, credit covenant management, and related-party documentation — the infrastructure institutional capital requires.",
      },
      {
        q: "When should a real estate company hire a fractional CFO?",
        a: "From the first institutional raise onward, or the moment a refinancing, fund raise, or portfolio sale sits within 18 months. Entity consolidation and related-party documentation are months of work that can't be compressed once a lender's diligence starts.",
      },
      {
        q: "What does real estate due diligence focus on?",
        a: "NOI integrity and expense classification, related-party transactions, DSCR and covenant compliance, lease rollover risk, entity structure and guarantees, and the gap between physical and economic occupancy. Related-party items are the first thing institutional diligence pulls.",
      },
      {
        q: "How fast can Zenith match a real estate CFO?",
        a: "Within 24 hours, matched by stage and sector — a CFO who has managed multi-entity structures and lender relationships at your scale.",
      },
    ],
    related: [
      industryLink("hospitality", "Hospitality"),
      industryLink("energy", "Energy"),
      industryLink("fintech", "Fintech"),
    ],
  },
  {
    kind: "industry",
    slug: "energy",
    path: "/cfo-for-energy",
    name: "Energy",
    title: "Fractional CFO for Energy Companies | Zenith",
    metaDescription:
      "Energy-specialist fractional CFOs and transaction advisory. Offtake coverage, project IRR, PPA terms — diligence-ready. Matched in 24 hours.",
    h1: "Fractional CFO for Energy Companies",
    kicker: "Industries · Energy",
    intro:
      "An energy fractional CFO owns the numbers project financiers and infrastructure investors underwrite: offtake coverage, project-level IRR, PPA terms, and the strict separation of project and corporate financials that energy diligence demands. Most energy companies need one from their first project financing onward — and urgently when a project raise, tax equity deal, or platform sale sits inside 18 months, because commingled project and corporate books are the sector's most common diligence failure. Zenith matches you with a CFO who has operated in energy at your stage, within 24 hours.",
    metricsHeading: "The numbers energy investors scrutinize",
    metrics: [
      { name: "Offtake coverage", why: "Contracted revenue as a share of projected output — the bankability number every lender starts with." },
      { name: "Project IRR", why: "Levered and unlevered, by project, on assumptions diligence will independently rebuild." },
      { name: "PPA terms", why: "Tenor, escalators, curtailment, and counterparty credit — each clause moves the financing terms." },
      { name: "Availability and capacity factor", why: "Actual versus P50 projections; underperformance history gets priced into every future deal." },
      { name: "Development pipeline value", why: "Staged probability-weighting of the pipeline, not everything valued as if it reaches NTP." },
    ],
    trapsHeading: "The energy diligence traps",
    traps: [
      {
        trap: "Project and corporate financials commingled — development costs, project credit, and corporate overhead tangled across entities.",
        cost: "Project financiers can't ring-fence what they're underwriting, so the financing stalls or prices punitively.",
        fix: "Clean project-level books from day one, with documented allocation of shared costs.",
      },
      {
        trap: "Development spend capitalized on projects that have quietly died.",
        cost: "A write-off surfaced in diligence that hits both the balance sheet and management credibility.",
        fix: "A staged pipeline policy — capitalization criteria by milestone, dead projects written off quarterly.",
      },
      {
        trap: "PPA and offtake assumptions in the model that don't match the signed contracts.",
        cost: "When diligence reads the actual contracts, the model gets rebuilt on their assumptions, not yours.",
        fix: "A contract abstract library reconciled to the financial model, clause by clause.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for an energy company cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO. Energy engagements weight toward project finance readiness — entity separation, contract-reconciled models, and lender reporting infrastructure.",
      },
      {
        q: "When should an energy company hire a fractional CFO?",
        a: "From the first project financing onward, or the moment a project raise, tax equity deal, or platform sale sits within 18 months. Separating project and corporate books retroactively is months of forensic work — build it clean from the start.",
      },
      {
        q: "What does energy due diligence focus on?",
        a: "Project-level financial separation, offtake and PPA contract terms against model assumptions, IRR rebuild, development pipeline valuation discipline, and counterparty credit exposure. Commingled books are the finding that stalls energy financings.",
      },
      {
        q: "How fast can Zenith match an energy CFO?",
        a: "Within 24 hours, matched by stage and sector — a CFO who has run project-level finance and lender relationships at your scale.",
      },
    ],
    related: [
      industryLink("manufacturing", "Manufacturing"),
      industryLink("real-estate", "Real Estate"),
      industryLink("logistics", "Logistics"),
    ],
  },
  {
    kind: "industry",
    slug: "hospitality",
    path: "/cfo-for-hospitality",
    name: "Hospitality",
    title: "Fractional CFO for Hospitality Companies | Zenith",
    metaDescription:
      "Hospitality fractional CFOs and transaction advisory. RevPAR, labor ratios, seasonality-adjusted margins. Matched in 24 hours.",
    h1: "Fractional CFO for Hospitality Companies",
    kicker: "Industries · Hospitality",
    intro:
      "A hospitality fractional CFO owns the numbers hotel and restaurant investors underwrite: RevPAR, labor ratios, seasonality-adjusted margins, and the cash handling and revenue completeness controls that diligence tests before anything else. Most hospitality operators need one between $5M and $50M revenue — and urgently when a sale, refinancing, or expansion raise sits inside 18 months, because revenue completeness questions in a cash-heavy business poison every other number. Zenith matches you with a CFO who has operated in hospitality at your stage, within 24 hours.",
    metricsHeading: "The numbers hospitality investors scrutinize",
    metrics: [
      { name: "RevPAR", why: "Rate and occupancy decomposed — buyers benchmark both against the comp set, not just the blend." },
      { name: "Labor ratio", why: "Labor as a share of revenue, by department; the margin story lives or dies here." },
      { name: "Seasonality-adjusted margins", why: "Trailing-twelve-month views that normalize the cycle — a strong quarter annualized convinces no one." },
      { name: "Same-store performance", why: "Growth from new units versus existing operations gets underwritten separately." },
      { name: "Flow-through", why: "How much of each incremental revenue dollar reaches profit — the operational discipline metric." },
    ],
    trapsHeading: "The hospitality diligence traps",
    traps: [
      {
        trap: "Cash handling and revenue completeness — cash revenue with weak controls, comps and voids loosely tracked.",
        cost: "If diligence can't verify revenue completeness, they discount reported revenue — and everything priced off it.",
        fix: "POS-to-bank reconciliation performed monthly, with comp and void reporting by manager.",
      },
      {
        trap: "Margins presented at seasonal peak rather than normalized.",
        cost: "Buyers normalize anyway, and the gap between your story and their math costs credibility plus price.",
        fix: "Trailing-twelve-month reporting as the standard view, with seasonality stated openly.",
      },
      {
        trap: "Deferred property capex and franchise-required improvements left out of the story.",
        cost: "A PIP or capex schedule surfaced late in diligence comes directly off the price.",
        fix: "A property condition and required-capex schedule maintained as a standing document.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for a hospitality company cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO. Hospitality engagements weight toward revenue controls, labor analytics, and normalized reporting — the infrastructure that makes a cash-heavy business underwritable.",
      },
      {
        q: "When should a hospitality company hire a fractional CFO?",
        a: "Between $5M and $50M revenue, or the moment a sale, refinancing, or expansion raise sits within 18 months. Revenue completeness controls need a track record — a control implemented last month proves nothing in diligence.",
      },
      {
        q: "What does hospitality due diligence focus on?",
        a: "Revenue completeness and cash controls, RevPAR decomposition against the comp set, labor ratios by department, seasonality-normalized margins, lease and franchise terms, and deferred capex. In cash-heavy operations, controls are tested before economics.",
      },
      {
        q: "How fast can Zenith match a hospitality CFO?",
        a: "Within 24 hours, matched by stage and sector — a CFO who has run multi-unit hospitality finance at your scale.",
      },
    ],
    related: [
      industryLink("consumer-brands", "Consumer Brands"),
      industryLink("real-estate", "Real Estate"),
      industryLink("education", "Education"),
    ],
  },
  {
    kind: "industry",
    slug: "education",
    path: "/cfo-for-education",
    name: "Education",
    title: "Fractional CFO for Education Companies | Zenith",
    metaDescription:
      "Education-specialist fractional CFOs and transaction advisory. Enrollment cohorts, student LTV, deferred revenue. Matched in 24 hours.",
    h1: "Fractional CFO for Education Companies",
    kicker: "Industries · Education",
    intro:
      "An education fractional CFO owns the numbers investors in schools, ed-tech, and training businesses underwrite: enrollment cohort dynamics, LTV per student, and deferred revenue recognition — the sector's most common diligence finding. Most education companies need one between $2M and $25M revenue, and immediately when a raise or sale sits inside 18 months, because tuition collected upfront and recognized wrongly is a restatement waiting for the worst possible moment. Zenith matches you with a CFO who has operated in education at your stage, within 24 hours.",
    metricsHeading: "The numbers education investors scrutinize",
    metrics: [
      { name: "Enrollment cohorts", why: "Intake, persistence, and completion by cohort — the growth story diligence rebuilds from registration data." },
      { name: "LTV per student", why: "Tuition net of discounts and aid, across the full enrollment life — not sticker price." },
      { name: "Deferred revenue", why: "Tuition and fees collected upfront must be recognized over delivery; this is where education deals restate." },
      { name: "Discount rate", why: "Scholarships and incentives netted against revenue consistently — rising discounts signal demand weakness." },
      { name: "Cost per acquired student", why: "Marketing efficiency by channel, benchmarked against LTV by the same cohort logic." },
    ],
    trapsHeading: "The education diligence traps",
    traps: [
      {
        trap: "Deferred revenue recognition — annual or multi-term tuition recognized at collection rather than over delivery.",
        cost: "A revenue restatement that cuts the growth rate and the valuation built on it, mid-process.",
        fix: "A rev rec schedule driven by enrollment terms, reconciled to the student information system monthly.",
      },
      {
        trap: "Enrollment growth reported without cohort persistence behind it.",
        cost: "When diligence finds intake growth masking attrition, the quality of the whole growth story collapses.",
        fix: "Cohort tables from registration data showing intake, persistence, and completion separately.",
      },
      {
        trap: "Refund and withdrawal liabilities under-provisioned.",
        cost: "A liability adjustment at close, plus questions about what else was optimistic.",
        fix: "A refund provision based on actual withdrawal history, reviewed each term.",
      },
    ],
    faqs: [
      {
        q: "How much does a fractional CFO for an education company cost?",
        a: "Typically 20–40% of a $250K–$450K full-time CFO. Education engagements weight toward rev rec discipline and cohort analytics — the infrastructure that makes enrollment-driven revenue underwritable.",
      },
      {
        q: "When should an education company hire a fractional CFO?",
        a: "Between $2M and $25M revenue, or the moment a raise or sale sits within 18 months. Deferred revenue schedules and cohort reporting take at least two enrollment cycles to establish credibly.",
      },
      {
        q: "What does education due diligence focus on?",
        a: "Deferred revenue recognition, enrollment cohort persistence, net tuition after discounts, refund liabilities, regulatory and accreditation exposure, and student acquisition economics. Rev rec is the finding that reprices education deals.",
      },
      {
        q: "How fast can Zenith match an education CFO?",
        a: "Within 24 hours, matched by stage and sector — a CFO who has managed enrollment-driven revenue and deferred revenue discipline at your scale.",
      },
    ],
    related: [
      industryLink("saas", "SaaS"),
      industryLink("professional-services", "Professional Services"),
      industryLink("hospitality", "Hospitality"),
    ],
  },

  /* =====================================================================
     CITY PAGES (1 — US only; non-US city pages removed for US positioning)
     ===================================================================== */
  {
    kind: "city",
    slug: "new-york",
    path: "/new-york-transaction-advisory",
    name: "New York",
    title: "New York Transaction Advisory | Zenith",
    metaDescription:
      "Transaction advisory for New York companies — US institutional diligence standards, diligence-ready financials. Equity, credit, M&A exits.",
    h1: "Transaction Advisory in New York",
    kicker: "Locations · New York",
    intro:
      "Zenith provides transaction advisory for New York-based companies preparing for capital events — equity raises, credit facilities, and M&A exits. New York is where US institutional diligence standards are set: growth equity funds, credit funds, and strategic acquirers who run the most process-hardened diligence in the world. There is no discount for effort — the numbers either survive or they don't. We prepare founders so they survive — and match New York companies with industry-specific fractional CFOs within 24 hours.",
    metricsHeading: "What capital looks for in New York companies",
    metrics: [
      { name: "Quality of earnings readiness", why: "Institutional buyers commission a QoE on nearly every deal — your numbers should survive one before the process starts." },
      { name: "GAAP-quality reporting", why: "Management accounts that bridge cleanly to GAAP; anything less extends diligence." },
      { name: "Metric definition discipline", why: "ARR, retention, CAC — defined in writing and consistent across every deck and data room file." },
      { name: "Cap table and securities compliance", why: "Every SAFE, note, and option grant papered; securities-law gaps are deal-killers here." },
      { name: "Working capital normalization", why: "The peg gets negotiated hard in US deals — twelve months of clean monthly data is the ammunition." },
    ],
    trapsHeading: "Where New York deals slow down in diligence",
    traps: [
      {
        trap: "Numbers that have never been tested against a quality-of-earnings review.",
        cost: "The buyer's QoE becomes the negotiation baseline — every adjustment is theirs, priced their way.",
        fix: "A sell-side readiness review before the process, so surprises surface on your side of the table.",
      },
      {
        trap: "Metrics that shift definition between the deck, the model, and the data room.",
        cost: "US institutional diligence treats inconsistency as either sloppiness or spin — both get priced.",
        fix: "A metrics dictionary as a standing data room document, applied everywhere without exception.",
      },
      {
        trap: "A working capital position managed for optics in the months before the deal.",
        cost: "Experienced buyers detect it, normalize against you, and trust less from then on.",
        fix: "Run working capital normally and negotiate the peg from twelve months of honest data.",
      },
    ],
    faqs: [
      {
        q: "What does transaction advisory cover for New York-based companies?",
        a: "Preparing for and executing capital events — equity raises, credit facilities, and M&A exits. For New York companies that means building to the most demanding standard in the market: QoE-ready financials, GAAP-bridged reporting, documented metrics, and a data room assembled before the first investor call.",
      },
      {
        q: "When should a New York company engage a transaction advisor?",
        a: "Twelve to eighteen months before the intended event. US institutional processes move fast once they start — the preparation window is where terms are actually won, because nothing gets fixed quietly once a QoE is underway.",
      },
      {
        q: "What do investors look for in diligence on New York companies?",
        a: "Earnings quality that survives a QoE, GAAP-bridged management accounts, consistent metric definitions, a fully papered cap table, securities compliance, and clean working capital history. US institutional diligence is standardized and unforgiving — preparation is the only variable you control.",
      },
      {
        q: "Does Zenith work with companies headquartered in New York?",
        a: "Yes. Zenith advises growth-stage companies in New York and across the US preparing for institutional capital events, and matches them with industry-specific fractional CFOs within 24 hours.",
      },
    ],
    related: [
      { label: "Our Services", path: "/services" },
      { label: "Transaction Advisory", path: "/transaction-advisory" },
      industryLink("saas", "SaaS"),
      industryLink("healthcare", "Healthcare"),
    ],
  },
];

export const programmaticPaths = programmaticPages.map((p) => p.path);
