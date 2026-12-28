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

/* ---------------- batch 2 (28 Dec 2026) ---------------- */

/**
 * SBA 7(a) loan: maximum variable rate, guaranteed share and upfront guaranty fee.
 * Sources, read 28 Dec 2026:
 *  - Maximum variable rate over the base rate by loan size, and the guaranteed share (85% up to US$150,000, 75% above):
 *    US Small Business Administration, "Terms, conditions, and eligibility",
 *    https://www.sba.gov/partners/lenders/7a-loan-program/terms-conditions-eligibility
 *  - Upfront fee for loans approved 1 Oct 2026 to 30 Sep 2027: SBA Information Notice 5000-881797,
 *    "7(a) Fees Effective October 1, 2026 for Fiscal Year 2027", published 3 Sep 2026,
 *    https://www.sba.gov/document/information-notice-5000-881797-fy-2027-7a-program-fees/
 *    Over 12 months: 2% of the guaranteed portion up to US$150,000; 3% from US$150,001 to US$700,000; above that 3.5%
 *    of the guaranteed portion up to US$1,000,000 plus 3.75% of the guaranteed portion over US$1,000,000.
 *    12 months or less: 0.25%. Loans of US$700,000 or less to manufacturers, the listed food supply chain codes and
 *    rural businesses: 0%.
 */
export const SBA_7A_MAX = 5000000;
export function sbaLoan(i: { amount: number; years: number; prime: number; spread: number; relief: boolean }) {
  const maxSpread = i.amount <= 50000 ? 6.5 : i.amount <= 250000 ? 6 : i.amount <= 350000 ? 4.5 : 3;
  const guaranteedPct = i.amount <= 150000 ? 85 : 75;
  const guaranteed = (i.amount * guaranteedPct) / 100;
  const months = Math.max(0, Math.round(i.years * 12));
  const fee =
    months <= 12
      ? guaranteed * 0.0025
      : i.relief && i.amount <= 700000
        ? 0
        : i.amount <= 150000
          ? guaranteed * 0.02
          : i.amount <= 700000
            ? guaranteed * 0.03
            : Math.min(guaranteed, 1000000) * 0.035 + Math.max(0, guaranteed - 1000000) * 0.0375;
  const rate = i.prime + i.spread;
  const payment = monthlyPayment(i.amount, rate, months);
  const totalInterest = payment * months - i.amount;
  return {
    months,
    rate,
    maxSpread,
    maxRate: i.prime + maxSpread,
    overMax: i.spread > maxSpread + 1e-9,
    guaranteedPct,
    guaranteed,
    fee,
    payment,
    totalInterest,
    totalCost: totalInterest + fee,
    paymentAtMax: monthlyPayment(i.amount, i.prime + maxSpread, months),
  };
}

/** Leverage: gross and net borrowings to EBITDA, gearing, and room against a maximum the visitor enters. */
export function leverageRatio(i: { borrowings: number; cash: number; ebitda: number; equity: number; max: number }) {
  const net = i.borrowings - i.cash;
  const gross = i.ebitda > 0 ? i.borrowings / i.ebitda : Infinity;
  const netLev = i.ebitda > 0 ? net / i.ebitda : Infinity;
  const breachEbitda = i.max > 0 ? net / i.max : 0;
  return {
    net,
    gross,
    netLev,
    gearingPct: i.equity > 0 ? (i.borrowings / i.equity) * 100 : Infinity,
    shareOfCapitalPct: i.borrowings + i.equity > 0 ? (i.borrowings / (i.borrowings + i.equity)) * 100 : 0,
    room: i.max > 0 ? i.max * i.ebitda - net : 0,
    breachEbitda,
    fallPct: i.ebitda > 0 && i.max > 0 ? (1 - breachEbitda / i.ebitda) * 100 : 0,
  };
}

/**
 * Total borrowings to EBITDA for listed US companies, by industry.
 * Source: Aswath Damodaran, NYU Stern, capital structure data by industry, US (column "Debt to EBITDA"),
 * https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/dbtfund.htm, data last updated 9 January 2026,
 * read 28 Dec 2026. Each row: [our label, his industry name, number of firms, borrowings to EBITDA].
 */
export const SECTOR_LEVERAGE: [string, string, number, number][] = [
  ["All sectors, no financials", "Total Market (without financials)", 4822, 3.01],
  ["Business services", "Business & Consumer Services", 155, 2.77],
  ["Software", "Software (System & Application)", 309, 1.71],
  ["Machinery", "Machinery", 105, 2.3],
  ["Food processing", "Food Processing", 78, 3.01],
  ["General retail", "Retail (General)", 23, 1.58],
  ["Distribution", "Retail (Distributors)", 62, 3.76],
  ["Restaurants", "Restaurant/Dining", 64, 4.67],
  ["Healthcare services", "Healthcare Support Services", 104, 3.35],
  ["Trucking", "Trucking", 26, 2.3],
  ["Construction", "Engineering/Construction", 48, 2.78],
  ["Building materials", "Building Materials", 41, 2.52],
];

/**
 * Fixed charge cover. Rent is added to both sides, so EBITDA goes in after rent, as reported.
 * cash for fixed charges = EBITDA + rent - capital spending paid in cash - cash taxes - dividends
 * fixed charges = interest + scheduled principal + rent
 */
export function fixedChargeCover(i: { ebitda: number; rent: number; capex: number; tax: number; dividends: number; interest: number; principal: number; min: number }) {
  const cash = i.ebitda + i.rent - i.capex - i.tax - i.dividends;
  const charges = i.interest + i.principal + i.rent;
  const cover = charges > 0 ? cash / charges : 0;
  const cashAtMin = charges * i.min;
  const maxCharges = i.min > 0 ? cash / i.min : 0;
  return {
    cash,
    charges,
    cover,
    cashAtMin,
    ebitdaFall: cash - cashAtMin,
    fallPct: i.ebitda > 0 ? ((cash - cashAtMin) / i.ebitda) * 100 : 0,
    maxCharges,
    room: maxCharges - charges,
    coverBeforeDividends: charges > 0 ? (cash + i.dividends) / charges : 0,
  };
}

/** EBITDA from net profit, then adjusted EBITDA, and how much of it rests on add-backs. */
export function adjustedEbitda(i: {
  netProfit: number;
  interest: number;
  tax: number;
  depreciation: number;
  amortisation: number;
  oneOffCosts: number;
  ownerCosts: number;
  oneOffGains: number;
  multiple: number;
}) {
  const ebitda = i.netProfit + i.interest + i.tax + i.depreciation + i.amortisation;
  const addBacks = i.oneOffCosts + i.ownerCosts;
  const adjusted = ebitda + addBacks - i.oneOffGains;
  const withoutAddBacks = ebitda - i.oneOffGains;
  return {
    ebitda,
    addBacks,
    adjusted,
    withoutAddBacks,
    addBackSharePct: adjusted > 0 ? (addBacks / adjusted) * 100 : 0,
    capacity: adjusted * i.multiple,
    capacityWithout: withoutAddBacks * i.multiple,
    capacityOnAddBacks: addBacks * i.multiple,
  };
}

/** Yearly cost of a revolving credit line: interest on the drawn part, a fee on the unused part, the upfront fee spread over the term. */
export function creditLineCost(i: { limit: number; drawn: number; reference: number; margin: number; unusedFee: number; upfrontPct: number; years: number }) {
  const drawn = Math.min(i.drawn, i.limit);
  const unused = Math.max(0, i.limit - drawn);
  const rate = i.reference + i.margin;
  const interest = (drawn * rate) / 100;
  const unusedCost = (unused * i.unusedFee) / 100;
  const upfront = (i.limit * i.upfrontPct) / 100;
  const upfrontPerYear = i.years > 0 ? upfront / i.years : upfront;
  const total = interest + unusedCost + upfrontPerYear;
  return {
    drawn,
    unused,
    rate,
    interest,
    unusedCost,
    upfront,
    upfrontPerYear,
    total,
    effectivePct: drawn > 0 ? (total / drawn) * 100 : 0,
    utilisationPct: i.limit > 0 ? (drawn / i.limit) * 100 : 0,
  };
}

/** Refinancing a loan repaid in equal monthly payments: the new loan runs for the months left on the old one. Fees are paid in cash on day one. */
export function refinance(i: { balance: number; currentRate: number; newRate: number; years: number; prepayPct: number; newFeePct: number }) {
  const months = Math.max(0, Math.round(i.years * 12));
  const oldPayment = monthlyPayment(i.balance, i.currentRate, months);
  const newPayment = monthlyPayment(i.balance, i.newRate, months);
  const saving = oldPayment - newPayment;
  const prepayFee = (i.balance * i.prepayPct) / 100;
  const newFee = (i.balance * i.newFeePct) / 100;
  const cost = prepayFee + newFee;
  const breakEven = saving > 0 ? cost / saving : Infinity;
  // Balance still owed after m payments, so an early exit counts the lower payoff on the new loan.
  const owed = (rate: number, pay: number, m: number) => {
    const r = rate / 100 / 12;
    if (r === 0) return i.balance - pay * m;
    const g = Math.pow(1 + r, m);
    return i.balance * g - (pay * (g - 1)) / r;
  };
  const gainAt = (m: number) => saving * m + (owed(i.currentRate, oldPayment, m) - owed(i.newRate, newPayment, m)) - cost;
  let exitMonth = Infinity;
  for (let m = 1; m <= months; m++) {
    if (gainAt(m) >= 0) {
      exitMonth = m;
      break;
    }
  }
  return {
    exitMonth,
    gainAt,
    months,
    oldPayment,
    newPayment,
    saving,
    prepayFee,
    newFee,
    cost,
    breakEven,
    breakEvenMonth: Number.isFinite(breakEven) ? Math.ceil(breakEven - 1e-9) : Infinity,
    interestSaved: saving * months,
    net: saving * months - cost,
  };
}

/** Rate per period at which a list of payments (one per period, first after one period) is worth `received` today. Bisection. */
export function periodRate(received: number, payments: number[]) {
  const total = payments.reduce((a, b) => a + b, 0);
  if (received <= 0 || total <= received) return 0;
  const pv = (r: number) => payments.reduce((a, p, k) => a + p / Math.pow(1 + r, k + 1), 0);
  let lo = 0;
  let hi = 1;
  while (pv(hi) > received && hi < 1e6) hi *= 2;
  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2;
    if (pv(mid) > received) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/**
 * Merchant cash advance: payback = advance x factor rate; the funder takes a share of each day's sales until it is paid.
 * Annual rate = the daily rate that prices the daily payments back to the cash received, times 365 (no compounding).
 */
export function merchantCashAdvance(i: { advance: number; factor: number; holdbackPct: number; dailySales: number; feePct: number }) {
  const payback = i.advance * i.factor;
  const fee = (i.advance * i.feePct) / 100;
  const received = i.advance - fee;
  const daily = (i.dailySales * i.holdbackPct) / 100;
  const days = daily > 0 ? payback / daily : Infinity;
  const cost = payback - received;
  let apr = 0;
  if (Number.isFinite(days) && days > 0 && days <= 3650) {
    const full = Math.floor(days + 1e-9);
    const payments = Array.from({ length: full }, () => daily);
    const rest = payback - full * daily;
    if (rest > 0.005) payments.push(rest);
    apr = periodRate(received, payments) * 365 * 100;
  }
  return {
    payback,
    fee,
    received,
    daily,
    days,
    cost,
    centsPerDollar: received > 0 ? (cost / received) * 100 : 0,
    simplePct: received > 0 && Number.isFinite(days) && days > 0 ? (cost / received) * (365 / days) * 100 : 0,
    apr,
  };
}

/**
 * Revenue-based financing: a share of each month's revenue goes to the funder until amount x cap is repaid.
 * Revenue grows by a fixed % each month from month 2. Annual rate = monthly rate of the payments x 12. Capped at 240 months.
 */
export function revenueBasedFinancing(i: { amount: number; cap: number; sharePct: number; revenue: number; growthPct: number }) {
  const total = i.amount * i.cap;
  const payments: number[] = [];
  let paid = 0;
  let rev = i.revenue;
  while (paid < total - 0.005 && payments.length < 240) {
    const p = Math.min((rev * i.sharePct) / 100, total - paid);
    if (p <= 0) break;
    payments.push(p);
    paid += p;
    rev *= 1 + i.growthPct / 100;
  }
  const repaid = paid >= total - 0.005;
  return {
    total,
    cost: total - i.amount,
    months: repaid ? payments.length : Infinity,
    firstPayment: payments[0] ?? 0,
    lastPayment: payments[payments.length - 1] ?? 0,
    payments,
    apr: repaid ? periodRate(i.amount, payments) * 12 * 100 : 0,
  };
}

/**
 * Venture credit: a term loan sized as a share of the last equity round, interest-only first, then equal payments.
 * Runway counts months until cash is gone, with burn flat. Warrant cover = the lender's right to buy shares worth
 * cover x loan at the last round price.
 */
export function ventureCredit(i: {
  lastRound: number;
  sharePct: number;
  valuation: number;
  cash: number;
  burn: number;
  rate: number;
  months: number;
  ioMonths: number;
  warrantPct: number;
  exitMultiple: number;
}) {
  const loan = (i.lastRound * i.sharePct) / 100;
  const n = Math.max(0, Math.round(i.months));
  const io = Math.min(Math.max(0, Math.round(i.ioMonths)), n);
  const ioPayment = (loan * i.rate) / 100 / 12;
  const amortMonths = n - io;
  const amortPayment = amortMonths > 0 ? monthlyPayment(loan, i.rate, amortMonths) : 0;
  const bullet = amortMonths > 0 ? 0 : loan;
  const totalInterest = ioPayment * io + amortPayment * amortMonths - (amortMonths > 0 ? loan : 0);
  const runwayBefore = i.burn > 0 ? i.cash / i.burn : Infinity;
  let bal = i.cash + loan;
  let runwayAfter = Infinity;
  if (i.burn > 0) {
    for (let m = 1; m <= 240; m++) {
      const out = i.burn + (m <= io ? ioPayment : m <= n ? amortPayment : 0) + (m === n ? bullet : 0);
      if (bal - out <= 0) {
        runwayAfter = m - 1 + bal / out;
        break;
      }
      bal -= out;
    }
  }
  const warrantShares = (loan * i.warrantPct) / 100;
  const warrantGain = warrantShares * Math.max(0, i.exitMultiple - 1);
  return {
    loan,
    ioPayment,
    amortPayment,
    amortMonths,
    io,
    totalInterest,
    runwayBefore,
    runwayAfter,
    runwayAdded: runwayAfter - runwayBefore,
    warrantShares,
    warrantOwnershipPct: i.valuation > 0 ? (warrantShares / i.valuation) * 100 : 0,
    warrantGain,
    totalCost: totalInterest + warrantGain,
  };
}

/**
 * Floating-rate stress test. The hedged share pays today's reference rate whatever happens; the rest moves with it.
 * Interest cover = EBITDA / interest. breakRise = the rise in the reference rate, in points, at which cover meets the minimum.
 */
export function floatingRateStress(i: { borrowings: number; margin: number; reference: number; hedgedPct: number; ebitda: number; min: number }) {
  const floating = (i.borrowings * (100 - Math.min(100, Math.max(0, i.hedgedPct)))) / 100;
  const base = (i.borrowings * (i.reference + i.margin)) / 100;
  const perPoint = floating / 100;
  const at = (rise: number) => {
    const interest = base + perPoint * rise;
    return { rise, reference: i.reference + rise, interest, cover: interest > 0 ? i.ebitda / interest : Infinity };
  };
  const interestAtMin = i.min > 0 ? i.ebitda / i.min : 0;
  const extra = interestAtMin - base;
  return {
    floating,
    base,
    perPoint,
    coverNow: base > 0 ? i.ebitda / base : Infinity,
    steps: [0, 1, 2, 3, 4].map(at),
    interestAtMin,
    extra,
    breakRise: perPoint > 0 ? extra / perPoint : Infinity,
    breakRiseUnhedged: i.borrowings > 0 ? extra / (i.borrowings / 100) : Infinity,
  };
}

/* ---------------- batch 3 (28 Dec 2026) ---------------- */

/** Blended rate = yearly interest across all facilities / total balance. Facilities with no balance are ignored. */
export function blendedRate(facilities: { name: string; balance: number; rate: number }[]) {
  const live = facilities.filter((f) => f.balance > 0);
  const total = live.reduce((s, f) => s + f.balance, 0);
  const rows = live.map((f) => ({ ...f, interest: (f.balance * f.rate) / 100 }));
  const interest = rows.reduce((s, f) => s + f.interest, 0);
  const blended = total > 0 ? (interest / total) * 100 : 0;
  const dearest = rows.reduce<(typeof rows)[number] | null>((a, f) => (!a || f.rate > a.rate ? f : a), null);
  const restBalance = dearest ? total - dearest.balance : 0;
  const restInterest = dearest ? interest - dearest.interest : 0;
  return {
    rows: rows.map((f) => ({ ...f, balanceShare: total > 0 ? (f.balance / total) * 100 : 0, interestShare: interest > 0 ? (f.interest / interest) * 100 : 0 })),
    total,
    interest,
    blended,
    dearest,
    dearestBalanceShare: dearest && total > 0 ? (dearest.balance / total) * 100 : 0,
    dearestInterestShare: dearest && interest > 0 ? (dearest.interest / interest) * 100 : 0,
    blendedWithoutDearest: restBalance > 0 ? (restInterest / restBalance) * 100 : 0,
    // Interest saved each year if the dearest facility were repriced at the blended rate of the others.
    savingIfRepriced: dearest && restBalance > 0 ? dearest.interest - (dearest.balance * restInterest) / restBalance : 0,
  };
}

/**
 * PIK loan. Each period the PIK rate / periods is added to the balance; the cash rate / periods is paid on the
 * balance at the start of the period. The comparison loan pays cash rate + PIK rate in cash on a flat balance.
 */
export function pikLoan(i: { amount: number; cashRate: number; pikRate: number; years: number; periods: number }) {
  const m = Math.max(1, Math.round(i.periods));
  const n = Math.max(0, Math.round(i.years));
  let bal = i.amount;
  let cashPaid = 0;
  const years: { year: number; opening: number; pik: number; cash: number; closing: number }[] = [];
  for (let y = 1; y <= n; y++) {
    const opening = bal;
    let cash = 0;
    for (let k = 0; k < m; k++) {
      cash += (bal * i.cashRate) / 100 / m;
      bal += (bal * i.pikRate) / 100 / m;
    }
    cashPaid += cash;
    years.push({ year: y, opening, pik: bal - opening, cash, closing: bal });
  }
  const pikAccrued = bal - i.amount;
  const allCashInterest = (i.amount * (i.cashRate + i.pikRate) * n) / 100;
  return {
    years,
    owed: bal,
    multiple: i.amount > 0 ? bal / i.amount : 0,
    pikAccrued,
    cashPaid,
    totalCost: cashPaid + pikAccrued,
    allCashInterest,
    cashKept: allCashInterest - cashPaid,
    extraCost: cashPaid + pikAccrued - allCashInterest,
  };
}

/** Yearly rate that prices a list of year-end cash flows (index 0 = today) to zero. Bisection between -99% and 1,000%. */
export function yearlyRate(flows: number[]) {
  const npv = (r: number) => flows.reduce((s, c, t) => s + c / Math.pow(1 + r, t), 0);
  let lo = -0.99, hi = 10;
  if (npv(lo) * npv(hi) > 0) return NaN;
  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2;
    if (npv(lo) * npv(mid) <= 0) hi = mid;
    else lo = mid;
  }
  return ((lo + hi) / 2) * 100;
}

/**
 * Sale and leaseback against a loan on the same asset. Rent is paid at each year end and rises by the escalator.
 * Implied rate of the lease = the yearly rate at which the sale price equals the rents plus the asset value
 * given up at the end of the lease. The loan releases loan-to-value x asset value and leaves the asset with the owner.
 */
export function saleLeaseback(i: { price: number; rent: number; escalatorPct: number; years: number; endValue: number; ltvPct: number; loanRate: number }) {
  const n = Math.max(0, Math.round(i.years));
  const rents = Array.from({ length: n }, (_, k) => i.rent * Math.pow(1 + i.escalatorPct / 100, k));
  const totalRent = rents.reduce((s, x) => s + x, 0);
  const flows = [i.price, ...rents.map((x, k) => -(x + (k === n - 1 ? i.endValue : 0)))];
  const loan = (i.price * i.ltvPct) / 100;
  return {
    rents,
    totalRent,
    lastRent: n > 0 ? rents[n - 1] : 0,
    yieldPct: i.price > 0 ? (i.rent / i.price) * 100 : 0,
    impliedRate: n > 0 && i.price > 0 ? yearlyRate(flows) : NaN,
    rentOnlyRate: n > 0 && i.price > 0 && totalRent > i.price ? yearlyRate([i.price, ...rents.map((x) => -x)]) : NaN,
    loan,
    extraCash: i.price - loan,
    loanInterestYear1: (loan * i.loanRate) / 100,
    rentOverInterest: i.rent - (loan * i.loanRate) / 100,
  };
}

/**
 * Purchase order financing on one order. The funder pays the supplier; the fee is a percentage of the amount
 * funded for every 30 days or part of 30 days until the customer pays. Annual rate is simple: fee / funded x 365 / days.
 */
export function purchaseOrderFinance(i: { order: number; cost: number; fundedPct: number; feePct: number; days: number }) {
  const funded = (i.cost * i.fundedPct) / 100;
  const blocks = Math.max(1, Math.ceil(i.days / 30));
  const perBlock = (funded * i.feePct) / 100;
  const fees = perBlock * blocks;
  const margin = i.order - i.cost;
  return {
    funded,
    ownCash: i.cost - funded,
    blocks,
    perBlock,
    fees,
    margin,
    marginPct: i.order > 0 ? (margin / i.order) * 100 : 0,
    marginAfter: margin - fees,
    marginAfterPct: i.order > 0 ? ((margin - fees) / i.order) * 100 : 0,
    feeShareOfMargin: margin > 0 ? (fees / margin) * 100 : Infinity,
    apr: funded > 0 && i.days > 0 ? (fees / funded) * (365 / i.days) * 100 : 0,
    nextBlockDay: blocks * 30 + 1,
  };
}

/**
 * Equity against a loan for the same amount. Equity: the investor's share = raise / (pre-money + raise), and its
 * cost is that share of the exit value less the money received. Loan: equal monthly payments; its cost is the interest.
 */
export function creditOrEquity(i: { raise: number; preMoney: number; loanRate: number; loanYears: number; exitValue: number; exitYears: number }) {
  const post = i.preMoney + i.raise;
  const sold = post > 0 ? i.raise / post : 0;
  const givenUp = sold * i.exitValue;
  const months = Math.max(0, Math.round(i.loanYears * 12));
  const payment = months > 0 ? monthlyPayment(i.raise, i.loanRate, months) : 0;
  const interest = payment * months - (months > 0 ? i.raise : 0);
  return {
    post,
    soldPct: sold * 100,
    givenUp,
    equityCost: givenUp - i.raise,
    investorMultiple: i.raise > 0 ? givenUp / i.raise : 0,
    investorReturnPct: i.raise > 0 && i.exitYears > 0 && givenUp > 0 ? (Math.pow(givenUp / i.raise, 1 / i.exitYears) - 1) * 100 : 0,
    payment,
    interest,
    // Exit value at which the share sold is worth the raise plus the loan's interest: below it equity cost less.
    breakEvenExit: sold > 0 ? (i.raise + interest) / sold : Infinity,
    difference: givenUp - i.raise - interest,
  };
}

/**
 * Convertible note at a priced round. Interest is simple. Round price = pre-money / shares before the round.
 * Cap price = cap / shares before the round. Discount price = round price x (1 − discount). The note converts at the lower.
 */
export function convertibleNote(i: { principal: number; ratePct: number; months: number; cap: number; discountPct: number; preMoney: number; newMoney: number; shares: number }) {
  const owed = i.principal * (1 + ((i.ratePct / 100) * i.months) / 12);
  const roundPrice = i.shares > 0 ? i.preMoney / i.shares : 0;
  const discountPrice = roundPrice * (1 - i.discountPct / 100);
  const capPrice = i.cap > 0 && i.shares > 0 ? i.cap / i.shares : Infinity;
  const price = Math.min(discountPrice, capPrice);
  const noteShares = price > 0 ? owed / price : 0;
  const newShares = roundPrice > 0 ? i.newMoney / roundPrice : 0;
  const total = i.shares + noteShares + newShares;
  const noNote = i.shares + newShares;
  return {
    owed,
    interest: owed - i.principal,
    roundPrice,
    discountPrice,
    capPrice,
    price,
    capApplies: capPrice < discountPrice,
    effectiveDiscountPct: roundPrice > 0 ? (1 - price / roundPrice) * 100 : 0,
    noteShares,
    newShares,
    total,
    notePct: total > 0 ? (noteShares / total) * 100 : 0,
    newPct: total > 0 ? (newShares / total) * 100 : 0,
    existingPct: total > 0 ? (i.shares / total) * 100 : 0,
    existingPctNoNote: noNote > 0 ? (i.shares / noNote) * 100 : 0,
    noteValue: noteShares * roundPrice,
    noteMultiple: i.principal > 0 ? (noteShares * roundPrice) / i.principal : 0,
  };
}

/**
 * Buying a business with a loan. Price = EBITDA x purchase multiple; loan = EBITDA x loan multiple, repaid in equal
 * monthly payments. Cover = year-one EBITDA / yearly repayments. At exit: value = grown EBITDA x exit multiple, less
 * the loan still owed. Cash left after repayments is assumed spent or paid out, so none builds up.
 */
export function acquisitionFinance(i: { ebitda: number; buyMultiple: number; loanMultiple: number; rate: number; loanYears: number; growthPct: number; exitMultiple: number; holdYears: number }) {
  const price = i.ebitda * i.buyMultiple;
  const loan = Math.min(price, i.ebitda * i.loanMultiple);
  const equity = price - loan;
  const months = Math.max(0, Math.round(i.loanYears * 12));
  const payment = months > 0 ? monthlyPayment(loan, i.rate, months) : 0;
  const yearly = payment * 12;
  const held = Math.max(0, Math.round(i.holdYears * 12));
  const r = i.rate / 100 / 12;
  const left = Math.max(0, months - held);
  const balance = months === 0 ? loan : left === 0 ? 0 : r === 0 ? payment * left : (payment * (1 - Math.pow(1 + r, -left))) / r;
  const exitEbitda = i.ebitda * Math.pow(1 + i.growthPct / 100, i.holdYears);
  const exitValue = exitEbitda * i.exitMultiple;
  const exitEquity = exitValue - balance;
  const multiple = equity > 0 ? exitEquity / equity : Infinity;
  return {
    price,
    loan,
    equity,
    equityPct: price > 0 ? (equity / price) * 100 : 0,
    payment,
    yearly,
    cover: yearly > 0 ? i.ebitda / yearly : Infinity,
    balance,
    repaidPct: loan > 0 ? ((loan - balance) / loan) * 100 : 0,
    exitEbitda,
    exitValue,
    exitEquity,
    multiple,
    returnPct: equity > 0 && i.holdYears > 0 && exitEquity > 0 ? (Math.pow(multiple, 1 / i.holdYears) - 1) * 100 : NaN,
  };
}

/**
 * Seller note. The buyer pays the down payment at closing; the rest is a note repaid in equal monthly payments
 * with an optional balloon at the end. Yearly rows give payments, interest and the balance still owed.
 */
export function sellerNote(i: { price: number; down: number; rate: number; years: number; balloon: number }) {
  const note = Math.max(0, i.price - i.down);
  const months = Math.max(0, Math.round(i.years * 12));
  const balloon = Math.min(Math.max(0, i.balloon), note);
  const payment = months > 0 ? monthlyPayment(note, i.rate, months, balloon) : 0;
  const r = i.rate / 100 / 12;
  let bal = note;
  const years: { year: number; paid: number; interest: number; closing: number }[] = [];
  for (let y = 1; y <= Math.ceil(months / 12); y++) {
    let paid = 0, interest = 0;
    for (let k = (y - 1) * 12; k < Math.min(months, y * 12); k++) {
      const int = bal * r;
      interest += int;
      paid += payment;
      bal = bal + int - payment;
    }
    years.push({ year: y, paid, interest, closing: Math.max(0, bal) });
  }
  const totalPayments = payment * months;
  const interest = totalPayments + balloon - note;
  return {
    note,
    notePct: i.price > 0 ? (note / i.price) * 100 : 0,
    payment,
    balloon,
    balloonPct: i.price > 0 ? (balloon / i.price) * 100 : 0,
    years,
    totalPayments,
    interest,
    totalReceived: i.down + totalPayments + balloon,
  };
}

/** Data room readiness: items in place / items on the list, in total and by area. */
export function dataRoomScore(areas: { name: string; items: boolean[] }[]) {
  const rows = areas.map((a) => {
    const have = a.items.filter(Boolean).length;
    return { name: a.name, have, total: a.items.length, missing: a.items.length - have, pct: a.items.length > 0 ? (have / a.items.length) * 100 : 0 };
  });
  const have = rows.reduce((s, r) => s + r.have, 0);
  const total = rows.reduce((s, r) => s + r.total, 0);
  const weakest = rows.reduce<(typeof rows)[number] | null>((a, r) => (!a || r.pct < a.pct ? r : a), null);
  return { rows, have, total, missing: total - have, score: total > 0 ? Math.round((have / total) * 100) : 0, weakest, complete: rows.filter((r) => r.missing === 0).length };
}

/**
 * Exit proceeds. Equity proceeds = price − net borrowings − deal costs. Preferred holders take the larger of their
 * preference (investment x multiple) and their share as converted; with participating preferred they take the
 * preference and then share the rest. The founder takes a pro-rata share of what the ordinary shares receive.
 */
export function exitWaterfall(i: { price: number; borrowings: number; costPct: number; invested: number; prefMultiple: number; prefPct: number; founderPct: number; participating: boolean }) {
  const at = (price: number) => {
    const equity = Math.max(0, price - i.borrowings - (price * i.costPct) / 100);
    const pref = Math.min(equity, i.invested * i.prefMultiple);
    const asConverted = (equity * i.prefPct) / 100;
    const commonPct = 100 - i.prefPct;
    let preferred: number, founder: number, converts = false;
    if (i.participating) {
      preferred = pref + ((equity - pref) * i.prefPct) / 100;
      founder = ((equity - pref) * i.founderPct) / 100;
    } else if (asConverted > pref) {
      converts = true;
      preferred = asConverted;
      founder = (equity * i.founderPct) / 100;
    } else {
      preferred = pref;
      founder = commonPct > 0 ? ((equity - pref) * i.founderPct) / commonPct : 0;
    }
    return { price, equity, preferred, founder, others: equity - preferred - founder, converts, founderShareOfPrice: price > 0 ? (founder / price) * 100 : 0 };
  };
  const pref = i.invested * i.prefMultiple;
  // Price above which non-participating preferred converts: equity x share = preference.
  const convertEquity = i.prefPct > 0 ? (pref / i.prefPct) * 100 : Infinity;
  const convertPrice = i.costPct < 100 ? (convertEquity + i.borrowings) / (1 - i.costPct / 100) : Infinity;
  const headline = at(i.price);
  return {
    ...headline,
    steps: [0.5, 0.75, 1, 1.5].map((k) => at(i.price * k)),
    convertPrice,
    noPreference: (headline.equity * i.founderPct) / 100,
  };
}

/* ---------------- batch 4 (28 Dec 2026) ---------------- */

/**
 * Earn-out. Nothing is paid at or below the threshold, the maximum is paid at or above the target, and the payout
 * rises in a straight line between the two. Expected payout = sum of probability x payout over three cases;
 * value today = expected payout / (1 + discount rate)^years to payment.
 */
export function earnOut(i: { upfront: number; max: number; threshold: number; target: number; cases: { result: number; prob: number }[]; years: number; rate: number }) {
  const pay = (result: number) => {
    if (result >= i.target) return i.max;
    if (result <= i.threshold || i.target <= i.threshold) return 0;
    return (i.max * (result - i.threshold)) / (i.target - i.threshold);
  };
  const cases = i.cases.map((c) => ({ ...c, payout: pay(c.result) }));
  const probTotal = cases.reduce((s, c) => s + c.prob, 0);
  const expected = cases.reduce((s, c) => s + (c.prob / 100) * c.payout, 0);
  const factor = Math.pow(1 + i.rate / 100, -i.years);
  const pv = expected * factor;
  const headline = i.upfront + i.max;
  return {
    cases,
    probTotal,
    expected,
    pv,
    factor,
    headline,
    valueToday: i.upfront + pv,
    valuePct: headline > 0 ? ((i.upfront + pv) / headline) * 100 : 0,
    earnOutPct: headline > 0 ? (i.max / headline) * 100 : 0,
    pvPctOfMax: i.max > 0 ? (pv / i.max) * 100 : 0,
  };
}

/**
 * Credit enhancement, loss-multiple method. Required enhancement = expected loss x stress multiple. Excess spread
 * counts for (yearly excess spread x life in years x the share a funder gives credit for). The reserve counts in
 * full. What is left is subordination: the share of the pool the originator funds. Advance rate = 100% − subordination.
 */
export function creditEnhancement(i: { pool: number; lossPct: number; multiple: number; spreadPct: number; life: number; creditPct: number; reservePct: number }) {
  const at = (multiple: number) => {
    const required = i.lossPct * multiple;
    const spreadCredit = (i.spreadPct * i.life * i.creditPct) / 100;
    const subordination = Math.min(100, Math.max(0, required - spreadCredit - i.reservePct));
    const advance = 100 - subordination;
    return { multiple, required, spreadCredit, subordination, advance, senior: (i.pool * advance) / 100, junior: (i.pool * subordination) / 100 };
  };
  const m = Math.max(0, i.multiple);
  return { ...at(m), reserve: (i.pool * i.reservePct) / 100, expectedLoss: (i.pool * i.lossPct) / 100, steps: [m - 1, m, m + 1, m + 2].filter((x) => x > 0).map(at) };
}

/**
 * Non-performing loan book. Net recovery each year = gross recovery x (1 − collection cost). Price = sum of net
 * recoveries discounted at the buyer's rate, each taken at the end of its year. Shown as a share of face value.
 */
export function nplValue(i: { face: number; recoveries: number[]; costPct: number; rate: number }) {
  const gross = i.recoveries.reduce((s, x) => s + x, 0);
  const net = i.recoveries.map((x) => x * (1 - i.costPct / 100));
  const netTotal = net.reduce((s, x) => s + x, 0);
  const at = (rate: number) => {
    const price = net.reduce((s, x, k) => s + x / Math.pow(1 + rate / 100, k + 1), 0);
    return { rate, price, pctOfFace: i.face > 0 ? (price / i.face) * 100 : 0, multiple: price > 0 ? netTotal / price : 0 };
  };
  const rates = [i.rate - 5, i.rate, i.rate + 5, i.rate + 10].filter((x) => x >= 0);
  return { gross, grossPct: i.face > 0 ? (gross / i.face) * 100 : 0, net, netTotal, cost: gross - netTotal, ...at(i.rate), steps: rates.map(at) };
}

/**
 * Letter of credit on one cargo, 360-day year. Issuance and confirmation fees run for the days the credit is open;
 * discounting runs for the days between the bank paying the seller and the buyer's due date.
 * Annual rate = total cost / cargo value x 360 / days open.
 */
export function letterOfCreditCost(i: { value: number; tonnes: number; issuePct: number; confirmPct: number; days: number; discountPct: number; discountDays: number; fixed: number }) {
  const issuance = (i.value * i.issuePct * i.days) / 36000;
  const confirmation = (i.value * i.confirmPct * i.days) / 36000;
  const discounting = (i.value * i.discountPct * i.discountDays) / 36000;
  const total = issuance + confirmation + discounting + i.fixed;
  return {
    issuance,
    confirmation,
    discounting,
    total,
    pctOfValue: i.value > 0 ? (total / i.value) * 100 : 0,
    perTonne: i.tonnes > 0 ? total / i.tonnes : 0,
    annualPct: i.value > 0 && i.days > 0 ? (total / i.value) * (360 / i.days) * 100 : 0,
    feesOnly: issuance + confirmation + i.fixed,
  };
}

/**
 * Founder secondary sale. Sale price = last round price x (1 − discount). Each exit value is equity value for all
 * shares, split evenly per share (no preferences, no new shares issued).
 */
export function founderSecondary(i: { held: number; total: number; roundPrice: number; discountPct: number; sell: number; exits: number[] }) {
  const sell = Math.min(Math.max(0, i.sell), i.held);
  const price = i.roundPrice * (1 - i.discountPct / 100);
  const proceeds = sell * price;
  const kept = i.held - sell;
  const exits = i.exits.map((x) => {
    const perShare = i.total > 0 ? x / i.total : 0;
    return { exit: x, perShare, keptValue: kept * perShare, soldValue: sell * perShare, total: proceeds + kept * perShare, noSale: i.held * perShare };
  });
  return {
    sell,
    price,
    proceeds,
    kept,
    sellPct: i.held > 0 ? (sell / i.held) * 100 : 0,
    before: i.total > 0 ? (i.held / i.total) * 100 : 0,
    after: i.total > 0 ? (kept / i.total) * 100 : 0,
    discountCost: sell * (i.roundPrice - price),
    roundValue: i.total * i.roundPrice,
    breakEvenExit: i.total * price,
    exits,
  };
}

/**
 * Management fee over a fund's life. During the investment period: rate x commitments. After it: the later rate x
 * invested capital, which starts at a share of commitments and falls in equal yearly steps to zero at the end of the term.
 */
export function managementFee(i: { fund: number; ratePct: number; investYears: number; laterPct: number; term: number; investedPct: number }) {
  const term = Math.max(0, Math.round(i.term));
  const inv = Math.min(term, Math.max(0, Math.round(i.investYears)));
  const later = term - inv;
  const invested = (i.fund * i.investedPct) / 100;
  const years: { year: number; base: number; rate: number; fee: number }[] = [];
  for (let y = 1; y <= term; y++) {
    const inPeriod = y <= inv;
    const base = inPeriod ? i.fund : (invested * (later - (y - inv - 1))) / later;
    const rate = inPeriod ? i.ratePct : i.laterPct;
    years.push({ year: y, base, rate, fee: (base * rate) / 100 });
  }
  const total = years.reduce((s, y) => s + y.fee, 0);
  const inPeriodTotal = years.filter((y) => y.year <= inv).reduce((s, y) => s + y.fee, 0);
  const flat = (i.fund * i.ratePct * term) / 100;
  return { years, total, inPeriodTotal, afterTotal: total - inPeriodTotal, pctOfFund: i.fund > 0 ? (total / i.fund) * 100 : 0, flat, saving: flat - total, toInvest: i.fund - total, avgPct: i.fund > 0 && term > 0 ? (total / i.fund / term) * 100 : 0 };
}

/**
 * Ship loan. Equal quarterly principal instalments on a repayment profile longer than the loan term, so a balloon
 * is left at maturity. Interest each quarter = balance x rate / 4. Minimum value clause: vessel value must stay at
 * or above cover% of the loan. The vessel's value falls by a fixed percentage each year.
 */
export function shipLoan(i: { value: number; loan: number; rate: number; term: number; profile: number; coverPct: number; declinePct: number }) {
  const term = Math.max(0, Math.round(i.term));
  const profile = Math.max(term, i.profile);
  const instalment = profile > 0 ? i.loan / (profile * 4) : 0;
  let bal = i.loan;
  let value = i.value;
  const years: { year: number; principal: number; interest: number; paid: number; closing: number; value: number; ltv: number; cover: number; room: number }[] = [];
  for (let y = 1; y <= term; y++) {
    let interest = 0;
    for (let q = 0; q < 4; q++) {
      interest += (bal * i.rate) / 400;
      bal -= instalment;
    }
    value = value * (1 - i.declinePct / 100);
    const closing = Math.max(0, bal);
    years.push({ year: y, principal: instalment * 4, interest, paid: instalment * 4 + interest, closing, value, ltv: value > 0 ? (closing / value) * 100 : 0, cover: closing > 0 ? (value / closing) * 100 : Infinity, room: value > 0 ? (1 - (closing * i.coverPct) / 100 / value) * 100 : 0 });
  }
  const balloon = term > 0 ? years[term - 1].closing : i.loan;
  const minValue = (i.loan * i.coverPct) / 100;
  return {
    instalment,
    firstInterest: (i.loan * i.rate) / 400,
    firstPayment: instalment + (i.loan * i.rate) / 400,
    balloon,
    balloonPct: i.loan > 0 ? (balloon / i.loan) * 100 : 0,
    ltv: i.value > 0 ? (i.loan / i.value) * 100 : 0,
    cover: i.loan > 0 ? (i.value / i.loan) * 100 : 0,
    minValue,
    roomPct: i.value > 0 ? (1 - minValue / i.value) * 100 : 0,
    maxLtv: i.coverPct > 0 ? 10000 / i.coverPct : 0,
    totalInterest: years.reduce((s, y) => s + y.interest, 0),
    years,
    firstBreach: years.find((y) => y.room < 0)?.year ?? null,
  };
}

/** NPV at a rate: outlay today, then one cash flow at the end of each year. */
export function npvAt(outlay: number, flows: number[], ratePct: number) {
  return flows.reduce((s, x, k) => s + x / Math.pow(1 + ratePct / 100, k + 1), -outlay);
}

/**
 * NPV, IRR and payback. IRR is the rate at which NPV is zero, found by bisection between −99% and 1,000%.
 * Payback counts years until cumulative cash flow covers the outlay, taking the last year pro rata.
 */
export function npvIrr(i: { outlay: number; flows: number[]; rate: number }) {
  const npv = npvAt(i.outlay, i.flows, i.rate);
  const total = i.flows.reduce((s, x) => s + x, 0);
  let irr = NaN;
  let lo = -99, hi = 1000;
  if (i.outlay > 0 && npvAt(i.outlay, i.flows, lo) > 0 && npvAt(i.outlay, i.flows, hi) < 0) {
    for (let k = 0; k < 200; k++) {
      const mid = (lo + hi) / 2;
      if (npvAt(i.outlay, i.flows, mid) > 0) lo = mid;
      else hi = mid;
    }
    irr = (lo + hi) / 2;
  }
  const paybackOf = (flows: number[]) => {
    let cum = 0;
    for (let k = 0; k < flows.length; k++) {
      if (flows[k] > 0 && cum + flows[k] >= i.outlay) return k + (i.outlay - cum) / flows[k];
      cum += flows[k];
    }
    return NaN;
  };
  const discounted = i.flows.map((x, k) => x / Math.pow(1 + i.rate / 100, k + 1));
  let cum = -i.outlay;
  const years = i.flows.map((x, k) => {
    cum += x;
    return { year: k + 1, flow: x, pv: discounted[k], cumulative: cum };
  });
  return { npv, irr, total, pvInflows: npv + i.outlay, index: i.outlay > 0 ? (npv + i.outlay) / i.outlay : 0, payback: paybackOf(i.flows), discountedPayback: paybackOf(discounted), years };
}

/**
 * WACC. Cost of equity = risk-free rate + beta x equity risk premium. After-tax cost of borrowing = rate x (1 − tax).
 * WACC = equity share x cost of equity + borrowings share x after-tax cost of borrowing, on market values.
 */
export function wacc(i: { equity: number; borrowings: number; riskFree: number; beta: number; premium: number; borrowRate: number; taxPct: number }) {
  const capital = i.equity + i.borrowings;
  const we = capital > 0 ? i.equity / capital : 0;
  const wd = capital > 0 ? i.borrowings / capital : 0;
  const costEquity = i.riskFree + i.beta * i.premium;
  const afterTax = i.borrowRate * (1 - i.taxPct / 100);
  const value = we * costEquity + wd * afterTax;
  return { capital, equityPct: we * 100, borrowPct: wd * 100, costEquity, afterTax, wacc: value, equityPart: we * costEquity, borrowPart: wd * afterTax, taxSaving: wd * (i.borrowRate - afterTax), preTax: we * costEquity + wd * i.borrowRate };
}

/**
 * Free cash flow. Before interest = EBITDA − cash taxes − capital spending − increase in working capital.
 * After interest = that less interest paid. Cash left = after interest less scheduled loan repayments.
 */
export function freeCashFlow(i: { revenue: number; ebitda: number; tax: number; capex: number; wcIncrease: number; interest: number; principal: number }) {
  const beforeInterest = i.ebitda - i.tax - i.capex - i.wcIncrease;
  const afterInterest = beforeInterest - i.interest;
  const service = i.interest + i.principal;
  return {
    operating: i.ebitda - i.tax - i.wcIncrease - i.interest,
    beforeInterest,
    afterInterest,
    left: afterInterest - i.principal,
    conversion: i.ebitda > 0 ? (beforeInterest / i.ebitda) * 100 : 0,
    margin: i.revenue > 0 ? (afterInterest / i.revenue) * 100 : 0,
    service,
    cover: service > 0 ? beforeInterest / service : Infinity,
  };
}

/* ---------------- batch 5 (28 Dec 2026) ---------------- */

/** Altman's cutoffs for the private-firm Z'-Score: grey area 1.23 to 2.90 (Altman, July 2000). */
export const ALTMAN_PRIVATE_ZONES = { lower: 1.23, upper: 2.9 };

/**
 * Altman Z-score for private firms (Z') and the four-ratio version without sales (Z'').
 * X1 = working capital / total assets, X2 = retained earnings / total assets, X3 = EBIT / total assets,
 * X4 = book value of equity / total liabilities, X5 = sales / total assets.
 * Z' = 0.717 X1 + 0.847 X2 + 3.107 X3 + 0.420 X4 + 0.998 X5. Z'' = 6.56 X1 + 3.26 X2 + 6.72 X3 + 1.05 X4.
 */
export function altmanZ(i: { currentAssets: number; currentLiabilities: number; retained: number; ebit: number; equity: number; liabilities: number; sales: number; assets: number }) {
  const ta = i.assets;
  const x = [
    ta > 0 ? (i.currentAssets - i.currentLiabilities) / ta : 0,
    ta > 0 ? i.retained / ta : 0,
    ta > 0 ? i.ebit / ta : 0,
    i.liabilities > 0 ? i.equity / i.liabilities : 0,
    ta > 0 ? i.sales / ta : 0,
  ];
  const w1 = [0.717, 0.847, 3.107, 0.42, 0.998];
  const w2 = [6.56, 3.26, 6.72, 1.05, 0];
  const parts = x.map((v, k) => v * w1[k]);
  const zPrivate = parts.reduce((s, v) => s + v, 0);
  const zFour = x.reduce((s, v, k) => s + v * w2[k], 0);
  const zone: "below" | "grey" | "above" = zPrivate < ALTMAN_PRIVATE_ZONES.lower ? "below" : zPrivate > ALTMAN_PRIVATE_ZONES.upper ? "above" : "grey";
  let top = 0;
  parts.forEach((v, k) => { if (v > parts[top]) top = k; });
  return {
    workingCapital: i.currentAssets - i.currentLiabilities,
    x,
    weights: w1,
    parts,
    zPrivate,
    zFour,
    zone,
    toUpper: ALTMAN_PRIVATE_ZONES.upper - zPrivate,
    toLower: zPrivate - ALTMAN_PRIVATE_ZONES.lower,
    top,
    topSharePct: zPrivate > 0 ? (parts[top] / zPrivate) * 100 : 0,
    // Extra EBIT that would lift Z' to the upper cutoff, every other figure unchanged.
    ebitToUpper: Math.max(0, ((ALTMAN_PRIVATE_ZONES.upper - zPrivate) / 3.107) * ta),
  };
}

/**
 * Liquidity ratios. Current = current assets / current liabilities. Quick = (cash + receivables) / current liabilities.
 * Cash ratio = cash / current liabilities. Room = how far current assets can fall before the current ratio meets a minimum.
 */
export function liquidityRatios(i: { cash: number; receivables: number; inventory: number; other: number; liabilities: number; min: number }) {
  const currentAssets = i.cash + i.receivables + i.inventory + i.other;
  const quickAssets = i.cash + i.receivables;
  const cl = i.liabilities;
  const assetsAtMin = i.min * cl;
  return {
    currentAssets,
    quickAssets,
    workingCapital: currentAssets - cl,
    current: cl > 0 ? currentAssets / cl : 0,
    quick: cl > 0 ? quickAssets / cl : 0,
    cashRatio: cl > 0 ? i.cash / cl : 0,
    quickGap: cl - quickAssets,
    inventoryPct: currentAssets > 0 ? (i.inventory / currentAssets) * 100 : 0,
    assetsAtMin,
    room: currentAssets - assetsAtMin,
    roomPct: currentAssets > 0 ? ((currentAssets - assetsAtMin) / currentAssets) * 100 : 0,
  };
}

/**
 * Return on invested capital. NOPAT = EBIT x (1 − tax rate). Invested capital = borrowings + equity − cash.
 * ROIC = NOPAT / invested capital. Economic profit = (ROIC − cost of capital) x invested capital.
 */
export function roic(i: { ebit: number; taxPct: number; borrowings: number; equity: number; cash: number; costPct: number }) {
  const nopat = i.ebit * (1 - i.taxPct / 100);
  const capital = i.borrowings + i.equity - i.cash;
  const value = capital > 0 ? (nopat / capital) * 100 : 0;
  const charge = (capital * i.costPct) / 100;
  const ebitAtCost = i.taxPct < 100 ? charge / (1 - i.taxPct / 100) : 0;
  return {
    nopat,
    capital,
    roic: value,
    spread: value - i.costPct,
    charge,
    economicProfit: nopat - charge,
    ebitAtCost,
    ebitRoom: i.ebit - ebitAtCost,
    ebitRoomPct: i.ebit > 0 ? ((i.ebit - ebitAtCost) / i.ebit) * 100 : 0,
  };
}

/**
 * Enterprise value to equity. Equity price = enterprise value − borrowings + cash + (working capital at closing − target).
 * Proceeds = equity price − transaction costs. Your share = proceeds x ownership.
 */
export function evToEquity(i: { ev: number; borrowings: number; cash: number; workingCapital: number; target: number; costs: number; ownPct: number }) {
  const netBorrowings = i.borrowings - i.cash;
  const wcAdjustment = i.workingCapital - i.target;
  const equityPrice = i.ev - netBorrowings + wcAdjustment;
  const proceeds = equityPrice - i.costs;
  return {
    netBorrowings,
    wcAdjustment,
    equityPrice,
    proceeds,
    share: (proceeds * i.ownPct) / 100,
    proceedsPct: i.ev > 0 ? (proceeds / i.ev) * 100 : 0,
    costsPct: i.ev > 0 ? (i.costs / i.ev) * 100 : 0,
  };
}

/**
 * Lease or buy, after tax. Discount rate = loan rate x (1 − tax rate). Payments fall at the end of each year.
 * Lease cost = present value of lease payments x (1 − tax rate).
 * Buy cost = price − present value of the tax saved on straight-line depreciation − present value of the residual value.
 * Depreciation = (price − residual) / years, so the asset is sold at book value and no tax arises on the sale.
 * Implied lease rate = the rate at which the lease payments plus the residual the lessor keeps repay the price.
 */
export function leaseVsBuy(i: { price: number; lease: number; years: number; residual: number; loanRate: number; taxPct: number }) {
  const n = Math.max(0, Math.round(i.years));
  const t = i.taxPct / 100;
  const r = (i.loanRate / 100) * (1 - t);
  const annuity = (rate: number) => (n <= 0 ? 0 : rate === 0 ? n : (1 - Math.pow(1 + rate, -n)) / rate);
  const af = annuity(r);
  const df = Math.pow(1 + r, -n);
  const depreciation = n > 0 ? (i.price - i.residual) / n : 0;
  const shield = depreciation * t;
  const leaseCost = i.lease * (1 - t) * af;
  const buyCost = i.price - shield * af - i.residual * df;
  const pvAt = (rate: number) => i.lease * annuity(rate) + i.residual * Math.pow(1 + rate, -n);
  let implied = NaN;
  if (n > 0 && i.lease > 0 && pvAt(0) > i.price) {
    let lo = 0, hi = 10;
    for (let k = 0; k < 200; k++) {
      const mid = (lo + hi) / 2;
      if (pvAt(mid) > i.price) lo = mid;
      else hi = mid;
    }
    implied = ((lo + hi) / 2) * 100;
  }
  return {
    afterTaxRate: r * 100,
    annuity: af,
    depreciation,
    shield,
    leaseCost,
    buyCost,
    saving: Math.abs(leaseCost - buyCost),
    cheaper: (buyCost <= leaseCost ? "buy" : "lease") as "buy" | "lease",
    breakEvenLease: af > 0 && t < 1 ? buyCost / af / (1 - t) : 0,
    implied,
    totalLease: i.lease * n,
    // Level yearly payment on a loan of the full price at the loan rate, before tax.
    loanPayment: annuity(i.loanRate / 100) > 0 ? i.price / annuity(i.loanRate / 100) : 0,
  };
}

/**
 * Sustainable growth. Return on opening equity = net profit / opening equity. Retention = 1 − dividends / net profit.
 * Sustainable growth = return on opening equity x retention: the growth in equity from retained profit, which is the
 * growth in assets and sales when borrowings grow in step with equity and sales per dollar of assets hold.
 * At a target growth, assets must grow by target x opening assets; retained profit and borrowings in step fund
 * sustainable growth x opening assets; the difference is the funding gap.
 */
export function sustainableGrowth(i: { profit: number; dividends: number; equity: number; assets: number; targetPct: number }) {
  const retained = i.profit - i.dividends;
  const roe = i.equity > 0 ? (i.profit / i.equity) * 100 : 0;
  const retention = i.profit > 0 ? (retained / i.profit) * 100 : 0;
  const rate = i.equity > 0 ? (retained / i.equity) * 100 : 0;
  const gearing = i.equity > 0 ? i.assets / i.equity : 0;
  const assetsNeeded = (i.assets * i.targetPct) / 100;
  const funded = retained * gearing;
  const gap = Math.max(0, assetsNeeded - funded);
  const endEquity = i.equity + retained;
  const endAssets = i.assets + assetsNeeded;
  return {
    retained,
    roe,
    retention,
    rate,
    gearing,
    assetsNeeded,
    funded,
    borrowInStep: funded - retained,
    gap,
    equityGap: gearing > 0 ? gap / gearing : 0,
    endEquity,
    endAssets,
    gearingIfBorrowed: endEquity > 0 ? endAssets / endEquity : 0,
  };
}

/**
 * Early payment discount. Simple annual rate = discount / (100 − discount) x 365 / (net days − discount days).
 * Compound rate = (1 + discount / (100 − discount))^(365 / days) − 1.
 * Cost of borrowing to pay early = amount paid x borrowing rate x days / 365.
 */
export function earlyPaymentDiscount(i: { discountPct: number; discountDays: number; netDays: number; invoice: number; borrowPct: number }) {
  const days = i.netDays - i.discountDays;
  const period = i.discountPct < 100 ? i.discountPct / (100 - i.discountPct) : 0;
  const simple = days > 0 ? period * (365 / days) * 100 : 0;
  const compound = days > 0 ? (Math.pow(1 + period, 365 / days) - 1) * 100 : 0;
  const saved = (i.invoice * i.discountPct) / 100;
  const paid = i.invoice - saved;
  const borrowCost = days > 0 ? (paid * i.borrowPct * days) / 36500 : 0;
  return { days, periodPct: period * 100, simple, compound, saved, paid, borrowCost, net: saved - borrowCost, take: simple > i.borrowPct };
}

/**
 * Checklist score with flagged items. Score = items ticked / all items. Flagged items are counted on their own.
 * Used by the month-end close checklist (flag = a step a lender's reporting pack rests on) and the audit readiness check.
 */
export function checklistScore(areas: { name: string; items: boolean[]; flags?: boolean[] }[]) {
  const base = dataRoomScore(areas);
  let flagged = 0, flaggedHave = 0;
  areas.forEach((a) => a.items.forEach((t, k) => {
    if (a.flags?.[k]) {
      flagged++;
      if (t) flaggedHave++;
    }
  }));
  return { ...base, flagged, flaggedHave, flaggedMissing: flagged - flaggedHave };
}

/**
 * Rule of 40. Growth = (revenue this year − revenue last year) / revenue last year. Margin = EBITDA / revenue this year.
 * Score = growth + margin, in percentage points. The rule: the two should add up to 40 (Feld, 2015).
 */
export function ruleOf40(i: { prior: number; revenue: number; ebitda: number }) {
  const growth = i.prior > 0 ? ((i.revenue - i.prior) / i.prior) * 100 : 0;
  const margin = i.revenue > 0 ? (i.ebitda / i.revenue) * 100 : 0;
  const score = growth + margin;
  const marginNeeded = 40 - growth;
  const growthNeeded = 40 - margin;
  return {
    growth,
    margin,
    score,
    gap: 40 - score,
    passes: score >= 40,
    marginNeeded,
    ebitdaNeeded: (i.revenue * marginNeeded) / 100,
    ebitdaChange: (i.revenue * marginNeeded) / 100 - i.ebitda,
    growthNeeded,
    revenueNeeded: i.prior * (1 + growthNeeded / 100),
  };
}

/* ---------------- batch 6 (28 Dec 2026) ---------------- */

/**
 * Burn multiple = net burn / net new ARR over the same period (David Sacks, 23 April 2020).
 * The target multiple is the visitor's own.
 */
export function burnMultiple(i: { startArr: number; endArr: number; burn: number; target: number }) {
  const netNew = i.endArr - i.startArr;
  const multiple = netNew > 0 ? i.burn / netNew : Infinity;
  return {
    netNew,
    multiple,
    arrPerDollar: i.burn > 0 ? netNew / i.burn : Infinity,
    growthPct: i.startArr > 0 ? (netNew / i.startArr) * 100 : 0,
    // Burn that gives the target multiple on the same net new ARR, and the ARR needed on the same burn.
    burnAtTarget: i.target * netNew,
    burnCut: i.burn - i.target * netNew,
    netNewAtTarget: i.target > 0 ? i.burn / i.target : Infinity,
    netNewGap: i.target > 0 ? i.burn / i.target - netNew : Infinity,
  };
}

/**
 * LTV to CAC on a simple churn model. Margin per month = revenue per customer x gross margin.
 * Lifetime = 1 / monthly churn. LTV = margin per month x lifetime. Payback = CAC / margin per month.
 */
export function ltvCac(i: { arpa: number; marginPct: number; churnPct: number; cac: number; target: number }) {
  const margin = i.arpa * (i.marginPct / 100);
  const churn = i.churnPct / 100;
  const lifetime = churn > 0 ? 1 / churn : Infinity;
  const ltv = margin * lifetime;
  return {
    margin,
    lifetime,
    ltv,
    ratio: i.cac > 0 ? ltv / i.cac : Infinity,
    payback: margin > 0 ? i.cac / margin : Infinity,
    // Month at which expected cumulative gross profit, with customers leaving at the churn rate, equals CAC.
    paybackChurn: margin > 0 && churn > 0 && churn < 1 && i.cac * churn < margin ? Math.log(1 - (i.cac * churn) / margin) / Math.log(1 - churn) : margin > 0 && churn >= 1 && i.cac <= margin ? 1 : Infinity,
    netValue: ltv - i.cac,
    // Highest CAC and highest churn that still give the target ratio, other inputs unchanged.
    cacAtTarget: i.target > 0 ? ltv / i.target : Infinity,
    churnAtTargetPct: i.target > 0 && i.cac > 0 ? (margin / (i.target * i.cac)) * 100 : 0,
  };
}

/**
 * Revenue retention for one cohort over one period.
 * Net = (start + expansion - contraction - churn) / start. Gross = (start - contraction - churn) / start.
 */
export function revenueRetention(i: { start: number; expansion: number; contraction: number; churn: number }) {
  const lost = i.contraction + i.churn;
  const end = i.start + i.expansion - lost;
  const p = (n: number) => (i.start > 0 ? (n / i.start) * 100 : 0);
  return {
    end,
    lost,
    nrr: p(end),
    grr: p(i.start - lost),
    expansionPct: p(i.expansion),
    lostPct: p(lost),
    churnPct: p(i.churn),
    netChange: end - i.start,
    cover: lost > 0 ? i.expansion / lost : Infinity,
  };
}

/**
 * Loan-to-value. LTV = loan / value. Combined LTV = (loan + prior charges) / value.
 * Largest loan at a target combined LTV = target x value - prior charges.
 */
export function loanToValue(i: { value: number; loan: number; prior: number; targetPct: number }) {
  const t = i.targetPct / 100;
  const total = i.loan + i.prior;
  const maxLoan = Math.max(0, t * i.value - i.prior);
  const valueAtTarget = t > 0 ? total / t : Infinity;
  return {
    ltv: i.value > 0 ? (i.loan / i.value) * 100 : 0,
    cltv: i.value > 0 ? (total / i.value) * 100 : 0,
    total,
    cushion: i.value - total,
    cushionPct: i.value > 0 ? ((i.value - total) / i.value) * 100 : 0,
    maxLoan,
    room: maxLoan - i.loan,
    valueAtTarget,
    fallPct: i.value > 0 ? (1 - valueAtTarget / i.value) * 100 : 0,
  };
}

/**
 * Loan pricing before tax, per year, on one loan. The loan is funded by equity (capital %) and borrowings (the rest).
 * Break-even rate = (1 - capital) x cost of funds + operating cost + expected loss.
 * Target rate = break-even + capital x target return on equity.
 * Return on equity at a given rate = (rate - break-even) / capital.
 */
export function loanPricing(i: { loan: number; fundsPct: number; opexPct: number; lossPct: number; capitalPct: number; targetPct: number; ratePct: number }) {
  const k = i.capitalPct / 100;
  const funding = (1 - k) * i.fundsPct;
  const breakEven = funding + i.opexPct + i.lossPct;
  const targetRate = breakEven + k * i.targetPct;
  const amt = (p: number) => (i.loan * p) / 100;
  return {
    funding,
    breakEven,
    targetRate,
    spread: targetRate - i.fundsPct,
    equity: i.loan * k,
    borrowed: i.loan * (1 - k),
    income: amt(targetRate),
    fundingCost: amt(funding),
    opex: amt(i.opexPct),
    loss: amt(i.lossPct),
    profit: amt(targetRate - breakEven),
    roeAtRate: k > 0 ? (i.ratePct - breakEven) / k : 0,
    profitAtRate: amt(i.ratePct - breakEven),
    gap: targetRate - i.ratePct,
  };
}

/**
 * Net interest margin. NII = interest income - interest expense. NIM = NII / average earning assets.
 * Yield = income / earning assets. Cost of funds = expense / interest-bearing liabilities. Spread = yield - cost of funds.
 */
export function netInterestMargin(i: { income: number; expense: number; assets: number; liabilities: number; shockPts: number }) {
  const nii = i.income - i.expense;
  const nim = i.assets > 0 ? (nii / i.assets) * 100 : 0;
  const yieldPct = i.assets > 0 ? (i.income / i.assets) * 100 : 0;
  const cof = i.liabilities > 0 ? (i.expense / i.liabilities) * 100 : 0;
  const spread = yieldPct - cof;
  const extra = (i.liabilities * i.shockPts) / 100;
  return {
    nii,
    nim,
    yieldPct,
    cof,
    spread,
    freeFunds: i.assets - i.liabilities,
    freeBenefit: nim - spread,
    fundedPct: i.assets > 0 ? (i.liabilities / i.assets) * 100 : 0,
    extra,
    nimShocked: i.assets > 0 ? ((nii - extra) / i.assets) * 100 : 0,
  };
}

/** Expected credit loss by bucket: exposure x probability of default x loss given default. */
export function expectedCreditLoss(i: { buckets: { exposure: number; pdPct: number; lgdPct: number }[]; provision: number }) {
  const rows = i.buckets.map((b) => {
    const loss = b.exposure * (b.pdPct / 100) * (b.lgdPct / 100);
    return { ...b, loss, coverPct: b.exposure > 0 ? (loss / b.exposure) * 100 : 0 };
  });
  const exposure = rows.reduce((s, r) => s + r.exposure, 0);
  const loss = rows.reduce((s, r) => s + r.loss, 0);
  let top = 0;
  rows.forEach((r, k) => { if (r.loss > rows[top].loss) top = k; });
  return {
    rows,
    exposure,
    loss,
    lossPct: exposure > 0 ? (loss / exposure) * 100 : 0,
    top,
    topSharePct: loss > 0 ? (rows[top].loss / loss) * 100 : 0,
    topExposurePct: exposure > 0 ? (rows[top].exposure / exposure) * 100 : 0,
    shortfall: loss - i.provision,
  };
}

/**
 * Flat rate to reducing-balance rate. Flat interest = principal x flat rate x years, spread evenly over the payments.
 * The reducing-balance rate is the periodic rate at which those payments repay the principal, times payments a year.
 */
export function flatToReducing(i: { principal: number; flatPct: number; years: number; perYear: number }) {
  const n = Math.round(i.years * i.perYear);
  const interest = i.principal * (i.flatPct / 100) * i.years;
  const payment = n > 0 ? (i.principal + interest) / n : 0;
  const pv = (r: number) => (r === 0 ? payment * n : (payment * (1 - Math.pow(1 + r, -n))) / r);
  let lo = 0, hi = 100;
  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2;
    if (pv(mid) > i.principal) lo = mid; else hi = mid;
  }
  const r = (lo + hi) / 2;
  const reducingPct = r * i.perYear * 100;
  // What a reducing-balance loan at the quoted flat figure would cost.
  const rq = i.flatPct / 100 / i.perYear;
  const payAtQuoted = n > 0 ? (rq === 0 ? i.principal / n : (i.principal * rq) / (1 - Math.pow(1 + rq, -n))) : 0;
  const interestAtQuoted = payAtQuoted * n - i.principal;
  return {
    n,
    interest,
    payment,
    total: i.principal + interest,
    reducingPct,
    effectivePct: (Math.pow(1 + r, i.perYear) - 1) * 100,
    ratio: i.flatPct > 0 ? reducingPct / i.flatPct : 0,
    payAtQuoted,
    interestAtQuoted,
    extraInterest: interest - interestAtQuoted,
  };
}

/**
 * Portfolio at risk. PAR x = outstanding balance of loans more than x days past due / gross portfolio.
 * Write-off ratio = write-offs in the period / average gross portfolio in the period.
 */
export function portfolioAtRisk(i: { current: number; d1to30: number; d31to60: number; d61to90: number; over90: number; writeOffs: number; average: number }) {
  const gross = i.current + i.d1to30 + i.d31to60 + i.d61to90 + i.over90;
  const p = (n: number) => (gross > 0 ? (n / gross) * 100 : 0);
  const b30 = i.d31to60 + i.d61to90 + i.over90;
  const writeOffPct = i.average > 0 ? (i.writeOffs / i.average) * 100 : 0;
  return {
    gross,
    b1: i.d1to30 + b30,
    b30,
    b60: i.d61to90 + i.over90,
    b90: i.over90,
    par1: p(i.d1to30 + b30),
    par30: p(b30),
    par60: p(i.d61to90 + i.over90),
    par90: p(i.over90),
    currentPct: p(i.current),
    writeOffPct,
    par30PlusWriteOffs: p(b30) + writeOffPct,
  };
}

/**
 * Roll rates between two month ends. Each rate = this month's balance in a bucket / last month's balance one bucket earlier.
 * Flow to over 90 days from a bucket = the product of the roll rates from that bucket onward.
 */
export function rollRates(i: { prev: { current: number; d1to30: number; d31to60: number; d61to90: number }; now: { current: number; d1to30: number; d31to60: number; d61to90: number; over90New: number } }) {
  const div = (a: number, b: number) => (b > 0 ? a / b : 0);
  const rates = [
    div(i.now.d1to30, i.prev.current),
    div(i.now.d31to60, i.prev.d1to30),
    div(i.now.d61to90, i.prev.d31to60),
    div(i.now.over90New, i.prev.d61to90),
  ];
  // Share of each bucket's balance that reaches over 90 days if these rates hold.
  const flow = rates.map((_, k) => rates.slice(k).reduce((s, v) => s * v, 1));
  const balances = [i.now.current, i.now.d1to30, i.now.d31to60, i.now.d61to90];
  const amounts = balances.map((b, k) => b * flow[k]);
  const total = amounts.reduce((s, v) => s + v, 0);
  const book = balances.reduce((s, v) => s + v, 0);
  let worst = 0;
  rates.forEach((v, k) => { if (v > rates[worst]) worst = k; });
  return {
    ratesPct: rates.map((v) => v * 100),
    flowPct: flow.map((v) => v * 100),
    amounts,
    total,
    book,
    totalPct: book > 0 ? (total / book) * 100 : 0,
    worst,
  };
}
