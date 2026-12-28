/* Ethereal By Diya — Shared Multi-Page Runtime (Persistent Bag, Wishlist, Reader, Audit) */
(() => {
  "use strict";
  const D = window.ETHEREAL_DATA;
  if (!D) return;

  const PAGE = document.body.dataset.page || "home";
  const CART_KEY = "ethereal_bag_v2";
  const WISH_KEY = "ethereal_wish_v2";

  const ICONS = {
    menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>`,
    bag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    heart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    star: `<svg width="13" height="13" viewBox="0 0 24 24" fill="#C9881E" stroke="#C9881E" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    wa: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.12c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.75 1.23 1.6 1.99 1.1.98 2.02 1.28 2.31 1.43.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z"/></svg>`,
  };

  const NAV = [
    { key: "home", label: "Home", href: "index.html" },
    { key: "collections", label: "Collections", href: "collections.html" },
    { key: "resin", label: "Resin Art", href: "resin.html" },
    { key: "blogs", label: "Blogs", href: "blogs.html" },
    { key: "about", label: "Meet Diya", href: "about.html" },
    { key: "faq", label: "FAQ", href: "faq.html" },
    { key: "contact", label: "Contact", href: "contact.html" },
  ];

  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fmt = (n) => "₹" + Number(n).toLocaleString("en-IN");

  // Persistent state
  let cart = [];
  let wish = [];
  try {
    cart = JSON.parse(localStorage.getItem(CART_KEY) || "null") || [
      { id: "personalised-magazine", title: "Personalised Magazine", variant: "12 Pages", price: 1000, qty: 1, img: "assets/prod-magazine.jpg", custom: "Share photos on WhatsApp" },
    ];
  } catch { cart = []; }
  try {
    wish = JSON.parse(localStorage.getItem(WISH_KEY) || "[]") || [];
  } catch { wish = []; }

  const saveCart = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {} };
  const saveWish = () => { try { localStorage.setItem(WISH_KEY, JSON.stringify(wish)); } catch {} };

  // Inject shared topbar + header + footer + overlays
  const headerMount = document.getElementById("site-header-mount");
  if (headerMount) {
    headerMount.innerHTML = `
      <div class="scroll-progress" id="scrollProgress"></div>
      <div class="topbar">
        <div class="topbar-inner">
          <div class="topbar-left">
            <span>Pan-India delivery from Agra</span>
            <span class="topbar-sep">|</span>
            <span>4–6 days to make, 7–12 working days to arrive</span>
            <span class="topbar-sep">|</span>
            <span>Custom ideas? <a href="https://wa.me/918755710071" target="_blank" rel="noopener">WhatsApp +91 87557 10071</a></span>
          </div>
          <button class="audit-trigger" id="auditOpen" type="button">
            <span class="audit-dot"></span>
            <span>Before vs After Audit</span>
          </button>
        </div>
      </div>
      <header class="site-header" id="siteHeader">
        <div class="header-inner">
          <button class="tool-btn tool-btn-icon mobile-nav-btn" id="mobileNavOpen" type="button" aria-label="Open menu">${ICONS.menu}</button>
          <a href="index.html" class="brand-link" aria-label="Ethereal By Diya Home">
            <img src="assets/logo.png" alt="Ethereal By Diya logo" />
          </a>
          <nav class="main-nav" aria-label="Primary navigation">
            ${NAV.map((n) => `<a href="${n.href}" class="${n.key === PAGE ? "is-active" : ""}">${n.label}</a>`).join("")}
          </nav>
          <div class="header-tools">
            <button class="tool-btn tool-btn-icon" id="searchOpen" type="button" aria-label="Search gifts">${ICONS.search}</button>
            <button class="tool-btn" id="cartOpen" type="button" aria-label="Open gift bag">
              ${ICONS.bag}
              <span class="tool-label">Bag</span>
              <span class="bag-count num" id="bagCount">0</span>
            </button>
          </div>
        </div>
      </header>
    `;
  }

  const footerMount = document.getElementById("site-footer-mount");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="footer-grid">
          <div>
            <div class="footer-logo-chip"><img src="assets/logo.png" alt="Ethereal By Diya" /></div>
            <p style="margin:0;max-width:34ch;font-size:14px;color:rgba(255,240,244,0.84);">Handmade letters, custom magazines, resin flower preservation, and gift hampers packed in Agra and shipped across India.</p>
            <div class="footer-socials">
              <a href="https://www.instagram.com/ethereal.by.diya" target="_blank" rel="noopener">@ethereal.by.diya</a>
              <a href="https://www.instagram.com/resin.by.ethereal" target="_blank" rel="noopener">@resin.by.ethereal</a>
              <a href="https://in.pinterest.com/" target="_blank" rel="noopener">Pinterest</a>
              <a href="https://wa.me/918755710071" target="_blank" rel="noopener">WhatsApp</a>
            </div>
          </div>
          <div>
            <h4>Shop</h4>
            <ul class="footer-links">
              <li><a href="collections.html">All Collections</a></li>
              <li><a href="collections.html#products">Bestsellers</a></li>
              <li><a href="resin.html">Resin &amp; Flower Preservation</a></li>
              <li><a href="collections.html?cat=him">Gifts For Him</a></li>
            </ul>
          </div>
          <div>
            <h4>Read &amp; Help</h4>
            <ul class="footer-links">
              <li><a href="blogs.html">Blogs &amp; Gift Guides</a></li>
              <li><a href="about.html">Meet Diya</a></li>
              <li><a href="faq.html">FAQ</a></li>
              <li><a href="contact.html">Contact Studio</a></li>
            </ul>
          </div>
          <div>
            <h4>Get early drop alerts</h4>
            <p style="margin:0;font-size:13.5px;color:rgba(255,240,244,0.84);">Short emails before Valentine’s, festive, and limited crochet launches.</p>
            <form class="newsletter-row" id="newsletterForm">
              <input type="email" placeholder="you@example.com" aria-label="Email address" required />
              <button class="btn btn-rose btn-sm" type="submit">Join</button>
            </form>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 Ethereal By Diya · Agra, Uttar Pradesh, India</span>
          <div class="footer-legal">
            <a href="faq.html#shipping">Shipping Policy</a>
            <a href="faq.html#returns">Refund Policy</a>
            <a href="faq.html#privacy">Privacy Policy</a>
            <a href="faq.html#terms">Terms of Service</a>
          </div>
        </div>
      </footer>

      <a class="wa-fab" href="https://wa.me/918755710071" target="_blank" rel="noopener" aria-label="Message on WhatsApp">
        ${ICONS.wa}<span>WhatsApp</span>
      </a>

      <div class="backdrop" id="backdrop"></div>

      <div class="search-overlay" id="searchOverlay">
        <div class="search-inner">
          <div class="search-row">
            <input type="search" id="searchInput" placeholder="Search magazines, love letters, Hot Wheels, resin, mantra frames..." />
            <button class="tool-btn tool-btn-icon" id="searchClose" type="button" aria-label="Close search">${ICONS.close}</button>
          </div>
          <div class="search-hits" id="searchHits"></div>
        </div>
      </div>

      <aside class="mobile-drawer" id="mobileDrawer" aria-label="Mobile menu">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
          <img src="assets/logo.png" alt="Ethereal By Diya" style="height:40px;" />
          <button class="tool-btn tool-btn-icon" data-close type="button" aria-label="Close menu">${ICONS.close}</button>
        </div>
        ${NAV.map((n) => `<a href="${n.href}" class="${n.key === PAGE ? "is-active" : ""}">${n.label}</a>`).join("")}
      </aside>

      <aside class="drawer" id="productDrawer" aria-label="Product customiser">
        <div class="drawer-head">
          <h3>Personalise gift</h3>
          <button class="tool-btn tool-btn-icon" data-close type="button" aria-label="Close">${ICONS.close}</button>
        </div>
        <div class="drawer-body" id="productBody"></div>
        <div class="drawer-foot" id="productFoot"></div>
      </aside>

      <aside class="drawer" id="cartDrawer" aria-label="Gift bag">
        <div class="drawer-head">
          <h3>Your bag</h3>
          <button class="tool-btn tool-btn-icon" data-close type="button" aria-label="Close">${ICONS.close}</button>
        </div>
        <div class="drawer-body" id="cartBody"></div>
        <div class="drawer-foot" id="cartFoot"></div>
      </aside>

      <aside class="drawer drawer-wide" id="blogDrawer" aria-label="Blog article reader">
        <div class="drawer-head">
          <h3>Gifting Journal</h3>
          <button class="tool-btn tool-btn-icon" data-close type="button" aria-label="Close">${ICONS.close}</button>
        </div>
        <div class="drawer-body" id="blogBody"></div>
        <div class="drawer-foot" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <span style="font-size:13px;color:var(--ink-soft);">Want help picking a gift? Message Agra studio on WhatsApp.</span>
          <a href="collections.html" class="btn btn-maroon btn-sm">Browse gifts</a>
        </div>
      </aside>

      <aside class="drawer" id="auditDrawer" aria-label="Before vs After comparison">
        <div class="drawer-head">
          <h3>Before vs After Audit</h3>
          <button class="tool-btn tool-btn-icon" data-close type="button" aria-label="Close">${ICONS.close}</button>
        </div>
        <div class="drawer-body">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px;background:var(--blush);border:1.5px solid var(--maroon);border-radius:12px;margin-bottom:16px;">
            <div>
              <strong style="font-size:13.5px;color:var(--maroon-dark);display:block;">Highlight clean URLs &amp; upgrades</strong>
              <span style="font-size:12px;color:var(--ink-soft);">Toggle inline labels across every page</span>
            </div>
            <button class="btn btn-maroon btn-sm" id="toggleImpBtn" type="button">Show labels</button>
          </div>
          <div id="auditList"></div>
        </div>
        <div class="drawer-foot" style="font-size:12px;color:var(--ink-muted);text-align:center;">
          Built with Ethereal By Diya’s logo &amp; palette (#7A1735, #ED2B5F, #B23156, #FFFFFF) using rules from impeccable &amp; humanizer.
        </div>
      </aside>

      <div class="toast" id="toast" role="status" aria-live="polite"></div>
    `;
  }

  // Render audit comparison list safely (escaped HTML!)
  const auditList = document.getElementById("auditList");
  if (auditList) {
    auditList.innerHTML = D.comparisons.map((c) => `
      <div class="compare-card">
        <strong>${esc(c.title)}</strong>
        <div class="compare-cols">
          <div class="c-old"><span class="c-lbl">Live site</span>${esc(c.before)}</div>
          <div class="c-new"><span class="c-lbl">This rebuild</span>${esc(c.after)}</div>
        </div>
      </div>
    `).join("");
  }

  // Toast helper
  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
  }

  // Drawer helpers
  const backdrop = document.getElementById("backdrop");
  const drawers = ["mobileDrawer", "productDrawer", "cartDrawer", "blogDrawer", "auditDrawer", "searchOverlay"]
    .map((id) => document.getElementById(id)).filter(Boolean);

  function closeAll() {
    backdrop?.classList.remove("open");
    drawers.forEach((d) => d.classList.remove("open"));
    document.body.style.overflow = "";
  }
  function openPanel(id) {
    closeAll();
    backdrop?.classList.add("open");
    document.getElementById(id)?.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  backdrop?.addEventListener("click", closeAll);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) closeAll();
  });

  document.getElementById("mobileNavOpen")?.addEventListener("click", () => openPanel("mobileDrawer"));
  document.getElementById("auditOpen")?.addEventListener("click", () => openPanel("auditDrawer"));
  document.getElementById("toggleImpBtn")?.addEventListener("click", (e) => {
    const on = document.body.classList.toggle("show-improvements");
    e.currentTarget.textContent = on ? "Hide labels" : "Show labels";
    toast(on ? "Upgrade labels and clean URLs visible" : "Upgrade labels hidden");
  });

  // Bag badge + renderer
  function updateBagBadge() {
    const el = document.getElementById("bagCount");
    if (el) el.textContent = String(cart.reduce((s, i) => s + i.qty, 0));
  }

  function renderCart() {
    const body = document.getElementById("cartBody");
    const foot = document.getElementById("cartFoot");
    if (!body || !foot) return;
    if (!cart.length) {
      body.innerHTML = `<div style="text-align:center;padding:44px 10px;color:var(--ink-muted);"><p>Your bag is empty.</p><a href="collections.html" class="btn btn-maroon btn-sm">Browse collections</a></div>`;
      foot.innerHTML = "";
      return;
    }
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const goal = 1999;
    const pct = Math.min(100, Math.round((subtotal / goal) * 100));

    body.innerHTML = `
      <div class="ship-bar">
        ${subtotal >= goal ? `<strong>Free gift wrapping unlocked.</strong>` : `Add <strong>${fmt(goal - subtotal)}</strong> more for free gift wrapping.`}
        <div class="ship-track"><div class="ship-fill" style="width:${pct}%"></div></div>
      </div>
      ${cart.map((item, idx) => `
        <div class="cart-item">
          <img src="${item.img}" alt="${esc(item.title)}" />
          <div>
            <strong style="font-size:14.5px;color:var(--maroon-dark);display:block;">${esc(item.title)}</strong>
            <div style="font-size:12.5px;color:var(--ink-muted);">${esc(item.variant)}</div>
            <div style="font-size:12px;color:var(--maroon);margin-top:3px;">${esc(item.custom)}</div>
            <div class="qty-box">
              <button type="button" data-q="${idx}" data-d="-1" aria-label="Decrease">−</button>
              <span>${item.qty}</span>
              <button type="button" data-q="${idx}" data-d="1" aria-label="Increase">+</button>
            </div>
          </div>
          <div style="text-align:right;">
            <strong class="num" style="font-size:14.5px;">${fmt(item.price * item.qty)}</strong>
            <button type="button" data-rm="${idx}" style="display:block;margin:6px 0 0 auto;border:none;background:none;font-size:12px;text-decoration:underline;color:var(--ink-muted);">Remove</button>
          </div>
        </div>
      `).join("")}
      <div class="field" style="margin-top:18px;">
        <label for="giftCardNote">Gift note or target date</label>
        <textarea id="giftCardNote" rows="2" placeholder="Write a note for the card or mention the event date"></textarea>
      </div>
    `;
    foot.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:17px;color:var(--maroon-dark);margin-bottom:12px;">
        <span>Subtotal</span><span class="num">${fmt(subtotal)}</span>
      </div>
      <button class="btn btn-rose btn-block" id="demoPayBtn" type="button">Continue to checkout</button>
      <a class="btn btn-outline btn-block btn-sm" style="margin-top:8px;" target="_blank" rel="noopener" href="https://wa.me/918755710071?text=${encodeURIComponent("Hi Diya, I want to confirm my gift bag: " + cart.map((c) => `${c.title} (${c.variant})`).join(", "))}">Confirm on WhatsApp</a>
    `;

    body.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => {
      const i = Number(b.dataset.q);
      cart[i].qty += Number(b.dataset.d);
      if (cart[i].qty <= 0) cart.splice(i, 1);
      saveCart(); updateBagBadge(); renderCart();
    }));
    body.querySelectorAll("[data-rm]").forEach((b) => b.addEventListener("click", () => {
      cart.splice(Number(b.dataset.rm), 1);
      saveCart(); updateBagBadge(); renderCart();
    }));
    document.getElementById("demoPayBtn")?.addEventListener("click", () => toast("Demo storefront: ready to wire to Shopify checkout."));
  }

  document.getElementById("cartOpen")?.addEventListener("click", () => {
    renderCart();
    openPanel("cartDrawer");
  });

  // Search overlay
  function renderSearch(q = "") {
    const hitsEl = document.getElementById("searchHits");
    if (!hitsEl) return;
    const term = q.trim().toLowerCase();
    const list = term
      ? D.products.filter((p) => `${p.title} ${p.catLabel} ${p.desc}`.toLowerCase().includes(term))
      : D.products.slice(0, 6);
    hitsEl.innerHTML = list.length
      ? list.map((p) => `
          <button type="button" class="search-hit" data-open-product="${p.id}">
            <img src="${p.img}" alt="${esc(p.title)}" />
            <div><strong>${esc(p.title)}</strong><span class="num">From ${fmt(p.price)}</span></div>
          </button>
        `).join("")
      : `<p style="font-size:13.5px;color:var(--ink-muted);">Nothing matched “${esc(q)}”. Try magazine, letter, resin, or Hot Wheels.</p>`;
  }
  document.getElementById("searchOpen")?.addEventListener("click", () => {
    renderSearch("");
    openPanel("searchOverlay");
    setTimeout(() => document.getElementById("searchInput")?.focus(), 160);
  });
  document.getElementById("searchClose")?.addEventListener("click", closeAll);
  document.getElementById("searchInput")?.addEventListener("input", (e) => renderSearch(e.target.value));

  // Product card HTML builder
  function productCardHTML(p) {
    const saved = wish.includes(p.id);
    return `
      <article class="prod-card">
        <div class="prod-media">
          <img src="${p.img}" alt="${esc(p.title)}" loading="lazy" />
          ${p.flag ? `<span class="prod-flag ${p.isSale ? "sale" : ""}">${esc(p.flag)}</span>` : ""}
          <button class="wish-btn ${saved ? "saved" : ""}" type="button" data-wish="${p.id}" aria-label="Save ${esc(p.title)}">${ICONS.heart}</button>
        </div>
        <div class="prod-info">
          <div class="prod-cat">${esc(p.catLabel)}</div>
          <h3 class="prod-title">${esc(p.title)}</h3>
          <div class="prod-rating">${ICONS.star}<span>${esc(p.rating)}</span></div>
          <div class="prod-foot">
            <div class="prod-price">${p.variants.length > 1 ? "From " : ""}${fmt(p.price)}${p.compare ? `<s>${fmt(p.compare)}</s>` : ""}</div>
            <button class="btn btn-maroon btn-sm" type="button" data-open-product="${p.id}">Personalise</button>
          </div>
        </div>
      </article>
    `;
  }

  // Open product customiser drawer
  let activeProd = null;
  let activeVar = 0;

  function renderProductDrawer() {
    const p = activeProd;
    const v = p.variants[activeVar];
    const body = document.getElementById("productBody");
    const foot = document.getElementById("productFoot");
    if (!body || !foot) return;

    body.innerHTML = `
      <div class="pd-top">
        <img src="${p.img}" alt="${esc(p.title)}" />
        <div>
          <div class="prod-cat">${esc(p.catLabel)}</div>
          <h4 style="font-size:25px;margin-bottom:4px;">${esc(p.title)}</h4>
          <div class="pd-price">${fmt(v.price)}</div>
          <div style="font-size:12.5px;color:var(--ink-muted);margin-top:4px;">${esc(p.rating)} reviews · Clean URL: <code>${esc(p.slug)}</code></div>
        </div>
      </div>
      <p style="color:var(--ink-soft);margin:0 0 16px;">${esc(p.desc)}</p>
      <div class="timeline-note">Made in 4–6 working days, delivered Pan-India in <strong>7–12 working days</strong>. We share a draft on WhatsApp before crafting.</div>
      ${p.isPreservation ? `<div class="rose-note"><strong>Sending your rose or varmala:</strong> Spread petals dry on newspaper overnight, pack loosely in a rigid tissue-lined box (no plastic bag), and ship by air courier. We send our Agra address right after booking.</div>` : ""}
      <strong style="font-size:12.5px;text-transform:uppercase;letter-spacing:0.06em;color:var(--maroon-dark);">Option</strong>
      <div class="variant-row">
        ${p.variants.map((opt, idx) => `<button type="button" class="var-pill ${idx === activeVar ? "active" : ""}" data-var="${idx}">${esc(opt.label)} · ${fmt(opt.price)}</button>`).join("")}
      </div>
      <div class="custom-panel">
        <strong style="font-size:13.5px;color:var(--maroon-dark);">Add personalisation details (optional)</strong>
        <div class="field">
          <label for="cRecip">Name and occasion</label>
          <input id="cRecip" type="text" placeholder="e.g., Kabir, 24th birthday" />
        </div>
        <div class="field">
          <label for="cDraft">Headline or message note</label>
          <textarea id="cDraft" rows="2" placeholder="Leave blank if you want to send text later on WhatsApp"></textarea>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--ink-soft);">
          <input id="cWa" type="checkbox" checked />
          I will send photos on WhatsApp (+91 87557 10071)
        </label>
      </div>
    `;
    foot.innerHTML = `<button class="btn btn-rose btn-block" id="addBagBtn" type="button">Add to bag · ${fmt(v.price)}</button>`;

    body.querySelectorAll("[data-var]").forEach((b) => b.addEventListener("click", () => {
      activeVar = Number(b.dataset.var);
      renderProductDrawer();
    }));
    document.getElementById("addBagBtn")?.addEventListener("click", () => {
      const n = document.getElementById("cRecip").value.trim();
      const d = document.getElementById("cDraft").value.trim();
      const w = document.getElementById("cWa").checked;
      const custom = [n, d ? d.slice(0, 38) : "", w ? "Photos on WhatsApp" : ""].filter(Boolean).join(" · ") || "Details on WhatsApp";
      const match = cart.find((item) => item.id === p.id && item.variant === v.label && item.custom === custom);
      if (match) match.qty += 1;
      else cart.push({ id: p.id, title: p.title, variant: v.label, price: v.price, qty: 1, img: p.img, custom });
      saveCart(); updateBagBadge(); renderCart(); openPanel("cartDrawer");
      toast(`Added ${p.title} to your bag`);
    });
  }

  function openBlog(id) {
    const post = D.blogs.find((b) => b.id === id);
    const body = document.getElementById("blogBody");
    if (!post || !body) return;
    body.innerHTML = `
      <article class="article-body">
        <div class="blog-meta" style="margin-bottom:10px;">
          <span>${esc(post.category)}</span><span>·</span><span>${esc(post.date)}</span><span>·</span><span>${esc(post.readTime)}</span>
        </div>
        <h2 style="font-size:clamp(1.8rem,3vw,2.5rem);margin-bottom:18px;">${esc(post.title)}</h2>
        <img src="${post.img}" alt="${esc(post.title)}" />
        ${post.content.map((block) => block.startsWith("<") ? block : `<p>${block}</p>`).join("")}
      </article>
    `;
    openPanel("blogDrawer");
  }

  // Global delegated clicks
  document.addEventListener("click", (e) => {
    const pBtn = e.target.closest("[data-open-product]");
    if (pBtn) {
      e.preventDefault();
      const found = D.products.find((x) => x.id === pBtn.dataset.openProduct);
      if (found) { activeProd = found; activeVar = 0; renderProductDrawer(); openPanel("productDrawer"); }
      return;
    }
    const bBtn = e.target.closest("[data-open-blog]");
    if (bBtn) {
      e.preventDefault();
      openBlog(bBtn.dataset.openBlog);
      return;
    }
    const wBtn = e.target.closest("[data-wish]");
    if (wBtn) {
      const id = wBtn.dataset.wish;
      const idx = wish.indexOf(id);
      if (idx >= 0) { wish.splice(idx, 1); wBtn.classList.remove("saved"); toast("Removed from saved gifts"); }
      else { wish.push(id); wBtn.classList.add("saved"); toast("Saved to your wishlist"); }
      saveWish();
    }
  });

  // Page-specific hydration
  const homeCols = document.getElementById("homeCollections");
  if (homeCols) {
    homeCols.innerHTML = D.collections.slice(0, 9).map((c) => `
      <a href="collections.html?cat=${c.id}" class="bento-card ${c.span}">
        <img src="${c.img}" alt="${esc(c.name)}" loading="lazy" />
        <div class="bento-body">
          <h3>${esc(c.name)}</h3>
          <span>${esc(c.count)}</span>
          <span class="bento-slug">${esc(c.slug)}</span>
        </div>
      </a>
    `).join("");
  }

  const homeProds = document.getElementById("homeProducts");
  if (homeProds) {
    const renderHome = (cat = "all") => {
      const list = cat === "all" ? D.products.slice(0, 8) : D.products.filter((p) => p.cat === cat);
      homeProds.innerHTML = list.map(productCardHTML).join("");
    };
    renderHome();
    document.querySelectorAll("[data-home-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-home-cat]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderHome(btn.dataset.homeCat);
      });
    });
  }

  const homeBlogs = document.getElementById("homeBlogs");
  if (homeBlogs) {
    homeBlogs.innerHTML = D.blogs.slice(0, 3).map((b) => `
      <article class="blog-card">
        <div class="blog-media"><img src="${b.img}" alt="${esc(b.title)}" loading="lazy" /></div>
        <div class="blog-body">
          <div class="blog-meta"><span>${esc(b.category)}</span><span>·</span><span>${esc(b.readTime)}</span></div>
          <h3>${esc(b.title)}</h3>
          <p>${esc(b.excerpt)}</p>
          <button class="text-link" type="button" data-open-blog="${b.id}">Read the guide</button>
        </div>
      </article>
    `).join("");
  }

  // Collections page hydration
  const allCols = document.getElementById("allCollectionsGrid");
  if (allCols) {
    const renderAllCols = (occ = "all") => {
      const list = occ === "all" ? D.collections : D.collections.filter((c) => c.occasions.includes(occ));
      allCols.innerHTML = list.map((c) => `
        <a href="#products" class="bento-card span-4" data-jump-cat="${c.id}">
          <img src="${c.img}" alt="${esc(c.name)}" loading="lazy" />
          <div class="bento-body">
            <h3>${esc(c.name)}</h3>
            <span>${esc(c.count)}</span>
            <span class="bento-slug">${esc(c.slug)}</span>
          </div>
        </a>
      `).join("");
    };
    renderAllCols();
    document.querySelectorAll("[data-occ]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-occ]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderAllCols(btn.dataset.occ);
      });
    });
  }

  const catalogGrid = document.getElementById("catalogProducts");
  if (catalogGrid) {
    const params = new URLSearchParams(location.search);
    let curCat = params.get("cat") || "all";
    if (!["all", "letters", "magazines", "hampers", "resin", "him"].includes(curCat)) curCat = "all";
    let curSort = "featured";

    const renderCatalog = () => {
      let list = curCat === "all" ? [...D.products] : D.products.filter((p) => p.cat === curCat);
      if (curSort === "low") list.sort((a, b) => a.price - b.price);
      if (curSort === "high") list.sort((a, b) => b.price - a.price);
      catalogGrid.innerHTML = list.map(productCardHTML).join("");
      const countEl = document.getElementById("catalogCount");
      if (countEl) countEl.textContent = `Showing ${list.length} gift${list.length === 1 ? "" : "s"}`;
    };
    document.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.cat === curCat);
      btn.addEventListener("click", () => {
        curCat = btn.dataset.cat;
        document.querySelectorAll("[data-cat]").forEach((b) => b.classList.toggle("active", b.dataset.cat === curCat));
        renderCatalog();
      });
    });
    document.getElementById("sortSelect")?.addEventListener("change", (e) => {
      curSort = e.target.value;
      renderCatalog();
    });
    renderCatalog();
  }

  // Resin page hydration
  const resinProds = document.getElementById("resinProducts");
  if (resinProds) {
    resinProds.innerHTML = D.products.filter((p) => p.cat === "resin" || p.id === "endless-affection" || p.id === "sunshine-gift-set").map(productCardHTML).join("");
  }

  // Blogs page hydration
  const blogLead = document.getElementById("blogLead");
  const blogList = document.getElementById("blogList");
  if (blogLead && blogList) {
    const featured = D.blogs.find((b) => b.featured) || D.blogs[0];
    blogLead.innerHTML = `
      <article class="blog-lead-card">
        <div class="blog-lead-media"><img src="${featured.img}" alt="${esc(featured.title)}" /></div>
        <div class="blog-lead-body">
          <div class="blog-meta"><span>${esc(featured.category)}</span><span>·</span><span>${esc(featured.date)}</span><span>·</span><span>${esc(featured.readTime)}</span></div>
          <h2>${esc(featured.title)}</h2>
          <p style="font-size:16px;color:var(--ink-soft);margin:0 0 22px;">${esc(featured.excerpt)}</p>
          <div><button class="btn btn-maroon" type="button" data-open-blog="${featured.id}">Read full guide</button></div>
        </div>
      </article>
    `;
    const renderBlogs = (cat = "all") => {
      const list = cat === "all" ? D.blogs.filter((b) => b.id !== featured.id) : D.blogs.filter((b) => b.category === cat);
      blogList.innerHTML = list.map((b) => `
        <article class="blog-card">
          <div class="blog-media"><img src="${b.img}" alt="${esc(b.title)}" loading="lazy" /></div>
          <div class="blog-body">
            <div class="blog-meta"><span>${esc(b.category)}</span><span>·</span><span>${esc(b.date)}</span><span>·</span><span>${esc(b.readTime)}</span></div>
            <h3>${esc(b.title)}</h3>
            <p>${esc(b.excerpt)}</p>
            <button class="text-link" type="button" data-open-blog="${b.id}">Read full guide</button>
          </div>
        </article>
      `).join("");
    };
    renderBlogs();
    document.querySelectorAll("[data-blog-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-blog-cat]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderBlogs(btn.dataset.blogCat);
      });
    });
  }

  // Forms
  document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    toast("Subscribed for early drop alerts. (Demo)");
  });
  document.getElementById("contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    toast("Message noted. In live Shopify this notifies WhatsApp and email.");
  });

  // Scroll progress bar + header shadow
  const prog = document.getElementById("scrollProgress");
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog && h > 0) prog.style.width = `${(window.scrollY / h) * 100}%`;
    header?.classList.toggle("scrolled", window.scrollY > 18);
  }, { passive: true });

  // Subtle single-pass reveal observer (never leaves content stuck invisible)
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.remove("prep");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight) {
        el.classList.add("prep");
        io.observe(el);
      }
    });
  }

  updateBagBadge();
})();
