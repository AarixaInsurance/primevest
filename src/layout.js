// Shared Navbar & Footer for Primevest — single source of truth across all pages

import { PORTAL_URLS } from './portal-config.js';

const partnerHref = PORTAL_URLS.partner;
const partnerAttrs = 'target="_blank" rel="noopener noreferrer"';
const clientHref = PORTAL_URLS.client || '#client-portal';
const clientAttrs = PORTAL_URLS.client ? 'target="_blank" rel="noopener noreferrer"' : 'data-client-pending="true"';

const NAV_HTML = `
  <nav class="navbar" aria-label="Primary Navigation">
    <div class="container nav-inner">
      <a href="index.html" class="brand" aria-label="Primevest Home">
        <img src="/logo.png" alt="Primevest" class="brand-logo">
      </a>

      <ul class="nav-links" id="navLinks">
        <li class="nav-item has-dropdown">
          <button type="button" class="nav-link nav-dropdown-toggle" aria-expanded="false">
            About Us <i class="bi bi-chevron-down"></i>
          </button>
          <ul class="dropdown-menu">
            <li><a href="index.html#about" class="dropdown-item">About Primevest</a></li>
            <li><a href="index.html#process" class="dropdown-item">Onboarding Process</a></li>
            <li><a href="index.html#categories" class="dropdown-item">Mutual Fund Categories</a></li>
            <li><a href="client-agreement.html" class="dropdown-item">Client Agreement</a></li>
            <li><a href="sid.html" class="dropdown-item">SID / SAI / KIM Portals</a></li>
            <li><a href="grievance.html" class="dropdown-item">Grievance Redressal</a></li>
          </ul>
        </li>

        <li class="nav-item has-dropdown">
          <button type="button" class="nav-link nav-dropdown-toggle" aria-expanded="false">
            Services <i class="bi bi-chevron-down"></i>
          </button>
          <ul class="dropdown-menu">
            <li><a href="fund-service.html" class="dropdown-item">Fund Service (Mutual Funds)</a></li>
            <li><a href="financial-services.html" class="dropdown-item">Financial Services</a></li>
          </ul>
        </li>

        <li class="nav-item has-dropdown">
          <button type="button" class="nav-link nav-dropdown-toggle" aria-expanded="false">
            Tools &amp; Calculators <i class="bi bi-chevron-down"></i>
          </button>
          <ul class="dropdown-menu">
            <li><a href="calculator.html?tool=tax" class="dropdown-item">Tax Calculator</a></li>
            <li><a href="risk-profiling.html" class="dropdown-item">Risk Profiling</a></li>
            <li class="has-submenu">
              <button type="button" class="dropdown-item submenu-toggle" aria-expanded="false">
                MF Calculator <i class="bi bi-chevron-right"></i>
              </button>
              <ul class="submenu">
                <li><a href="calculator.html?tool=lumpsum" class="dropdown-item">Lumpsum</a></li>
                <li><a href="calculator.html?tool=sip" class="dropdown-item">SIP</a></li>
                <li><a href="calculator.html?tool=stp" class="dropdown-item">STP</a></li>
                <li><a href="calculator.html?tool=swp" class="dropdown-item">SWP</a></li>
              </ul>
            </li>
            <li class="has-submenu">
              <button type="button" class="dropdown-item submenu-toggle" aria-expanded="false">
                Loan Calculator <i class="bi bi-chevron-right"></i>
              </button>
              <ul class="submenu">
                <li><a href="calculator.html?tool=home-loan" class="dropdown-item">Home Loan</a></li>
                <li><a href="calculator.html?tool=car-loan" class="dropdown-item">Car Loan</a></li>
              </ul>
            </li>
            <li class="has-submenu">
              <button type="button" class="dropdown-item submenu-toggle" aria-expanded="false">
                Goal Calculator <i class="bi bi-chevron-right"></i>
              </button>
              <ul class="submenu">
                <li><a href="calculator.html?tool=child-education" class="dropdown-item">Child Education</a></li>
                <li><a href="calculator.html?tool=retirement" class="dropdown-item">Retirement</a></li>
                <li><a href="calculator.html?tool=other-goal" class="dropdown-item">Other Goal</a></li>
              </ul>
            </li>
            <li><a href="fund-research.html#performance" class="dropdown-item">Fund Performance</a></li>
          </ul>
        </li>

        <li class="nav-item">
          <a href="fund-research.html" class="nav-link" data-page="fund-research.html">Fund Research</a>
        </li>
        <li class="nav-item">
          <a href="blog.html" class="nav-link" data-page="blog.html">Blog</a>
        </li>
        <li class="nav-item">
          <a href="index.html#contact" class="nav-link">Contact Us</a>
        </li>

        <li class="nav-item has-dropdown nav-login-wrap">
          <button type="button" class="nav-cta nav-dropdown-toggle" aria-expanded="false">
            <i class="bi bi-shield-lock"></i> Login <i class="bi bi-chevron-down" style="font-size:11px;"></i>
          </button>
          <ul class="dropdown-menu dropdown-menu-right">
            <li>
              <a href="${clientHref}" ${clientAttrs} class="dropdown-item">
                <i class="bi bi-person-circle" style="color:var(--accent); margin-right:6px;"></i> Client Login
              </a>
            </li>
            <li>
              <a href="${partnerHref}" ${partnerAttrs} class="dropdown-item">
                <i class="bi bi-briefcase" style="color:var(--accent); margin-right:6px;"></i> Partner Login
              </a>
            </li>
          </ul>
        </li>
      </ul>

      <button class="menu-btn" id="menuToggle" aria-label="Toggle Menu" aria-expanded="false">
        <i class="bi bi-list"></i>
      </button>
    </div>
  </nav>
`;

const FOOTER_HTML = `
  <footer>
    <div class="container">
      <div class="footer-grid footer-grid-4">
        <div>
          <div class="footer-title" style="font-size:17px;">Primevest</div>
          <p style="line-height:1.7; max-width:320px; margin-bottom:10px;">
            Understanding people before numbers. AMFI Registered Mutual Fund Distributor (ARN-71784) facilitating Mutual Fund execution, goal planning, and folio care.
          </p>
          <p style="line-height:1.6; max-width:320px; font-size:12.5px; color:#B4C8C3;">
            2201 Tower A7, 22nd Floor, Habitech Panchtatva, Techzone 4, Greater Noida West, 64, Uttar Pradesh, PIN: 201318, India
          </p>
        </div>
        <div>
          <div class="footer-title">Services &amp; Portals</div>
          <ul class="footer-links">
            <li><a href="fund-service.html">Fund Service</a></li>
            <li><a href="financial-services.html">Financial Services</a></li>
            <li><a href="fund-research.html">Fund Research &amp; Performance</a></li>
            <li><a href="${clientHref}" ${clientAttrs}>Client Login</a></li>
            <li><a href="${partnerHref}" ${partnerAttrs}>Partner Login</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-title">Tools &amp; Insights</div>
          <ul class="footer-links">
            <li><a href="calculator.html?tool=sip">MF Calculators (SIP / Lumpsum / STP / SWP)</a></li>
            <li><a href="calculator.html?tool=retirement">Goal Calculators</a></li>
            <li><a href="calculator.html?tool=home-loan">Loan Calculators</a></li>
            <li><a href="calculator.html?tool=tax">Tax Calculator</a></li>
            <li><a href="risk-profiling.html">Risk Profile Questionnaire</a></li>
            <li><a href="blog.html">Investor Blog</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-title">Compliance</div>
          <ul class="footer-links">
            <li><a href="sid.html">SID / SAI / KIM Links</a></li>
            <li><a href="client-agreement.html">Client Agreement</a></li>
            <li><a href="grievance.html">Grievance Redressal</a></li>
            <li><a href="disclaimer.html">Disclaimer &amp; Terms</a></li>
            <li><a href="privacy-policy.html">Privacy Policy (DPDP)</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 Primevest. All Rights Reserved.</span>
        <span>Mutual Fund investments are subject to market risks, read all scheme related documents carefully.</span>
      </div>
    </div>
  </footer>
`;

export function initLayout() {
  const navMount = document.getElementById('site-navbar');
  if (navMount) {
    navMount.innerHTML = NAV_HTML;
  }

  const footerMount = document.getElementById('site-footer');
  if (footerMount) {
    footerMount.innerHTML = FOOTER_HTML;
  }

  // Highlight active link based on current page
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#navLinks a[href]').forEach((a) => {
    const hrefPage = (a.getAttribute('href') || '').split('#')[0].split('?')[0];
    if (hrefPage && hrefPage === page) {
      a.classList.add('active');
      const parentDropdown = a.closest('.has-dropdown');
      if (parentDropdown) {
        const toggle = parentDropdown.querySelector(':scope > .nav-dropdown-toggle');
        if (toggle && !toggle.classList.contains('nav-cta')) {
          toggle.classList.add('active');
        }
      }
    }
  });

  // Mobile menu toggle
  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Desktop hover-intent grace timer so cursor diagonal movement keeps popups open
  const bindHoverGrace = (selector, siblingSelector) => {
    document.querySelectorAll(selector).forEach((el) => {
      let closeTimer = null;
      el.addEventListener('mouseenter', () => {
        if (window.innerWidth <= 1024) return;
        clearTimeout(closeTimer);
        if (siblingSelector) {
          el.parentElement.querySelectorAll(siblingSelector).forEach((sib) => {
            if (sib !== el) sib.classList.remove('hover-open');
          });
        }
        el.classList.add('hover-open');
      });
      el.addEventListener('mouseleave', () => {
        if (window.innerWidth <= 1024) return;
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => {
          el.classList.remove('hover-open');
        }, 260);
      });
    });
  };
  bindHoverGrace('.has-dropdown', ':scope > .has-dropdown');
  bindHoverGrace('.has-submenu', ':scope > .has-submenu');

  // Dropdown toggles (works for touch / click as well as desktop hover)
  document.querySelectorAll('.nav-dropdown-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const parent = btn.closest('.has-dropdown');
      const wasOpen = parent.classList.contains('open');
      document.querySelectorAll('.has-dropdown.open').forEach((el) => {
        if (el !== parent) {
          el.classList.remove('open');
          const t = el.querySelector('.nav-dropdown-toggle');
          if (t) t.setAttribute('aria-expanded', 'false');
        }
      });
      parent.classList.toggle('open', !wasOpen);
      if (wasOpen) parent.classList.remove('hover-open');
      btn.setAttribute('aria-expanded', String(!wasOpen));
    });
  });

  document.querySelectorAll('.submenu-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const parent = btn.closest('.has-submenu');
      const wasOpen = parent.classList.contains('open');
      parent.parentElement.querySelectorAll('.has-submenu.open').forEach((el) => {
        if (el !== parent) el.classList.remove('open');
      });
      parent.classList.toggle('open', !wasOpen);
      btn.setAttribute('aria-expanded', String(!wasOpen));
    });
  });

  document.addEventListener('click', (e) => {
    const pendingClientLink = e.target.closest('[data-client-pending="true"]');
    if (pendingClientLink) {
      e.preventDefault();
      let toast = document.getElementById('clientPortalToast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'clientPortalToast';
        toast.className = 'alert alert-info';
        toast.style.cssText = 'position:fixed; bottom:20px; right:20px; z-index:400; max-width:340px; box-shadow:var(--shadow); margin:0;';
        toast.innerHTML = '<strong>Client Login:</strong> Client portal link will be available shortly. For folio support, call <strong>+91 99115 52794</strong>.';
        document.body.appendChild(toast);
      }
      toast.classList.remove('hidden');
      clearTimeout(toast._timer);
      toast._timer = setTimeout(() => toast.classList.add('hidden'), 4500);
      return;
    }

    if (!e.target.closest('.navbar')) {
      document.querySelectorAll('.has-dropdown.open, .has-submenu.open').forEach((el) => {
        el.classList.remove('open');
      });
    }
  });
}
