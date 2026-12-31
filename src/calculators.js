import {
  formatINR,
  calcSIP,
  calcLumpsum,
  calcSTP,
  calcSWP,
  calcLoanEMI,
  calcGoalPlan,
  calcRetirement,
  calcIncomeTax
} from './calculator-math.js';

const TOOL_GROUPS = [
  {
    id: 'sip',
    group: 'MF Calculators',
    title: 'SIP Calculator',
    subtitle: 'Estimate Systematic Investment Plan compounding with optional annual Step-Up.'
  },
  {
    id: 'lumpsum',
    group: 'MF Calculators',
    title: 'Lumpsum Calculator',
    subtitle: 'Project illustrative growth of a one-time mutual fund investment over your horizon.'
  },
  {
    id: 'stp',
    group: 'MF Calculators',
    title: 'STP (Systematic Transfer Plan) Calculator',
    subtitle: 'Model phased monthly transfers from a liquid/debt source fund into an equity scheme.'
  },
  {
    id: 'swp',
    group: 'MF Calculators',
    title: 'SWP (Systematic Withdrawal Plan) Calculator',
    subtitle: 'Plan monthly cash flows from your mutual fund corpus and check remaining value.'
  },
  {
    id: 'child-education',
    group: 'Goal Calculators',
    title: 'Child Education Goal Calculator',
    subtitle: 'Estimate inflation-adjusted higher education cost and monthly SIP required.'
  },
  {
    id: 'retirement',
    group: 'Goal Calculators',
    title: 'Retirement Corpus Calculator',
    subtitle: 'Compute your target retirement corpus and required monthly SIP.'
  },
  {
    id: 'other-goal',
    group: 'Goal Calculators',
    title: 'Custom Goal Calculator',
    subtitle: 'Plan for a home downpayment, family wedding, travel, or any personal milestone.'
  },
  {
    id: 'home-loan',
    group: 'Loan Calculators',
    title: 'Home Loan EMI Calculator',
    subtitle: 'Calculate monthly Home Loan EMI, total interest outgo, and principal split.'
  },
  {
    id: 'car-loan',
    group: 'Loan Calculators',
    title: 'Car Loan EMI Calculator',
    subtitle: 'Evaluate Car Loan monthly EMI and interest cost before finalizing tenure.'
  },
  {
    id: 'tax',
    group: 'Tax Planning',
    title: 'Income Tax Calculator (New vs. Old Regime)',
    subtitle: 'Compare FY 2025-26 / 2026-27 tax liability across New and Old regimes including Section 80C ELSS.'
  }
];

function bindRangeAndNumber(rangeId, numId, onUpdate) {
  const r = document.getElementById(rangeId);
  const n = document.getElementById(numId);
  if (!r || !n) return;
  r.addEventListener('input', () => {
    n.value = r.value;
    onUpdate();
  });
  n.addEventListener('input', () => {
    r.value = n.value;
    onUpdate();
  });
}

function updateSplitBar(primaryBarId, goldBarId, primaryPct) {
  const clamped = Math.max(0, Math.min(100, primaryPct));
  const p = document.getElementById(primaryBarId);
  const g = document.getElementById(goldBarId);
  if (p) p.style.width = `${clamped.toFixed(1)}%`;
  if (g) g.style.width = `${(100 - clamped).toFixed(1)}%`;
}

document.addEventListener('DOMContentLoaded', () => {
  const toolBtns = document.querySelectorAll('[data-tool-btn]');
  const toolPanels = document.querySelectorAll('[data-tool-panel]');
  const heroTitle = document.getElementById('calcPageTitle');
  const heroSub = document.getElementById('calcPageSub');
  const heroGroup = document.getElementById('calcPageGroup');

  function activateTool(toolId) {
    const meta = TOOL_GROUPS.find((t) => t.id === toolId) || TOOL_GROUPS[0];
    toolBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-tool-btn') === meta.id));
    toolPanels.forEach((p) => p.classList.toggle('hidden', p.getAttribute('data-tool-panel') !== meta.id));
    if (heroGroup) heroGroup.textContent = meta.group;
    if (heroTitle) heroTitle.textContent = meta.title;
    if (heroSub) heroSub.textContent = meta.subtitle;
  }

  toolBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-tool-btn');
      activateTool(id);
      const url = new URL(window.location.href);
      url.searchParams.set('tool', id);
      window.history.replaceState({}, '', url);
    });
  });

  // Read URL params (?tool=... and optional ?rate=...)
  const params = new URLSearchParams(window.location.search);
  const paramTool = params.get('tool') || 'sip';
  const paramRate = parseFloat(params.get('rate'));
  if (!Number.isNaN(paramRate) && paramRate > 0 && paramRate <= 30) {
    const sipRateN = document.getElementById('sipRateNum');
    const sipRateR = document.getElementById('sipRateRange');
    if (sipRateN && sipRateR) {
      sipRateN.value = paramRate;
      sipRateR.value = paramRate;
    }
  }
  activateTool(paramTool);

  // 1. SIP
  const updateSIP = () => {
    const res = calcSIP({
      monthly: document.getElementById('sipAmtNum').value,
      years: document.getElementById('sipYrsNum').value,
      rate: document.getElementById('sipRateNum').value,
      stepUp: document.getElementById('sipStepNum').value
    });
    document.getElementById('sipOutInvested').textContent = formatINR(res.invested);
    document.getElementById('sipOutGains').textContent = formatINR(res.gains);
    document.getElementById('sipOutTotal').textContent = formatINR(res.total);
    updateSplitBar('sipBarPrimary', 'sipBarGold', res.total > 0 ? (res.invested / res.total) * 100 : 100);
  };
  bindRangeAndNumber('sipAmtRange', 'sipAmtNum', updateSIP);
  bindRangeAndNumber('sipYrsRange', 'sipYrsNum', updateSIP);
  bindRangeAndNumber('sipRateRange', 'sipRateNum', updateSIP);
  bindRangeAndNumber('sipStepRange', 'sipStepNum', updateSIP);
  updateSIP();

  // 2. Lumpsum
  const updateLumpsum = () => {
    const res = calcLumpsum({
      amount: document.getElementById('lumpAmtNum').value,
      years: document.getElementById('lumpYrsNum').value,
      rate: document.getElementById('lumpRateNum').value
    });
    document.getElementById('lumpOutInvested').textContent = formatINR(res.invested);
    document.getElementById('lumpOutGains').textContent = formatINR(res.gains);
    document.getElementById('lumpOutTotal').textContent = formatINR(res.total);
    updateSplitBar('lumpBarPrimary', 'lumpBarGold', res.total > 0 ? (res.invested / res.total) * 100 : 100);
  };
  bindRangeAndNumber('lumpAmtRange', 'lumpAmtNum', updateLumpsum);
  bindRangeAndNumber('lumpYrsRange', 'lumpYrsNum', updateLumpsum);
  bindRangeAndNumber('lumpRateRange', 'lumpRateNum', updateLumpsum);
  updateLumpsum();

  // 3. STP
  const updateSTP = () => {
    const res = calcSTP({
      initialCorpus: document.getElementById('stpCorpusNum').value,
      monthlyTransfer: document.getElementById('stpTransferNum').value,
      months: document.getElementById('stpMonthsNum').value,
      sourceRate: document.getElementById('stpSrcRateNum').value,
      targetRate: document.getElementById('stpTgtRateNum').value
    });
    document.getElementById('stpOutTransferred').textContent = formatINR(res.totalTransferred);
    document.getElementById('stpOutSource').textContent = formatINR(res.remainingSource);
    document.getElementById('stpOutTarget').textContent = formatINR(res.targetValue);
    document.getElementById('stpOutCombined').textContent = formatINR(res.combinedValue);
    updateSplitBar('stpBarPrimary', 'stpBarGold', res.combinedValue > 0 ? (res.remainingSource / res.combinedValue) * 100 : 50);
  };
  bindRangeAndNumber('stpCorpusRange', 'stpCorpusNum', updateSTP);
  bindRangeAndNumber('stpTransferRange', 'stpTransferNum', updateSTP);
  bindRangeAndNumber('stpMonthsRange', 'stpMonthsNum', updateSTP);
  bindRangeAndNumber('stpSrcRateRange', 'stpSrcRateNum', updateSTP);
  bindRangeAndNumber('stpTgtRateRange', 'stpTgtRateNum', updateSTP);
  updateSTP();

  // 4. SWP
  const updateSWP = () => {
    const res = calcSWP({
      corpus: document.getElementById('swpCorpusNum').value,
      monthlyWithdrawal: document.getElementById('swpWithdrawNum').value,
      years: document.getElementById('swpYrsNum').value,
      rate: document.getElementById('swpRateNum').value
    });
    document.getElementById('swpOutInitial').textContent = formatINR(res.initialCorpus);
    document.getElementById('swpOutWithdrawn').textContent = formatINR(res.totalWithdrawn);
    document.getElementById('swpOutFinal').textContent = formatINR(res.finalBalance);
    const noteEl = document.getElementById('swpStatusNote');
    if (res.depletedMonth !== null) {
      noteEl.className = 'alert alert-error';
      noteEl.textContent = `At this withdrawal rate, the corpus exhausts in month ${res.depletedMonth} (${(res.depletedMonth / 12).toFixed(1)} years).`;
    } else {
      noteEl.className = 'alert alert-success';
      noteEl.textContent = 'Sustainable over the selected duration with positive ending corpus.';
    }
  };
  bindRangeAndNumber('swpCorpusRange', 'swpCorpusNum', updateSWP);
  bindRangeAndNumber('swpWithdrawRange', 'swpWithdrawNum', updateSWP);
  bindRangeAndNumber('swpYrsRange', 'swpYrsNum', updateSWP);
  bindRangeAndNumber('swpRateRange', 'swpRateNum', updateSWP);
  updateSWP();

  // 5. Child Education
  const updateChildEdu = () => {
    const childAge = parseFloat(document.getElementById('eduAgeNum').value) || 5;
    const goalAge = parseFloat(document.getElementById('eduGoalAgeNum').value) || 18;
    const yrs = Math.max(1, goalAge - childAge);
    const res = calcGoalPlan({
      currentCost: document.getElementById('eduCostNum').value,
      years: yrs,
      inflation: document.getElementById('eduInfNum').value,
      expectedReturn: document.getElementById('eduRetNum').value,
      existingSavings: document.getElementById('eduSavedNum').value
    });
    document.getElementById('eduOutYears').textContent = `${yrs} yrs`;
    document.getElementById('eduOutFuture').textContent = formatINR(res.futureCost);
    document.getElementById('eduOutSip').textContent = formatINR(res.monthlySipNeeded) + '/mo';
    document.getElementById('eduOutLump').textContent = formatINR(res.lumpsumNeededToday);
  };
  bindRangeAndNumber('eduAgeRange', 'eduAgeNum', updateChildEdu);
  bindRangeAndNumber('eduGoalAgeRange', 'eduGoalAgeNum', updateChildEdu);
  bindRangeAndNumber('eduCostRange', 'eduCostNum', updateChildEdu);
  bindRangeAndNumber('eduInfRange', 'eduInfNum', updateChildEdu);
  bindRangeAndNumber('eduRetRange', 'eduRetNum', updateChildEdu);
  bindRangeAndNumber('eduSavedRange', 'eduSavedNum', updateChildEdu);
  updateChildEdu();

  // 6. Retirement
  const updateRetirement = () => {
    const res = calcRetirement({
      currentAge: document.getElementById('retAgeNowNum').value,
      retirementAge: document.getElementById('retAgeRetNum').value,
      lifeExpectancy: document.getElementById('retLifeNum').value,
      monthlyExpense: document.getElementById('retExpNum').value,
      inflation: document.getElementById('retInfNum').value,
      preReturn: document.getElementById('retPreRetNum').value,
      postReturn: document.getElementById('retPostRetNum').value,
      existingSavings: document.getElementById('retSavedNum').value
    });
    document.getElementById('retOutMonthly').textContent = formatINR(res.monthlyExpAtRet) + '/mo';
    document.getElementById('retOutCorpus').textContent = formatINR(res.requiredCorpus);
    document.getElementById('retOutExisting').textContent = formatINR(res.futureOfExisting);
    document.getElementById('retOutSip').textContent = formatINR(res.monthlySipNeeded) + '/mo';
  };
  bindRangeAndNumber('retAgeNowRange', 'retAgeNowNum', updateRetirement);
  bindRangeAndNumber('retAgeRetRange', 'retAgeRetNum', updateRetirement);
  bindRangeAndNumber('retLifeRange', 'retLifeNum', updateRetirement);
  bindRangeAndNumber('retExpRange', 'retExpNum', updateRetirement);
  bindRangeAndNumber('retInfRange', 'retInfNum', updateRetirement);
  bindRangeAndNumber('retPreRetRange', 'retPreRetNum', updateRetirement);
  bindRangeAndNumber('retPostRetRange', 'retPostRetNum', updateRetirement);
  bindRangeAndNumber('retSavedRange', 'retSavedNum', updateRetirement);
  updateRetirement();

  // 7. Other Goal
  const updateOtherGoal = () => {
    const res = calcGoalPlan({
      currentCost: document.getElementById('ogCostNum').value,
      years: document.getElementById('ogYrsNum').value,
      inflation: document.getElementById('ogInfNum').value,
      expectedReturn: document.getElementById('ogRetNum').value,
      existingSavings: document.getElementById('ogSavedNum').value
    });
    const label = (document.getElementById('ogNameInput').value || 'Target Milestone').trim();
    document.getElementById('ogOutLabel').textContent = label;
    document.getElementById('ogOutFuture').textContent = formatINR(res.futureCost);
    document.getElementById('ogOutShortfall').textContent = formatINR(res.shortfall);
    document.getElementById('ogOutSip').textContent = formatINR(res.monthlySipNeeded) + '/mo';
  };
  document.getElementById('ogNameInput').addEventListener('input', updateOtherGoal);
  bindRangeAndNumber('ogCostRange', 'ogCostNum', updateOtherGoal);
  bindRangeAndNumber('ogYrsRange', 'ogYrsNum', updateOtherGoal);
  bindRangeAndNumber('ogInfRange', 'ogInfNum', updateOtherGoal);
  bindRangeAndNumber('ogRetRange', 'ogRetNum', updateOtherGoal);
  bindRangeAndNumber('ogSavedRange', 'ogSavedNum', updateOtherGoal);
  updateOtherGoal();

  // 8. Home Loan
  const updateHomeLoan = () => {
    const res = calcLoanEMI({
      principal: document.getElementById('hlAmtNum').value,
      rate: document.getElementById('hlRateNum').value,
      years: document.getElementById('hlYrsNum').value
    });
    document.getElementById('hlOutEmi').textContent = formatINR(res.emi) + '/mo';
    document.getElementById('hlOutPrincipal').textContent = formatINR(res.principal);
    document.getElementById('hlOutInterest').textContent = formatINR(res.totalInterest);
    document.getElementById('hlOutTotal').textContent = formatINR(res.totalPayment);
    updateSplitBar('hlBarPrimary', 'hlBarGold', res.totalPayment > 0 ? (res.principal / res.totalPayment) * 100 : 100);
  };
  bindRangeAndNumber('hlAmtRange', 'hlAmtNum', updateHomeLoan);
  bindRangeAndNumber('hlRateRange', 'hlRateNum', updateHomeLoan);
  bindRangeAndNumber('hlYrsRange', 'hlYrsNum', updateHomeLoan);
  updateHomeLoan();

  // 9. Car Loan
  const updateCarLoan = () => {
    const res = calcLoanEMI({
      principal: document.getElementById('clAmtNum').value,
      rate: document.getElementById('clRateNum').value,
      years: document.getElementById('clYrsNum').value
    });
    document.getElementById('clOutEmi').textContent = formatINR(res.emi) + '/mo';
    document.getElementById('clOutPrincipal').textContent = formatINR(res.principal);
    document.getElementById('clOutInterest').textContent = formatINR(res.totalInterest);
    document.getElementById('clOutTotal').textContent = formatINR(res.totalPayment);
    updateSplitBar('clBarPrimary', 'clBarGold', res.totalPayment > 0 ? (res.principal / res.totalPayment) * 100 : 100);
  };
  bindRangeAndNumber('clAmtRange', 'clAmtNum', updateCarLoan);
  bindRangeAndNumber('clRateRange', 'clRateNum', updateCarLoan);
  bindRangeAndNumber('clYrsRange', 'clYrsNum', updateCarLoan);
  updateCarLoan();

  // 10. Income Tax
  const updateTax = () => {
    const res = calcIncomeTax({
      grossIncome: document.getElementById('taxIncomeNum').value,
      ageGroup: document.getElementById('taxAgeSelect').value,
      sec80C: document.getElementById('tax80CNum').value,
      sec80D: document.getElementById('tax80DNum').value,
      nps80CCD: document.getElementById('taxNpsNum').value,
      hraOr24b: document.getElementById('taxHraNum').value
    });
    document.getElementById('taxNewTaxable').textContent = formatINR(res.newTaxable);
    document.getElementById('taxNewTotal').textContent = formatINR(res.newTotalTax);
    document.getElementById('taxOldTaxable').textContent = formatINR(res.oldTaxable);
    document.getElementById('taxOldDed').textContent = formatINR(res.totalOldDeductions);
    document.getElementById('taxOldTotal').textContent = formatINR(res.oldTotalTax);
    document.getElementById('taxRecBanner').innerHTML =
      `<strong>${res.recommended}</strong> saves <strong>${formatINR(res.savings)}</strong> per year based on your entered income &amp; deductions.`;
  };
  ['taxIncomeNum', 'taxAgeSelect', 'tax80CNum', 'tax80DNum', 'taxNpsNum', 'taxHraNum'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', updateTax);
  });
  updateTax();
});
