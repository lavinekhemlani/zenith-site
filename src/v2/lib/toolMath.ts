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
