/**
 * ============================================================
 *  DAPUR SEPEKAN — SCRIPT INTERAKTIF (OPTIMIZED)
 *  - Glassmorphism Navbar & adaptive dark/light contrast
 *  - Precision Hero CTA Hotspot alignment (object-fit: cover math)
 *  - USP 6 inline animated SVG icons + IntersectionObserver reveal
 *  - Pilihan Paket Sticky Horizontal Scroll (Desktop) & Swipe (Mobile)
 *  - Cara Kerja 50:50 Sticky Scrollytelling + SVG step icons
 *  - Area Layanan & Early Access JSON-P Form (existing backend preserved)
 *  - FAQ Accordion (asli Dapur Sepekan) + Privacy & Thank You Modals
 * ============================================================
 */

const SECTION5_APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbytMtsfRXQfd2I2A-SwoAdWTTmV8ctjHg2or33w5uarYwFrG67ps7utWTvi9ViUWx1w/exec";

const MOBILE_BREAKPOINT = 768;

// ============================================================
//  SVG ICON LIBRARY — USP (6 Minimalist Line-Art Icons)
// ============================================================
const USP_ICONS = {
  // 1. Koper kerja, jam kecil, dan mangkuk makanan
  "usp-work-meal": `
    <svg viewBox="0 0 56 56" aria-hidden="true">
      <rect x="6" y="18" width="28" height="20" rx="3.5" />
      <path d="M15 18v-4a2.5 2.5 0 0 1 2.5-2.5h5A2.5 2.5 0 0 1 25 14v4" />
      <path d="M6 26h28" />
      <circle cx="40" cy="14" r="7.5" />
      <polyline points="40 10.5 40 14 42.8 15.5" />
      <path d="M26 39h22a11 11 0 0 1-22 0z" />
      <line x1="32" y1="39" x2="36" y2="33" />
      <line x1="38" y1="39" x2="41" y2="33.5" />
    </svg>`,

  // 2. Kotak makan dan checklist
  "usp-catering-check": `
    <svg viewBox="0 0 56 56" aria-hidden="true">
      <rect x="6" y="12" width="26" height="22" rx="3.5" />
      <line x1="19" y1="12" x2="19" y2="34" />
      <line x1="19" y1="23" x2="32" y2="23" />
      <circle cx="12.5" cy="23" r="3" />
      <rect x="28" y="21" width="20" height="26" rx="3" />
      <path d="M33 28.5l2.2 2.2 4.3-4.3" />
      <line x1="42" y1="29" x2="44.5" y2="29" />
      <path d="M33 36.5l2.2 2.2 4.3-4.3" />
      <line x1="42" y1="37" x2="44.5" y2="37" />
      <line x1="33" y1="42.5" x2="44.5" y2="42.5" />
    </svg>`,

  // 3. Papan menu dengan pensil
  "usp-menu-board": `
    <svg viewBox="0 0 56 56" aria-hidden="true">
      <rect x="10" y="10" width="28" height="36" rx="3.5" />
      <rect x="18" y="6.5" width="12" height="6" rx="2" />
      <line x1="16" y1="21" x2="30" y2="21" />
      <line x1="16" y1="28" x2="28" y2="28" />
      <line x1="16" y1="35" x2="26" y2="35" />
      <path d="M35 37l11-11 4 4-11 11-5.5 1.5z" />
      <line x1="43.5" y1="28.5" x2="47.5" y2="32.5" />
    </svg>`,

  // 4. Kemasan vakum dengan gembok kecil
  "usp-vacuum-lock": `
    <svg viewBox="0 0 56 56" aria-hidden="true">
      <path d="M12 10h26a2.5 2.5 0 0 1 2.5 2.5v29a3.5 3.5 0 0 1-3.5 3.5H13a3.5 3.5 0 0 1-3.5-3.5v-29A2.5 2.5 0 0 1 12 10z" />
      <line x1="9.5" y1="16" x2="40.5" y2="16" />
      <ellipse cx="24" cy="29" rx="7.5" ry="5.5" transform="rotate(-24 24 29)" />
      <line x1="20.5" y1="27.5" x2="27.5" y2="30.5" />
      <g class="icon-lock-pulse">
        <rect x="33" y="33" width="14" height="12" rx="2.5" fill="#F6F4EF" />
        <path d="M36.5 33v-3.2a3.5 3.5 0 0 1 7 0V33" />
        <circle cx="40" cy="39" r="1.2" />
      </g>
    </svg>`,

  // 5. Panci beruap dengan jam kecil
  "usp-warm-pot": `
    <svg viewBox="0 0 56 56" aria-hidden="true">
      <path class="icon-steam-1" d="M17 18c-1.5-2.2 1.5-4.4 0-6.5" />
      <path class="icon-steam-2" d="M24 17c-1.5-2.2 1.5-4.4 0-6.5" />
      <path class="icon-steam-3" d="M31 18c-1.5-2.2 1.5-4.4 0-6.5" />
      <path d="M10 26h28v13a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V26z" />
      <line x1="7" y1="26" x2="41" y2="26" />
      <path d="M12 26a12 6 0 0 1 24 0" />
      <line x1="21.5" y1="20" x2="26.5" y2="20" />
      <circle cx="42" cy="18" r="6.5" />
      <polyline points="42 15 42 18 44.2 19.3" />
    </svg>`,

  // 6. Dompet dengan ikon jam/centang kecil
  "usp-wallet-save": `
    <svg viewBox="0 0 56 56" aria-hidden="true">
      <path d="M9 19a4 4 0 0 1 4-4h26a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4V19z" />
      <path d="M12 15l23-5.5a2.5 2.5 0 0 1 3 2.4V15" />
      <rect x="33" y="26" width="12" height="8" rx="2.5" />
      <circle cx="37.5" cy="30" r="1.3" />
      <circle cx="42" cy="14" r="7" fill="#F6F4EF" />
      <path d="M39 14l2 2 4-4" />
    </svg>`,
};

// ============================================================
//  SVG ICON LIBRARY — CARA KERJA (4 Animated Line-Art Icons)
// ============================================================
const STEP_ICONS = {
  "step-paket": `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>`,

  "step-menu": `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2c1.5 2.5 4 4.2 4 7.2a4 4 0 0 1-8 0c0-1.4.6-2.8 1.5-3.9 0 1.4.9 2.2 1.8 2.2C11.3 5.2 11.4 3.5 12 2z" />
      <path d="M4 15h16v2a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-2z" />
      <line x1="2" y1="15" x2="22" y2="15" />
    </svg>`,

  "step-kirim": `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1" y="4" width="14" height="12" rx="1.5" />
      <path d="M15 8h4l3 4v4h-7V8z" />
      <circle cx="5.5" cy="18.5" r="2.2" />
      <circle cx="18.5" cy="18.5" r="2.2" />
    </svg>`,

  "step-sajian": `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 13h18a9 9 0 0 1-18 0z" />
      <line x1="7" y1="22" x2="17" y2="22" />
      <path class="ck-steam-line" d="M8.5 9c-.8-1.4.8-2.6 0-4" />
      <path class="ck-steam-line" d="M12 8.5c-.8-1.4.8-2.6 0-4" />
      <path class="ck-steam-line" d="M15.5 9c-.8-1.4.8-2.6 0-4" />
    </svg>`,
};

// ============================================================
//  SVG SOCIAL & CONTACT ICONS — FOOTER
// ============================================================
const FOOTER_ICONS = {
  instagram: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>`,

  facebook: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>`,

  email: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="22 6 12 13 2 6" />
    </svg>`,
};

const CHECK_ICON = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>`;

const PLUS_ICON = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>`;


// ============================================================
//  INISIALISASI UTAMA
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  renderNavbar();
  renderHero();
  renderUSP();
  renderPackages();
  renderDivider();
  renderHowItWorks();
  renderFAQ();
  renderFooter();
  initModals();

  initNavbarBehavior();
  initUSPReveal();
  initPackagesStickyScroll();
  initHowItWorksStickyScroll();
  initFAQAccordion();
  initAreaTabs();
  initSection5Form();
  initScrollAnimation();
});


// ============================================================
//  RENDERERS
// ============================================================
function renderNavbar() {
  const { navbar } = CONTENT;
  const desktopMenu = document.getElementById("navbar-menu-desktop");
  const mobileMenu = document.getElementById("navbar-menu-mobile");

  const html = navbar.menuItems
    .map((item) => `<li><a href="${item.href}">${item.label}</a></li>`)
    .join("");

  if (desktopMenu) desktopMenu.innerHTML = html;
  if (mobileMenu) mobileMenu.innerHTML = html;

  document.querySelectorAll(".js-navbar-cta").forEach((el) => {
    el.textContent = navbar.ctaButton;
    if (navbar.ctaHref) el.setAttribute("href", navbar.ctaHref);
  });
}

function renderHero() {
  const { hero } = CONTENT;
  const imgEl = document.getElementById("hero-img");
  const headlineEl = document.getElementById("hero-headline");
  const ctaBtn = document.getElementById("hero-cta-btn");

  if (imgEl) {
    imgEl.src = hero.image;
    imgEl.alt = hero.imageAlt;
  }
  setText("hero-badge", hero.badge);
  setText("hero-eyebrow", hero.eyebrow);
  if (headlineEl) {
    headlineEl.innerHTML =
      `<span class="hero__line-white">${hero.headlineLine1}</span>` +
      `<span class="hero__line-white">${hero.headlineLine2}</span>` +
      `<span class="hero__line-orange">${hero.headlineLine3}</span>`;
  }
  setText("hero-subhead", hero.subhead);
  setText("hero-intro", hero.intro);
  setText("hero-desc", hero.description);
  setText("hero-cta-label", hero.ctaLabel);
  if (ctaBtn) {
    ctaBtn.href = hero.ctaLink;
  }
}

function renderUSP() {
  const { usp } = CONTENT;
  const titleEl = document.getElementById("usp-title");
  const prodEl = document.getElementById("usp-product-img");
  const leftCol = document.getElementById("usp-col-left");
  const rightCol = document.getElementById("usp-col-right");

  if (titleEl) {
    titleEl.innerHTML = `<span>${usp.headlineLine1}</span><span>${usp.headlineLine2}</span>`;
  }
  if (prodEl) {
    prodEl.src = usp.productImage;
    prodEl.alt = usp.productImageAlt;
  }

  const renderItem = (item, delayMs) => `
    <article class="usp-item usp-reveal" style="--reveal-delay: ${delayMs}ms;">
      <div class="usp-item__icon ${item.animClass}">
        ${USP_ICONS[item.iconId] || ""}
      </div>
      <h3 class="usp-item__title">${item.title}</h3>
      <p class="usp-item__desc">${item.description}</p>
    </article>
  `;

  if (leftCol) {
    leftCol.innerHTML = usp.leftItems
      .map((item, idx) => renderItem(item, 140 + idx * 100))
      .join("");
  }
  if (rightCol) {
    rightCol.innerHTML = usp.rightItems
      .map((item, idx) => renderItem(item, 180 + idx * 100))
      .join("");
  }

  // Untuk mobile: bungkus kedua kolom ke dalam wrapper grid 2x3 via CSS helper
  const grid = document.querySelector(".usp__grid");
  if (grid && leftCol && rightCol && !grid.querySelector(".usp__mobile-grid-wrap")) {
    // Di desktop, kita ingin 3 kolom: leftCol | center | rightCol.
    // Di mobile (<768px), kita susun ulang ke grid 2x3 lewat JS saat layout mobile atau CSS grid!
    // Supaya CSS murni tanpa mutasi DOM yang merusak desktop, kita tambahkan container khusus mobile via matchMedia:
    syncUSPMobileLayout();
    window.addEventListener("resize", syncUSPMobileLayout, { passive: true });
  }
}

function syncUSPMobileLayout() {
  const grid = document.querySelector(".usp__grid");
  const leftCol = document.getElementById("usp-col-left");
  const rightCol = document.getElementById("usp-col-right");
  const centerEl = grid ? grid.querySelector(".usp__center") : null;
  if (!grid || !leftCol || !rightCol || !centerEl) return;

  const existingWrap = grid.querySelector(".usp__mobile-grid-wrap");
  const isMobile = window.innerWidth <= MOBILE_BREAKPOINT;

  if (isMobile && !existingWrap) {
    const wrap = document.createElement("div");
    wrap.className = "usp__mobile-grid-wrap";
    wrap.appendChild(leftCol);
    wrap.appendChild(rightCol);
    grid.appendChild(wrap);
  } else if (!isMobile && existingWrap) {
    grid.insertBefore(leftCol, centerEl);
    grid.appendChild(rightCol);
    existingWrap.remove();
  }
}

function renderPackages() {
  const { packages } = CONTENT;
  setText("paket-eyebrow", packages.eyebrow);
  setText("paket-title", packages.title);

  const track = document.getElementById("paket-track");
  const dotsWrap = document.getElementById("paket-dots");
  if (!track) return;

  track.innerHTML = packages.items
    .map((pkg) => `
      <article class="paket-card${pkg.isPopular ? " paket-card--popular" : ""}" role="listitem" data-pkg-id="${pkg.id}">
        <div class="paket-card__info">
          <div class="paket-card__head">
            ${pkg.isPopular ? `<span class="paket-card__popular-pill">TERPOPULER</span>` : ""}
            <h3 class="paket-card__title">${pkg.title}</h3>
          </div>

          <div class="paket-card__pricing">
            ${pkg.priceStrike ? `<span class="paket-card__strike">${pkg.priceStrike}</span>` : ""}
            <span class="paket-card__price">${pkg.pricePerPax}</span>
            <span class="paket-card__unit">/pax</span>
          </div>

          <ul class="paket-card__benefits">
            ${pkg.benefits
              .map((b) => `<li>${CHECK_ICON}<span>${b}</span></li>`)
              .join("")}
          </ul>

          <div class="paket-card__footer">
            <div class="paket-card__total">
              <span class="paket-card__total-label">Total Paket</span>
              <span class="paket-card__total-value">${pkg.priceTotal}</span>
            </div>
            <a href="${packages.ctaLink}" class="btn btn--primary paket-card__cta" data-select-paket="${pkg.selectValue}">
              ${packages.ctaLabel}
            </a>
          </div>
        </div>

        <div class="paket-card__media">
          <img
            src="${pkg.image}"
            alt="${pkg.imageAlt}"
            class="paket-card__img"
            loading="lazy"
          />
          <p class="paket-card__photo-note">${packages.imageDisclaimer}</p>
        </div>
      </article>
    `)
    .join("");

  if (dotsWrap) {
    dotsWrap.innerHTML = packages.items
      .map(
        (pkg, i) => `
          <button
            type="button"
            class="paket-dot${i === 0 ? " is-active" : ""}"
            role="tab"
            aria-selected="${i === 0 ? "true" : "false"}"
            aria-label="Lihat ${pkg.title}"
            data-index="${i}"
          ></button>
        `
      )
      .join("");
  }
}

function renderDivider() {
  const { divider } = CONTENT;
  const srTitle = document.getElementById("divider-sr-title");
  if (srTitle) {
    srTitle.textContent = `${divider.eyebrow} — ${divider.headline} ${divider.subtext}`;
  }

  const track = document.getElementById("divider-marquee-track");
  if (!track) return;

  const arrowSVG = `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>`;

  const unitHTML = `
    <span class="divider-marquee__item">
      <span class="divider-marquee__eyebrow">${divider.eyebrow}</span>
      <span class="divider-marquee__headline">${divider.headline}</span>
      <span class="divider-marquee__dot" aria-hidden="true"></span>
      <span class="divider-marquee__subtext">${divider.subtext}</span>
      <span class="divider-marquee__sep" aria-hidden="true">${arrowSVG}</span>
    </span>`;

  // 3 pengulangan per grup × 2 grup identik → mulus tanpa jeda hingga layar ultrawide 4K
  const groupHTML = unitHTML.repeat(3);
  track.innerHTML = `
    <div class="divider-marquee__group">${groupHTML}</div>
    <div class="divider-marquee__group" aria-hidden="true">${groupHTML}</div>
  `;
}

function renderHowItWorks() {
  const { howItWorks } = CONTENT;
  setText("ck-eyebrow", howItWorks.eyebrow);
  setText("ck-title", howItWorks.title);

  const stepsWrap = document.getElementById("ck-steps");
  const photoStage = document.getElementById("ck-photo-stage");

  if (stepsWrap) {
    stepsWrap.innerHTML = howItWorks.steps
      .map(
        (step, i) => `
          <button
            type="button"
            class="ck-step${i === 0 ? " is-active" : ""}"
            role="tab"
            aria-selected="${i === 0 ? "true" : "false"}"
            data-step-index="${i}"
          >
            <div class="ck-step__mobile-photo">
              <img
                src="${step.image}"
                alt="${step.imageAlt}"
                style="object-position: ${step.objectPosition};"
                loading="lazy"
              />
            </div>
            <div class="ck-step__row">
              <div class="ck-step__icon ${step.animClass}">
                ${STEP_ICONS[step.iconId] || ""}
              </div>
              <div class="ck-step__body">
                <div class="ck-step__head">
                  <span class="ck-step__num">${step.number}</span>
                  <h3 class="ck-step__title">${step.title}</h3>
                </div>
                <p class="ck-step__desc">${step.description}</p>
              </div>
            </div>
          </button>
        `
      )
      .join("");
  }

  if (photoStage) {
    photoStage.innerHTML = howItWorks.steps
      .map(
        (step, i) => `
          <img
            src="${step.image}"
            alt="${step.imageAlt}"
            class="ck-photo${i === 0 ? " is-active" : ""}"
            style="object-position: ${step.objectPosition};"
            data-photo-index="${i}"
          />
        `
      )
      .join("");
  }
}

function renderFAQ() {
  const { faq } = CONTENT;
  setText("faq-eyebrow", faq.eyebrow);
  setText("faq-title", faq.title);
  setText("faq-subtitle", faq.subtitle);

  const photoImg = document.getElementById("faq-photo-img");
  if (photoImg) {
    photoImg.src = faq.image;
    photoImg.alt = faq.imageAlt;
  }

  const list = document.getElementById("faq-list");
  if (!list) return;

  list.innerHTML = faq.questions
    .map(
      (item, i) => `
        <div class="faq-item${i === 0 ? " active" : ""}" role="listitem">
          <button
            type="button"
            class="faq-question"
            aria-expanded="${i === 0 ? "true" : "false"}"
            aria-controls="faq-answer-${i}"
          >
            <span>${item.question}</span>
            <span class="faq-icon" aria-hidden="true">${PLUS_ICON}</span>
          </button>
          <div class="faq-answer" id="faq-answer-${i}" role="region">
            <div class="faq-answer__inner">
              <p>${item.answer}</p>
            </div>
          </div>
        </div>
      `
    )
    .join("");
}

function renderFooter() {
  const { footer } = CONTENT;

  const wordmark = document.getElementById("footer-wordmark");
  if (wordmark) {
    wordmark.src = footer.logo;
    wordmark.alt = footer.logoAlt;
  }

  setText("footer-desc", footer.description);
  setText("footer-social-title", footer.socialTitle);
  setText("footer-contact-title", footer.contactTitle);
  setText("footer-copyright", footer.copyright);

  const socialList = document.getElementById("footer-social-list");
  if (socialList) {
    socialList.innerHTML = footer.socials
      .map(
        (s) => `
          <li>
            <a href="${s.href}" target="_blank" rel="noopener noreferrer" class="footer__link">
              ${FOOTER_ICONS[s.platform] || ""}
              <span>${s.label}</span>
            </a>
          </li>
        `
      )
      .join("");
  }

  const contactList = document.getElementById("footer-contact-list");
  if (contactList) {
    contactList.innerHTML = `
      <li>
        <a href="mailto:${footer.email}" class="footer__link">
          ${FOOTER_ICONS.email}
          <span>${footer.email}</span>
        </a>
      </li>
    `;
  }
}


// ============================================================
//  NAVBAR — Glassmorphism Scroll, Adaptive Dark/Light & Mobile Toggle
// ============================================================
function initNavbarBehavior() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger-btn");
  const mobileMenu = document.getElementById("navbar-mobile-menu");
  const darkSections = [
    document.getElementById("paket"),
    document.getElementById("area-layanan"),
    document.querySelector(".site-footer"),
  ].filter(Boolean);

  const navLinks = Array.from(document.querySelectorAll(".navbar__menu a"));
  const navTargets = navLinks
    .map((a) => ({ link: a, target: document.querySelector(a.getAttribute("href")) }))
    .filter((entry) => entry.target);

  const updateNavbarState = () => {
    const y = window.scrollY;
    const isScrolled = y > 60;
    navbar.classList.toggle("is-scrolled", isScrolled);

    // Deteksi apakah tengah navbar (y + 38px) berada di atas section gelap
    const probeY = 38;
    const overDark = darkSections.some((sec) => {
      const rect = sec.getBoundingClientRect();
      return rect.top <= probeY && rect.bottom >= probeY;
    });
    navbar.classList.toggle("is-on-dark", isScrolled && overDark);

    // Highlight active section link hanya saat benar-benar berada di section tujuan link
    // Di section lain (USP, Pembatas, Area Layanan, Footer), tidak ada pill biru aktif
    let activeHref = null;
    const midProbe = window.innerHeight * 0.35;
    navTargets.forEach(({ link, target }) => {
      const rect = target.getBoundingClientRect();
      if (rect.top <= midProbe && rect.bottom > midProbe) {
        activeHref = link.getAttribute("href");
      }
    });
    navLinks.forEach((a) => {
      a.classList.toggle("is-active", activeHref !== null && a.getAttribute("href") === activeHref);
    });
  };

  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        updateNavbarState();
        ticking = false;
      });
    }
  };

  updateNavbarState();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateNavbarState, { passive: true });

  // Mobile toggle
  if (hamburger && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.remove("open");
      mobileMenu.setAttribute("aria-hidden", "true");
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
    };

    hamburger.addEventListener("click", () => {
      const willOpen = !mobileMenu.classList.contains("open");
      mobileMenu.classList.toggle("open", willOpen);
      mobileMenu.setAttribute("aria-hidden", String(!willOpen));
      hamburger.classList.toggle("active", willOpen);
      hamburger.setAttribute("aria-expanded", String(willOpen));
    });

    mobileMenu.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeMenu();
    });

    document.addEventListener("click", (e) => {
      if (!navbar.contains(e.target) && mobileMenu.classList.contains("open")) {
        closeMenu();
      }
    });
  }
}


// ============================================================
//  USP SCROLL REVEAL (IntersectionObserver, threshold 0.08, sekali)
// ============================================================
function initUSPReveal() {
  const elements = Array.from(document.querySelectorAll(".usp-reveal"));
  if (!elements.length) return;

  const revealVisible = () => {
    const cutoff = window.innerHeight * 0.96;
    elements.forEach((el) => {
      if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= cutoff) {
        el.classList.add("is-visible");
      }
    });
  };

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -16px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
  window.addEventListener("scroll", revealVisible, { passive: true });
  revealVisible();
}


// ============================================================
//  PILIHAN PAKET — Sticky Horizontal Scroll (Desktop) & Swipe (Mobile)
// ============================================================
function initPackagesStickyScroll() {
  const outer = document.getElementById("paket-sticky-outer");
  const viewport = document.getElementById("paket-viewport");
  const track = document.getElementById("paket-track");
  const progressFill = document.getElementById("paket-progress-fill");
  const prevBtn = document.getElementById("paket-prev-btn");
  const nextBtn = document.getElementById("paket-next-btn");
  const dots = Array.from(document.querySelectorAll(".paket-dot"));
  const cards = Array.from(document.querySelectorAll(".paket-card"));

  if (!outer || !viewport || !track || !cards.length) return;

  const totalCards = cards.length;
  let currentIdx = -1;

  const setActiveIndicator = (idx, progress) => {
    const clamped = Math.max(0, Math.min(totalCards - 1, idx));
    if (clamped !== currentIdx) {
      currentIdx = clamped;
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === clamped);
        dot.setAttribute("aria-selected", String(i === clamped));
      });
      if (prevBtn) prevBtn.disabled = clamped === 0;
      if (nextBtn) nextBtn.disabled = clamped === totalCards - 1;
    }
    if (progressFill && typeof progress === "number") {
      const minPct = 100 / totalCards;
      const pct = minPct + progress * (100 - minPct);
      progressFill.style.width = `${pct.toFixed(2)}%`;
    }
  };

  const navigateToCard = (targetIdx) => {
    const clamped = Math.max(0, Math.min(totalCards - 1, targetIdx));
    if (window.innerWidth <= MOBILE_BREAKPOINT) {
      const targetCard = cards[clamped];
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    } else {
      const outerTop = outer.getBoundingClientRect().top + window.scrollY;
      const scrollableDist = outer.offsetHeight - window.innerHeight;
      const targetScrollY = outerTop + (clamped / (totalCards - 1)) * scrollableDist;
      window.scrollTo({ top: targetScrollY, behavior: "smooth" });
    }
  };

  const getMaxTranslate = () => {
    return Math.max(0, track.scrollWidth - viewport.clientWidth);
  };

  const updateDesktopHorizontal = () => {
    if (window.innerWidth <= MOBILE_BREAKPOINT) {
      track.style.transform = "";
      return;
    }

    const rect = outer.getBoundingClientRect();
    const scrollableDist = outer.offsetHeight - window.innerHeight;
    if (scrollableDist <= 0) return;

    const rawProgress = -rect.top / scrollableDist;
    const progress = Math.max(0, Math.min(1, rawProgress));
    const maxShift = getMaxTranslate();

    track.style.transform = `translate3d(${(-progress * maxShift).toFixed(2)}px, 0, 0)`;

    const activeIndex = Math.round(progress * (totalCards - 1));
    setActiveIndicator(activeIndex, progress);
  };

  let rafPending = false;
  const onScroll = () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(() => {
        updateDesktopHorizontal();
        rafPending = false;
      });
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateDesktopHorizontal, { passive: true });
  updateDesktopHorizontal();
  if (currentIdx === -1) setActiveIndicator(0, 0);

  // Mobile native horizontal swipe sync
  viewport.addEventListener(
    "scroll",
    () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) return;
      const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
      const ratio = viewport.scrollLeft / maxScroll;
      const idx = Math.round(ratio * (totalCards - 1));
      setActiveIndicator(idx, ratio);
    },
    { passive: true }
  );

  // Klik tombol panah kiri / kanan (Hybrid Desktop & Mobile)
  if (prevBtn) {
    prevBtn.addEventListener("click", () => navigateToCard(currentIdx - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => navigateToCard(currentIdx + 1));
  }

  // Klik dot untuk loncat langsung ke kartu tertentu
  dots.forEach((dot) => {
    dot.addEventListener("click", () => navigateToCard(Number(dot.dataset.index)));
  });
}


// ============================================================
//  CARA KERJA — Sticky Scrollytelling 50:50 (4 Langkah)
// ============================================================
function initHowItWorksStickyScroll() {
  const outer = document.getElementById("ck-outer");
  const steps = Array.from(document.querySelectorAll(".ck-step"));
  const photos = Array.from(document.querySelectorAll(".ck-photo"));
  const captionNum = document.getElementById("ck-caption-num");
  const captionTitle = document.getElementById("ck-caption-title");

  if (!outer || !steps.length) return;

  const total = steps.length;
  let activeIndex = 0;

  const setActiveStep = (idx) => {
    const clamped = Math.max(0, Math.min(total - 1, idx));
    if (clamped === activeIndex) return;
    activeIndex = clamped;

    steps.forEach((stepEl, i) => {
      const active = i === clamped;
      stepEl.classList.toggle("is-active", active);
      stepEl.setAttribute("aria-selected", String(active));
    });

    photos.forEach((photoEl, i) => {
      photoEl.classList.toggle("is-active", i === clamped);
    });

    const stepData = CONTENT.howItWorks.steps[clamped];
    if (stepData) {
      if (captionNum) captionNum.textContent = stepData.number;
      if (captionTitle) captionTitle.textContent = stepData.title;
    }
  };

  const updateScroll = () => {
    if (window.innerWidth <= MOBILE_BREAKPOINT) return;

    const rect = outer.getBoundingClientRect();
    const scrollableDist = outer.offsetHeight - window.innerHeight;
    if (scrollableDist <= 0) return;

    const progress = Math.max(0, Math.min(0.9999, -rect.top / scrollableDist));
    const idx = Math.floor(progress * total);
    setActiveStep(idx);
  };

  let rafPending = false;
  const onScroll = () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(() => {
        updateScroll();
        rafPending = false;
      });
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateScroll, { passive: true });

  // Klik tiap langkah untuk langsung loncat ke posisi langkah tsb
  steps.forEach((stepEl) => {
    stepEl.addEventListener("click", () => {
      if (window.innerWidth <= MOBILE_BREAKPOINT) return;
      const idx = Number(stepEl.dataset.stepIndex);
      const outerTop = outer.getBoundingClientRect().top + window.scrollY;
      const scrollableDist = outer.offsetHeight - window.innerHeight;
      const targetProgress = (idx + 0.12) / total;
      window.scrollTo({
        top: outerTop + targetProgress * scrollableDist,
        behavior: "smooth",
      });
    });
  });
}


// ============================================================
//  FAQ ACCORDION
// ============================================================
function initFAQAccordion() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".faq-question");
    if (!btn) return;

    const item = btn.closest(".faq-item");
    const isActive = item.classList.contains("active");

    document.querySelectorAll(".faq-item.active").forEach((openItem) => {
      openItem.classList.remove("active");
      const openBtn = openItem.querySelector(".faq-question");
      if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    });

    if (!isActive) {
      item.classList.add("active");
      btn.setAttribute("aria-expanded", "true");
    }
  });
}


// ============================================================
//  MODALS — Thank You & Kebijakan Privasi
// ============================================================
function initModals() {
  renderThankYouModal();
  renderPrivacyModal();

  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal(overlay.id);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.open").forEach((overlay) => {
        closeModal(overlay.id);
      });
    }
  });
}

function renderThankYouModal() {
  const { thankYou } = CONTENT;
  const body = document.getElementById("modal-body-thankyou");
  if (!body) return;

  body.innerHTML = `
    <div class="modal-icon">🎉</div>
    <h2 class="modal-title">${thankYou.title}</h2>
    <p class="modal-message">${thankYou.message}</p>
    <p class="modal-submessage">${thankYou.subMessage}</p>
    <button type="button" class="btn btn--primary btn--full" onclick="closeModal('thankyou-modal')">
      ${thankYou.closeButton}
    </button>
  `;
}

function renderPrivacyModal() {
  const { privacyPolicy } = CONTENT;
  const body = document.getElementById("modal-body-privacy");
  if (!body) return;

  const sectionsHTML = privacyPolicy.content
    .map(
      (sec) => `
        <div class="policy-section">
          <h3>${sec.heading}</h3>
          <p>${sec.text}</p>
        </div>
      `
    )
    .join("");

  body.innerHTML = `
    <h2 class="modal-title">${privacyPolicy.title}</h2>
    <p class="modal-updated">Terakhir diperbarui: ${privacyPolicy.lastUpdated}</p>
    ${sectionsHTML}
    <div class="modal-footer-btn">
      <button type="button" class="btn btn--primary" onclick="closeModal('privacy-modal')">
        ${privacyPolicy.closeButton}
      </button>
    </div>
  `;
}

function openModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.add("open");
  }
}

function closeModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.remove("open");
  }
}


// ============================================================
//  AREA LAYANAN — Tab Lokasi Interaktif (Tangerang Selatan & Gading Serpong)
// ============================================================
function initAreaTabs() {
  const tabs = Array.from(document.querySelectorAll(".s5-chip[data-area]"));
  const mapIframe = document.getElementById("s5-map-iframe");
  if (!tabs.length) return;

  const AREA_MAP_URLS = {
    "gading-serpong":
      "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d31698!2d106.628!3d-6.241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sid!2sid!4v1700000000001",
    "alam-sutera":
      "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d31698!2d106.654!3d-6.224!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sid!2sid!4v1700000000002",
    bsd:
      "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d31698!2d106.652!3d-6.301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sid!2sid!4v1700000000003",
    bintaro:
      "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d31698!2d106.723!3d-6.277!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sid!2sid!4v1700000000004",
  };

  const AREA_LABELS = {
    "gading-serpong": "Gading Serpong",
    "alam-sutera": "Alam Sutera",
    bsd: "BSD",
    bintaro: "Bintaro",
  };

  const areaSelect = document.getElementById("s5-input-area");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.area;
      tabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      if (mapIframe && AREA_MAP_URLS[key] && mapIframe.src !== AREA_MAP_URLS[key]) {
        mapIframe.src = AREA_MAP_URLS[key];
      }
      if (areaSelect && AREA_LABELS[key]) {
        areaSelect.value = AREA_LABELS[key];
        clearS5FieldError(areaSelect);
      }
    });
  });

  // Auto-select rencana paket saat user klik "Pilih Paket Ini" di kartu paket
  const paketSelect = document.getElementById("s5-input-paket");
  document.addEventListener("click", (ev) => {
    const cta = ev.target.closest("[data-select-paket]");
    if (!cta || !paketSelect) return;
    const desired = cta.dataset.selectPaket;
    if (desired) {
      paketSelect.value = desired;
      clearS5FieldError(paketSelect);
    }
  });
}


// ============================================================
//  EARLY ACCESS FORM (JSON-P Submit — Existing Logic Preserved)
// ============================================================
function initSection5Form() {
  const form = document.getElementById("s5-early-access-form");
  if (!form) return;

  form.addEventListener("input", (ev) => {
    if (ev.target.classList.contains("s5-input")) {
      clearS5FieldError(ev.target);
    }
  });

  form.addEventListener("change", (ev) => {
    if (ev.target.classList.contains("s5-input")) {
      clearS5FieldError(ev.target);
    }
  });

  form.addEventListener("submit", handleS5FormSubmit);
}

async function handleS5FormSubmit(ev) {
  ev.preventDefault();

  const form = ev.currentTarget;
  const nameInput = document.getElementById("s5-input-name");
  const igInput = document.getElementById("s5-input-instagram");
  const paketInput = document.getElementById("s5-input-paket");
  const areaInput = document.getElementById("s5-input-area");
  const submitBtn = document.getElementById("s5-submit-btn");
  const errorBox = document.getElementById("s5-submit-error");
  const successEl = document.getElementById("s5-success-msg");

  clearS5FieldError(nameInput);
  clearS5FieldError(igInput);
  if (paketInput) clearS5FieldError(paketInput);
  if (areaInput) clearS5FieldError(areaInput);
  if (errorBox) {
    errorBox.classList.remove("visible");
    errorBox.textContent = "";
  }
  if (successEl) {
    successEl.classList.remove("visible");
    successEl.textContent = "";
  }

  const nameValue = nameInput.value.trim();
  const igRaw = igInput.value.trim();
  const igClean = igRaw.replace(/^@+/, "");
  const paketValue = paketInput ? paketInput.value.trim() : "";
  const areaValue = areaInput ? areaInput.value.trim() : "";
  const igRegex = /^[a-zA-Z0-9._]{1,30}$/;
  let valid = true;

  if (!nameValue) {
    showS5FieldError(nameInput, "s5-error-name", "Nama tidak boleh kosong.");
    valid = false;
  } else if (nameValue.length > 100) {
    showS5FieldError(nameInput, "s5-error-name", "Nama terlalu panjang (maks 100 karakter).");
    valid = false;
  }

  if (!igRaw) {
    showS5FieldError(igInput, "s5-error-ig", "Username Instagram tidak boleh kosong.");
    valid = false;
  } else if (!igRegex.test(igClean)) {
    showS5FieldError(
      igInput,
      "s5-error-ig",
      "Format tidak valid. Gunakan huruf, angka, titik, atau underscore (maks 30 karakter)."
    );
    valid = false;
  }

  if (paketInput && !paketValue) {
    showS5FieldError(paketInput, "s5-error-paket", "Pilih salah satu rencana paket terlebih dahulu.");
    valid = false;
  }

  if (areaInput && !areaValue) {
    showS5FieldError(areaInput, "s5-error-area", "Pilih area domisili kamu terlebih dahulu.");
    valid = false;
  }

  if (!valid) return;

  submitBtn.disabled = true;
  submitBtn.textContent = "Mengirim...";

  try {
    await submitViaJSONP(nameValue, igClean, paketValue, areaValue);

    // Track konversi pendaftaran ke GTM dataLayer, GA4 & Meta Pixel
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "early_access_signup",
      form_name: "Daftar Early Access",
      source: "Dapur Sepekan Website",
      selected_package: paketValue,
      service_area: areaValue,
    });
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        event_category: "Early Access",
        event_label: paketValue || "Form Daftar Early Access",
        service_area: areaValue,
      });
    }
    if (typeof window.fbq === "function") {
      window.fbq("track", "Lead", {
        content_name: paketValue || "Daftar Early Access",
        content_category: areaValue,
      });
    }

    form.reset();
    if (successEl) {
      successEl.textContent =
        "Berhasil didaftarkan! Kami akan menghubungi kamu saat Dapur Sepekan launching.";
      successEl.classList.add("visible");
    }
    openModal("thankyou-modal");
  } catch (err) {
    console.error("[Early Access Form]", err.message);
    if (errorBox) {
      errorBox.textContent = err.message || "Gagal mengirim. Silakan coba lagi.";
      errorBox.classList.add("visible");
    }
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Daftar Early Access";
  }
}

function submitViaJSONP(nama, username, paket, area) {
  return new Promise((resolve, reject) => {
    const cbName = "dsS5cb_" + Date.now() + "_" + Math.floor(Math.random() * 9999);
    let timerId;

    const cleanup = () => {
      try {
        delete window[cbName];
      } catch (_) {}
      const el = document.getElementById(cbName);
      if (el) el.remove();
      clearTimeout(timerId);
    };

    window[cbName] = (data) => {
      cleanup();
      if (data && data.status === "success") {
        resolve(data);
      } else {
        reject(new Error((data && data.message) ? data.message : "Server menolak permintaan."));
      }
    };

    timerId = setTimeout(() => {
      cleanup();
      reject(new Error("Waktu tunggu habis (15 detik). Periksa koneksi internet dan coba lagi."));
    }, 15000);

    const params = new URLSearchParams({
      callback: cbName,
      nama,
      username,
      paket: paket || "-",
      area: area || "-",
      sumber: "Dapur Sepekan Website",
    });

    const script = document.createElement("script");
    script.id = cbName;
    script.src = SECTION5_APPS_SCRIPT_URL + "?" + params.toString();
    script.onerror = () => {
      cleanup();
      reject(new Error("Tidak dapat terhubung ke server. Pastikan koneksi internet aktif."));
    };
    document.head.appendChild(script);
  });
}

function showS5FieldError(input, errorId, msg) {
  input.classList.add("error");
  const el = document.getElementById(errorId);
  if (el) {
    el.textContent = msg;
    el.classList.add("visible");
  }
}

function clearS5FieldError(input) {
  input.classList.remove("error");
  const parent = input.closest ? input.closest(".s5-field") : input.parentElement;
  if (parent) {
    const el = parent.querySelector(".s5-field-error");
    if (el) {
      el.classList.remove("visible");
      el.textContent = "";
    }
  }
}


// ============================================================
//  GENERIC SCROLL REVEAL
// ============================================================
function initScrollAnimation() {
  const targets = Array.from(document.querySelectorAll("[data-animate]"));
  if (!targets.length) return;

  const revealInView = () => {
    const cutoff = window.innerHeight * 0.96;
    targets.forEach((el) => {
      if (!el.classList.contains("animated") && el.getBoundingClientRect().top <= cutoff) {
        el.classList.add("animated");
      }
    });
  };

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("animated"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animated");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -16px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
  window.addEventListener("scroll", revealInView, { passive: true });
  revealInView();
}


// ============================================================
//  HELPER
// ============================================================
function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}
