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

// ---------------- batch 3 ----------------

// 21. Blended rate. Interest: 3,000,000 x 8.5% = 255,000; 1,500,000 x 7.25% = 108,750; 1,000,000 x 9.75% = 97,500;
//     500,000 x 14% = 70,000. Total 531,250 on 6,000,000 = 8.854%. The mezzanine is 500,000 / 6,000,000 = 8.33% of the
//     balance and 70,000 / 531,250 = 13.18% of the interest. Without it: 461,250 / 5,500,000 = 8.386%.
//     Repriced at 8.386% it would cost 41,932, a saving of 28,068.
const bl = m.blendedRate([
  { name: "Term loan", balance: 3e6, rate: 8.5 },
  { name: "Revolver", balance: 1.5e6, rate: 7.25 },
  { name: "Equipment loan", balance: 1e6, rate: 9.75 },
  { name: "Mezzanine", balance: 5e5, rate: 14 },
]);
near("blended interest", bl.interest, 531250, 0.01);
near("blended rate %", bl.blended, 8.854, 0.001);
near("blended dearest balance share %", bl.dearestBalanceShare, 8.33, 0.01);
near("blended dearest interest share %", bl.dearestInterestShare, 13.18, 0.01);
near("blended without dearest %", bl.blendedWithoutDearest, 8.386, 0.001);
near("blended saving if repriced", bl.savingIfRepriced, 28068, 1);

// 22. PIK loan. 10,000,000 at 5% cash and 7% PIK, compounded yearly for 5 years.
//     Balance: 10,700,000; 11,449,000; 12,250,430; 13,107,960; 14,025,517 (x 1.07 each year). PIK added 4,025,517.
//     Cash interest at 5% of each opening balance: 500,000 + 535,000 + 572,450 + 612,522 + 655,398 = 2,875,370.
//     Total cost 6,900,887. The same 12% all in cash: 1,200,000 x 5 = 6,000,000. Cash kept during the term 3,124,630;
//     extra cost 900,887.
const pk = m.pikLoan({ amount: 1e7, cashRate: 5, pikRate: 7, years: 5, periods: 1 });
near("pik balance year 1", pk.years[0].closing, 10700000);
near("pik balance year 3", pk.years[2].closing, 12250430);
near("pik owed at maturity", pk.owed, 14025517, 1);
near("pik cash interest", pk.cashPaid, 2875370, 1);
near("pik total cost", pk.totalCost, 6900887, 1);
near("pik cash kept", pk.cashKept, 3124630, 1);
near("pik extra cost", pk.extraCost, 900887, 1);
//     Quarterly: 10,000,000 x 1.0175^20. 1.0175^4 = 1.071859; ^5 = 1.414778 -> 14,147,782.
near("pik owed, quarterly", m.pikLoan({ amount: 1e7, cashRate: 5, pikRate: 7, years: 5, periods: 4 }).owed, 14147782, 5);

// 23. Sale and leaseback. Sale 10,000,000; rent 750,000 rising 2.5% a year for 15 years; property worth 10,000,000 at the end.
//     Rents = 750,000 x (1.025^15 - 1) / 0.025. 1.025^15 = 1.448298 -> 750,000 x 17.93193 = 13,448,945.
//     Last rent 750,000 x 1.025^14 = 750,000 x 1.412974 = 1,059,730. Starting yield 7.5%.
//     Implied rate: the rate at which the rents plus 10,000,000 in year 15 are worth 10,000,000 today = 8.64%
//     (checked below by discounting). Loan at 65% = 6,500,000; first-year interest at 7.5% = 487,500.
const sl = m.saleLeaseback({ price: 1e7, rent: 750000, escalatorPct: 2.5, years: 15, endValue: 1e7, ltvPct: 65, loanRate: 7.5 });
near("leaseback total rent", sl.totalRent, 13448945, 2);
near("leaseback last rent", sl.lastRent, 1059730, 1);
near("leaseback implied rate %", sl.impliedRate, 8.64, 0.01);
near("leaseback loan", sl.loan, 6500000);
near("leaseback extra cash", sl.extraCash, 3500000);
near("leaseback loan interest year 1", sl.loanInterestYear1, 487500);
{
  const r = sl.impliedRate / 100;
  let pv = 0;
  for (let k = 1; k <= 15; k++) pv += (750000 * Math.pow(1.025, k - 1)) / Math.pow(1 + r, k);
  pv += 1e7 / Math.pow(1 + r, 15);
  near("leaseback implied rate prices the lease back to the sale price", pv, 1e7, 1);
}

// 24. Purchase order financing. Order 500,000, supplier cost 350,000, all funded. 75 days = 3 blocks of 30 days.
//     Fee 3% x 350,000 = 10,500 a block -> 31,500. Margin 150,000 (30%) -> 118,500 (23.7%). Fees = 21% of the margin.
//     Annual rate = 31,500 / 350,000 x 365 / 75 = 9% x 4.8667 = 43.8%. A fourth block starts on day 91.
const po = m.purchaseOrderFinance({ order: 5e5, cost: 3.5e5, fundedPct: 100, feePct: 3, days: 75 });
near("po blocks", po.blocks, 3, 0);
near("po fees", po.fees, 31500, 0.01);
near("po margin after", po.marginAfter, 118500, 0.01);
near("po margin after %", po.marginAfterPct, 23.7, 0.001);
near("po fee share of margin %", po.feeShareOfMargin, 21, 0.001);
near("po annual rate %", po.apr, 43.8, 0.01);
near("po next block day", po.nextBlockDay, 91, 0);

// 25. Credit or equity. 5,000,000 at 20,000,000 pre-money: 5 / 25 = 20% sold. At a 100,000,000 exit that is 20,000,000,
//     15,000,000 more than the money raised, 4.0x in 5 years = 4^(1/5) - 1 = 31.95% a year.
//     Loan: 12% over 48 months. 1.01^-48 = 0.620260; payment = 50,000 / 0.379740 = 131,669; x 48 = 6,320,120; interest 1,320,120.
//     Equity costs the same as the loan at an exit of (5,000,000 + 1,320,120) / 0.20 = 31,600,600.
const ce = m.creditOrEquity({ raise: 5e6, preMoney: 2e7, loanRate: 12, loanYears: 4, exitValue: 1e8, exitYears: 5 });
near("equity sold %", ce.soldPct, 20, 0.0001);
near("equity given up", ce.givenUp, 2e7);
near("equity cost", ce.equityCost, 1.5e7);
near("equity investor return %", ce.investorReturnPct, 31.95, 0.01);
near("equity loan payment", ce.payment, 131669, 1);
near("equity loan interest", ce.interest, 1320120, 20);
near("equity break-even exit", ce.breakEvenExit, 31600600, 100);

// 26. Convertible note. 500,000 at 8% simple for 18 months = 560,000. Round: 12,000,000 pre-money on 8,000,000 shares = 1.50.
//     Discount price 1.50 x 0.8 = 1.20. Cap price 8,000,000 / 8,000,000 = 1.00, the lower. Shares = 560,000 / 1.00 = 560,000.
//     New investors: 3,000,000 / 1.50 = 2,000,000 shares. Total 10,560,000. Note 5.303%, new 18.939%, existing 75.758%
//     (80% with no note). Note shares at 1.50 = 840,000 = 1.68x the principal. Effective discount 33.33%.
const cn = m.convertibleNote({ principal: 5e5, ratePct: 8, months: 18, cap: 8e6, discountPct: 20, preMoney: 12e6, newMoney: 3e6, shares: 8e6 });
near("note owed", cn.owed, 560000, 0.01);
near("note round price", cn.roundPrice, 1.5, 0.0001);
near("note conversion price", cn.price, 1, 0.0001);
near("note shares", cn.noteShares, 560000, 0.01);
near("note ownership %", cn.notePct, 5.303, 0.001);
near("note new investors %", cn.newPct, 18.939, 0.001);
near("note existing holders %", cn.existingPct, 75.758, 0.001);
near("note value at round price", cn.noteValue, 840000, 0.01);
near("note effective discount %", cn.effectiveDiscountPct, 33.33, 0.01);
//     With no cap the 20% discount sets the price: 560,000 / 1.20 = 466,667 shares.
near("note shares, no cap", m.convertibleNote({ principal: 5e5, ratePct: 8, months: 18, cap: 0, discountPct: 20, preMoney: 12e6, newMoney: 3e6, shares: 8e6 }).noteShares, 466667, 1);

// 27. Acquisition financing. EBITDA 2,000,000 x 5.0 = 10,000,000 price; loan 3.0x = 6,000,000; equity 4,000,000 (40%).
//     10% over 84 months: r = 0.0083333; 1.0083333^-84 = 0.498029; payment = 50,000 / 0.501971 = 99,607; x 12 = 1,195,285.
//     Cover = 2,000,000 / 1,195,285 = 1.67x. After 60 payments 24 are left: 1.0083333^-24 = 0.819410;
//     99,607 x (1 - 0.819410) / 0.0083333 = 2,158,571 still owed (64% repaid).
//     Exit: 2,000,000 x 1.05^5 = 2,552,563 x 5.0 = 12,762,816; less 2,158,571 = 10,604,245 = 2.65x = 21.5% a year.
const aq = m.acquisitionFinance({ ebitda: 2e6, buyMultiple: 5, loanMultiple: 3, rate: 10, loanYears: 7, growthPct: 5, exitMultiple: 5, holdYears: 5 });
near("acquisition price", aq.price, 1e7);
near("acquisition equity", aq.equity, 4e6);
near("acquisition payment", aq.payment, 99607, 1);
near("acquisition cover", aq.cover, 1.673, 0.001);
near("acquisition balance at exit", aq.balance, 2158571, 30);
near("acquisition exit value", aq.exitValue, 12762816, 1);
near("acquisition exit equity", aq.exitEquity, 10604245, 30);
near("acquisition multiple", aq.multiple, 2.651, 0.001);
near("acquisition return %", aq.returnPct, 21.53, 0.01);

// 28. Seller note. Price 2,000,000, 1,400,000 down, note 600,000 (30%) at 8% over 60 months with a 200,000 balloon.
//     r = 0.0066667; 1.0066667^-60 = 0.671210. Balloon today = 134,242; 600,000 - 134,242 = 465,758;
//     payment = 465,758 x 0.0066667 / 0.328790 = 9,444. 60 payments = 566,633; + balloon 200,000 = 766,633; interest 166,633.
//     Seller receives 1,400,000 + 766,633 = 2,166,633. Year 1: interest 45,551, balance 532,224.
const sn = m.sellerNote({ price: 2e6, down: 1.4e6, rate: 8, years: 5, balloon: 2e5 });
near("seller note", sn.note, 600000);
near("seller note payment", sn.payment, 9444, 0.5);
near("seller note interest", sn.interest, 166633, 5);
near("seller total received", sn.totalReceived, 2166633, 5);
near("seller note year 1 interest", sn.years[0].interest, 45551, 2);
near("seller note year 1 balance", sn.years[0].closing, 532224, 5);
near("seller note final balance", sn.years[4].closing, 200000, 1);

// 29. Data room. Finance 4 of 5, legal 3 of 5, tax 4 of 5, commercial 3 of 5, people 2 of 5 = 16 of 25 = 64%.
//     Nine items missing; people is the weakest area at 40%.
const T = true, F = false;
const dr = m.dataRoomScore([
  { name: "Finance", items: [T, T, T, T, F] },
  { name: "Legal", items: [T, T, T, F, F] },
  { name: "Tax", items: [T, T, T, T, F] },
  { name: "Commercial", items: [T, T, T, F, F] },
  { name: "People", items: [T, T, F, F, F] },
]);
near("data room items", dr.have, 16, 0);
near("data room score", dr.score, 64, 0);
near("data room missing", dr.missing, 9, 0);
near("data room weakest %", dr.weakest!.pct, 40, 0);

// 30. Exit proceeds. Price 40,000,000 less 5,000,000 of net borrowings and 3% costs (1,200,000) = 33,800,000 for shareholders.
//     Preferred: 10,000,000 at 1x, 25% as converted = 8,450,000, so it takes the 10,000,000. 23,800,000 is left for
//     75% of the shares; the founder's 40 / 75 = 12,693,333. With no preference: 40% x 33,800,000 = 13,520,000 (826,667 more).
//     Conversion pays above 10,000,000 / 25% = 40,000,000 of equity = (40,000,000 + 5,000,000) / 0.97 = 46,391,753.
//     At 20,000,000: equity 14,400,000; founder 4,400,000 x 40 / 75 = 2,346,667.
//     At 60,000,000: equity 53,200,000; preferred converts for 13,300,000; founder 21,280,000.
//     Participating at 40,000,000: preferred 10,000,000 + 25% x 23,800,000 = 15,950,000; founder 40% x 23,800,000 = 9,520,000.
const xw = { price: 4e7, borrowings: 5e6, costPct: 3, invested: 1e7, prefMultiple: 1, prefPct: 25, founderPct: 40 };
const ex = m.exitWaterfall({ ...xw, participating: false });
near("exit equity proceeds", ex.equity, 33800000);
near("exit preferred", ex.preferred, 1e7);
near("exit founder", ex.founder, 12693333, 1);
near("exit founder, no preference", ex.noPreference, 13520000);
near("exit conversion price", ex.convertPrice, 46391753, 1);
near("exit founder at half price", ex.steps[0].founder, 2346667, 1);
near("exit founder at 1.5x price", ex.steps[3].founder, 21280000);
const exP = m.exitWaterfall({ ...xw, participating: true });
near("exit preferred, participating", exP.preferred, 15950000);
near("exit founder, participating", exP.founder, 9520000);

// 31. Earn-out. 8,000,000 at closing plus up to 2,000,000 on year-two EBITDA: nothing at or below 1,600,000, all of it at 2,000,000.
//     At 1,500,000: 0. At 1,800,000: (1,800,000 - 1,600,000) / 400,000 = 50% -> 1,000,000. At 2,100,000: 2,000,000.
//     Expected = 25% x 0 + 50% x 1,000,000 + 25% x 2,000,000 = 1,000,000. 1.12^2 = 1.2544; 1,000,000 / 1.2544 = 797,194.
//     Value today = 8,797,194 = 87.97% of the 10,000,000 headline.
const eout = m.earnOut({ upfront: 8e6, max: 2e6, threshold: 1.6e6, target: 2e6, cases: [{ result: 1.5e6, prob: 25 }, { result: 1.8e6, prob: 50 }, { result: 2.1e6, prob: 25 }], years: 2, rate: 12 });
near("earn-out low case", eout.cases[0].payout, 0);
near("earn-out base case", eout.cases[1].payout, 1000000);
near("earn-out high case", eout.cases[2].payout, 2000000);
near("earn-out expected", eout.expected, 1000000);
near("earn-out value today", eout.pv, 797194, 1);
near("earn-out deal value today", eout.valueToday, 8797194, 1);
near("earn-out % of headline", eout.valuePct, 87.97, 0.01);

// 32. Credit enhancement. Pool 50,000,000, expected loss 6%, multiple 3: required 18%.
//     Excess spread 4% a year x 1.5 years x 50% credit = 3%. Reserve 1%. Subordination = 18 - 3 - 1 = 14% = 7,000,000.
//     Advance rate 86% = 43,000,000. At 2x: 12 - 4 = 8%. At 4x: 24 - 4 = 20%. At 5x: 30 - 4 = 26%.
const cen = m.creditEnhancement({ pool: 5e7, lossPct: 6, multiple: 3, spreadPct: 4, life: 1.5, creditPct: 50, reservePct: 1 });
near("enhancement required %", cen.required, 18, 0.0001);
near("enhancement spread credit %", cen.spreadCredit, 3, 0.0001);
near("enhancement subordination %", cen.subordination, 14, 0.0001);
near("enhancement advance rate %", cen.advance, 86, 0.0001);
near("enhancement senior", cen.senior, 43000000);
near("enhancement junior", cen.junior, 7000000);
near("enhancement subordination at 2x", cen.steps[0].subordination, 8, 0.0001);
near("enhancement subordination at 5x", cen.steps[3].subordination, 26, 0.0001);

// 33. Non-performing loans. Face 20,000,000. Gross recoveries 1,600,000 + 1,400,000 + 1,000,000 + 600,000 + 400,000 = 5,000,000 (25%).
//     Less 25% collection cost: 1,200,000, 1,050,000, 750,000, 450,000, 300,000 = 3,750,000.
//     At 15%: 1,200,000 / 1.15 = 1,043,478; 1,050,000 / 1.3225 = 793,951; 750,000 / 1.520875 = 493,137;
//     450,000 / 1.749006 = 257,289; 300,000 / 2.011357 = 149,153. Sum 2,737,008 = 13.69% of face. 3,750,000 / 2,737,008 = 1.37x.
//     At 10%: 1,090,909 + 867,769 + 563,486 + 307,356 + 186,276 = 3,015,796 = 15.08%.
const npl = m.nplValue({ face: 2e7, recoveries: [1.6e6, 1.4e6, 1e6, 6e5, 4e5], costPct: 25, rate: 15 });
near("npl gross recoveries", npl.gross, 5000000);
near("npl net recoveries", npl.netTotal, 3750000);
near("npl price", npl.price, 2737008, 2);
near("npl % of face", npl.pctOfFace, 13.69, 0.01);
near("npl multiple", npl.multiple, 1.37, 0.005);
near("npl price at 10%", npl.steps[0].price, 3015796, 2);

// 34. Letter of credit. Cargo 5,000,000, 10,000 tonnes, open 90 days. Issuance 5,000,000 x 1% x 90 / 360 = 12,500.
//     Confirmation 5,000,000 x 1.5% x 90 / 360 = 18,750. Discounting 5,000,000 x 7% x 60 / 360 = 58,333. Fixed 2,500.
//     Total 92,083 = 1.842% of the cargo = 9.21 a tonne. Annual rate = 1.8417% x 360 / 90 = 7.37%.
const loc = m.letterOfCreditCost({ value: 5e6, tonnes: 10000, issuePct: 1, confirmPct: 1.5, days: 90, discountPct: 7, discountDays: 60, fixed: 2500 });
near("loc issuance", loc.issuance, 12500);
near("loc confirmation", loc.confirmation, 18750);
near("loc discounting", loc.discounting, 58333, 1);
near("loc total", loc.total, 92083, 1);
near("loc % of cargo", loc.pctOfValue, 1.842, 0.001);
near("loc per tonne", loc.perTonne, 9.21, 0.005);
near("loc annual rate %", loc.annualPct, 7.37, 0.005);

// 35. Founder secondary. 4,000,000 of 10,000,000 shares (40%). Round price 5.00 less 20% = 4.00. Sell 400,000: 1,600,000.
//     3,600,000 shares kept = 36%. Discount given up = 400,000 x 1.00 = 400,000. Sold shares are worth 4.00 each when
//     the company is worth 40,000,000. At a 100,000,000 exit: 10.00 a share; kept 36,000,000; the sold shares would be 4,000,000;
//     with the sale 37,600,000 against 40,000,000 without. At 25,000,000: 2.50 a share; 9,000,000 + 1,600,000 = 10,600,000 against 10,000,000.
const fsec = m.founderSecondary({ held: 4e6, total: 1e7, roundPrice: 5, discountPct: 20, sell: 4e5, exits: [2.5e7, 5e7, 1e8, 2e8] });
near("secondary price", fsec.price, 4, 0.0001);
near("secondary proceeds", fsec.proceeds, 1600000);
near("secondary ownership after %", fsec.after, 36, 0.0001);
near("secondary discount cost", fsec.discountCost, 400000);
near("secondary break-even exit", fsec.breakEvenExit, 40000000);
near("secondary total at 100M", fsec.exits[2].total, 37600000);
near("secondary no sale at 100M", fsec.exits[2].noSale, 40000000);
near("secondary total at 25M", fsec.exits[0].total, 10600000);

// 36. Management fee. 100,000,000 fund, 2% of commitments for 5 years = 2,000,000 a year = 10,000,000.
//     Then 1.5% of invested capital: 80,000,000, 64,000,000, 48,000,000, 32,000,000, 16,000,000
//     -> 1,200,000 + 960,000 + 720,000 + 480,000 + 240,000 = 3,600,000. Total 13,600,000 = 13.6% of commitments.
//     Flat 2% for 10 years = 20,000,000, so the step-down saves 6,400,000. Left to invest 86,400,000.
const mfee = m.managementFee({ fund: 1e8, ratePct: 2, investYears: 5, laterPct: 1.5, term: 10, investedPct: 80 });
near("fee year 1", mfee.years[0].fee, 2000000);
near("fee year 6", mfee.years[5].fee, 1200000);
near("fee year 10", mfee.years[9].fee, 240000);
near("fee total", mfee.total, 13600000);
near("fee % of fund", mfee.pctOfFund, 13.6, 0.0001);
near("fee saving against flat", mfee.saving, 6400000);
near("fee left to invest", mfee.toInvest, 86400000);

// 37. Ship loan. Vessel 30,000,000, loan 18,000,000 (60%), 7.5%, 5 years on a 15-year profile.
//     Instalment = 18,000,000 / 60 quarters = 300,000. First interest = 18,000,000 x 7.5% / 4 = 337,500.
//     Year 1 interest = (18.0 + 17.7 + 17.4 + 17.1)M x 1.875% = 1,316,250. Balance after year 1 = 16,800,000.
//     Balloon = 18,000,000 - 20 x 300,000 = 12,000,000. Interest over 5 years: balances fall 300,000 a quarter from
//     18,000,000 to 12,300,000, average 15,150,000 x 20 x 1.875% = 5,681,250.
//     Clause at 130%: vessel must be worth 23,400,000, a fall of 22%. Value after year 1 at 5% decline = 28,500,000;
//     loan-to-value 16,800,000 / 28,500,000 = 58.95%. After year 5: 30,000,000 x 0.95^5 = 23,213,428; 12,000,000 / 23,213,428 = 51.69%.
const shp = m.shipLoan({ value: 3e7, loan: 1.8e7, rate: 7.5, term: 5, profile: 15, coverPct: 130, declinePct: 5 });
near("ship instalment", shp.instalment, 300000);
near("ship first payment", shp.firstPayment, 637500);
near("ship year 1 interest", shp.years[0].interest, 1316250);
near("ship balloon", shp.balloon, 12000000);
near("ship total interest", shp.totalInterest, 5681250);
near("ship minimum value", shp.minValue, 23400000);
near("ship room %", shp.roomPct, 22, 0.0001);
near("ship ltv year 1 %", shp.years[0].ltv, 58.95, 0.01);
near("ship ltv year 5 %", shp.years[4].ltv, 51.69, 0.01);

// 38. NPV and IRR. Outlay 1,000,000; cash flows 250,000, 300,000, 350,000, 350,000, 300,000; 10%.
//     227,273 + 247,934 + 262,960 + 239,055 + 186,276 = 1,163,498. NPV = 163,498.
//     At 15% NPV = 217,391 + 226,843 + 230,131 + 200,114 + 149,153 - 1,000,000 = 23,632; at 16% it is -1,168,
//     so IRR = 15 + 23,632 / 24,800 = 15.95%. Payback: 900,000 back after year 3, 100,000 / 350,000 = 0.29 -> 3.29 years.
//     Discounted: 977,222 back after year 4; 22,778 / 186,276 = 0.12 -> 4.12 years.
const nvi = m.npvIrr({ outlay: 1e6, flows: [250000, 300000, 350000, 350000, 300000], rate: 10 });
near("npv", nvi.npv, 163498, 1);
near("npv at 15%", m.npvAt(1e6, [250000, 300000, 350000, 350000, 300000], 15), 23632, 1);
near("irr %", nvi.irr, 15.95, 0.005);
near("payback years", nvi.payback, 3.29, 0.005);
near("discounted payback years", nvi.discountedPayback, 4.12, 0.005);
near("profitability index", nvi.index, 1.16, 0.005);

// 39. WACC. Equity 60,000,000, borrowings 40,000,000: 60% and 40%. Cost of equity = 4 + 1.2 x 5 = 10%.
//     After-tax cost of borrowing = 8 x (1 - 0.25) = 6%. WACC = 0.6 x 10 + 0.4 x 6 = 6.0 + 2.4 = 8.4%. Before the tax saving: 9.2%.
const wc4 = m.wacc({ equity: 6e7, borrowings: 4e7, riskFree: 4, beta: 1.2, premium: 5, borrowRate: 8, taxPct: 25 });
near("wacc cost of equity %", wc4.costEquity, 10, 0.0001);
near("wacc after-tax borrowing %", wc4.afterTax, 6, 0.0001);
near("wacc %", wc4.wacc, 8.4, 0.0001);
near("wacc before tax saving %", wc4.preTax, 9.2, 0.0001);

// 40. Free cash flow. EBITDA 5,000,000 - tax 800,000 - capital spending 1,200,000 - working capital 400,000 = 2,600,000 (52% of EBITDA).
//     Less interest 600,000 = 2,000,000 = 8% of 25,000,000 revenue. Less repayments 1,000,000 = 1,000,000 left.
//     Cover = 2,600,000 / 1,600,000 = 1.625.
const fcf = m.freeCashFlow({ revenue: 2.5e7, ebitda: 5e6, tax: 8e5, capex: 1.2e6, wcIncrease: 4e5, interest: 6e5, principal: 1e6 });
near("fcf before interest", fcf.beforeInterest, 2600000);
near("fcf after interest", fcf.afterInterest, 2000000);
near("fcf left after repayments", fcf.left, 1000000);
near("fcf conversion %", fcf.conversion, 52, 0.0001);
near("fcf margin %", fcf.margin, 8, 0.0001);
near("fcf cover", fcf.cover, 1.625, 0.0001);

// 41. Altman Z-score, private firms. Current assets 6,000,000 - current liabilities 4,000,000 = working capital 2,000,000.
//     Total assets 10,000,000. X1 = 0.20, X2 = 3,000,000 / 10,000,000 = 0.30, X3 = 1,500,000 / 10,000,000 = 0.15,
//     X4 = equity 4,000,000 / liabilities 6,000,000 = 0.6667, X5 = 15,000,000 / 10,000,000 = 1.5.
//     Z' = 0.717 x 0.20 + 0.847 x 0.30 + 3.107 x 0.15 + 0.420 x 0.6667 + 0.998 x 1.5
//        = 0.1434 + 0.2541 + 0.4661 + 0.2800 + 1.4970 = 2.6406. Grey area (1.23 to 2.90), 0.2594 below 2.90.
//     Four-ratio version: 6.56 x 0.20 + 3.26 x 0.30 + 6.72 x 0.15 + 1.05 x 0.6667 = 1.312 + 0.978 + 1.008 + 0.700 = 3.998.
//     EBIT to reach 2.90: 0.25945 / 3.107 = 0.083505 of assets = 835,050.
const alt = m.altmanZ({ currentAssets: 6e6, currentLiabilities: 4e6, retained: 3e6, ebit: 1.5e6, equity: 4e6, liabilities: 6e6, sales: 1.5e7, assets: 1e7 });
near("altman z private", alt.zPrivate, 2.6406, 0.0001);
near("altman z four-ratio", alt.zFour, 3.998, 0.0001);
near("altman sales part", alt.parts[4], 1.497, 0.0001);
near("altman to upper cutoff", alt.toUpper, 0.2594, 0.0001);
near("altman ebit to upper", alt.ebitToUpper, 835050, 1);
if (alt.zone !== "grey" || alt.top !== 4) { bad++; console.log("FAIL altman zone or top ratio", alt.zone, alt.top); } else console.log("ok   altman zone grey, largest part sales / assets");

// 42. Liquidity ratios. Current assets = 500,000 + 1,500,000 + 1,800,000 + 200,000 = 4,000,000. Current liabilities 2,500,000.
//     Current ratio 4,000,000 / 2,500,000 = 1.60. Quick = (500,000 + 1,500,000) / 2,500,000 = 0.80. Cash ratio 0.20.
//     Working capital 1,500,000. Quick assets fall 500,000 short of current liabilities. Inventory = 45% of current assets.
//     Minimum 1.25: current assets must stay at 3,125,000, so they can fall 875,000 = 21.875%.
const liq = m.liquidityRatios({ cash: 5e5, receivables: 1.5e6, inventory: 1.8e6, other: 2e5, liabilities: 2.5e6, min: 1.25 });
near("liquidity current ratio", liq.current, 1.6, 0.0001);
near("liquidity quick ratio", liq.quick, 0.8, 0.0001);
near("liquidity cash ratio", liq.cashRatio, 0.2, 0.0001);
near("liquidity working capital", liq.workingCapital, 1500000);
near("liquidity quick gap", liq.quickGap, 500000);
near("liquidity inventory %", liq.inventoryPct, 45, 0.0001);
near("liquidity room", liq.room, 875000);
near("liquidity room %", liq.roomPct, 21.875, 0.0001);

// 43. ROIC. NOPAT = 3,000,000 x 0.75 = 2,250,000. Invested capital = 8,000,000 + 14,000,000 - 2,000,000 = 20,000,000.
//     ROIC = 11.25%. Cost of capital 9% = 1,800,000 a year. Economic profit = 450,000. Spread 2.25 points.
//     EBIT that just earns 9%: 1,800,000 / 0.75 = 2,400,000, so EBIT can fall 600,000 = 20%.
const ro = m.roic({ ebit: 3e6, taxPct: 25, borrowings: 8e6, equity: 1.4e7, cash: 2e6, costPct: 9 });
near("roic nopat", ro.nopat, 2250000);
near("roic capital", ro.capital, 20000000);
near("roic %", ro.roic, 11.25, 0.0001);
near("roic spread", ro.spread, 2.25, 0.0001);
near("roic economic profit", ro.economicProfit, 450000);
near("roic ebit at cost", ro.ebitAtCost, 2400000);
near("roic ebit room %", ro.ebitRoomPct, 20, 0.0001);

// 44. Enterprise value to equity. 30,000,000 - borrowings 6,000,000 + cash 1,500,000 = 25,500,000.
//     Working capital 3,600,000 against a 4,000,000 target = -400,000 -> equity price 25,100,000.
//     Less costs 900,000 (3% of enterprise value) = 24,200,000 = 80.667% of enterprise value. A 60% holder: 14,520,000.
const eq = m.evToEquity({ ev: 3e7, borrowings: 6e6, cash: 1.5e6, workingCapital: 3.6e6, target: 4e6, costs: 9e5, ownPct: 60 });
near("ev net borrowings", eq.netBorrowings, 4500000);
near("ev working capital adjustment", eq.wcAdjustment, -400000);
near("ev equity price", eq.equityPrice, 25100000);
near("ev proceeds", eq.proceeds, 24200000);
near("ev share", eq.share, 14520000);
near("ev proceeds %", eq.proceedsPct, 80.667, 0.001);

// 45. Lease or buy. Price 500,000, lease 115,000 a year for 5 years, residual 75,000, loan at 8%, tax 25%.
//     After-tax rate = 8 x 0.75 = 6%. 1.06^5 = 1.338226, so 1.06^-5 = 0.747258. Annuity = (1 - 0.747258) / 0.06 = 4.212364.
//     Lease: 115,000 x 0.75 = 86,250 x 4.212364 = 363,316.
//     Buy: depreciation (500,000 - 75,000) / 5 = 85,000; tax saved 21,250 x 4.212364 = 89,513; residual 75,000 x 0.747258 = 56,044.
//     500,000 - 89,513 - 56,044 = 354,443. Buying is cheaper by 8,873. Break-even lease = 354,443 / 4.212364 / 0.75 = 112,191.
//     Implied lease rate: at 8%, 115,000 x 3.992710 + 75,000 x 0.680583 = 510,205; at 9%, 115,000 x 3.889651 + 75,000 x 0.649931
//     = 496,055. 8 + 10,205 / 14,150 = 8.72%.
const lvb = m.leaseVsBuy({ price: 5e5, lease: 115000, years: 5, residual: 75000, loanRate: 8, taxPct: 25 });
near("lease annuity factor", lvb.annuity, 4.212364, 0.000001);
near("lease cost", lvb.leaseCost, 363316, 1);
near("buy cost", lvb.buyCost, 354443, 1);
near("lease or buy saving", lvb.saving, 8873, 1);
near("lease break-even payment", lvb.breakEvenLease, 112191, 1);
near("lease implied rate %", lvb.implied, 8.72, 0.005);
// Loan payment: annuity at 8% for 5 years = (1 - 0.680583) / 0.08 = 3.992710; 500,000 / 3.992710 = 125,228 a year.
near("buy loan payment", lvb.loanPayment, 125228, 1);
if (lvb.cheaper !== "buy") { bad++; console.log("FAIL lease or buy: cheaper route", lvb.cheaper); } else console.log("ok   lease or buy: buying is cheaper");

// 46. Sustainable growth. Profit 1,200,000 on opening equity 8,000,000 = 15%. Dividends 300,000, so 900,000 retained = 75%.
//     Sustainable growth = 15% x 75% = 11.25%. Opening assets 16,000,000 = 2.0 x equity.
//     Target 20%: assets must grow 3,200,000. Retained 900,000 + borrowings in step 900,000 = 1,800,000. Gap 1,400,000
//     (700,000 of it equity at the same mix). If all borrowed: assets 19,200,000 / equity 8,900,000 = 2.157.
const sg = m.sustainableGrowth({ profit: 1.2e6, dividends: 3e5, equity: 8e6, assets: 1.6e7, targetPct: 20 });
near("sgr return on equity %", sg.roe, 15, 0.0001);
near("sgr retention %", sg.retention, 75, 0.0001);
near("sgr rate %", sg.rate, 11.25, 0.0001);
near("sgr assets needed", sg.assetsNeeded, 3200000);
near("sgr funded", sg.funded, 1800000);
near("sgr gap", sg.gap, 1400000);
near("sgr equity gap", sg.equityGap, 700000);
near("sgr assets to equity if borrowed", sg.gearingIfBorrowed, 2.157, 0.001);

// 47. Early payment discount, 2/10 net 30 on 100,000. 2 / 98 = 2.0408% for 20 days. 365 / 20 = 18.25 periods.
//     Simple: 2.0408% x 18.25 = 37.24%. Compound: 1.020408^18.25 = e^(18.25 x 0.0202027) = e^0.368699 = 1.44585 -> 44.59%.
//     Pay 98,000 on day 10 and save 2,000. Borrowing 98,000 for 20 days at 9% = 98,000 x 0.09 x 20 / 365 = 483.29. Net gain 1,516.71.
const epd = m.earlyPaymentDiscount({ discountPct: 2, discountDays: 10, netDays: 30, invoice: 1e5, borrowPct: 9 });
near("discount simple rate %", epd.simple, 37.24, 0.005);
near("discount compound rate %", epd.compound, 44.59, 0.005);
near("discount saved", epd.saved, 2000);
near("discount borrowing cost", epd.borrowCost, 483.29, 0.005);
near("discount net gain", epd.net, 1516.71, 0.005);

// 48. Month-end close checklist. Ticks by phase: 4 + 3 + 3 + 2 = 12 of 20 = 60%. Seven steps feed a lender's pack;
//     bank reconciliation, payables, loan balances and management accounts are done, so 4 of 7. Weakest phase: review, 2 of 5.
const mec = m.checklistScore([
  { name: "Before month end", items: [T, T, T, F, T], flags: [F, F, F, F, F] },
  { name: "Days 1 to 2", items: [T, T, F, T, F], flags: [T, F, T, T, T] },
  { name: "Days 3 to 4", items: [T, F, T, T, F], flags: [F, F, F, T, F] },
  { name: "Day 5", items: [F, T, T, F, F], flags: [F, F, T, T, F] },
]);
near("close score", mec.score, 60, 0.0001);
near("close steps done", mec.have, 12, 0.0001);
near("close lender steps", mec.flagged, 7, 0.0001);
near("close lender steps done", mec.flaggedHave, 4, 0.0001);
if (mec.weakest?.name !== "Day 5") { bad++; console.log("FAIL close weakest phase", mec.weakest?.name); } else console.log("ok   close weakest phase: Day 5, 2 of 5");

// 49. Audit readiness. Ticks by area: 4 + 2 + 3 + 2 = 11 of 20 = 55%. 9 missing. First weakest area: accounting policies, 2 of 5.
const aud = m.checklistScore([
  { name: "Reconciliations", items: [T, T, F, T, T] },
  { name: "Accounting policies", items: [T, T, F, F, F] },
  { name: "Schedules", items: [T, T, T, F, F] },
  { name: "Controls and records", items: [T, F, T, F, F] },
]);
near("audit score", aud.score, 55, 0.0001);
near("audit missing", aud.missing, 9, 0.0001);
if (aud.weakest?.name !== "Accounting policies") { bad++; console.log("FAIL audit weakest area", aud.weakest?.name); } else console.log("ok   audit weakest area: accounting policies, 2 of 5");

// 50. Rule of 40. Revenue 10,000,000 -> 13,000,000 = 30% growth. EBITDA -650,000 / 13,000,000 = -5%. Score 25, 15 short.
//     At 30% growth the margin must be 10% = 1,300,000 of EBITDA, 1,950,000 more. At a -5% margin growth must be 45% = 14,500,000.
const r40 = m.ruleOf40({ prior: 1e7, revenue: 1.3e7, ebitda: -650000 });
near("rule of 40 growth %", r40.growth, 30, 0.0001);
near("rule of 40 margin %", r40.margin, -5, 0.0001);
near("rule of 40 score", r40.score, 25, 0.0001);
near("rule of 40 ebitda needed", r40.ebitdaNeeded, 1300000);
near("rule of 40 ebitda change", r40.ebitdaChange, 1950000);
near("rule of 40 revenue needed", r40.revenueNeeded, 14500000);

// 51. Burn multiple. ARR 4,000,000 -> 6,000,000 = net new ARR 2,000,000. Net burn 3,000,000.
//     Burn multiple = 3,000,000 / 2,000,000 = 1.50. ARR per dollar burned = 0.6667. ARR growth 50%.
//     Target 1.0: burn would have to be 2,000,000 (1,000,000 less), or net new ARR 3,000,000 (1,000,000 more).
const b6bm = m.burnMultiple({ startArr: 4e6, endArr: 6e6, burn: 3e6, target: 1 });
near("burn multiple net new arr", b6bm.netNew, 2000000);
near("burn multiple", b6bm.multiple, 1.5, 0.0001);
near("burn multiple arr per dollar", b6bm.arrPerDollar, 0.6667, 0.0001);
near("burn multiple growth %", b6bm.growthPct, 50, 0.0001);
near("burn multiple burn cut", b6bm.burnCut, 1000000);
near("burn multiple arr at target", b6bm.netNewAtTarget, 3000000);

// 52. LTV to CAC. Margin a month = 500 x 0.80 = 400. Lifetime = 1 / 0.02 = 50 months. LTV = 400 x 50 = 20,000.
//     CAC 6,000: ratio = 3.333, payback = 6,000 / 400 = 15 months, LTV less CAC = 14,000.
//     Target 3.0: CAC up to 20,000 / 3 = 6,666.67; churn up to 400 / (3 x 6,000) = 2.2222% a month.
const b6lc = m.ltvCac({ arpa: 500, marginPct: 80, churnPct: 2, cac: 6000, target: 3 });
near("ltv", b6lc.ltv, 20000);
near("ltv lifetime months", b6lc.lifetime, 50, 0.0001);
near("ltv to cac", b6lc.ratio, 3.3333, 0.0001);
near("cac payback months", b6lc.payback, 15, 0.0001);
// With churn: expected gross profit by month n = 400 x (1 - 0.98^n) / 0.02. Equal to 6,000 when 0.98^n = 0.70,
// n = ln 0.70 / ln 0.98 = -0.356675 / -0.020203 = 17.65 months.
near("cac payback with churn", b6lc.paybackChurn, 17.65, 0.01);
near("ltv cac at target", b6lc.cacAtTarget, 6666.67, 0.01);
near("ltv churn at target %", b6lc.churnAtTargetPct, 2.2222, 0.0001);

// 53. Revenue retention. Start 5,000,000 + expansion 600,000 - contraction 150,000 - churn 250,000 = 5,200,000.
//     NRR = 5,200,000 / 5,000,000 = 104%. GRR = (5,000,000 - 400,000) / 5,000,000 = 92%.
//     Expansion 12% of start, losses 8%, expansion covers losses 600,000 / 400,000 = 1.5 times.
const b6rr = m.revenueRetention({ start: 5e6, expansion: 6e5, contraction: 1.5e5, churn: 2.5e5 });
near("nrr %", b6rr.nrr, 104, 0.0001);
near("grr %", b6rr.grr, 92, 0.0001);
near("nrr ending revenue", b6rr.end, 5200000);
near("nrr expansion %", b6rr.expansionPct, 12, 0.0001);
near("nrr lost %", b6rr.lostPct, 8, 0.0001);
near("nrr cover", b6rr.cover, 1.5, 0.0001);

// 54. Loan-to-value. Loan 6,000,000 / value 10,000,000 = 60%. With prior charges 1,000,000: 7,000,000 / 10,000,000 = 70%.
//     Target 75%: largest loan = 7,500,000 - 1,000,000 = 6,500,000, room 500,000.
//     Value at which 7,000,000 is 75% = 9,333,333, a fall of 6.667%. Cushion = 3,000,000 = 30%.
const b6lv = m.loanToValue({ value: 1e7, loan: 6e6, prior: 1e6, targetPct: 75 });
near("ltv %", b6lv.ltv, 60, 0.0001);
near("combined ltv %", b6lv.cltv, 70, 0.0001);
near("ltv max loan", b6lv.maxLoan, 6500000);
near("ltv room", b6lv.room, 500000);
near("ltv value at target", b6lv.valueAtTarget, 9333333, 1);
near("ltv fall %", b6lv.fallPct, 6.667, 0.001);
near("ltv cushion", b6lv.cushion, 3000000);

// 55. Loan pricing. Capital 15%, so 85% is borrowed at 7%: 0.85 x 7 = 5.95. Break-even = 5.95 + 2 + 1.5 = 9.45%.
//     Target return 18% on 15% capital = 2.70. Target rate = 12.15%. Spread over cost of funds = 5.15 points.
//     On 1,000,000: income 121,500 - funding 59,500 - operating 20,000 - loss 15,000 = 27,000 = 18% of 150,000.
//     At 11%: (11 - 9.45) / 0.15 = 10.333% return; profit 15,500.
const b6lp = m.loanPricing({ loan: 1e6, fundsPct: 7, opexPct: 2, lossPct: 1.5, capitalPct: 15, targetPct: 18, ratePct: 11 });
near("loan pricing break-even %", b6lp.breakEven, 9.45, 0.0001);
near("loan pricing target rate %", b6lp.targetRate, 12.15, 0.0001);
near("loan pricing spread", b6lp.spread, 5.15, 0.0001);
near("loan pricing income", b6lp.income, 121500);
near("loan pricing funding cost", b6lp.fundingCost, 59500);
near("loan pricing profit", b6lp.profit, 27000);
near("loan pricing roe at rate %", b6lp.roeAtRate, 10.3333, 0.0001);
near("loan pricing profit at rate", b6lp.profitAtRate, 15500);

// 56. Net interest margin. NII = 12,000,000 - 5,000,000 = 7,000,000. NIM = 7,000,000 / 100,000,000 = 7.00%.
//     Yield = 12%. Cost of funds = 5,000,000 / 80,000,000 = 6.25%. Spread = 5.75 points.
//     20,000,000 of assets carry no interest cost: 20,000,000 x 6.25% = 1,250,000 = 1.25 points = NIM - spread.
//     Cost of funds up 1 point: expense up 800,000, NII 6,200,000, NIM 6.20%.
const b6ni = m.netInterestMargin({ income: 1.2e7, expense: 5e6, assets: 1e8, liabilities: 8e7, shockPts: 1 });
near("nim net interest income", b6ni.nii, 7000000);
near("nim %", b6ni.nim, 7, 0.0001);
near("nim yield %", b6ni.yieldPct, 12, 0.0001);
near("nim cost of funds %", b6ni.cof, 6.25, 0.0001);
near("nim spread", b6ni.spread, 5.75, 0.0001);
near("nim free funds benefit", b6ni.freeBenefit, 1.25, 0.0001);
near("nim extra expense", b6ni.extra, 800000);
near("nim after shock %", b6ni.nimShocked, 6.2, 0.0001);

// 57. Expected credit loss. 8,000,000 x 2% x 50% = 80,000. 1,000,000 x 10% x 50% = 50,000.
//     600,000 x 30% x 60% = 108,000. 400,000 x 100% x 70% = 280,000. Total 518,000 on 10,000,000 = 5.18%.
//     Over-90 bucket = 280,000 / 518,000 = 54.05% of the loss on 4% of the exposure. Provision 400,000: short 118,000.
const b6ec = m.expectedCreditLoss({ buckets: [{ exposure: 8e6, pdPct: 2, lgdPct: 50 }, { exposure: 1e6, pdPct: 10, lgdPct: 50 }, { exposure: 6e5, pdPct: 30, lgdPct: 60 }, { exposure: 4e5, pdPct: 100, lgdPct: 70 }], provision: 4e5 });
near("ecl bucket 1", b6ec.rows[0].loss, 80000);
near("ecl bucket 3", b6ec.rows[2].loss, 108000);
near("ecl total", b6ec.loss, 518000);
near("ecl % of exposure", b6ec.lossPct, 5.18, 0.0001);
near("ecl top share %", b6ec.topSharePct, 54.054, 0.001);
near("ecl top exposure %", b6ec.topExposurePct, 4, 0.0001);
near("ecl shortfall", b6ec.shortfall, 118000);
if (b6ec.top !== 3) { bad++; console.log("FAIL ecl largest bucket", b6ec.top); } else console.log("ok   ecl largest bucket is over 90 days");

// 58. Flat to reducing rate. 100,000 at 10% flat for 3 years: interest = 30,000, 36 payments of 130,000 / 36 = 3,611.11.
//     Reducing-balance rate r a month solves 3,611.11 x (1 - (1 + r)^-36) / r = 100,000.
//     At r = 1.49%: 1.0149^-36 = 0.587172, factor = 0.412828 / 0.0149 = 27.7066, PV = 100,052. At r = 1.50%: 1.015^-36 = 0.585090,
//     factor = 27.6607, PV = 99,886. Interpolating: r = 1.4931% a month = 17.92% a year. Effective = 1.014931^12 - 1 = 19.46%.
//     A reducing loan at 10%: r = 0.8333%, 1.008333^-36 = 0.741740, payment = 833.33 / 0.258260 = 3,226.72, interest 16,162.
const b6fr = m.flatToReducing({ principal: 1e5, flatPct: 10, years: 3, perYear: 12 });
near("flat total interest", b6fr.interest, 30000);
near("flat payment", b6fr.payment, 3611.11, 0.01);
near("flat reducing rate %", b6fr.reducingPct, 17.92, 0.01);
near("flat effective rate %", b6fr.effectivePct, 19.46, 0.02);
near("flat ratio", b6fr.ratio, 1.792, 0.001);
near("flat payment at quoted reducing", b6fr.payAtQuoted, 3226.72, 0.05);
near("flat interest at quoted reducing", b6fr.interestAtQuoted, 16162, 2);
near("flat extra interest", b6fr.extraInterest, 13838, 2);

// 59. Portfolio at risk. Gross = 8,500,000 + 600,000 + 400,000 + 200,000 + 300,000 = 10,000,000.
//     PAR 30 = (400,000 + 200,000 + 300,000) / 10,000,000 = 9.0%. PAR 60 = 500,000 = 5.0%. PAR 90 = 300,000 = 3.0%. PAR 1 = 15.0%.
//     Write-off ratio = 250,000 / 9,500,000 = 2.632%. PAR 30 plus write-offs = 11.632%.
const b6pr = m.portfolioAtRisk({ current: 8.5e6, d1to30: 6e5, d31to60: 4e5, d61to90: 2e5, over90: 3e5, writeOffs: 2.5e5, average: 9.5e6 });
near("par gross", b6pr.gross, 10000000);
near("par 30 %", b6pr.par30, 9, 0.0001);
near("par 60 %", b6pr.par60, 5, 0.0001);
near("par 90 %", b6pr.par90, 3, 0.0001);
near("par 1 %", b6pr.par1, 15, 0.0001);
near("par write-off %", b6pr.writeOffPct, 2.632, 0.001);
near("par 30 plus write-offs %", b6pr.par30PlusWriteOffs, 11.632, 0.001);

// 60. Roll rates. Current to 1-30: 450,000 / 9,000,000 = 5%. 1-30 to 31-60: 150,000 / 500,000 = 30%.
//     31-60 to 61-90: 80,000 / 200,000 = 40%. 61-90 to over 90: 60,000 / 100,000 = 60%.
//     Flow to over 90: current 5% x 30% x 40% x 60% = 0.36%; 1-30: 7.2%; 31-60: 24%; 61-90: 60%.
//     On this month's balances: 9,100,000 x 0.36% = 32,760; 450,000 x 7.2% = 32,400; 150,000 x 24% = 36,000; 80,000 x 60% = 48,000.
//     Total 149,160 on a book of 9,780,000 = 1.525%.
const b6ro = m.rollRates({ prev: { current: 9e6, d1to30: 5e5, d31to60: 2e5, d61to90: 1e5 }, now: { current: 9.1e6, d1to30: 4.5e5, d31to60: 1.5e5, d61to90: 8e4, over90New: 6e4 } });
near("roll current to 1-30 %", b6ro.ratesPct[0], 5, 0.0001);
near("roll 1-30 to 31-60 %", b6ro.ratesPct[1], 30, 0.0001);
near("roll 31-60 to 61-90 %", b6ro.ratesPct[2], 40, 0.0001);
near("roll 61-90 to over 90 %", b6ro.ratesPct[3], 60, 0.0001);
near("roll flow from current %", b6ro.flowPct[0], 0.36, 0.0001);
near("roll flow from 1-30 %", b6ro.flowPct[1], 7.2, 0.0001);
near("roll amount from current", b6ro.amounts[0], 32760);
near("roll total", b6ro.total, 149160);
near("roll total %", b6ro.totalPct, 1.525, 0.001);

/* ---------------- batch 7 (28 Dec 2026) ---------------- */

// 61. Capital adequacy. Tier 1 12,000,000 + Tier 2 3,000,000 = 15,000,000 of capital.
//     Risk-weighted assets: 10,000,000 x 0% = 0; 20,000,000 x 20% = 4,000,000; 30,000,000 x 50% = 15,000,000;
//     60,000,000 x 100% = 60,000,000; 4,000,000 x 150% = 6,000,000. Total 85,000,000 on assets of 124,000,000 (68.548%).
//     Ratio = 15 / 85 = 17.647%. Tier 1 ratio = 12 / 85 = 14.118%.
//     At a 10.5% minimum: required = 8,925,000; surplus = 6,075,000; largest RWA = 15,000,000 / 0.105 = 142,857,143;
//     room = 57,857,143 of new lending at a 100% weight. Each 1,000,000 of it uses 105,000 of capital.
const b7ca = m.capitalAdequacy({ tier1: 12e6, tier2: 3e6, buckets: [{ weightPct: 0, amount: 10e6 }, { weightPct: 20, amount: 20e6 }, { weightPct: 50, amount: 30e6 }, { weightPct: 100, amount: 60e6 }, { weightPct: 150, amount: 4e6 }], minPct: 10.5, growWeightPct: 100 });
near("car rwa", b7ca.rwa, 85000000);
near("car ratio %", b7ca.carPct, 17.647, 0.001);
near("car tier 1 %", b7ca.tier1Pct, 14.118, 0.001);
near("car rwa density %", b7ca.densityPct, 68.548, 0.001);
near("car required", b7ca.required, 8925000);
near("car surplus", b7ca.surplus, 6075000);
near("car room lending", b7ca.roomLending, 57857143, 1);
near("car capital per million", b7ca.capitalPerMillion, 105000);

// 62. Weighted average life. Principal 1.0M, 1.5M, 2.0M, 2.5M, 3.0M at the end of years 1 to 5 = 10,000,000.
//     Year x principal: 1.0 + 3.0 + 6.0 + 10.0 + 15.0 = 35.0M. 35.0 / 10.0 = 3.5 years. Final maturity 5 years.
//     Half the principal is back in year 4 (cumulative 1.0, 2.5, 4.5, 7.0). Level repayment over 5 years: (5 + 1) / 2 = 3.0 years.
//     Interest at 9% on opening balances 10.0, 9.0, 7.5, 5.5, 3.0 = 35.0M x 9% = 3,150,000 = 9% x 3.5 x 10,000,000.
const b7wal = m.weightedAverageLife({ principal: [1e6, 1.5e6, 2e6, 2.5e6, 3e6, 0, 0, 0], perYear: 1, ratePct: 9 });
near("wal years", b7wal.wal, 3.5, 0.0001);
near("wal final", b7wal.finalYears, 5, 0.0001);
near("wal half back", b7wal.halfYears, 4, 0.0001);
near("wal level", b7wal.levelWal, 3, 0.0001);
near("wal interest", b7wal.interest, 3150000);
// Quarterly: the same five repayments a quarter apart give 3.5 quarters = 0.875 years.
near("wal quarterly", m.weightedAverageLife({ principal: [1e6, 1.5e6, 2e6, 2.5e6, 3e6], perYear: 4, ratePct: 9 }).wal, 0.875, 0.0001);

// 63. Fund performance. Paid in 4.0M + 3.0M + 3.0M = 10.0M. Distributed 1.0 + 2.0 + 3.0 + 2.0 = 8.0M. NAV 6.0M.
//     DPI = 0.80, RVPI = 0.60, TVPI = 1.40. Net flows a year apart: -4.0, -3.0, -2.0, +2.0, +3.0, +8.0 (the last includes NAV).
//     At 10.49% the present values are -4.0000, -2.7152, -1.6383, +1.4827, +2.0129, +4.8582 = +0.0003, so IRR = 10.49%.
//     NAV marked down 20% to 4.8M: TVPI 1.28; last flow 6.8; at 7.75%: -4.0000 -2.7842 -1.7226 +1.5987 +2.2256 +4.6819 = -0.0006.
//     NAV at zero: last flow 2.0; at -7.51%: -4.0000 -3.2436 -2.3380 +2.5278 +4.0996 +2.9550 = +0.0008.
const b7fp = m.fundPerformance({ contributions: [4e6, 3e6, 3e6, 0, 0, 0], distributions: [0, 0, 1e6, 2e6, 3e6, 2e6], nav: 6e6, markdownPct: 20 });
near("fund dpi", b7fp.dpi, 0.8, 0.0001);
near("fund rvpi", b7fp.rvpi, 0.6, 0.0001);
near("fund tvpi", b7fp.tvpi, 1.4, 0.0001);
near("fund irr %", b7fp.irr, 10.49, 0.005);
near("fund tvpi marked", b7fp.tvpiMarked, 1.28, 0.0001);
near("fund irr marked %", b7fp.irrMarked, 7.75, 0.005);
near("fund irr cash only %", b7fp.irrCash, -7.51, 0.005);
near("fund nav share %", b7fp.navShare, 42.857, 0.001);

// 64. Distribution waterfall. Contributed 100.0M, proceeds 200.0M after 5 years, 8% preferred return, 100% catch-up, 20% carry.
//     Tier 1: 100,000,000 to LPs. Tier 2: 100M x (1.08^5 - 1) = 100M x 0.4693280768 = 46,932,808 to LPs.
//     Tier 3: 0.20 x 46,932,808 / (1.00 - 0.20) = 11,733,202 to the GP. Left: 200M - 158,666,010 = 41,333,990:
//     80% = 33,067,192 to LPs, 20% = 8,266,798 to the GP. GP 20,000,000 = 20% of the 100M profit. LPs 180,000,000 = 1.80x.
//     LP rate = 1.8^(1/5) - 1 = 12.475%. Gross = 2^(1/5) - 1 = 14.870%.
const b7wf = m.distributionWaterfall({ contributed: 100e6, proceeds: 200e6, prefPct: 8, years: 5, catchUpPct: 100, carryPct: 20 });
near("waterfall pref", b7wf.tiers[1].lp, 46932808, 1);
near("waterfall catch-up", b7wf.tiers[2].gp, 11733202, 1);
near("waterfall split lp", b7wf.tiers[3].lp, 33067192, 1);
near("waterfall split gp", b7wf.tiers[3].gp, 8266798, 1);
near("waterfall gp", b7wf.gp, 20000000, 1);
near("waterfall lp", b7wf.lp, 180000000, 1);
near("waterfall lp irr %", b7wf.lpIrr, 12.475, 0.001);
near("waterfall gross irr %", b7wf.grossIrr, 14.87, 0.001);
// Proceeds of 150.0M: 100M back, 46,932,808 of preferred return, the last 3,067,192 all to the GP in the catch-up.
const b7wf2 = m.distributionWaterfall({ contributed: 100e6, proceeds: 150e6, prefPct: 8, years: 5, catchUpPct: 100, carryPct: 20 });
near("waterfall 150 gp", b7wf2.gp, 3067192, 1);
near("waterfall 150 gp share %", b7wf2.gpSharePct, 6.134, 0.001);

// 65. Gross to net. 10,000,000 at 20% gross for 5 years = 10M x 2.48832 = 24,883,200. Fees 2% x 10M x 5 = 1,000,000.
//     Profit = 24,883,200 - 10,000,000 - 1,000,000 = 13,883,200. Preferred return = 4,693,281, cleared.
//     Full catch-up reached at 4,693,281 / 0.8 = 5,866,601, so carry = 20% x 13,883,200 = 2,776,640.
//     Net = 10,000,000 + 13,883,200 - 2,776,640 = 21,106,560 = 2.110656x. Net rate = 2.110656^(1/5) - 1 = 16.114%.
//     After fees only: 23,883,200 = 2.38832x -> 19.020%. Fees cost 0.980 points, carry 2.906, total 3.886.
//     Fees and carry 3,776,640 / gross profit 14,883,200 = 25.375%.
const b7gn = m.grossToNet({ commitment: 10e6, grossPct: 20, feePct: 2, carryPct: 20, prefPct: 8, years: 5 });
near("gross to net gross value", b7gn.grossValue, 24883200);
near("gross to net carry", b7gn.carried, 2776640);
near("gross to net net", b7gn.net, 21106560);
near("gross to net multiple", b7gn.netMultiple, 2.110656, 0.000001);
near("gross to net irr %", b7gn.netIrr, 16.114, 0.001);
near("gross to net drag", b7gn.dragPts, 3.886, 0.001);
near("gross to net fee drag", b7gn.feeDragPts, 0.98, 0.001);
near("gross to net cost share %", b7gn.costSharePct, 25.375, 0.001);

// 66. Yield to maturity. Face 1,000, price 950, 8% coupon paid twice a year (40 each), 5 years = 10 payments.
//     Try 9.27% a year = 4.635% a half year. 1.04635^10 = 1.573149. Annuity factor = (1 - 1/1.573149) / 0.04635 = 7.860457.
//     Coupons 40 x 7.860457 = 314.42. Face 1,000 / 1.573149 = 635.67. Total 950.09, against a price of 950: yield = 9.27%.
//     Current yield = 80 / 950 = 8.421%. Effective = 1.04636^2 - 1 = 9.487%. Cash back 400 + 1,000 = 1,400; gain 450.
const b7y = m.yieldToMaturity({ price: 950, face: 1000, couponPct: 8, years: 5, perYear: 2 });
near("ytm %", b7y.ytm, 9.27, 0.005);
near("ytm price at 9.27%", m.bondPrice(1000, 8, 5, 2, 9.27), 950.09, 0.01);
near("ytm current yield %", b7y.currentYield, 8.421, 0.001);
near("ytm effective %", b7y.effective, 9.487, 0.001);
near("ytm gain", b7y.gain, 450, 0.001);
// One point higher, 10.2723% = 5.13613% a half year: factor 7.670941, discount 0.606010. 40 x 7.670941 + 606.01 = 912.85.
near("ytm price one point up", b7y.priceUp1, 912.85, 0.01);
near("ytm price change %", b7y.priceUp1Pct, -3.911, 0.001);
// A bond at par yields its coupon.
near("ytm at par", m.yieldToMaturity({ price: 1000, face: 1000, couponPct: 8, years: 5, perYear: 2 }).ytm, 8, 0.0001);

// 67. Commitment pacing. Portfolio 100.0M growing 5% a year: 100M x 1.05^5 = 127,628,156. Target 20% = 25,525,631.
//     Private NAV today 5.0M, no unfunded. NAV grows 10% and distributes 15% a year: 5M x 0.95^5 = 5M x 0.7737809 = 3,868,905.
//     Per 1 committed at the start of each year, calls of 30% of unfunded:
//       unfunded before calls 1.0, 1.7, 2.19, 2.533, 2.7731; calls 0.3, 0.51, 0.657, 0.7599, 0.83193; unfunded at year 5 = 1.94117.
//       NAV: 0.3; 0.3 x 0.95 + 0.51 = 0.795; 0.795 x 0.95 + 0.657 = 1.41225; x 0.95 + 0.7599 = 2.1015375; x 0.95 + 0.83193 = 2.828390625.
//     Commitment = (25,525,631 - 3,868,905) / 2.828390625 = 7,656,908 a year. Unfunded at year 5 = 1.94117 x 7,656,908 = 14,863,360.
//     NAV plus unfunded = 40,388,991 = 31.646% of the portfolio. With no new commitments: 3,868,905 / 127,628,156 = 3.031%.
const b7cp = m.commitmentPacing({ portfolio: 100e6, targetPct: 20, nav: 5e6, unfunded: 0, portfolioGrowthPct: 5, callPct: 30, distPct: 15, growthPct: 10, years: 5 });
near("pacing target nav", b7cp.targetNav, 25525631, 1);
near("pacing nav no commitments", b7cp.navNoCommit, 3868905, 1);
near("pacing nav per unit", b7cp.perUnit, 2.828390625, 0.0000001);
near("pacing commitment", b7cp.commit, 7656908, 2);
near("pacing unfunded", b7cp.unfundedEnd, 14863360, 5);
near("pacing exposure %", b7cp.exposurePct, 31.646, 0.001);
near("pacing year 1 calls", b7cp.rows[0].calls, 2297072, 2);
near("pacing year 1 nav", b7cp.rows[0].nav, 7047072, 2);
near("pacing year 5 allocation %", b7cp.rows[4].allocationPct, 20, 0.0001);

// 68. Public market equivalent. Same fund as 63. Index 100, 108, 115, 125, 130, 145.
//     Contributions grown to the end: 4.0M x 145/100 = 5,800,000; 3.0M x 145/108 = 4,027,778; 3.0M x 145/115 = 3,782,609. Total 13,610,386.
//     Distributions: 1.0M x 145/115 = 1,260,870; 2.0M x 145/125 = 2,320,000; 3.0M x 145/130 = 3,346,154; 2.0M x 1 = 2,000,000. Total 8,927,023.
//     KS-PME = (8,927,023 + 6,000,000) / 13,610,386 = 1.0967. Excess = 1,316,637.
//     Index-adjusted net flows (M): -5.8, -4.027778, -2.521739, +2.32, +3.346154, +8.0.
//     At 2.79%: -5.8000 -3.9185 -2.3867 +2.1362 +2.9974 +6.9717 = +0.0001, so direct alpha = 2.79% a year.
//     Index: (145 / 100)^(1/5) - 1 = 7.714% a year. Fund IRR 10.49% (from 63).
const b7pme = m.publicMarketEquivalent({ contributions: [4e6, 3e6, 3e6, 0, 0, 0], distributions: [0, 0, 1e6, 2e6, 3e6, 2e6], index: [100, 108, 115, 125, 130, 145], nav: 6e6 });
near("pme fv contributions", b7pme.fvContributions, 13610386, 1);
near("pme fv distributions", b7pme.fvDistributions, 8927023, 1);
near("pme ratio", b7pme.pme, 1.0967, 0.0001);
near("pme excess", b7pme.excess, 1316637, 1);
near("pme direct alpha %", b7pme.directAlpha, 2.79, 0.005);
near("pme index return %", b7pme.indexReturn, 7.714, 0.001);
near("pme fund irr %", b7pme.fundIrr, 10.49, 0.005);
// A fund that only matches the index: 100 in at 100, 150 out at 150. PME 1.00, direct alpha 0.
const b7pme0 = m.publicMarketEquivalent({ contributions: [100, 0], distributions: [0, 0], index: [100, 150], nav: 150 });
near("pme matches index", b7pme0.pme, 1, 0.0000001);
near("pme matches index alpha", b7pme0.directAlpha, 0, 0.0000001);

// 69. Levered credit fund. Equity 50.0M, borrowings 1.0x = 50.0M, assets 100.0M.
//     Income 11% x 100M = 11,000,000. Losses 1.5% x 100M = 1,500,000. Interest 7% x 50M = 3,500,000. Fee 1.5% x 50M = 750,000.
//     Net 5,250,000 = 10.5% of equity. Unlevered: 11 - 1.5 - 1.5 = 8.0%. Borrowing adds 2.5 points.
//     Zero return when losses = 11 - (1 x 7 + 1.5) / 2 = 6.75% of assets. Borrowing stops helping at 11 - 7 = 4.0%.
//     Losses doubled to 3.0%: 2 x 8 - 7 - 1.5 = 7.5%.
const b7lv = m.leveredReturn({ equity: 50e6, yieldPct: 11, leverage: 1, costPct: 7, lossPct: 1.5, feePct: 1.5, otherPct: 0 });
near("levered net %", b7lv.net, 10.5, 0.0001);
near("levered net amount", b7lv.netAmount, 5250000);
near("levered unlevered %", b7lv.unlevered, 8, 0.0001);
near("levered lift", b7lv.liftPts, 2.5, 0.0001);
near("levered break-even loss %", b7lv.breakEvenLossPct, 6.75, 0.0001);
near("levered leverage stops %", b7lv.leverageStopsPct, 4, 0.0001);
near("levered at double loss %", b7lv.netAtDoubleLoss, 7.5, 0.0001);

// 70. CPR, CDR and SMM. Opening balance 100,000,000, scheduled principal 1,000,000, prepayments 990,000, new defaults 200,000.
//     SMM = 990,000 / (100,000,000 - 1,000,000) = 1.00%. CPR = 1 - 0.99^12 = 1 - 0.886385 = 11.3615%.
//     MDR = 200,000 / 100,000,000 = 0.20%. CDR = 1 - 0.998^12 = 1 - 0.976262 = 2.3738%.
//     Reverse: 10% CPR -> 1 - 0.9^(1/12) = 1 - 0.991258 = 0.8742% SMM. 3% CDR -> 1 - 0.97^(1/12) = 1 - 0.997465 = 0.2535% MDR.
//     Closing balance = 100,000,000 - 1,000,000 - 990,000 - 200,000 = 97,810,000.
const b7pr = m.prepaymentRates({ opening: 100e6, scheduled: 1e6, prepaid: 990000, defaults: 200000, cprPct: 10, cdrPct: 3 });
near("smm %", b7pr.smmPct, 1, 0.0001);
near("cpr %", b7pr.cprPct, 11.3615, 0.0001);
near("mdr %", b7pr.mdrPct, 0.2, 0.0001);
near("cdr %", b7pr.cdrPct, 2.3738, 0.0001);
near("smm from 10% cpr", b7pr.smmFromCprPct, 0.8742, 0.0001);
near("mdr from 3% cdr", b7pr.mdrFromCdrPct, 0.2535, 0.0001);
near("pool closing balance", b7pr.closing, 97810000);

// Figures quoted in the paired posts, on the same inputs with one change each.
// 61: profit of 2,000,000 retained: 17,000,000 / 85,000,000 = 20.0%. A 1,000,000 loss: 14 / 85 = 16.47%.
near("car after retained profit %", m.capitalAdequacy({ tier1: 14e6, tier2: 3e6, buckets: [{ weightPct: 100, amount: 85e6 }], minPct: 10.5, growWeightPct: 100 }).carPct, 20, 0.0001);
near("car after loss %", m.capitalAdequacy({ tier1: 11e6, tier2: 3e6, buckets: [{ weightPct: 100, amount: 85e6 }], minPct: 10.5, growWeightPct: 100 }).carPct, 16.47, 0.005);
// 62: the same repayments one year later (years 2 to 6): 3.5 + 1 = 4.5 years.
near("wal with a grace year", m.weightedAverageLife({ principal: [0, 1e6, 1.5e6, 2e6, 2.5e6, 3e6], perYear: 1, ratePct: 9 }).wal, 4.5, 0.0001);
// 64: no catch-up: 20% x (200,000,000 - 146,932,808) = 20% x 53,067,192 = 10,613,438.
near("waterfall no catch-up gp", m.distributionWaterfall({ contributed: 100e6, proceeds: 200e6, prefPct: 8, years: 5, catchUpPct: 0, carryPct: 20 }).gp, 10613438, 1);
// 65: 8% gross: 14,693,281 - 10,000,000 - 1,000,000 = 3,693,281 < preferred return 4,693,281: no carry.
//     Net 13,693,281 = 1.3693281x; ln = 0.314321; / 5 = 0.062864; e^0.062864 = 1.06488 -> 6.49%.
const b7gn8 = m.grossToNet({ commitment: 10e6, grossPct: 8, feePct: 2, carryPct: 20, prefPct: 8, years: 5 });
near("gross to net at 8% carry", b7gn8.carried, 0, 0.0001);
near("gross to net at 8% irr %", b7gn8.netIrr, 6.49, 0.005);
// 66: price 1,050: current yield 80 / 1,050 = 7.619%. At 6.80% (3.4% a half year) the price is 1,050.15, so yield = 6.80%.
const b7y2 = m.yieldToMaturity({ price: 1050, face: 1000, couponPct: 8, years: 5, perYear: 2 });
near("ytm at 1,050 %", b7y2.ytm, 6.8, 0.005);
near("ytm at 1,050 current yield %", b7y2.currentYield, 7.619, 0.001);
// 67: distributions 10%: NAV with no commitments stays 5,000,000 (x 1.00^5). Per unit: 0.3; 0.3 + 0.51 = 0.81; 1.467; 2.2269; 3.05883.
//     (25,525,631 - 5,000,000) / 3.05883 = 6,710,288.
near("pacing at 10% distributions", m.commitmentPacing({ portfolio: 100e6, targetPct: 20, nav: 5e6, unfunded: 0, portfolioGrowthPct: 5, callPct: 30, distPct: 10, growthPct: 10, years: 5 }).commit, 6710288, 2);
// 68: NAV 4,800,000: (8,927,023 + 4,800,000) / 13,610,386 = 1.0086.
near("pme nav marked down", m.publicMarketEquivalent({ contributions: [4e6, 3e6, 3e6, 0, 0, 0], distributions: [0, 0, 1e6, 2e6, 3e6, 2e6], index: [100, 108, 115, 125, 130, 145], nav: 4.8e6 }).pme, 1.0086, 0.0001);
// 69: 1.5x: 2.5 x 9.5 - 1.5 x 7 - 1.5 = 11.75%.
near("levered at 1.5x %", m.leveredReturn({ equity: 50e6, yieldPct: 11, leverage: 1.5, costPct: 7, lossPct: 1.5, feePct: 1.5, otherPct: 0 }).net, 11.75, 0.0001);

// ---- batch 8 (28 Dec 2026): commodities and maritime ----
// 71. Trade margin. 30,000 t bought at 400, sold at 430. Purchase 12,000,000; sales 12,900,000; gross 900,000 = 30.00/t = 7.5% of cost.
//     Freight 15 x 30,000 = 450,000. Other 2 x 30,000 = 60,000. Loan = 90% x 12,000,000 = 10,800,000.
//     Interest = 10,800,000 x 8% x 45 / 360 = 108,000 = 3.60/t. Costs per tonne = 15 + 2 + 3.60 = 20.60.
//     Net = 900,000 - 450,000 - 60,000 - 108,000 = 282,000 = 9.40/t. Own cash = 1,200,000 + 450,000 + 60,000 = 1,710,000.
//     Return = 282,000 / 1,710,000 = 16.491%. x 360 / 45 = 131.93%. Break-even sale price = 400 + 20.60 = 420.60; 9.40 / 430 = 2.186%.
const b8tm = m.tradeMargin({ volume: 30000, buy: 400, sell: 430, freight: 15, other: 2, ratePct: 8, days: 45, financedPct: 90 });
near("trade gross", b8tm.gross, 900000, 0.01);
near("trade gross per t", b8tm.grossPerT, 30, 0.0001);
near("trade gross % of cost", b8tm.grossPctOfBuy, 7.5, 0.0001);
near("trade interest", b8tm.interest, 108000, 0.01);
near("trade costs per t", b8tm.costsPerT, 20.6, 0.0001);
near("trade net", b8tm.net, 282000, 0.01);
near("trade net per t", b8tm.netPerT, 9.4, 0.0001);
near("trade own cash", b8tm.ownCash, 1710000, 0.01);
near("trade return %", b8tm.returnPct, 16.491, 0.001);
near("trade annual %", b8tm.annualPct, 131.93, 0.005);
near("trade break-even sell", b8tm.breakEvenSell, 420.6, 0.0001);
near("trade cushion %", b8tm.cushionPct, 2.186, 0.001);

// 72. Cost of carry. Spot 500, 10,000 t, 90 days. Storage 1.50 x 90 / 30 = 4.50. Insurance 500 x 0.36% x 90 / 360 = 0.45.
//     Financing 500 x 7% x 90 / 360 = 8.75. Carry = 13.70 a tonne = 137,000. Break-even forward = 513.70.
//     13.70 / 500 = 2.74% for 90 days = 10.96% a year. Financing share = 8.75 / 13.70 = 63.87%.
//     Forward quoted at 512: spread 12.00; 12.00 - 13.70 = -1.70 a tonne = -17,000.
const b8cc = m.costOfCarry({ spot: 500, qty: 10000, storagePerMonth: 1.5, insurancePct: 0.36, ratePct: 7, days: 90, forward: 512 });
near("carry storage", b8cc.storage, 4.5, 0.0001);
near("carry insurance", b8cc.insurance, 0.45, 0.0001);
near("carry financing", b8cc.financing, 8.75, 0.0001);
near("carry per t", b8cc.carry, 13.7, 0.0001);
near("carry total", b8cc.total, 137000, 0.01);
near("carry break-even forward", b8cc.breakEven, 513.7, 0.0001);
near("carry % of spot", b8cc.pctOfSpot, 2.74, 0.0001);
near("carry annual %", b8cc.annualPct, 10.96, 0.0001);
near("carry financing share %", b8cc.financingSharePct, 63.87, 0.005);
near("carry gain per t", b8cc.gainPerUnit, -1.7, 0.0001);
near("carry gain total", b8cc.gainTotal, -17000, 0.01);

// 73. FOB to CIF. FOB 200,000 + freight 12,000 = 212,000. Rate 0.4% on 110% of CIF: 0.004 x 1.1 = 0.0044.
//     CIF = 212,000 / 0.9956 = 212,936.92. Insurance = 936.92. Insured value = 212,936.92 x 1.1 = 234,230.61; x 0.4% = 936.92 (agrees).
//     Premium on FOB plus freight alone: 212,000 x 0.0044 = 932.80. Shares: 200,000 / 212,936.92 = 93.925%; 12,000 / 212,936.92 = 5.635%; 936.92 / 212,936.92 = 0.44%.
//     CIF over FOB = 6.468%. 1,000 units: 212.94 a unit.
const b8fc = m.fobToCif({ fob: 200000, freight: 12000, ratePct: 0.4, upliftPct: 110, units: 1000 });
near("cif", b8fc.cif, 212936.92, 0.005);
near("cif insurance", b8fc.insurance, 936.92, 0.005);
near("cif insured value", b8fc.insuredValue, 234230.61, 0.01);
near("cif simple insurance", b8fc.simpleInsurance, 932.8, 0.0001);
near("cif fob share %", b8fc.fobSharePct, 93.925, 0.001);
near("cif freight share %", b8fc.freightSharePct, 5.635, 0.001);
near("cif insurance share %", b8fc.insuranceSharePct, 0.44, 0.0001);
near("cif over fob %", b8fc.upliftOverFobPct, 6.468, 0.001);
near("cif per unit", b8fc.perUnit, 212.94, 0.005);

// 74. Time charter equivalent. 60,000 t x 25 = 1,500,000 gross freight. Commission 3.75% = 56,250. Net freight 1,443,750.
//     Voyage costs = 420,000 + 180,000 + 0 = 600,000. Net voyage revenue = 843,750. / 45 days = 18,750 a day.
//     Operating costs 6,500 x 45 = 292,500. Result = 551,250 = 12,250 a day. Against a 17,000 time charter: +1,750 a day = 78,750.
//     Freight for 17,000 a day: (765,000 + 600,000) / 0.9625 = 1,418,181.82; / 60,000 = 23.636. For 6,500: (292,500 + 600,000) / 0.9625 / 60,000 = 15.455.
//     One more day: 843,750 / 46 = 18,342.39.
const b8tc = m.timeCharterEquivalent({ cargo: 60000, freightRate: 25, commissionPct: 3.75, bunkers: 420000, port: 180000, other: 0, days: 45, opex: 6500, tcRate: 17000 });
near("tce gross freight", b8tc.gross, 1500000, 0.01);
near("tce commission", b8tc.commission, 56250, 0.01);
near("tce net revenue", b8tc.netRevenue, 843750, 0.01);
near("tce per day", b8tc.tce, 18750, 0.01);
near("tce result", b8tc.result, 551250, 0.01);
near("tce result per day", b8tc.resultPerDay, 12250, 0.01);
near("tce vs time charter total", b8tc.vsTcTotal, 78750, 0.01);
near("tce freight for time charter", b8tc.freightForTc, 23.636, 0.001);
near("tce freight for operating costs", b8tc.freightForOpex, 15.455, 0.001);
near("tce one more day", b8tc.tceOneMoreDay, 18342.39, 0.01);

// 75. Laytime and demurrage. 50,000 t at 10,000 t a day = 5 days = 120 hours allowed. 186 hours elapsed - 18 excepted = 168 counted = 7 days.
//     168 - 120 = 48 hours = 2 days on demurrage x 20,000 = 40,000 = 0.80 a tonne. Each hour = 20,000 / 24 = 833.33.
//     With no excepted time: 186 - 120 = 66 hours = 2.75 days = 55,000.
//     Finished in 114 hours with 18 excepted: 96 counted, 24 saved = 1 day x 20,000 x 50% = 10,000 despatch.
const b8ld = m.laytimeDemurrage({ cargo: 50000, ratePerDay: 10000, elapsedHours: 186, exceptedHours: 18, demRate: 20000, despatchPct: 50 });
near("laytime allowed hours", b8ld.allowedHours, 120, 0.0001);
near("laytime counted hours", b8ld.usedHours, 168, 0.0001);
near("demurrage days", b8ld.overDays, 2, 0.0001);
near("demurrage", b8ld.demurrage, 40000, 0.01);
near("demurrage per tonne", b8ld.perTonne, 0.8, 0.0001);
near("demurrage per hour", b8ld.perHour, 833.33, 0.005);
near("demurrage no exceptions", b8ld.demurrageNoExceptions, 55000, 0.01);
const b8ds = m.laytimeDemurrage({ cargo: 50000, ratePerDay: 10000, elapsedHours: 114, exceptedHours: 18, demRate: 20000, despatchPct: 50 });
near("despatch days saved", b8ds.savedDays, 1, 0.0001);
near("despatch", b8ds.despatch, 10000, 0.01);
near("despatch net", b8ds.net, -10000, 0.01);

// 76. Ship scrap value. 10,000 lightweight tonnes x 450 = 4,500,000 gross. Commission 3% = 135,000. Delivery costs 250,000.
//     Net = 4,115,000 = 411.50 a lightweight tonne. Loan 3,000,000: surplus 1,115,000; cover 137.17%.
//     Price at which net = loan: 3,250,000 / (10,000 x 0.97) = 335.05. Fall from 450 = 25.54%. Each US$10 = 10 x 10,000 x 0.97 = 97,000.
const b8sv = m.scrapValue({ ldt: 10000, price: 450, commissionPct: 3, costs: 250000, loan: 3000000 });
near("scrap gross", b8sv.gross, 4500000, 0.01);
near("scrap commission", b8sv.commission, 135000, 0.01);
near("scrap net", b8sv.net, 4115000, 0.01);
near("scrap net per ldt", b8sv.netPerLdt, 411.5, 0.0001);
near("scrap surplus", b8sv.surplus, 1115000, 0.01);
near("scrap cover %", b8sv.coverPct, 137.17, 0.005);
near("scrap break-even price", b8sv.breakEvenPrice, 335.05, 0.005);
near("scrap fall room %", b8sv.fallRoomPct, 25.54, 0.005);
near("scrap per 10", b8sv.per10, 97000, 0.01);

// Figures quoted in the batch 8 posts, on the same inputs with one change each.
// 71: 60 days financed: 10,800,000 x 8% x 60 / 360 = 144,000; net 246,000 = 8.20/t. No financing: net 390,000 on 12,510,000 = 3.12%.
near("trade net at 60 days", m.tradeMargin({ volume: 30000, buy: 400, sell: 430, freight: 15, other: 2, ratePct: 8, days: 60, financedPct: 90 }).net, 246000, 0.01);
const b8tm0 = m.tradeMargin({ volume: 30000, buy: 400, sell: 430, freight: 15, other: 2, ratePct: 8, days: 45, financedPct: 0 });
near("trade net unfinanced", b8tm0.net, 390000, 0.01);
near("trade return unfinanced %", b8tm0.returnPct, 3.12, 0.005);
// 72: 180 days: 9.00 + 0.90 + 17.50 = 27.40; break-even forward 527.40.
near("carry at 180 days", m.costOfCarry({ spot: 500, qty: 10000, storagePerMonth: 1.5, insurancePct: 0.36, ratePct: 7, days: 180, forward: 512 }).carry, 27.4, 0.0001);
near("carry gain at 516 forward", m.costOfCarry({ spot: 500, qty: 10000, storagePerMonth: 1.5, insurancePct: 0.36, ratePct: 7, days: 90, forward: 516 }).gainTotal, 23000, 0.01);
// 72: one more point on the rate: 500 x 1% x 90 / 360 = 1.25; carry 14.95.
near("carry at 8% financing", m.costOfCarry({ spot: 500, qty: 10000, storagePerMonth: 1.5, insurancePct: 0.36, ratePct: 8, days: 90, forward: 512 }).carry, 14.95, 0.0001);
// 73: rate 0.8%: 212,000 / (1 - 0.0088) = 212,000 / 0.9912 = 213,882.16; insurance 1,882.16.
near("cif at 0.8% premium", m.fobToCif({ fob: 200000, freight: 12000, ratePct: 0.8, upliftPct: 110, units: 1000 }).cif, 213882.16, 0.005);
// 74: 50 days: 843,750 / 50 = 16,875.
near("tce at 50 days", m.timeCharterEquivalent({ cargo: 60000, freightRate: 25, commissionPct: 3.75, bunkers: 420000, port: 180000, other: 0, days: 50, opex: 6500, tcRate: 17000 }).tce, 16875, 0.01);
// 76: price 400: 4,000,000 - 120,000 - 250,000 = 3,630,000.
near("scrap net at 400", m.scrapValue({ ldt: 10000, price: 400, commissionPct: 3, costs: 250000, loan: 3000000 }).net, 3630000, 0.01);

console.log(bad ? `\n${bad} FAILED` : "\nall checks pass");
process.exit(bad ? 1 : 0);
