// Run: bun run scripts/tool-math-check.ts
// Checks the calculator maths (src/v2/lib/toolMath.ts) against one hand-worked example per tool.
// The hand working is in the comment above each check; the same example is the one printed on the tool's page.
import * as m from "../src/v2/lib/toolMath";

let bad = 0;
const near = (name: string, got: number, want: number, tol = 0.5) => {
  const ok = Math.abs(got - want) <= tol;
  if (!ok) bad++;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}: got ${Math.round(got * 1000) / 1000}, hand ${want}`);
};

// 1. Repayment cover. Cash flow = 2,000,000 - 300,000 - 200,000 = 1,500,000. Repayments = 400,000 + 600,000 = 1,000,000.
//    Cover = 1.5. Largest repayments at 1.25 = 1,500,000 / 1.25 = 1,200,000. Room = 200,000. Fall = 1 - 1.25/1.5 = 16.667%.
//    New loan: 200,000 / 12 = 16,666.67 a month, r = 0.0075, n = 60. 1.0075^-60 = 0.638700.
//    (1 - 0.638700) / 0.0075 = 48.1734. 16,666.67 x 48.1734 = 802,890.
const c = m.repaymentCover({ ebitda: 2000000, tax: 300000, capex: 200000, interest: 400000, principal: 600000, min: 1.25 });
near("dscr cover", c.cover, 1.5, 0.0001);
near("dscr max repayments", c.maxService, 1200000);
near("dscr room", c.room, 200000);
near("dscr fall %", c.fallPct, 16.667, 0.001);
near("dscr new loan", m.loanFromBudget(200000, 9, 5), 802890, 15);

// 2. Interest cover. 5,000,000 / 1,250,000 = 4.00. EBIT = 4,000,000; 4,000,000 / 1,250,000 = 3.20 -> band 3 to 4.25 = A3/A-, 0.89%.
//    Smaller-firm table: 3.20 sits in the 3 to 3.5 band = Ba2/BB, 1.84%.
//    EBITDA at 3.0x = 3,750,000 -> fall 25%. Interest at 3.0x = 1,666,667 -> extra 416,667 -> / 15,000,000 = 2.778 points.
const ic = m.interestCover({ ebitda: 5000000, da: 1000000, interest: 1250000, borrowings: 15000000, min: 3 });
near("interest cover ebitda", ic.onEbitda, 4, 0.0001);
near("interest cover ebit", ic.onEbit, 3.2, 0.0001);
near("interest fall %", ic.fallPct, 25, 0.001);
near("interest extra", ic.extraInterest, 416667, 1);
near("interest rate points", ic.ratePoints, 2.778, 0.001);
const rl = m.syntheticRating(ic.onEbit, m.SYNTHETIC_RATINGS_LARGE);
const rs = m.syntheticRating(ic.onEbit, m.SYNTHETIC_RATINGS_SMALL);
if (rl[1] !== "A3/A-" || rl[2] !== 0.89) { bad++; console.log("FAIL large-firm rating", rl); } else console.log("ok   large-firm rating A3/A- 0.89%");
if (rs[1] !== "Ba2/BB" || rs[2] !== 1.84) { bad++; console.log("FAIL smaller-firm rating", rs); } else console.log("ok   smaller-firm rating Ba2/BB 1.84%");

// 3. Covenant headroom. Leverage 35/10 = 3.5 vs 4.5: breach at 35/4.5 = 7,777,778 -> 22.222%.
//    Interest cover 10/3.2 = 3.125 vs 2.5: breach at 3.2 x 2.5 = 8,000,000 -> 20%.
//    Repayment cover 10/5 = 2.0 vs 1.2: breach at 5 x 1.2 = 6,000,000 -> 40%. First: interest cover. Room: 4.5 x 10 - 35 = 10,000,000.
const h = m.covenantHeadroom({ ebitda: 10e6, netBorrowings: 35e6, interest: 3.2e6, principal: 1.8e6, maxLeverage: 4.5, minInterestCover: 2.5, minRepaymentCover: 1.2 });
near("covenant leverage headroom", h.tests[0].headroomPct, 22.222, 0.001);
near("covenant interest headroom", h.tests[1].headroomPct, 20, 0.001);
near("covenant repayment headroom", h.tests[2].headroomPct, 40, 0.001);
near("covenant borrow room", h.borrowRoom, 10e6);
if (h.first?.id !== "interest") { bad++; console.log("FAIL first", h.first); } else console.log("ok   first to break: interest cover");

// 4. Borrowing base. Eligible receivables 4,000,000 - 600,000 = 3,400,000 x 85% = 2,890,000.
//    Eligible inventory 3,000,000 - 500,000 = 2,500,000 x 50% = 1,250,000. Less 150,000 = 3,990,000.
//    3,990,000 / 7,000,000 = 57.0%. Limit 5,000,000 not binding. Less 2,500,000 drawn = 1,490,000.
const b = m.borrowingBase({ receivables: 4e6, ineligibleReceivables: 6e5, receivablesRate: 85, inventory: 3e6, ineligibleInventory: 5e5, inventoryRate: 50, reserves: 150000, limit: 5e6, drawn: 2.5e6 });
near("base", b.base, 3990000);
near("availability", b.availability, 1490000);
near("effective %", b.effectivePct, 57, 0.01);

// 5. Loan repayment. 1,000,000, 9%, 60 months: payment = 1,000,000 x 0.0075 / (1 - 0.638700) = 7,500 / 0.361300 = 20,758.
//    Interest = 60 x 20,758.36 - 1,000,000 = 245,501. Fee 1% = 10,000.
//    30% balloon: (1,000,000 - 300,000 x 0.638700) x 0.0075 / 0.361300 = 808,390 x 0.0075 / 0.3613 = 16,781.
//    Interest = 60 x 16,780.86 + 300,000 - 1,000,000 = 306,851. Interest only: 7,500 a month, 450,000.
const l = m.loanSchedule({ amount: 1e6, ratePct: 9, years: 5, kind: "amortising", balloonPct: 0, feePct: 1 });
near("loan payment", l.payment, 20758.36, 0.01);
near("loan interest", l.totalInterest, 245501, 1);
near("loan cost", l.totalCost, 255501, 1);
near("loan end balance", l.years[4].closing, 0, 0.01);
const lb = m.loanSchedule({ amount: 1e6, ratePct: 9, years: 5, kind: "balloon", balloonPct: 30, feePct: 1 });
near("balloon payment", lb.payment, 16780.86, 0.5);
near("balloon interest", lb.totalInterest, 306851, 30);
near("balloon end balance", lb.years[4].closing, 300000, 0.01);
const lo = m.loanSchedule({ amount: 1e6, ratePct: 9, years: 5, kind: "interest-only", balloonPct: 0, feePct: 1 });
near("interest-only payment", lo.payment, 7500, 0.01);
near("interest-only interest", lo.totalInterest, 450000, 0.01);

// 6. Working capital. Receivables 12,000,000 x 60/365 = 1,972,603. Inventory 8,000,000 x 45/365 = 986,301.
//    Payables 8,000,000 x 30/365 = 657,534. Need = 2,301,370 = 19.18% of revenue. 25% growth adds 575,342.
//    One receivable day = 12,000,000 / 365 = 32,877.
const w = m.workingCapital({ revenue: 12e6, cogs: 8e6, receivableDays: 60, inventoryDays: 45, payableDays: 30, growthPct: 25 });
near("wc need", w.need, 2301370, 1);
near("wc % revenue", w.pctOfRevenue, 19.18, 0.01);
near("wc growth", w.growthNeed, 575342, 1);
near("wc per day", w.perReceivableDay, 32877, 1);

// 7. Factoring. 100,000 invoice, 85% advance = 85,000. 2% per 30 days for 45 days = 3.0% = 3,000. Flat 0.5% = 500. Fees 3,500.
//    3,500 / 85,000 = 4.1176% for 45 days. x 365/45 = 33.40% a year. Net 96,500.
//    Charged per started 30 days: 2 periods = 4,000 + 500 = 4,500 -> 4,500/85,000 x 365/45 = 42.94%.
const f = m.factoringCost({ invoice: 1e5, advancePct: 85, feePct: 2, days: 45, flatPct: 0.5, basis: "daily" });
near("factoring fees", f.fees, 3500, 0.01);
near("factoring apr", f.apr, 33.4, 0.01);
near("factoring net", f.net, 96500, 0.01);
near("factoring block apr", m.factoringCost({ invoice: 1e5, advancePct: 85, feePct: 2, days: 45, flatPct: 0.5, basis: "block" }).apr, 42.94, 0.01);
console.log(`     factoring compounded: ${f.compounded.toFixed(2)}%`);

// 8. Cash runway. Burn = 350,000 - 200,000 = 150,000. 1,500,000 / 150,000 = 10.0 months. With 500,000 more: 2,000,000 / 150,000 = 13.33.
const r = m.cashRunway({ cash: 1.5e6, cashIn: 2e5, cashOut: 3.5e5, growthPct: 0, funding: 5e5 });
near("runway", r.months, 10, 0.001);
near("runway simple", r.simple, 10, 0.001);
near("runway funded", r.monthsWithFunding, 13.333, 0.001);
const rg = m.cashRunway({ cash: 1.5e6, cashIn: 2e5, cashOut: 3.5e5, growthPct: 3, funding: 5e5 });
console.log(`     runway with 3% monthly growth in receipts: ${rg.months.toFixed(2)} months, funded ${rg.monthsWithFunding}`);

// 9. Cash conversion cycle. DSO = 2,000,000 / 12,000,000 x 365 = 60.83. DIO = 1,000,000 / 8,000,000 x 365 = 45.63.
//    DPO = 700,000 / 8,000,000 x 365 = 31.94. Cycle = 60.83 + 45.63 - 31.94 = 74.52 days. Tied up = 2,300,000.
const cc = m.cashConversionCycle({ revenue: 12e6, cogs: 8e6, receivables: 2e6, inventory: 1e6, payables: 7e5 });
near("dso", cc.dso, 60.83, 0.01);
near("dio", cc.dio, 45.63, 0.01);
near("dpo", cc.dpo, 31.94, 0.01);
near("ccc", cc.cycle, 74.52, 0.01);

// 10. Break-even. Margin = 50 - 30 = 20 a unit (40%). 80,000 / 20 = 4,000 units = 200,000 of sales.
//     With a 10,000 repayment: 90,000 / 20 = 4,500 units = 225,000. Selling 5,500: (5,500 - 4,500) / 5,500 = 18.18%. Profit = 5,500 x 20 - 90,000 = 20,000.
const be = m.breakEven({ fixed: 80000, price: 50, variable: 30, repayment: 10000, units: 5500 });
near("be units", be.units, 4000, 0.001);
near("be revenue", be.revenue, 200000, 0.01);
near("be units with loan", be.unitsWithLoan, 4500, 0.001);
near("be safety %", be.safetyPct, 18.18, 0.01);
near("be profit", be.profit, 20000, 0.01);

console.log(bad ? `\n${bad} FAILED` : "\nall checks pass");
process.exit(bad ? 1 : 0);
