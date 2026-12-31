import { initLayout } from './src/layout.js';

document.addEventListener('DOMContentLoaded', () => {
  initLayout();

  // Hero Live SIP Slider Widget
  const heroSip = document.getElementById('heroSipAmt');
  const heroYears = document.getElementById('heroSipYrs');
  if (heroSip && heroYears) {
    const updateHeroSip = () => {
      const m = parseFloat(heroSip.value) || 0;
      const y = parseFloat(heroYears.value) || 1;
      const r = 0.12 / 12;
      const n = y * 12;
      const fv = m * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      document.getElementById('heroSipAmtVal').textContent = '₹' + m.toLocaleString('en-IN') + '/mo';
      document.getElementById('heroSipYrsVal').textContent = y + ' yrs';
      document.getElementById('heroSipEst').textContent = '₹' + Math.round(fv).toLocaleString('en-IN');
    };
    heroSip.addEventListener('input', updateHeroSip);
    heroYears.addEventListener('input', updateHeroSip);
    updateHeroSip();
  }

  // FAQ Accordion
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.parentElement.classList.toggle('open');
    });
  });

  // Category Explorer Tabs
  const tabBtns = document.querySelectorAll('.tab-btn[data-tab]');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach((b) => b.classList.remove('active'));
      tabPanels.forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });

  // Contact / Inquiry Form
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formStatus.textContent = 'Thank you. Your inquiry has been recorded. Our team will reach out shortly.';
      formStatus.style.color = '#0F3D3E';
      contactForm.reset();
    });
  }

  // Risk Profiling Questionnaire (risk-profiling.html)
  const riskForm = document.getElementById('riskProfileForm');
  if (riskForm) {
    riskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const selects = riskForm.querySelectorAll('select');
      let score = 0;
      selects.forEach((s) => {
        score += parseInt(s.value, 10) || 0;
      });
      const out = document.getElementById('riskResult');
      let category = 'Conservative Category';
      let desc = 'Indicative preference toward lower-volatility debt, liquid, and short-duration mutual fund categories.';
      if (score >= 12) {
        category = 'Growth / Aggressive Category';
        desc = 'Indicative comfort with long-term market volatility and equity-oriented mutual fund categories (flexi-cap, mid-cap, or ELSS).';
      } else if (score >= 8) {
        category = 'Moderate / Balanced Category';
        desc = 'Indicative balance between growth and stability, typically aligned with hybrid or large-cap oriented mutual fund categories.';
      }
      out.innerHTML = `<strong>Indicative Profile: ${category}</strong> (Score: ${score}/15)<br><span style="font-size:13.5px;">${desc}</span><br><small style="color:#6B7873; display:block; margin-top:8px;">Note: This questionnaire is purely an educational self-evaluation tool and does not constitute investment recommendation.</small>`;
      out.style.display = 'block';
    });
  }
});
