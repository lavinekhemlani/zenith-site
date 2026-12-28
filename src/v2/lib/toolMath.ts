/**
 * Maths for the calculator pages in src/v2/pages/tools (batch 1, 28 Dec 2026).
 * Pure functions, no imports, so each can be checked by hand: see scripts/tool-math-check.ts.
 * Every input is a figure the visitor types. Nothing here is stored or sent.
 */

/** Level monthly payment on an amortising loan. balloon = amount still owed after the last payment. */
export function monthlyPayment(amount: number, ratePct: number, months: number, balloon = 0) {
  const r = ratePct / 100 / 12;
  if (months <= 0) return 0;
  if (r === 0) return (amount - balloon) / months;
  const f = Math.pow(1 + r, -months);
  return ((amount - balloon * f) * r) / (1 - f);
}

/** Present value of a level monthly payment: the loan a yearly repayment budget supports. */
export function loanFromBudget(yearly: number, ratePct: number, years: number) {
  const n = Math.round(years * 12);
  const r = ratePct / 100 / 12;
  const pmt = yearly / 12;
  if (n <= 0 || pmt <= 0) return 0;
  return r === 0 ? pmt * n : (pmt * (1 - Math.pow(1 + r, -n))) / r;
}

/** Repayment cover (DSCR). */
export function repaymentCover(i: { ebitda: number; tax: number; capex: number; interest: number; principal: number; min: number }) {
  const cash = i.ebitda - i.tax - i.capex;
  const service = i.interest + i.principal;
  const cover = service > 0 ? cash / service : 0;
  const maxService = i.min > 0 ? cash / i.min : 0;
  return { cash, service, cover, maxService, room: maxService - service, fallPct: cover > 0 ? (1 - i.min / cover) * 100 : 0 };
}

/** Interest cover on EBITDA and on EBIT, and the room above a minimum set on EBITDA. */
export function interestCover(i: { ebitda: number; da: number; interest: number; borrowings: number; min: number }) {
  const ebit = i.ebitda - i.da;
  const onEbitda = i.interest > 0 ? i.ebitda / i.interest : 0;
  const onEbit = i.interest > 0 ? ebit / i.interest : 0;
  const ebitdaAtMin = i.interest * i.min;
  const interestAtMin = i.min > 0 ? i.ebitda / i.min : 0;
  const extraInterest = interestAtMin - i.interest;
  return {
    ebit,
    onEbitda,
    onEbit,
    ebitdaAtMin,
    fallPct: i.ebitda > 0 ? (1 - ebitdaAtMin / i.ebitda) * 100 : 0,
    interestAtMin,
    extraInterest,
    ratePoints: i.borrowings > 0 ? (extraInterest / i.borrowings) * 100 : 0,
  };
}

/** Headroom on three common covenants, each tested on EBITDA. A level of 0 switches a test off. */
export function covenantHeadroom(i: {
  ebitda: number;
  netBorrowings: number;
  interest: number;
  principal: number;
  maxLeverage: number;
  minInterestCover: number;
  minRepaymentCover: number;
}) {
  const tests = [
    i.maxLeverage > 0 && {
      id: "leverage",
      name: "Leverage",
      actual: i.ebitda > 0 ? i.netBorrowings / i.ebitda : Infinity,
      level: i.maxLeverage,
      breachEbitda: i.netBorrowings / i.maxLeverage,
    },
    i.minInterestCover > 0 && {
      id: "interest",
      name: "Interest cover",
      actual: i.interest > 0 ? i.ebitda / i.interest : Infinity,
      level: i.minInterestCover,
      breachEbitda: i.interest * i.minInterestCover,
    },
    i.minRepaymentCover > 0 && {
      id: "repayment",
      name: "Repayment cover on EBITDA",
      actual: i.interest + i.principal > 0 ? i.ebitda / (i.interest + i.principal) : Infinity,
      level: i.minRepaymentCover,
      breachEbitda: (i.interest + i.principal) * i.minRepaymentCover,
    },
  ]
    .filter((t): t is { id: string; name: string; actual: number; level: number; breachEbitda: number } => Boolean(t))
    .map((t) => ({ ...t, headroomPct: i.ebitda > 0 ? (1 - t.breachEbitda / i.ebitda) * 100 : -100 }));
  const first = tests.length ? tests.reduce((a, b) => (b.headroomPct < a.headroomPct ? b : a)) : null;
  const borrowRoom = i.maxLeverage > 0 ? i.maxLeverage * i.ebitda - i.netBorrowings : 0;
  return { tests, first, borrowRoom };
}

/** Borrowing base on receivables and inventory. */
export function borrowingBase(i: {
  receivables: number;
  ineligibleReceivables: number;
  receivablesRate: number;
  inventory: number;
  ineligibleInventory: number;
  inventoryRate: number;
  reserves: number;
  limit: number;
  drawn: number;
}) {
  const eligibleAr = Math.max(0, i.receivables - i.ineligibleReceivables);
  const eligibleInv = Math.max(0, i.inventory - i.ineligibleInventory);
  const arValue = (eligibleAr * i.receivablesRate) / 100;
  const invValue = (eligibleInv * i.inventoryRate) / 100;
  const base = Math.max(0, arValue + invValue - i.reserves);
  const cap = i.limit > 0 ? Math.min(base, i.limit) : base;
  const gross = i.receivables + i.inventory;
  return { eligibleAr, eligibleInv, arValue, invValue, base, cap, availability: cap - i.drawn, effectivePct: gross > 0 ? (base / gross) * 100 : 0 };
}

export type LoanKind = "amortising" | "interest-only" | "balloon";
/** Monthly payment, totals and a year-by-year schedule. */
export function loanSchedule(i: { amount: number; ratePct: number; years: number; kind: LoanKind; balloonPct: number; feePct: number }) {
  const n = Math.max(0, Math.round(i.years * 12));
  const r = i.ratePct / 100 / 12;
  const balloon = i.kind === "interest-only" ? i.amount : i.kind === "balloon" ? (i.amount * i.balloonPct) / 100 : 0;
  const payment = monthlyPayment(i.amount, i.ratePct, n, balloon);
  let bal = i.amount;
  let totalInterest = 0;
  const yearsOut: { year: number; interest: number; principal: number; closing: number }[] = [];
  let yi = 0;
  let yp = 0;
  for (let m = 1; m <= n; m++) {
    const interest = bal * r;
    const principal = payment - interest;
    bal -= principal;
    totalInterest += interest;
    yi += interest;
    yp += principal;
    if (m % 12 === 0 || m === n) {
      yearsOut.push({ year: Math.ceil(m / 12), interest: yi, principal: yp, closing: Math.max(0, bal) });
      yi = 0;
      yp = 0;
    }
  }
  const fee = (i.amount * i.feePct) / 100;
  return { months: n, payment, balloon, totalInterest, fee, totalCost: totalInterest + fee, firstYear: payment * Math.min(12, n), years: yearsOut };
}

/** Working capital tied up by the trading cycle, from days. */
export function workingCapital(i: { revenue: number; cogs: number; receivableDays: number; inventoryDays: number; payableDays: number; growthPct: number }) {
  const receivables = (i.revenue * i.receivableDays) / 365;
  const inventory = (i.cogs * i.inventoryDays) / 365;
  const payables = (i.cogs * i.payableDays) / 365;
  const need = receivables + inventory - payables;
  return {
    receivables,
    inventory,
    payables,
    need,
    pctOfRevenue: i.revenue > 0 ? (need / i.revenue) * 100 : 0,
    growthNeed: (need * i.growthPct) / 100,
    perReceivableDay: i.revenue / 365,
    perCostDay: i.cogs / 365,
  };
}

/** Cost of factoring one invoice. feeBasis "daily" prorates the periodic fee; "block" charges every started 30 days. */
export function factoringCost(i: { invoice: number; advancePct: number; feePct: number; days: number; flatPct: number; basis: "daily" | "block" }) {
  const periods = i.basis === "block" ? Math.ceil(i.days / 30) : i.days / 30;
  const periodic = (i.invoice * i.feePct * periods) / 100;
  const flat = (i.invoice * i.flatPct) / 100;
  const fees = periodic + flat;
  const advanced = (i.invoice * i.advancePct) / 100;
  const periodRate = advanced > 0 ? fees / advanced : 0;
  return {
    periods,
    fees,
    advanced,
    net: i.invoice - fees,
    feePctOfInvoice: i.invoice > 0 ? (fees / i.invoice) * 100 : 0,
    apr: i.days > 0 ? periodRate * (365 / i.days) * 100 : 0,
    compounded: i.days > 0 ? (Math.pow(1 + periodRate, 365 / i.days) - 1) * 100 : 0,
  };
}

/** Months until cash runs out. Receipts can grow each month; costs stay flat. Capped at 120 months. */
export function cashRunway(i: { cash: number; cashIn: number; cashOut: number; growthPct: number; funding: number }) {
  const burn = i.cashOut - i.cashIn;
  const simple = burn > 0 ? i.cash / burn : Infinity;
  const run = (start: number) => {
    let bal = start;
    let inflow = i.cashIn;
    for (let m = 1; m <= 120; m++) {
      const net = inflow - i.cashOut;
      if (net >= 0) return Infinity; // receipts now cover costs: cash stops falling
      if (bal + net <= 0) return m - 1 + bal / -net;
      bal += net;
      inflow *= 1 + i.growthPct / 100;
    }
    return Infinity;
  };
  return { burn, simple, months: run(i.cash), monthsWithFunding: run(i.cash + i.funding) };
}

/** Cash conversion cycle from year-end balances. */
export function cashConversionCycle(i: { revenue: number; cogs: number; receivables: number; inventory: number; payables: number }) {
  const dso = i.revenue > 0 ? (i.receivables / i.revenue) * 365 : 0;
  const dio = i.cogs > 0 ? (i.inventory / i.cogs) * 365 : 0;
  const dpo = i.cogs > 0 ? (i.payables / i.cogs) * 365 : 0;
  return { dso, dio, dpo, cycle: dso + dio - dpo, tiedUp: i.receivables + i.inventory - i.payables, perReceivableDay: i.revenue / 365, perCostDay: i.cogs / 365 };
}

/** Break-even in units and revenue for a month, with and without a loan repayment. */
export function breakEven(i: { fixed: number; price: number; variable: number; repayment: number; units: number }) {
  const margin = i.price - i.variable;
  const units = margin > 0 ? i.fixed / margin : Infinity;
  const unitsWithLoan = margin > 0 ? (i.fixed + i.repayment) / margin : Infinity;
  return {
    margin,
    marginPct: i.price > 0 ? (margin / i.price) * 100 : 0,
    units,
    revenue: units * i.price,
    unitsWithLoan,
    revenueWithLoan: unitsWithLoan * i.price,
    safetyPct: i.units > 0 ? ((i.units - unitsWithLoan) / i.units) * 100 : 0,
    profit: i.units * margin - i.fixed - i.repayment,
  };
}

/**
 * Synthetic rating from interest cover (EBIT / interest).
 * Source: Aswath Damodaran, NYU Stern, "Ratings, Interest Coverage Ratios and Default Spread", table for large
 * non-financial service firms, data as of January 2026, read 28 Dec 2026:
 * https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/ratings.html
 * Each row: [cover greater than or equal to, rating, default spread in %].
 */
export const SYNTHETIC_RATINGS_LARGE: [number, string, number][] = [
  [8.5, "Aaa/AAA", 0.4],
  [6.5, "Aa2/AA", 0.55],
  [5.5, "A1/A+", 0.7],
  [4.25, "A2/A", 0.78],
  [3, "A3/A-", 0.89],
  [2.5, "Baa2/BBB", 1.11],
  [2.25, "Ba1/BB+", 1.38],
  [2, "Ba2/BB", 1.84],
  [1.75, "B1/B+", 2.75],
  [1.5, "B2/B", 3.21],
  [1.25, "B3/B-", 5.09],
  [0.8, "Caa/CCC", 8.85],
  [0.65, "Ca2/CC", 12.61],
  [0.2, "C2/C", 16],
  [-Infinity, "D2/D", 19],
];
/**
 * Same author, the workbook behind that page (https://pages.stern.nyu.edu/~adamodar/pc/ratings.xls, last saved
 * 26 January 2026, read 28 Dec 2026): table "For smaller and riskier firms". The workbook's note on firm type reads
 * "Small: <$5 billion". Same ratings and spreads, higher cover for each.
 */
export const SYNTHETIC_RATINGS_SMALL: [number, string, number][] = [
  [12.5, "Aaa/AAA", 0.4],
  [9.5, "Aa2/AA", 0.55],
  [7.5, "A1/A+", 0.7],
  [6, "A2/A", 0.78],
  [4.5, "A3/A-", 0.89],
  [4, "Baa2/BBB", 1.11],
  [3.5, "Ba1/BB+", 1.38],
  [3, "Ba2/BB", 1.84],
  [2.5, "B1/B+", 2.75],
  [2, "B2/B", 3.21],
  [1.5, "B3/B-", 5.09],
  [1.25, "Caa/CCC", 8.85],
  [0.8, "Ca2/CC", 12.61],
  [0.5, "C2/C", 16],
  [-Infinity, "D2/D", 19],
];
export const syntheticRating = (ebitCover: number, table: [number, string, number][] = SYNTHETIC_RATINGS_SMALL) =>
  table.find((r) => ebitCover >= r[0])!;
