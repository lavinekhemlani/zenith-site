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

/* ---------------- batch 2 ---------------- */

// 11. SBA 7(a). US$1,000,000 over 10 years, prime 7.25% + 2.75% = 10.00%. Loan is over US$350,000, so the most a lender
//     may charge on a variable rate is prime + 3.0% = 10.25%. Over US$150,000, so 75% is guaranteed = 750,000.
//     Fee (FY 2027, over 12 months, loan of 700,001 to 5,000,000): 3.5% x 750,000 = 26,250.
//     Payment: r = 0.10/12 = 0.0083333, n = 120. 1.0083333^-120 = 0.369407. 8,333.33 / (1 - 0.369407) = 8,333.33 / 0.630593 = 13,215.07.
//     Interest = 120 x 13,215.07 - 1,000,000 = 585,809. With the fee: 612,059.
//     US$2,000,000: guaranteed 1,500,000; fee = 3.5% x 1,000,000 + 3.75% x 500,000 = 35,000 + 18,750 = 53,750.
//     US$500,000: guaranteed 375,000; fee 3% = 11,250; 0 with the manufacturer, food supply chain or rural relief.
//     US$100,000: 85% guaranteed = 85,000; fee 2% = 1,700; most a lender may add to prime: 6.0 points.
const sb = m.sbaLoan({ amount: 1e6, years: 10, prime: 7.25, spread: 2.75, relief: false });
near("sba rate", sb.rate, 10, 0.0001);
near("sba max rate", sb.maxRate, 10.25, 0.0001);
near("sba guaranteed", sb.guaranteed, 750000);
near("sba fee", sb.fee, 26250, 0.01);
near("sba payment", sb.payment, 13215.07, 0.01);
near("sba interest", sb.totalInterest, 585809, 1);
near("sba cost", sb.totalCost, 612059, 1);
near("sba fee 2M", m.sbaLoan({ amount: 2e6, years: 10, prime: 7.25, spread: 2.75, relief: false }).fee, 53750, 0.01);
near("sba fee 500K", m.sbaLoan({ amount: 5e5, years: 10, prime: 7.25, spread: 2.75, relief: false }).fee, 11250, 0.01);
near("sba fee 500K relief", m.sbaLoan({ amount: 5e5, years: 10, prime: 7.25, spread: 2.75, relief: true }).fee, 0, 0.01);
const sb100 = m.sbaLoan({ amount: 1e5, years: 7, prime: 7.25, spread: 5, relief: false });
near("sba fee 100K", sb100.fee, 1700, 0.01);
near("sba max spread 100K", sb100.maxSpread, 6, 0.0001);
near("sba short-term fee", m.sbaLoan({ amount: 1e6, years: 1, prime: 7.25, spread: 2.75, relief: false }).fee, 1875, 0.01);

// 12. Leverage. Borrowings 12,000,000, cash 2,000,000 -> net 10,000,000. EBITDA 4,000,000.
//     Gross 12/4 = 3.00x. Net 10/4 = 2.50x. Equity 8,000,000: gearing 12/8 = 150%; borrowings are 12/20 = 60% of capital.
//     Lender's maximum 3.5x net: room = 3.5 x 4,000,000 - 10,000,000 = 4,000,000.
//     EBITDA at the maximum = 10,000,000 / 3.5 = 2,857,143 -> fall 1 - 2,857,143/4,000,000 = 28.571%.
const lv = m.leverageRatio({ borrowings: 12e6, cash: 2e6, ebitda: 4e6, equity: 8e6, max: 3.5 });
near("leverage gross", lv.gross, 3, 0.0001);
near("leverage net", lv.netLev, 2.5, 0.0001);
near("leverage gearing %", lv.gearingPct, 150, 0.001);
near("leverage share of capital %", lv.shareOfCapitalPct, 60, 0.001);
near("leverage room", lv.room, 4e6);
near("leverage fall %", lv.fallPct, 28.571, 0.001);
const allSectors = m.SECTOR_LEVERAGE.find((s) => s[1] === "Total Market (without financials)");
if (allSectors?.[3] !== 3.01) { bad++; console.log("FAIL sector table", allSectors); } else console.log("ok   sector table: all non-financial 3.01x");

// 13. Fixed charge cover. Cash = 3,000,000 + 400,000 rent - 500,000 capex - 300,000 tax - 200,000 dividends = 2,400,000.
//     Charges = 600,000 + 800,000 + 400,000 = 1,800,000. Cover = 1.3333. Before dividends: 2,600,000 / 1,800,000 = 1.4444.
//     At 1.20x: cash needed = 2,160,000, so EBITDA can fall 240,000 = 8.0% of 3,000,000.
//     Largest charges = 2,400,000 / 1.2 = 2,000,000 -> room 200,000.
const fc = m.fixedChargeCover({ ebitda: 3e6, rent: 4e5, capex: 5e5, tax: 3e5, dividends: 2e5, interest: 6e5, principal: 8e5, min: 1.2 });
near("fccr cash", fc.cash, 2400000);
near("fccr charges", fc.charges, 1800000);
near("fccr cover", fc.cover, 1.3333, 0.0001);
near("fccr before dividends", fc.coverBeforeDividends, 1.4444, 0.0001);
near("fccr ebitda fall", fc.ebitdaFall, 240000);
near("fccr fall %", fc.fallPct, 8, 0.001);
near("fccr room", fc.room, 200000);

// 14. Adjusted EBITDA. 1,200,000 + 400,000 + 300,000 + 500,000 + 100,000 = 2,500,000.
//     Add-backs 350,000 + 250,000 = 600,000; one-off gains out 100,000 -> adjusted 3,000,000. Add-backs are 600,000 / 3,000,000 = 20%.
//     At 3.0x: 9,000,000 with the add-backs, 2,400,000 x 3 = 7,200,000 if none is accepted: 1,800,000 rests on them.
const ae = m.adjustedEbitda({ netProfit: 1.2e6, interest: 4e5, tax: 3e5, depreciation: 5e5, amortisation: 1e5, oneOffCosts: 3.5e5, ownerCosts: 2.5e5, oneOffGains: 1e5, multiple: 3 });
near("ebitda", ae.ebitda, 2500000);
near("ebitda adjusted", ae.adjusted, 3000000);
near("ebitda add-back share %", ae.addBackSharePct, 20, 0.001);
near("ebitda capacity", ae.capacity, 9000000);
near("ebitda capacity without", ae.capacityWithout, 7200000);
near("ebitda capacity on add-backs", ae.capacityOnAddBacks, 1800000);

// 15. Credit line. Limit 5,000,000, drawn 3,000,000 (60%). Rate 4.25% + 2.75% = 7.00% -> interest 210,000.
//     Unused 2,000,000 x 0.50% = 10,000. Upfront 1% x 5,000,000 = 50,000 over 3 years = 16,667 a year.
//     Total 236,667 = 7.889% of the 3,000,000 drawn.
const cl = m.creditLineCost({ limit: 5e6, drawn: 3e6, reference: 4.25, margin: 2.75, unusedFee: 0.5, upfrontPct: 1, years: 3 });
near("line interest", cl.interest, 210000);
near("line unused", cl.unusedCost, 10000);
near("line upfront a year", cl.upfrontPerYear, 16667, 1);
near("line total", cl.total, 236667, 1);
near("line effective %", cl.effectivePct, 7.889, 0.001);

// 16. Refinance. 2,000,000 over 60 months. At 11%: r = 0.0091667, 1.0091667^-60 = 0.578397;
//     18,333.33 / (1 - 0.578397) = 18,333.33 / 0.421603 = 43,484.85. At 9%: 2 x 20,758.36 = 41,516.71 (see check 5).
//     Saving 1,968.14 a month. Costs: 2% prepayment 40,000 + 1% new fee 20,000 = 60,000.
//     60,000 / 1,968.14 = 30.49 -> paid back in month 31. Over 60 months: 118,088 - 60,000 = 58,088.
const rf = m.refinance({ balance: 2e6, currentRate: 11, newRate: 9, years: 5, prepayPct: 2, newFeePct: 1 });
near("refi old payment", rf.oldPayment, 43484.85, 0.01);
near("refi new payment", rf.newPayment, 41516.71, 0.01);
near("refi saving", rf.saving, 1968.14, 0.01);
near("refi cost", rf.cost, 60000, 0.01);
near("refi break-even", rf.breakEven, 30.49, 0.01);
near("refi break-even month", rf.breakEvenMonth, 31, 0);
near("refi net", rf.net, 58088, 1);
//     Early exit: after 21 payments the 11% loan still owes 1,420,471 and the 9% loan 1,399,333, a gap of 21,138
//     (balance x 1.r^21 less payment x (1.r^21 - 1) / r). Payments saved 21 x 1,968.14 = 41,331.
//     41,331 + 21,138 - 60,000 = +2,469. At month 20 the same sum is -103, so the switch is ahead from month 21.
near("refi exit month", rf.exitMonth, 21, 0);
near("refi gain at month 20", rf.gainAt(20), -103, 2);
near("refi gain at month 21", rf.gainAt(21), 2469, 2);

// 17. Merchant cash advance. 100,000 x 1.35 = 135,000 to repay. Fee 2% = 2,000 -> 98,000 received. Cost 37,000.
//     15% of 5,000 daily sales = 750 a day -> 135,000 / 750 = 180 days.
//     Simple: 37,000 / 98,000 = 37.755% over 180 days x 365/180 = 76.56% a year.
//     On the falling balance: find the daily rate r where 750 x (1 - (1+r)^-180) / r = 98,000, i.e. factor 130.667.
//     r = 0.003755: 1.003755^-180 = 0.50936; (1 - 0.50936) / 0.003755 = 130.66. So r = 0.3755% a day x 365 = 137.1%.
const mc = m.merchantCashAdvance({ advance: 1e5, factor: 1.35, holdbackPct: 15, dailySales: 5000, feePct: 2 });
near("mca payback", mc.payback, 135000, 0.01);
near("mca received", mc.received, 98000, 0.01);
near("mca days", mc.days, 180, 0.0001);
near("mca simple %", mc.simplePct, 76.56, 0.01);
near("mca apr %", mc.apr, 137.1, 0.1);
{
  const r = mc.apr / 100 / 365;
  near("mca apr prices payments back to cash received", (750 * (1 - Math.pow(1 + r, -180))) / r, 98000, 0.5);
}

// 18. Revenue-based financing. 500,000 x 1.4 = 700,000 to repay; cost 200,000. First payment 8% x 400,000 = 32,000.
//     Revenue grows 2% a month, so n payments total 32,000 x (1.02^n - 1) / 0.02. 18 payments: 1.02^18 = 1.428246 -> 685,194.
//     Month 19 pays the last 14,806. With no growth: 700,000 / 32,000 = 21.9 -> 22 months.
//     Annual rate = monthly rate that prices the 19 payments back to 500,000, x 12 (checked below by discounting them).
const rb = m.revenueBasedFinancing({ amount: 5e5, cap: 1.4, sharePct: 8, revenue: 4e5, growthPct: 2 });
near("rbf total", rb.total, 700000, 0.01);
near("rbf months", rb.months, 19, 0);
near("rbf last payment", rb.lastPayment, 14806, 1);
near("rbf months, no growth", m.revenueBasedFinancing({ amount: 5e5, cap: 1.4, sharePct: 8, revenue: 4e5, growthPct: 0 }).months, 22, 0);
near("rbf apr %", rb.apr, 42.2, 0.1);
{
  const r = rb.apr / 100 / 12;
  let pv = 0;
  for (let k = 1; k <= 18; k++) pv += (32000 * Math.pow(1.02, k - 1)) / Math.pow(1 + r, k);
  pv += 14806 / Math.pow(1 + r, 19);
  near("rbf apr prices payments back to the amount", pv, 500000, 1);
}

// 19. Venture credit. 30% of a 10,000,000 round = 3,000,000 at 12% over 48 months, 12 interest-only.
//     Interest-only: 3,000,000 x 1% = 30,000 a month. Then 36 equal payments: 1.01^-36 = 0.698925;
//     30,000 / (1 - 0.698925) = 30,000 / 0.301075 = 99,643. Interest = 12 x 30,000 + 36 x 99,642.93 - 3,000,000 = 947,145.
//     Runway before: 4,000,000 / 400,000 = 10.0 months. After: 7,000,000 less 12 x 430,000 = 1,840,000 left at month 12,
//     then 499,643 a month -> 3.68 more months = 15.68. Added: 5.68 months.
//     Warrants: 10% x 3,000,000 = 300,000 of shares at the last round price = 0.60% of a 50,000,000 company.
//     At 3x the last round price they are worth 900,000 against 300,000 paid: 600,000. Total cost 1,547,145.
const vc = m.ventureCredit({ lastRound: 10e6, sharePct: 30, valuation: 50e6, cash: 4e6, burn: 4e5, rate: 12, months: 48, ioMonths: 12, warrantPct: 10, exitMultiple: 3 });
near("venture loan", vc.loan, 3000000);
near("venture interest-only payment", vc.ioPayment, 30000, 0.01);
near("venture payment after", vc.amortPayment, 99643, 1);
near("venture interest", vc.totalInterest, 947145, 5);
near("venture runway before", vc.runwayBefore, 10, 0.001);
near("venture runway after", vc.runwayAfter, 15.68, 0.01);
near("venture warrant shares", vc.warrantShares, 300000);
near("venture warrant ownership %", vc.warrantOwnershipPct, 0.6, 0.0001);
near("venture warrant gain", vc.warrantGain, 600000);
near("venture total cost", vc.totalCost, 1547145, 5);

// 20. Floating-rate stress. 20,000,000 at 4.22% + 4.50% = 8.72% -> 1,744,000 a year. EBITDA 5,000,000 -> cover 2.867x.
//     Half is hedged, so 10,000,000 floats: each point on the reference rate adds 100,000.
//     +1: 1,844,000 -> 2.711x. +2: 1,944,000 -> 2.572x. +3: 2,044,000 -> 2.446x.
//     Minimum 2.5x: interest can reach 5,000,000 / 2.5 = 2,000,000, 256,000 more -> 2.56 points (reference 6.78%).
//     With no hedge: 256,000 / 200,000 = 1.28 points.
const fl = m.floatingRateStress({ borrowings: 20e6, margin: 4.5, reference: 4.22, hedgedPct: 50, ebitda: 5e6, min: 2.5 });
near("stress interest now", fl.base, 1744000);
near("stress cover now", fl.coverNow, 2.867, 0.001);
near("stress per point", fl.perPoint, 100000);
near("stress cover +1", fl.steps[1].cover, 2.711, 0.001);
near("stress cover +2", fl.steps[2].cover, 2.572, 0.001);
near("stress cover +3", fl.steps[3].cover, 2.446, 0.001);
near("stress break rise", fl.breakRise, 2.56, 0.0001);
near("stress break rise unhedged", fl.breakRiseUnhedged, 1.28, 0.0001);

console.log(bad ? `\n${bad} FAILED` : "\nall checks pass");
process.exit(bad ? 1 : 0);
