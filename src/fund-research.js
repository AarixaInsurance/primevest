// Fund Research & Scheme Performance Explorer

const FUNDS = [
  { name: 'HDFC Top 100 Fund - Growth', amc: 'HDFC', category: 'Equity', subCategory: 'Large Cap', risk: 'Very High', ret1y: 21.4, ret3y: 16.8, ret5y: 15.9 },
  { name: 'ICICI Prudential Bluechip Fund - Growth', amc: 'ICICI Prudential', category: 'Equity', subCategory: 'Large Cap', risk: 'Very High', ret1y: 22.8, ret3y: 17.5, ret5y: 16.6 },
  { name: 'Parag Parikh Flexi Cap Fund - Growth', amc: 'PPFAS', category: 'Equity', subCategory: 'Flexi Cap', risk: 'Very High', ret1y: 24.6, ret3y: 19.2, ret5y: 21.4 },
  { name: 'Nippon India Large Cap Fund - Growth', amc: 'Nippon India', category: 'Equity', subCategory: 'Large Cap', risk: 'Very High', ret1y: 25.1, ret3y: 19.6, ret5y: 17.8 },
  { name: 'Kotak Emerging Equity Fund - Growth', amc: 'Kotak', category: 'Equity', subCategory: 'Mid Cap', risk: 'Very High', ret1y: 29.4, ret3y: 21.3, ret5y: 23.1 },
  { name: 'SBI Small Cap Fund - Growth', amc: 'SBI', category: 'Equity', subCategory: 'Small Cap', risk: 'Very High', ret1y: 26.2, ret3y: 20.5, ret5y: 24.2 },
  { name: 'HDFC Balanced Advantage Fund - Growth', amc: 'HDFC', category: 'Hybrid', subCategory: 'Balanced Advantage', risk: 'High', ret1y: 18.9, ret3y: 16.4, ret5y: 16.1 },
  { name: 'ICICI Prudential Equity & Debt Fund - Growth', amc: 'ICICI Prudential', category: 'Hybrid', subCategory: 'Aggressive Hybrid', risk: 'Very High', ret1y: 19.7, ret3y: 17.1, ret5y: 17.4 },
  { name: 'Kotak Equity Hybrid Fund - Growth', amc: 'Kotak', category: 'Hybrid', subCategory: 'Aggressive Hybrid', risk: 'Very High', ret1y: 17.6, ret3y: 14.9, ret5y: 15.8 },
  { name: 'Mirae Asset Tax Saver Fund - Growth', amc: 'Mirae Asset', category: 'ELSS', subCategory: 'ELSS (80C)', risk: 'Very High', ret1y: 22.1, ret3y: 16.2, ret5y: 18.1 },
  { name: 'SBI Long Term Equity Fund - Growth', amc: 'SBI', category: 'ELSS', subCategory: 'ELSS (80C)', risk: 'Very High', ret1y: 24.3, ret3y: 18.7, ret5y: 18.9 },
  { name: 'HDFC Short Term Debt Fund - Growth', amc: 'HDFC', category: 'Debt', subCategory: 'Short Duration', risk: 'Moderate', ret1y: 7.6, ret3y: 6.9, ret5y: 7.1 },
  { name: 'ICICI Prudential Liquid Fund - Growth', amc: 'ICICI Prudential', category: 'Debt', subCategory: 'Liquid', risk: 'Low to Moderate', ret1y: 7.1, ret3y: 6.4, ret5y: 5.9 },
  { name: 'Nippon India Corporate Bond Fund - Growth', amc: 'Nippon India', category: 'Debt', subCategory: 'Corporate Bond', risk: 'Moderate', ret1y: 7.8, ret3y: 7.0, ret5y: 7.3 }
];

document.addEventListener('DOMContentLoaded', () => {
  const tbody = document.getElementById('fundTableBody');
  const amcSelect = document.getElementById('fundAmcFilter');
  const searchInput = document.getElementById('fundSearchInput');
  const catTabs = document.querySelectorAll('#fundCategoryTabs [data-cat]');
  const sortBtns = document.querySelectorAll('.sort-btn');

  let activeCat = 'All';
  let sortKey = 'ret3y';
  let sortAsc = false;

  const amcs = Array.from(new Set(FUNDS.map((f) => f.amc))).sort();
  amcs.forEach((amc) => {
    const opt = document.createElement('option');
    opt.value = amc;
    opt.textContent = amc;
    amcSelect.appendChild(opt);
  });

  function render() {
    const q = (searchInput.value || '').trim().toLowerCase();
    const amc = amcSelect.value;

    const filtered = FUNDS.filter((f) => {
      if (activeCat !== 'All' && f.category !== activeCat) return false;
      if (amc !== 'All' && f.amc !== amc) return false;
      if (!q) return true;
      return `${f.name} ${f.amc} ${f.category} ${f.subCategory}`.toLowerCase().includes(q);
    }).sort((a, b) => (sortAsc ? a[sortKey] - b[sortKey] : b[sortKey] - a[sortKey]));

    tbody.innerHTML = '';
    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:var(--text-3); padding:28px;">No mutual fund schemes match your filter.</td></tr>';
      return;
    }

    filtered.forEach((f) => {
      const tr = document.createElement('tr');
      const riskClass = f.risk === 'Very High' || f.risk === 'High' ? 'pill-gold' : 'pill-success';
      tr.innerHTML = `
        <td><strong>${f.name}</strong><div style="font-size:12px; color:var(--text-3);">${f.amc}</div></td>
        <td><span class="pill">${f.category} &bull; ${f.subCategory}</span></td>
        <td><span class="pill ${riskClass}">${f.risk}</span></td>
        <td><strong>${f.ret1y.toFixed(1)}%</strong></td>
        <td><strong style="color:var(--primary);">${f.ret3y.toFixed(1)}%</strong></td>
        <td><strong>${f.ret5y.toFixed(1)}%</strong></td>
        <td><a href="calculator.html?tool=sip&rate=${encodeURIComponent(f.ret3y)}" class="btn-outline" style="font-size:12px; padding:6px 10px;">Project SIP</a></td>
      `;
      tbody.appendChild(tr);
    });
  }

  catTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.getAttribute('data-cat');
      catTabs.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      render();
    });
  });

  sortBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sort');
      if (sortKey === key) {
        sortAsc = !sortAsc;
      } else {
        sortKey = key;
        sortAsc = false;
      }
      render();
    });
  });

  amcSelect.addEventListener('change', render);
  searchInput.addEventListener('input', render);
  render();
});
