// Pure financial calculation functions for Primevest Tools & Calculators

export function formatINR(value) {
  const num = Number.isFinite(value) ? Math.round(value) : 0;
  return '₹' + num.toLocaleString('en-IN');
}

export function calcSIP({ monthly, years, rate, stepUp = 0 }) {
  const m0 = Math.max(0, Number(monthly) || 0);
  const yrs = Math.max(1, Number(years) || 1);
  const annualRate = Math.max(0, Number(rate) || 0) / 100;
  const r = annualRate / 12;
  const step = Math.max(0, Number(stepUp) || 0) / 100;

  let invested = 0;
  let balance = 0;
  let currentSip = m0;

  for (let y = 0; y < yrs; y++) {
    for (let month = 0; month < 12; month++) {
      invested += currentSip;
      balance = (balance + currentSip) * (1 + r);
    }
    currentSip = currentSip * (1 + step);
  }

  return {
    invested,
    gains: Math.max(0, balance - invested),
    total: balance
  };
}

export function calcLumpsum({ amount, years, rate }) {
  const p = Math.max(0, Number(amount) || 0);
  const t = Math.max(1, Number(years) || 1);
  const r = Math.max(0, Number(rate) || 0) / 100;
  const total = p * Math.pow(1 + r, t);
  return {
    invested: p,
    gains: Math.max(0, total - p),
    total
  };
}

export function calcSTP({ initialCorpus, monthlyTransfer, months, sourceRate, targetRate }) {
  let source = Math.max(0, Number(initialCorpus) || 0);
  const transfer = Math.max(0, Number(monthlyTransfer) || 0);
  const n = Math.max(1, Math.round(Number(months) || 1));
  const rSrc = Math.max(0, Number(sourceRate) || 0) / 100 / 12;
  const rTgt = Math.max(0, Number(targetRate) || 0) / 100 / 12;

  let target = 0;
  let totalTransferred = 0;

  for (let i = 0; i < n; i++) {
    source = source * (1 + rSrc);
    const actualTransfer = Math.min(source, transfer);
    source -= actualTransfer;
    totalTransferred += actualTransfer;
    target = (target + actualTransfer) * (1 + rTgt);
  }

  const combined = source + target;
  const initial = Math.max(0, Number(initialCorpus) || 0);
  return {
    initialCorpus: initial,
    totalTransferred,
    remainingSource: source,
    targetValue: target,
    combinedValue: combined,
    totalGain: Math.max(0, combined - initial)
  };
}

export function calcSWP({ corpus, monthlyWithdrawal, years, rate }) {
  let balance = Math.max(0, Number(corpus) || 0);
  const w = Math.max(0, Number(monthlyWithdrawal) || 0);
  const n = Math.max(1, Math.round((Number(years) || 1) * 12));
  const r = Math.max(0, Number(rate) || 0) / 100 / 12;

  let totalWithdrawn = 0;
  let depletedMonth = null;

  for (let m = 1; m <= n; m++) {
    balance = balance * (1 + r);
    const actual = Math.min(balance, w);
    balance -= actual;
    totalWithdrawn += actual;
    if (balance <= 0.01 && depletedMonth === null) {
      depletedMonth = m;
      balance = 0;
    }
  }

  return {
    initialCorpus: Math.max(0, Number(corpus) || 0),
    totalWithdrawn,
    finalBalance: balance,
    depletedMonth
  };
}

export function calcLoanEMI({ principal, rate, years }) {
  const p = Math.max(0, Number(principal) || 0);
  const n = Math.max(1, Math.round((Number(years) || 1) * 12));
  const r = Math.max(0, Number(rate) || 0) / 100 / 12;

  const emi = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  const totalInterest = Math.max(0, totalPayment - p);

  return {
    principal: p,
    emi,
    totalInterest,
    totalPayment
  };
}

export function calcGoalPlan({ currentCost, years, inflation, expectedReturn, existingSavings = 0 }) {
  const cost = Math.max(0, Number(currentCost) || 0);
  const yrs = Math.max(1, Number(years) || 1);
  const inf = Math.max(0, Number(inflation) || 0) / 100;
  const ret = Math.max(0, Number(expectedReturn) || 0) / 100;
  const existing = Math.max(0, Number(existingSavings) || 0);

  const futureCost = cost * Math.pow(1 + inf, yrs);
  const futureOfExisting = existing * Math.pow(1 + ret, yrs);
  const shortfall = Math.max(0, futureCost - futureOfExisting);

  const months = yrs * 12;
  const rMonthly = ret / 12;
  const sipFactor = rMonthly === 0 ? months : ((Math.pow(1 + rMonthly, months) - 1) / rMonthly) * (1 + rMonthly);
  const monthlySipNeeded = shortfall / sipFactor;
  const lumpsumNeededToday = shortfall / Math.pow(1 + ret, yrs);

  return {
    futureCost,
    futureOfExisting,
    shortfall,
    monthlySipNeeded,
    lumpsumNeededToday
  };
}

export function calcRetirement({
  currentAge,
  retirementAge,
  lifeExpectancy,
  monthlyExpense,
  inflation,
  preReturn,
  postReturn,
  existingSavings = 0
}) {
  const ageNow = Math.max(18, Number(currentAge) || 30);
  const ageRet = Math.max(ageNow + 1, Number(retirementAge) || 60);
  const ageEnd = Math.max(ageRet + 1, Number(lifeExpectancy) || 85);

  const yearsToRet = ageRet - ageNow;
  const yearsInRet = ageEnd - ageRet;
  const expNow = Math.max(0, Number(monthlyExpense) || 0);
  const inf = Math.max(0, Number(inflation) || 0) / 100;
  const rPre = Math.max(0, Number(preReturn) || 0) / 100;
  const rPost = Math.max(0, Number(postReturn) || 0) / 100;
  const existing = Math.max(0, Number(existingSavings) || 0);

  const monthlyExpAtRet = expNow * Math.pow(1 + inf, yearsToRet);
  const annualExpAtRet = monthlyExpAtRet * 12;

  // Real rate of return during retirement
  const realRate = (1 + rPost) / (1 + inf) - 1;
  let requiredCorpus;
  if (Math.abs(realRate) < 1e-6) {
    requiredCorpus = annualExpAtRet * yearsInRet;
  } else {
    requiredCorpus = annualExpAtRet * ((1 - Math.pow(1 + realRate, -yearsInRet)) / realRate) * (1 + realRate);
  }

  const futureOfExisting = existing * Math.pow(1 + rPre, yearsToRet);
  const shortfall = Math.max(0, requiredCorpus - futureOfExisting);

  const months = yearsToRet * 12;
  const rMonthly = rPre / 12;
  const sipFactor = rMonthly === 0 ? months : ((Math.pow(1 + rMonthly, months) - 1) / rMonthly) * (1 + rMonthly);
  const monthlySipNeeded = shortfall / sipFactor;

  return {
    yearsToRet,
    yearsInRet,
    monthlyExpAtRet,
    requiredCorpus,
    futureOfExisting,
    shortfall,
    monthlySipNeeded
  };
}

function computeSlabTax(taxable, slabs) {
  let tax = 0;
  let prev = 0;
  for (const [limit, rate] of slabs) {
    if (taxable <= prev) break;
    const span = Math.min(taxable, limit) - prev;
    tax += span * rate;
    prev = limit;
  }
  return tax;
}

export function calcIncomeTax({ grossIncome, ageGroup = 'below60', sec80C = 0, sec80D = 0, nps80CCD = 0, hraOr24b = 0 }) {
  const gross = Math.max(0, Number(grossIncome) || 0);

  // New Regime (FY 2025-26 / 2026-27 Budget slabs, Rs. 75,000 standard deduction, 87A up to Rs. 12,00,000 taxable)
  const newStdDed = Math.min(gross, 75000);
  const newTaxable = Math.max(0, gross - newStdDed);
  let newBaseTax = computeSlabTax(newTaxable, [
    [400000, 0],
    [800000, 0.05],
    [1200000, 0.1],
    [1600000, 0.15],
    [2000000, 0.2],
    [2400000, 0.25],
    [Infinity, 0.3]
  ]);
  if (newTaxable <= 1200000) {
    newBaseTax = 0;
  } else {
    // Marginal relief check around 12L threshold
    const excess = newTaxable - 1200000;
    if (newBaseTax > excess) newBaseTax = excess;
  }
  const newTotalTax = newBaseTax * 1.04;

  // Old Regime (Rs. 50,000 standard deduction + Chapter VI-A deductions, 87A up to Rs. 5,00,000 taxable)
  const oldStdDed = Math.min(gross, 50000);
  const ded80C = Math.min(150000, Math.max(0, Number(sec80C) || 0));
  const ded80DMax = ageGroup === 'below60' ? 50000 : 100000;
  const ded80D = Math.min(ded80DMax, Math.max(0, Number(sec80D) || 0));
  const dedNps = Math.min(50000, Math.max(0, Number(nps80CCD) || 0));
  const dedOther = Math.max(0, Number(hraOr24b) || 0);
  const totalOldDeductions = oldStdDed + ded80C + ded80D + dedNps + dedOther;
  const oldTaxable = Math.max(0, gross - totalOldDeductions);

  const basicExemption = ageGroup === 'super80' ? 500000 : ageGroup === 'senior60' ? 300000 : 250000;
  let oldBaseTax = computeSlabTax(oldTaxable, [
    [basicExemption, 0],
    [500000, 0.05],
    [1000000, 0.2],
    [Infinity, 0.3]
  ]);
  if (oldTaxable <= 500000) {
    oldBaseTax = 0;
  }
  const oldTotalTax = oldBaseTax * 1.04;

  const recommended = newTotalTax <= oldTotalTax ? 'New Regime' : 'Old Regime';
  const savings = Math.abs(oldTotalTax - newTotalTax);

  return {
    newTaxable,
    newTotalTax,
    oldTaxable,
    totalOldDeductions,
    oldTotalTax,
    recommended,
    savings
  };
}
