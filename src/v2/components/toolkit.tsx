/**
 * Shared kit for the Zenith tool pages (src/v2/pages/tools/*.tsx).
 *
 * Every tool page is open: the full result shows on screen, downloads are free.
 * An optional "send me this" form posts the answers and result to the team via
 * FormSubmit (sendLead); if that fails it falls back to a prefilled mailto.
 * A tool page is routed and added to the sitemap automatically: drop a file in
 * src/v2/pages/tools/ that exports TOOL_PATH and a default component.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { V2Page } from "@/v2/components/pagekit";
import { sendLead } from "@/lib/sendContact";
import { insights } from "@/content";
import "@/v2/styles/tools.css";

export type ToolFaq = { question: string; answer: string };

export const WHATSAPP = "https://wa.me/971508874608";
const MAIL_TO = "lavine@zenith-grp.co";
const MAIL_CC = "shreyas@zenith-grp.co";

export const usd = (n: number) =>
  `US$${Math.round(n).toLocaleString("en-US")}`;

/** Compact money: US$1.2M, US$850K. */
export const usdShort = (n: number) => {
  const a = Math.abs(n);
  if (a >= 1e9) return `US$${(n / 1e9).toFixed(a >= 1e10 ? 0 : 1)}B`;
  if (a >= 1e6) return `US$${(n / 1e6).toFixed(a >= 1e7 ? 0 : 1)}M`;
  if (a >= 1e3) return `US$${Math.round(n / 1e3)}K`;
  return `US$${Math.round(n)}`;
};

export function mailtoHref(toolName: string, body?: string) {
  const subject = `${encodeURIComponent(toolName)}%20via%20zenithglobal.io`;
  const b = body ? `&body=${encodeURIComponent(body.slice(0, 1600))}` : "";
  return `mailto:${MAIL_TO}?cc=${MAIL_CC}&subject=${subject}${b}`;
}

export function whatsappHref(text?: string) {
  return text ? `${WHATSAPP}?text=${encodeURIComponent(text.slice(0, 600))}` : WHATSAPP;
}

/* ---------------- registry: names, services, related tools ---------------- */

export type ToolInfo = { path: string; file: string; name: string; line: string; service: { path: string; label: string }; related: string[] };

/** Tools held back by the release schedule (src/content/release-schedule.json); set at build time by scripts/release.mjs. */
declare const __HELD_TOOLS__: string[] | undefined;
const HELD_TOOLS = new Set<string>(typeof __HELD_TOOLS__ !== "undefined" ? __HELD_TOOLS__ : []);

/** One source of truth for cross-links. Every tool links to its Zenith service and two related tools. */
export const TOOLS: ToolInfo[] = ([
  { path: "/credit-readiness-score", file: "CreditReadinessScore", name: "Credit Readiness Score", line: "A 0-100 read of how a lender will see your business.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/term-sheet-decoder", "/us-private-credit-map"] },
  { path: "/quality-of-earnings-precheck", file: "QoePrecheck", name: "Quality of Earnings Pre-check", line: "The findings a buyer's diligence team is likely to raise.", service: { path: "/investment-banking/transaction-advisory", label: "M&A" }, related: ["/valuation-multiples", "/13-week-cash-flow-template"] },
  { path: "/fractional-cfo-cost-calculator", file: "FractionalCfoCost", name: "Fractional CFO Cost Calculator", line: "Full-time CFO and team against a fractional engagement.", service: { path: "/office-of-the-cfo/fractional-cfo", label: "Fractional CFO" }, related: ["/13-week-cash-flow-template", "/quality-of-earnings-precheck"] },
  { path: "/13-week-cash-flow-template", file: "ThirteenWeekCashFlow", name: "13-Week Cash Flow Template", line: "Free Excel with working formulas and minimum-cash flags.", service: { path: "/office-of-the-cfo/finance-operations-and-bookkeeping", label: "Finance Operations and Bookkeeping" }, related: ["/fractional-cfo-cost-calculator", "/credit-readiness-score"] },
  { path: "/valuation-multiples", file: "ValuationMultiples", name: "Valuation Multiples", line: "SDE, EBITDA and revenue multiple ranges with an estimator.", service: { path: "/investment-banking/transaction-advisory", label: "M&A" }, related: ["/quality-of-earnings-precheck", "/credit-readiness-score"] },
  { path: "/us-private-credit-map", file: "UsPrivateCreditMap", name: "US Private Credit Map", line: "Twelve US lender types: what each funds and needs to see.", service: { path: "/investment-management/private-credit", label: "Private Credit" }, related: ["/credit-readiness-score", "/term-sheet-decoder"] },
  { path: "/nav-financing-check", file: "NavFinancingCheck", name: "NAV Financing Eligibility Check", line: "Eligibility and indicative facility size for GPs and LPs.", service: { path: "/investment-management/lp-liquidity-and-nav-financing", label: "LP Liquidity and NAV Financing" }, related: ["/us-private-credit-map", "/term-sheet-decoder"] },
  { path: "/term-sheet-decoder", file: "TermSheetDecoder", name: "Private Credit Term Sheet Decoder", line: "All-in cost and red, amber, green pushback on ten terms.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/credit-readiness-score", "/us-private-credit-map"] },
  { path: "/dscr-calculator", file: "DscrCalculator", name: "Repayment Cover Calculator", line: "Cash flow against loan repayments, and the most you could carry.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/interest-coverage-ratio-calculator", "/covenant-headroom-calculator"] },
  { path: "/interest-coverage-ratio-calculator", file: "InterestCoverCalculator", name: "Interest Cover Calculator", line: "Earnings against interest, with a synthetic rating.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/dscr-calculator", "/covenant-headroom-calculator"] },
  { path: "/covenant-headroom-calculator", file: "CovenantHeadroomCalculator", name: "Covenant Headroom Calculator", line: "How far earnings can fall before a covenant breaks.", service: { path: "/office-of-the-cfo/fractional-cfo", label: "Fractional CFO" }, related: ["/dscr-calculator", "/interest-coverage-ratio-calculator"] },
  { path: "/borrowing-base-calculator", file: "BorrowingBaseCalculator", name: "Borrowing Base Calculator", line: "What receivables and inventory let you draw.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/working-capital-calculator", "/invoice-factoring-cost-calculator"] },
  { path: "/business-loan-repayment-calculator", file: "LoanRepaymentCalculator", name: "Business Loan Repayment Calculator", line: "Payment, total interest and a full schedule.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/dscr-calculator", "/term-sheet-decoder"] },
  { path: "/working-capital-calculator", file: "WorkingCapitalCalculator", name: "Working Capital Calculator", line: "The cash your trading cycle ties up, and what growth adds.", service: { path: "/office-of-the-cfo/fractional-cfo", label: "Fractional CFO" }, related: ["/cash-conversion-cycle-calculator", "/borrowing-base-calculator"] },
  { path: "/invoice-factoring-cost-calculator", file: "InvoiceFactoringCostCalculator", name: "Invoice Factoring Cost Calculator", line: "Fees on an invoice as an annual rate.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/borrowing-base-calculator", "/working-capital-calculator"] },
  { path: "/cash-runway-calculator", file: "CashRunwayCalculator", name: "Cash Runway Calculator", line: "Months of cash left, and the date it runs out.", service: { path: "/office-of-the-cfo/fractional-cfo", label: "Fractional CFO" }, related: ["/13-week-cash-flow-template", "/break-even-calculator"] },
  { path: "/cash-conversion-cycle-calculator", file: "CashConversionCycleCalculator", name: "Cash Conversion Cycle Calculator", line: "Days from paying suppliers to collecting from customers.", service: { path: "/office-of-the-cfo/finance-operations-and-bookkeeping", label: "Finance Operations and Bookkeeping" }, related: ["/working-capital-calculator", "/13-week-cash-flow-template"] },
  { path: "/break-even-calculator", file: "BreakEvenCalculator", name: "Break-Even Calculator", line: "The sales that cover your costs, with or without a loan.", service: { path: "/office-of-the-cfo/fractional-cfo", label: "Fractional CFO" }, related: ["/cash-runway-calculator", "/dscr-calculator"] },
  { path: "/sba-loan-calculator", file: "SbaLoanCalculator", name: "SBA 7(a) Loan Calculator", line: "Payment, rate ceiling and the guaranty fee on a 7(a) loan.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/business-loan-repayment-calculator", "/dscr-calculator"] },
  { path: "/leverage-ratio-calculator", file: "LeverageRatioCalculator", name: "Leverage Ratio Calculator", line: "Net borrowings to EBITDA, against your sector and your lender.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/covenant-headroom-calculator", "/ebitda-calculator"] },
  { path: "/fixed-charge-coverage-ratio-calculator", file: "FixedChargeCoverCalculator", name: "Fixed Charge Cover Calculator", line: "Cash against interest, principal and rent.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/dscr-calculator", "/covenant-headroom-calculator"] },
  { path: "/ebitda-calculator", file: "EbitdaCalculator", name: "Adjusted EBITDA Calculator", line: "EBITDA, add-backs and how much rests on them.", service: { path: "/office-of-the-cfo/fractional-cfo", label: "Fractional CFO" }, related: ["/quality-of-earnings-precheck", "/leverage-ratio-calculator"] },
  { path: "/line-of-credit-cost-calculator", file: "CreditLineCostCalculator", name: "Credit Line Cost Calculator", line: "Yearly cost of a revolving line, unused fees included.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/borrowing-base-calculator", "/working-capital-calculator"] },
  { path: "/refinance-calculator", file: "RefinanceCalculator", name: "Business Loan Refinance Calculator", line: "Monthly saving, break-even month and net saving after fees.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/business-loan-repayment-calculator", "/term-sheet-decoder"] },
  { path: "/merchant-cash-advance-calculator", file: "MerchantCashAdvanceCalculator", name: "Merchant Cash Advance Cost Calculator", line: "A factor rate turned into days to repay and an annual rate.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/revenue-based-financing-calculator", "/invoice-factoring-cost-calculator"] },
  { path: "/revenue-based-financing-calculator", file: "RevenueBasedFinancingCalculator", name: "Revenue-Based Financing Calculator", line: "Months to repay, total cost and the annual rate.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/merchant-cash-advance-calculator", "/venture-debt-calculator"] },
  { path: "/venture-debt-calculator", file: "VentureCreditCalculator", name: "Venture Credit Calculator", line: "Loan size, payments, runway added and the cost of warrants.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/cash-runway-calculator", "/revenue-based-financing-calculator"] },
  { path: "/floating-rate-stress-test", file: "FloatingRateStressTest", name: "Floating-Rate Stress Test", line: "Interest and cover at each step up in rates.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/interest-coverage-ratio-calculator", "/covenant-headroom-calculator"] },
  { path: "/blended-interest-rate-calculator", file: "BlendedRateCalculator", name: "Blended Rate Calculator", line: "Weighted average rate across your loans, and the dearest one.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/refinance-calculator", "/business-loan-repayment-calculator"] },
  { path: "/pik-interest-calculator", file: "PikInterestCalculator", name: "PIK Interest Calculator", line: "Balance by year and what you owe at maturity.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/term-sheet-decoder", "/business-loan-repayment-calculator"] },
  { path: "/sale-leaseback-calculator", file: "SaleLeasebackCalculator", name: "Sale and Leaseback Calculator", line: "Cash released and the implied rate, against a loan.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/fixed-charge-coverage-ratio-calculator", "/refinance-calculator"] },
  { path: "/purchase-order-financing-calculator", file: "PurchaseOrderFinancingCalculator", name: "Purchase Order Financing Calculator", line: "Fees on one order, margin left and the annual rate.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/invoice-factoring-cost-calculator", "/borrowing-base-calculator"] },
  { path: "/equity-dilution-calculator", file: "EquityDilutionCalculator", name: "Equity Dilution Calculator", line: "Ownership sold and its value at exit, against a loan.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/venture-debt-calculator", "/convertible-note-calculator"] },
  { path: "/convertible-note-calculator", file: "ConvertibleNoteCalculator", name: "Convertible Note Calculator", line: "Conversion price, shares issued and ownership after the round.", service: { path: "/office-of-the-cfo/fundraise-readiness", label: "Fundraise Readiness" }, related: ["/equity-dilution-calculator", "/exit-waterfall-calculator"] },
  { path: "/lbo-calculator", file: "AcquisitionFinancingCalculator", name: "Acquisition Financing Calculator", line: "Equity needed, repayment cover and return at exit.", service: { path: "/investment-banking/transaction-advisory", label: "M&A" }, related: ["/dscr-calculator", "/seller-financing-calculator"] },
  { path: "/seller-financing-calculator", file: "SellerFinancingCalculator", name: "Seller Financing Calculator", line: "Payments, balloon and the share of the price at risk.", service: { path: "/investment-banking/transaction-advisory", label: "M&A" }, related: ["/lbo-calculator", "/valuation-multiples"] },
  { path: "/due-diligence-checklist", file: "DueDiligenceChecklist", name: "Due Diligence Data Room Checklist", line: "25 documents a buyer asks for, with a readiness score.", service: { path: "/investment-banking/transaction-advisory", label: "M&A" }, related: ["/quality-of-earnings-precheck", "/valuation-multiples"] },
  { path: "/exit-waterfall-calculator", file: "ExitWaterfallCalculator", name: "Exit Proceeds Calculator", line: "What a founder takes home after loans and preferences.", service: { path: "/investment-banking/transaction-advisory", label: "M&A" }, related: ["/valuation-multiples", "/convertible-note-calculator"] },
  { path: "/earn-out-calculator", file: "EarnOutCalculator", name: "Earn-Out Calculator", line: "What an earn-out pays in three cases, and its value today.", service: { path: "/investment-banking/transaction-advisory", label: "M&A" }, related: ["/seller-financing-calculator", "/exit-waterfall-calculator"] },
  { path: "/credit-enhancement-calculator", file: "CreditEnhancementCalculator", name: "Credit Enhancement Calculator", line: "Subordination and advance rate on a pool of loans.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/npl-portfolio-valuation-calculator", "/borrowing-base-calculator"] },
  { path: "/npl-portfolio-valuation-calculator", file: "NplValuationCalculator", name: "NPL Portfolio Valuation Calculator", line: "Price of a non-performing loan book as a share of face value.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/credit-enhancement-calculator", "/us-private-credit-map"] },
  { path: "/letter-of-credit-cost-calculator", file: "LetterOfCreditCostCalculator", name: "Letter of Credit Cost Calculator", line: "Bank fees on one cargo, per tonne and as an annual rate.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/purchase-order-financing-calculator", "/invoice-factoring-cost-calculator"] },
  { path: "/founder-secondary-sale-calculator", file: "FounderSecondaryCalculator", name: "Founder Secondary Sale Calculator", line: "Proceeds, ownership after the sale and value kept at exit.", service: { path: "/investment-banking/fund-placement", label: "Equity and Fund Placement" }, related: ["/exit-waterfall-calculator", "/equity-dilution-calculator"] },
  { path: "/management-fee-calculator", file: "ManagementFeeCalculator", name: "Management Fee Calculator", line: "A fund's fee year by year, with the step-down.", service: { path: "/investment-banking/fund-placement", label: "Equity and Fund Placement" }, related: ["/nav-financing-check", "/npv-irr-calculator"] },
  { path: "/ship-finance-calculator", file: "ShipLoanCalculator", name: "Ship Loan Calculator", line: "Payments, balloon and loan-to-value on a vessel loan.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/dscr-calculator", "/floating-rate-stress-test"] },
  { path: "/npv-irr-calculator", file: "NpvIrrCalculator", name: "NPV and IRR Calculator", line: "Net present value, internal rate of return and payback.", service: { path: "/office-of-the-cfo/fractional-cfo", label: "Fractional CFO" }, related: ["/wacc-calculator", "/free-cash-flow-calculator"] },
  { path: "/wacc-calculator", file: "WaccCalculator", name: "WACC Calculator", line: "Cost of equity and borrowing, weighted into one rate.", service: { path: "/investment-banking/valuation-services", label: "Valuation Services" }, related: ["/npv-irr-calculator", "/valuation-multiples"] },
  { path: "/free-cash-flow-calculator", file: "FreeCashFlowCalculator", name: "Free Cash Flow Calculator", line: "EBITDA to cash, before and after interest.", service: { path: "/office-of-the-cfo/fractional-cfo", label: "Fractional CFO" }, related: ["/dscr-calculator", "/ebitda-calculator"] },  { path: "/altman-z-score-calculator", file: "AltmanZScoreCalculator", name: "Altman Z-Score Calculator", line: "The private-firm Z-score against Altman's cutoffs.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/interest-coverage-ratio-calculator", "/leverage-ratio-calculator"] },
  { path: "/liquidity-ratio-calculator", file: "LiquidityRatioCalculator", name: "Current and Quick Ratio Calculator", line: "Current, quick and cash ratios, and room above a minimum.", service: { path: "/office-of-the-cfo/fractional-cfo", label: "Fractional CFO" }, related: ["/working-capital-calculator", "/cash-conversion-cycle-calculator"] },
  { path: "/roic-calculator", file: "RoicCalculator", name: "ROIC Calculator", line: "Return on invested capital against your cost of capital.", service: { path: "/investment-banking/valuation-services", label: "Valuation Services" }, related: ["/wacc-calculator", "/npv-irr-calculator"] },
  { path: "/enterprise-value-calculator", file: "EnterpriseValueCalculator", name: "Enterprise to Equity Value Calculator", line: "From a headline price to what shareholders receive.", service: { path: "/investment-banking/transaction-advisory", label: "M&A" }, related: ["/exit-waterfall-calculator", "/valuation-multiples"] },
  { path: "/lease-vs-buy-calculator", file: "LeaseVsBuyCalculator", name: "Lease or Buy Calculator", line: "After-tax cost of leasing equipment against a loan.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/sale-leaseback-calculator", "/business-loan-repayment-calculator"] },
  { path: "/sustainable-growth-rate-calculator", file: "SustainableGrowthRateCalculator", name: "Sustainable Growth Rate Calculator", line: "Growth you can fund yourself, and the gap at your target.", service: { path: "/office-of-the-cfo/fractional-cfo", label: "Fractional CFO" }, related: ["/working-capital-calculator", "/free-cash-flow-calculator"] },
  { path: "/early-payment-discount-calculator", file: "EarlyPaymentDiscountCalculator", name: "Early Payment Discount Calculator", line: "The annual rate of 2/10 net 30, against your cost of cash.", service: { path: "/office-of-the-cfo/finance-operations-and-bookkeeping", label: "Finance Operations and Bookkeeping" }, related: ["/line-of-credit-cost-calculator", "/cash-conversion-cycle-calculator"] },
  { path: "/month-end-close-checklist", file: "MonthEndCloseChecklist", name: "Month-End Close Checklist", line: "20 close steps, with the ones a lender's figures rest on.", service: { path: "/office-of-the-cfo/finance-operations-and-bookkeeping", label: "Finance Operations and Bookkeeping" }, related: ["/audit-readiness-check", "/13-week-cash-flow-template"] },
  { path: "/audit-readiness-check", file: "AuditReadinessCheck", name: "Audit Readiness Check", line: "20 records a first audit asks for, with a readiness score.", service: { path: "/office-of-the-cfo/finance-operations-and-bookkeeping", label: "Finance Operations and Bookkeeping" }, related: ["/month-end-close-checklist", "/due-diligence-checklist"] },
  { path: "/rule-of-40-calculator", file: "RuleOf40Calculator", name: "Rule of 40 Calculator", line: "Growth plus margin, and what closes the gap to 40.", service: { path: "/office-of-the-cfo/fundraise-readiness", label: "Fundraise Readiness" }, related: ["/cash-runway-calculator", "/equity-dilution-calculator"] },
  { path: "/burn-multiple-calculator", file: "BurnMultipleCalculator", name: "Burn Multiple Calculator", line: "Net burn for each new dollar of ARR.", service: { path: "/office-of-the-cfo/fundraise-readiness", label: "Fundraise Readiness" }, related: ["/cash-runway-calculator", "/rule-of-40-calculator"] },
  { path: "/ltv-cac-calculator", file: "LtvCacCalculator", name: "LTV to CAC Calculator", line: "Lifetime value, LTV to CAC and payback in months.", service: { path: "/office-of-the-cfo/fundraise-readiness", label: "Fundraise Readiness" }, related: ["/net-revenue-retention-calculator", "/burn-multiple-calculator"] },
  { path: "/net-revenue-retention-calculator", file: "NetRevenueRetentionCalculator", name: "Net Revenue Retention Calculator", line: "Net and gross retention from one group of customers.", service: { path: "/office-of-the-cfo/fundraise-readiness", label: "Fundraise Readiness" }, related: ["/ltv-cac-calculator", "/rule-of-40-calculator"] },
  { path: "/loan-to-value-calculator", file: "LoanToValueCalculator", name: "Loan-to-Value Calculator", line: "LTV, combined LTV and the largest loan at a target.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/dscr-calculator", "/leverage-ratio-calculator"] },
  { path: "/loan-pricing-calculator", file: "LoanPricingCalculator", name: "Loan Pricing Calculator", line: "Break-even rate and the rate for a target return on capital.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/net-interest-margin-calculator", "/expected-credit-loss-calculator"] },
  { path: "/net-interest-margin-calculator", file: "NetInterestMarginCalculator", name: "Net Interest Margin Calculator", line: "Margin, yield, cost of funds and spread on a loan book.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/loan-pricing-calculator", "/credit-enhancement-calculator"] },
  { path: "/expected-credit-loss-calculator", file: "ExpectedCreditLossCalculator", name: "Expected Credit Loss Calculator", line: "Expected loss by delinquency bucket and for the book.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/portfolio-at-risk-calculator", "/roll-rate-calculator"] },
  { path: "/flat-to-reducing-rate-calculator", file: "FlatToReducingRateCalculator", name: "Flat to Reducing Rate Calculator", line: "The reducing-balance rate behind a flat-rate loan.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/business-loan-repayment-calculator", "/blended-interest-rate-calculator"] },
  { path: "/portfolio-at-risk-calculator", file: "PortfolioAtRiskCalculator", name: "Portfolio at Risk Calculator", line: "PAR 30, 60 and 90, with the write-off ratio.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/roll-rate-calculator", "/expected-credit-loss-calculator"] },
  { path: "/roll-rate-calculator", file: "RollRateCalculator", name: "Roll Rate Calculator", line: "Roll rates by bucket and the balance heading past 90 days.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/portfolio-at-risk-calculator", "/npl-portfolio-valuation-calculator"] },
  { path: "/capital-adequacy-ratio-calculator", file: "CapitalAdequacyRatioCalculator", name: "Capital Adequacy Ratio Calculator", line: "Capital to risk-weighted assets, and the room to lend.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/loan-pricing-calculator", "/net-interest-margin-calculator"] },
  { path: "/weighted-average-life-calculator", file: "WeightedAverageLifeCalculator", name: "Weighted Average Life Calculator", line: "Average life of a loan or pool from its repayments.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/business-loan-repayment-calculator", "/cpr-cdr-calculator"] },
  { path: "/fund-performance-calculator", file: "FundPerformanceCalculator", name: "Fund IRR, TVPI and DPI Calculator", line: "IRR, TVPI, DPI and RVPI from yearly cash flows.", service: { path: "/investment-banking/fund-placement", label: "Equity and Fund Placement" }, related: ["/pme-calculator", "/gross-to-net-irr-calculator"] },
  { path: "/distribution-waterfall-calculator", file: "DistributionWaterfallCalculator", name: "Distribution Waterfall Calculator", line: "Proceeds to LPs and the GP at each tier.", service: { path: "/investment-banking/fund-placement", label: "Equity and Fund Placement" }, related: ["/gross-to-net-irr-calculator", "/management-fee-calculator"] },
  { path: "/gross-to-net-irr-calculator", file: "GrossToNetIrrCalculator", name: "Gross to Net IRR Calculator", line: "Net IRR and multiple after fees and carry.", service: { path: "/investment-banking/fund-placement", label: "Equity and Fund Placement" }, related: ["/distribution-waterfall-calculator", "/fund-performance-calculator"] },
  { path: "/yield-to-maturity-calculator", file: "YieldToMaturityCalculator", name: "Yield to Maturity Calculator", line: "Yield to maturity and current yield on a bond or loan.", service: { path: "/investment-management/private-credit", label: "Private Credit" }, related: ["/fund-leverage-return-calculator", "/npv-irr-calculator"] },
  { path: "/commitment-pacing-calculator", file: "CommitmentPacingCalculator", name: "Commitment Pacing Calculator", line: "Yearly commitments to reach a private markets target.", service: { path: "/investment-management/lp-liquidity-and-nav-financing", label: "LP Liquidity and NAV Financing" }, related: ["/fund-performance-calculator", "/nav-financing-check"] },
  { path: "/pme-calculator", file: "PmeCalculator", name: "Public Market Equivalent Calculator", line: "KS-PME and direct alpha against a public index.", service: { path: "/investment-banking/fund-placement", label: "Equity and Fund Placement" }, related: ["/fund-performance-calculator", "/gross-to-net-irr-calculator"] },
  { path: "/fund-leverage-return-calculator", file: "FundLeverageReturnCalculator", name: "Levered Return Calculator", line: "Net return on equity of a credit fund that borrows.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/yield-to-maturity-calculator", "/net-interest-margin-calculator"] },
  { path: "/cpr-cdr-calculator", file: "CprCdrCalculator", name: "CPR, CDR and SMM Calculator", line: "SMM, CPR and CDR from one month of pool data.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/weighted-average-life-calculator", "/roll-rate-calculator"] },
  { path: "/trade-deal-margin-calculator", file: "TradeDealMarginCalculator", name: "Trade Margin Calculator", line: "Gross and net margin per tonne on one cargo.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/letter-of-credit-cost-calculator", "/cost-of-carry-calculator"] },
  { path: "/cost-of-carry-calculator", file: "CostOfCarryCalculator", name: "Cost of Carry Calculator", line: "Storage, insurance and financing per tonne held.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/trade-deal-margin-calculator", "/borrowing-base-calculator"] },
  { path: "/fob-to-cif-calculator", file: "FobToCifCalculator", name: "FOB to CIF Calculator", line: "CIF value from FOB, freight and the insurance rate.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/letter-of-credit-cost-calculator", "/trade-deal-margin-calculator"] },
  { path: "/tce-calculator", file: "TceCalculator", name: "Time Charter Equivalent Calculator", line: "Daily earnings of a voyage after voyage costs.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/demurrage-calculator", "/ship-finance-calculator"] },
  { path: "/demurrage-calculator", file: "DemurrageCalculator", name: "Laytime and Demurrage Calculator", line: "Time on demurrage or despatch and the amount due.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/tce-calculator", "/trade-deal-margin-calculator"] },
  { path: "/ship-scrap-value-calculator", file: "ShipScrapValueCalculator", name: "Ship Scrap Value Calculator", line: "Scrap value of a vessel, gross and net of costs.", service: { path: "/investment-banking/debt-placement", label: "Credit Placement" }, related: ["/ship-finance-calculator", "/tce-calculator"] },
] as ToolInfo[]).filter((t) => !HELD_TOOLS.has(t.path));
export const toolInfo = (path: string) => TOOLS.find((t) => t.path === path);

/**
 * An inline link from one tool page to another tool. When the target is held back by the release
 * schedule (src/content/release-schedule.json) the words stay and the link goes.
 */
export function ToolLink({ to, children }: { to: string; children: ReactNode }) {
  if (HELD_TOOLS.has(to)) return <>{children}</>;
  return (
    <Link className="t-link" to={to}>
      {children}
    </Link>
  );
}
/** Tool pages that exist in this build (a dropped tool's file is simply absent). Keys only, no import. */
const PRESENT = new Set(Object.keys(import.meta.glob("../pages/tools/*.tsx")).map((k) => k.replace(/^.*\//, "").replace(/\.tsx$/, "")));
export const liveTools = () => TOOLS.filter((t) => PRESENT.has(t.file));

const SITE = "https://zenithglobal.io";
const ORG = { "@type": "Organization", name: "Zenith Group", alternateName: "Zenith", url: SITE, logo: `${SITE}/favicon.png` };

/* ---------------- page shell ---------------- */

export function ToolPage({
  path,
  title,
  description,
  eyebrow,
  h1,
  intro,
  answer,
  meta,
  schema = "WebApplication",
  howTo,
  children,
}: {
  /** TOOL_PATH of the page (drives og:image, schema url, related links). */
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  /** Answer-first intro: two sentences. Prerendered. */
  intro: string;
  /** 40-60 word direct answer to the target query, quotable by AI engines. */
  answer: string;
  meta?: string[];
  schema?: "WebApplication" | "HowTo";
  /** Steps for HowTo schema. */
  howTo?: { name: string; text: string }[];
  children: ReactNode;
}) {
  const info = toolInfo(path);
  const url = `${SITE}${path}`;
  const image = `${SITE}/og/tools${path}.png`;
  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#app`,
    name: info?.name ?? h1,
    url,
    description,
    image,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any (web browser)",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: ORG,
    publisher: ORG,
    inLanguage: "en",
  };
  const how = howTo && {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: h1,
    description,
    image,
    author: ORG,
    publisher: ORG,
    step: howTo.map((st, i) => ({ "@type": "HowToStep", position: i + 1, name: st.name, text: st.text })),
  };
  return (
    <V2Page title={title} description={description} image={image}>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(app)}</script>
        {how && <script type="application/ld+json">{JSON.stringify(how)}</script>}
      </Helmet>
      <div className="lmt">
        <section className="t-hero">
          <div className="t-wrap">
            <p className="t-label">{eyebrow}</p>
            <h1>{h1}</h1>
            <p className="t-lead">{intro}</p>
            {meta && meta.length > 0 && (
              <div className="t-hero-meta">
                {meta.map((m) => (
                  <span key={m} className="t-label">
                    {m}
                  </span>
                ))}
              </div>
            )}
            <div className="t-answer" id="answer">
              <p className="t-label">The short answer</p>
              <p>{answer}</p>
            </div>
          </div>
        </section>
        {children}
        {info && <RelatedTools info={info} />}
      </div>
    </V2Page>
  );
}

function RelatedTools({ info }: { info: ToolInfo }) {
  const live = liveTools();
  const rel = [
    ...info.related.map(toolInfo).filter((t): t is ToolInfo => Boolean(t) && live.includes(t as ToolInfo)),
    ...live.filter((t) => t.path !== info.path && !info.related.includes(t.path)),
  ].slice(0, 2);
  // The insight written for this tool (src/content/insights.json, field "tool").
  const note = insights.find((i) => i.tool?.path === info.path);
  return (
    <Block label="Related" title="Keep going.">
      <div className="t-cards">
        <Link className="t-card t-rel" to={info.service.path}>
          <p className="t-label">Zenith service</p>
          <h3>{info.service.label}</h3>
          <p className="t-mute t-small">How Zenith does this work with you.</p>
        </Link>
        {rel.map((t) => (
          <Link key={t.path} className="t-card t-rel" to={t.path}>
            <p className="t-label">Free tool</p>
            <h3>{t.name}</h3>
            <p className="t-mute t-small">{t.line}</p>
          </Link>
        ))}
        {note && (
          <Link className="t-card t-rel" to={`/insights/${note.slug}`}>
            <p className="t-label">Insight</p>
            <h3>{note.title}</h3>
            <p className="t-mute t-small">{note.outline?.[1] === "What a lender looks at" || !note.outline ? "A worked example on the same figures, and what a lender looks at." : "A worked example on the same figures, and the common mistakes."}</p>
          </Link>
        )}
      </div>
    </Block>
  );
}

/* ---------------- method, sources ---------------- */

export type Source = { label: string; url: string; year: string };

/** Plain-text method section: how it works, the formula, a worked example, the limits. Prerendered for search and AI engines. */
export function MethodBlock({
  title = "How it works",
  how,
  formula,
  example,
  limits,
  diagram,
}: {
  title?: string;
  how: ReactNode;
  formula?: ReactNode;
  example: ReactNode;
  limits: ReactNode;
  diagram?: ReactNode;
}) {
  return (
    <Block label="Method" title={title}>
      {diagram && <div className="t-diagram">{diagram}</div>}
      <div className="t-method">
        <div>
          <h3>How the tool works</h3>
          <div className="t-prose">{how}</div>
        </div>
        {formula && (
          <div>
            <h3>The formula</h3>
            <div className="t-prose t-formula">{formula}</div>
          </div>
        )}
        <div>
          <h3>A worked example</h3>
          <div className="t-prose">{example}</div>
        </div>
        <div>
          <h3>Limits of the method</h3>
          <div className="t-prose">{limits}</div>
        </div>
      </div>
    </Block>
  );
}

export function SourcesBlock({ sources, note }: { sources: Source[]; note?: string }) {
  return (
    <Block label="Sources" narrow>
      {sources.length > 0 && <ol className="t-sources">
        {sources.map((s) => (
          <li key={s.url + s.label}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>{" "}
            <span className="t-mute">({s.year})</span>
          </li>
        ))}
      </ol>}
      {note && <p className="t-fine">{note}</p>}
    </Block>
  );
}

/* ---------------- charts and diagrams (inline SVG, Inter, ink scale) ---------------- */

const SHADES = ["#161616", "#474747", "#6b6b6b", "#9a9893", "#c4c2bc"];

/** Horizontal bar chart that redraws from props. Values share one scale. Label sits above each bar so the
 *  360-wide viewBox stays readable on a 390px phone (13px text renders near 13px). */
export function BarChart({
  rows,
  format = (n: number) => String(Math.round(n)),
  title,
  max,
  marker,
}: {
  rows: { label: string; value: number; highlight?: boolean; note?: string }[];
  format?: (n: number) => string;
  title: string;
  max?: number;
  marker?: { value: number; label: string };
}) {
  const m = Math.max(max ?? 0, ...rows.map((r) => r.value), marker?.value ?? 0, 1e-9);
  const W = 360, BAR = 270, rowH = 46;
  const H = rows.length * rowH + (marker ? 26 : 6);
  const x = (v: number) => (Math.max(0, v) / m) * BAR;
  return (
    <figure className="t-chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}: ${rows.map((r) => `${r.label} ${format(r.value)}`).join("; ")}`}>
        <title>{title}</title>
        {rows.map((r, i) => {
          const y = i * rowH;
          const w = Math.max(2, x(r.value));
          return (
            <g key={r.label + i}>
              <text x="0" y={y + 15} className="t-ch-l">{r.label}</text>
              <rect x="0" y={y + 22} width={w} height="16" fill={r.highlight ? SHADES[0] : SHADES[3]} />
              {w > W - 70 ? (
                <text x={w - 6} y={y + 35} textAnchor="end" className="t-ch-v" style={{ fill: r.highlight ? "#fff" : "#161616" }}>{format(r.value)}</text>
              ) : (
                <text x={w + 6} y={y + 35} className="t-ch-v">{format(r.value)}</text>
              )}
            </g>
          );
        })}
        {marker && (
          <g>
            <line x1={x(marker.value)} x2={x(marker.value)} y1="18" y2={H - 20} stroke="#161616" strokeDasharray="3 3" />
            <text x={Math.min(Math.max(x(marker.value), 30), W - 30)} y={H - 4} textAnchor="middle" className="t-ch-l">{marker.label}</text>
          </g>
        )}
      </svg>
      <figcaption className="t-note">{title}</figcaption>
    </figure>
  );
}

/** Step diagram: boxes joined by arrows, left to right; stacks on phones via viewBox switch in CSS. */
export function FlowDiagram({
  steps,
  title,
}: {
  steps: { k: string; title: string; text: string }[];
  title: string;
}) {
  return (
    <figure className="t-flow" aria-label={title}>
      <ol>
        {steps.map((st, i) => (
          <li key={st.title}>
            <span className="t-flow-k">{st.k}</span>
            <strong>{st.title}</strong>
            <span>{st.text}</span>
            {i < steps.length - 1 && (
              <svg className="t-flow-arrow" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15M14 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.25" />
              </svg>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="t-note">{title}</figcaption>
    </figure>
  );
}

export function Block({
  label,
  title,
  lead,
  tone,
  id,
  narrow,
  children,
}: {
  label?: string;
  title?: ReactNode;
  lead?: ReactNode;
  tone?: "panel" | "dark";
  id?: string;
  narrow?: boolean;
  children?: ReactNode;
}) {
  return (
    <section id={id} className={`t-block${tone ? ` ${tone}` : ""}`}>
      <div className={`t-wrap${narrow ? " t-narrow" : ""}`}>
        {(label || title || lead) && (
          <div className="t-head">
            {label && <p className="t-label">{label}</p>}
            {title && <h2>{title}</h2>}
            {lead && <p className="t-lead">{lead}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/* ---------------- questions ---------------- */

export type Option = { label: string };
export type Question = { id: string; text: string; help?: string; options: Option[] };

export function QuestionList({
  questions,
  answers,
  onAnswer,
  onExample,
  onReset,
  inline,
}: {
  /** Short options (Yes / Partly / No) side by side instead of stacked. */
  inline?: boolean;
  questions: Question[];
  answers: Record<string, number>;
  onAnswer: (id: string, index: number) => void;
  onExample?: () => void;
  onReset?: () => void;
}) {
  const done = questions.filter((q) => answers[q.id] !== undefined).length;
  return (
    <div>
      <div className="t-progress t-noprint" aria-live="polite">
        <span className="t-label">
          {done} / {questions.length} answered
        </span>
        <span className="t-bar">
          <span style={{ width: `${(done / questions.length) * 100}%` }} />
        </span>
        {onExample && done === 0 && (
          <button
            type="button"
            className="t-chip"
            onClick={() => {
              onExample();
              scrollToResult();
            }}
          >
            See an example
          </button>
        )}
        {onReset && done > 0 && (
          <button type="button" className="t-chip" onClick={onReset}>
            Reset
          </button>
        )}
      </div>
      <div style={{ marginTop: 24 }}>
        {questions.map((q, qi) => (
          <div key={q.id} className="t-q">
            <div className="t-q-head">
              <span className="t-label">{String(qi + 1).padStart(2, "0")}</span>
              <h3 id={`q-${q.id}`}>{q.text}</h3>
              {q.help && <p className="t-q-help">{q.help}</p>}
            </div>
            <div className={`t-opts${inline ? " t-opts-inline" : ""}`} role="group" aria-labelledby={`q-${q.id}`}>
              {q.options.map((o, oi) => (
                <button
                  key={o.label}
                  type="button"
                  className="t-opt"
                  aria-pressed={answers[q.id] === oi}
                  onClick={() => onAnswer(q.id, oi)}
                >
                  <span>{o.label}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Scroll to the result block once it has rendered. */
export function scrollToResult() {
  if (typeof window === "undefined") return;
  window.setTimeout(() => document.getElementById("result")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
}

/** Prefill an example on "?example" (used for previews and the "see an example" button). */
export function useExample(apply: () => void) {
  const ran = useRef(false);
  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    if (new URLSearchParams(window.location.search).has("example")) apply();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** "Question: answer" lines for the send form, mailto and WhatsApp. */
export function answerLines(questions: Question[], answers: Record<string, number>) {
  return questions
    .filter((q) => answers[q.id] !== undefined)
    .map((q) => `${q.text} ${q.options[answers[q.id]].label}`)
    .join("\n");
}

/* ---------------- fields ---------------- */

export function NumField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  note,
  step = 1,
  min = 0,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  prefix?: string;
  suffix?: string;
  note?: string;
  step?: number;
  min?: number;
}) {
  return (
    <label className="t-field">
      <span className="t-label">{label}</span>
      <span className="t-input-row">
        {prefix && <span>{prefix}</span>}
        <input
          className="t-input"
          type="number"
          inputMode="decimal"
          min={min}
          step={step}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => { const n = e.target.value === "" ? 0 : Number(e.target.value); onChange(Number.isFinite(n) ? Math.max(min ?? 0, n) : 0); }}
        />
        {suffix && <span className="suf">{suffix}</span>}
      </span>
      {note && <span className="t-note">{note}</span>}
    </label>
  );
}

export function Chips<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label?: string;
  value: T;
  options: { value: NoInfer<T>; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div style={{ display: "grid", gap: 10 }}>
      {label && <span className="t-label">{label}</span>}
      <div className="t-chips" role="group" aria-label={label}>
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            className="t-chip"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- send panel ---------------- */

/**
 * Optional: name, email, company. Posts the tool slug, answers and result via
 * FormSubmit; on error opens a prefilled mailto instead. WhatsApp is the second
 * button. Nothing on the page is gated behind it.
 */
export function SendPanel({
  slug,
  toolName,
  answers,
  result,
  title = "Send me this / talk to Zenith",
  body = "Optional. Leave your details and a Zenith partner will reply with a view on your result. Nothing above is gated.",
}: {
  slug: string;
  toolName: string;
  answers: string;
  result: string;
  title?: string;
  body?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [emailError, setEmailError] = useState(false);

  const mailBody = `${result}\n\n${answers}`.trim();
  const mail = mailtoHref(toolName, mailBody);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const em = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) {
      setEmailError(true);
      return;
    }
    setEmailError(false);
    setState("sending");
    try {
      await sendLead(slug, em, { name: name.trim(), company: company.trim(), answers, result });
      setState("sent");
    } catch {
      setState("error");
      if (typeof window !== "undefined") window.location.href = mail;
    }
  };

  return (
    <div className="t-send t-noprint">
      <p className="t-label">{toolName}</p>
      <h2 style={{ marginTop: 12, fontSize: "clamp(24px, 3.2vw, 32px)" }}>{title}</h2>
      <p className="t-mute" style={{ marginTop: 12 }}>
        {body}
      </p>
      {state === "sent" ? (
        <div style={{ marginTop: 24 }} aria-live="polite">
          <p>
            <strong>Sent.</strong> A Zenith partner will reply from a zenith-grp.co address, usually within one
            business day.
          </p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate style={{ marginTop: 24, display: "grid", gap: 14 }}>
          <div className="t-fields">
            <label className="t-field">
              <span className="t-label">Name</span>
              <input className="t-input t-input-plain" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="t-field">
              <span className="t-label">Work email</span>
              <input
                className="t-input t-input-plain"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={emailError}
              />
            </label>
            <label className="t-field">
              <span className="t-label">Company</span>
              <input className="t-input t-input-plain" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
            </label>
          </div>
          {emailError && <p className="t-small">Please enter a valid email address.</p>}
          {state === "error" && (
            <p className="t-small">
              The form did not go through. Your email app should open with the result filled in; if not,{" "}
              <a href={mail}>email us here</a>.
            </p>
          )}
          <div className="t-btns" style={{ marginTop: 6 }}>
            <button className="t-btn" type="submit" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Send me this →"}
            </button>
            <a className="t-btn ghost" href={whatsappHref(`${toolName}: ${result.split("\n")[0]}`)} target="_blank" rel="noopener noreferrer">
              WhatsApp Zenith
            </a>
          </div>
          <p className="t-note" style={{ marginTop: 4 }}>
            Your answers and result go to the Zenith partners only. No mailing list.
          </p>
        </form>
      )}
    </div>
  );
}

/* ---------------- how Zenith helps ---------------- */

export function HowZenithHelps({
  title = "How Zenith helps",
  children,
  to,
  linkLabel,
}: {
  title?: string;
  children: ReactNode;
  to: string;
  linkLabel: string;
}) {
  return (
    <Block tone="panel" label="How Zenith helps" title={title}>
      <div style={{ display: "grid", gap: 18, maxWidth: "64ch" }}>{children}</div>
      <p style={{ marginTop: 28 }}>
        <Link className="t-link" to={to}>
          {linkLabel} →
        </Link>
      </p>
    </Block>
  );
}

/* ---------------- FAQ ---------------- */

export function FaqBlock({ faq, title = "Questions" }: { faq: ToolFaq[]; title?: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <Block label="FAQ" title={title} narrow>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(data)}</script>
      </Helmet>
      <div className="t-faq">
        {faq.map((f) => (
          <details key={f.question}>
            <summary>
              <h3>{f.question}</h3>
              <span className="t-plus" aria-hidden>
                +
              </span>
            </summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </Block>
  );
}

/* ---------------- closing CTA ---------------- */

export function ToolCTA({
  title,
  body,
  toolName,
  bookUrl,
  slug,
}: {
  title: string;
  body: string;
  toolName: string;
  /** Tool slug: the booking button then fires booking_click through the tag manager. */
  slug?: string;
  /** When set, the main button is "Book a call" to this calendar link instead of the contact page. */
  bookUrl?: string;
}) {
  return (
    <Block tone="dark">
      <div className="t-split" style={{ alignItems: "end" }}>
        <h2>{title}</h2>
        <div>
          <p className="t-lead">{body}</p>
          <div className="t-btns" style={{ marginTop: 28 }}>
            {bookUrl ? (
              <a className="t-btn" href={bookUrl} target="_blank" rel="noopener noreferrer" data-event={slug ? "booking_click" : undefined} data-tool={slug} onClick={slug ? () => track("booking_click", slug) : undefined}>
                Book a call →
              </a>
            ) : (
              <Link className="t-btn" to="/contact">
                Contact Zenith →
              </Link>
            )}
            <a className="t-btn ghost" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
          <p className="t-note" style={{ marginTop: 18, color: "#b9b7b1" }}>
            Or email <a href={mailtoHref(toolName)}>lavine@zenith-grp.co</a>
          </p>
        </div>
      </div>
    </Block>
  );
}

/** Small print used at the foot of every tool. */
export function ToolFine({ children }: { children: ReactNode }) {
  return <p className="t-fine">{children}</p>;
}


/* ---------------- calculator pages (batch 1, 28 Dec 2026): events, booking step, shared blocks ---------------- */

/** Lavine's calendar (same link as the Valuation Services page, services.json cta). Calendly collects the details. */
export const BOOK_URL = "https://calendly.com/hemlani-lavine";

/** Events go through the tag manager already in index.html (dataLayer). No other script is loaded. */
export function track(event: "tool_completed" | "booking_click", tool: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  (w.dataLayer = w.dataLayer || []).push({ event, tool });
}

/** Fires tool_completed once, the first time a visitor's own inputs give a result. */
export function useCompleted(slug: string, done: boolean) {
  const fired = useRef(false);
  useEffect(() => {
    if (done && !fired.current) {
      fired.current = true;
      track("tool_completed", slug);
    }
  }, [done, slug]);
}

/** The headline figure of a result. */
export function BigFigure({ children }: { children: ReactNode }) {
  return <p className="t-num t-figure">{children}</p>;
}

/** One booking step at the end of a result block, worded for the result shown. */
export function BookStep({ slug, line }: { slug: string; line: string }) {
  return (
    <div className="t-book t-noprint">
      <p>{line}</p>
      <a
        className="t-btn"
        href={BOOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-event="booking_click"
        data-tool={slug}
        onClick={() => track("booking_click", slug)}
      >
        Book a call →
      </a>
    </div>
  );
}

export function ExampleNote({ touched }: { touched: boolean }) {
  return touched ? null : (
    <p className="t-note" style={{ marginTop: 16 }}>
      Example figures shown. Replace them with yours.
    </p>
  );
}

export function AboutCards({ what, who, notFor }: { what: string; who: string; notFor: string }) {
  return (
    <Block label="About" title="What it is and who it is for">
      <div className="t-cards">
        <div className="t-card">
          <p className="t-label">What it is</p>
          <p style={{ marginTop: 10 }}>{what}</p>
        </div>
        <div className="t-card">
          <p className="t-label">Who it is for</p>
          <p style={{ marginTop: 10 }}>{who}</p>
        </div>
        <div className="t-card">
          <p className="t-label">Who it is not for</p>
          <p style={{ marginTop: 10 }}>{notFor}</p>
        </div>
      </div>
    </Block>
  );
}

/** Result rows: a numbered list of figures with one line of explanation each. */
export function ResultRows({ rows }: { rows: { title: ReactNode; text: ReactNode }[] }) {
  return (
    <div className="t-rows" style={{ marginTop: 32 }}>
      {rows.map((r, i) => (
        <div className="t-row" key={i}>
          <span className="n">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** The fine print that closes every calculator result. */
export function IndicativeFine({ children, kind }: { children?: ReactNode; kind?: "credit" | "advice" }) {
  const lead = kind === "credit" ? "Indicative only, not an offer of credit." : kind === "advice" ? "Indicative only, not advice." : "Indicative only, not an offer of credit or advice.";
  return (
    <ToolFine>
      {lead} {children} The calculation runs in your browser; nothing you
      enter is stored or sent.
    </ToolFine>
  );
}

/** US$19.5M, US$850K, US$1,250: for calculators that take whole dollars. */
export const money = (n: number) => {
  const a = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  const trim = (x: string) => (x.includes(".") ? x.replace(/0+$/, "").replace(/\.$/, "") : x);
  if (a >= 1e9) return `${sign}US$${trim((a / 1e9).toFixed(2))}B`;
  if (a >= 1e6) return `${sign}US$${trim((a / 1e6).toFixed(a >= 1e8 ? 0 : 2))}M`;
  if (a >= 1e4) return `${sign}US$${Math.round(a / 1e3).toLocaleString("en-US")}K`;
  return `${sign}US$${Math.round(a).toLocaleString("en-US")}`;
};
export const times = (x: number) => `${x.toFixed(2)}x`;
export const pct = (x: number, d = 1) => `${x.toFixed(d)}%`;
/** US$9.40, US$1,234.50: for per-tonne and per-unit figures. */
export const usd2 = (n: number) => `${n < 0 ? "-" : ""}US$${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
/** -US$450,000: whole dollars with the sign in front, for results that can go negative. */
export const usdS = (n: number) => `${n < 0 ? "-" : ""}US$${Math.round(Math.abs(n)).toLocaleString("en-US")}`;
