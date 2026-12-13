(() => {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const CATEGORIES = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

  const money = new Intl.NumberFormat(STORE.locale, {
    style: "currency", currency: STORE.currency, maximumFractionDigits: 0,
  });

  const MAX_QTY = 10;
  const isKnownId = (id) => typeof id === "string" && Object.prototype.hasOwnProperty.call(byId, id);

  const state = {
    category: "All",
    brand: "All",
    query: "",
    sort: "featured",
    bag: loadBag(),                   // { productId: qty }
    wishlist: loadWishlist(),
    open: null,                       // product shown in the modal
    drawer: null,                     // "bag" | "wishlist"
  };

  function load(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }
  // Storage can be edited by anyone with the browser's dev tools, so only keep
  // known product ids and sane whole-number quantities. Prices always come from
  // the catalogue, never from storage.
  function loadBag() {
    const raw = load("vs-bag");
    const bag = {};
    if (raw && typeof raw === "object" && !Array.isArray(raw)) {
      for (const [id, qty] of Object.entries(raw)) {
        if (isKnownId(id) && Number.isInteger(qty) && qty > 0) bag[id] = Math.min(qty, MAX_QTY);
      }
    }
    return bag;
  }
  function loadWishlist() {
    const raw = load("vs-wish");
    return new Set(Array.isArray(raw) ? raw.filter(isKnownId) : []);
  }
  function save() {
    // Drop anything no longer in the catalogue.
    for (const id of Object.keys(state.bag)) if (!isKnownId(id)) delete state.bag[id];
    try {
      localStorage.setItem("vs-bag", JSON.stringify(state.bag));
      localStorage.setItem("vs-wish", JSON.stringify([...state.wishlist].filter(isKnownId)));
    } catch { /* storage full or blocked: keep working without saving */ }
  }

  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Product illustrations (used when a product has no photo) ---------- */

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const c = (v) => Math.max(0, Math.min(255, v + amt));
    return "#" + [c(n >> 16), c((n >> 8) & 255), c(n & 255)].map((v) => v.toString(16).padStart(2, "0")).join("");
  }

  const SHAPES = {
    Bags: (c, d) => `
      <path d="M140 150 q0-60 60-60 q60 0 60 60" fill="none" stroke="${d}" stroke-width="10" stroke-linecap="round"/>
      <path d="M95 150 h210 l18 170 a12 12 0 0 1 -12 13 h-222 a12 12 0 0 1 -12 -13z" fill="${c}"/>
      <path d="M95 150 h210 l4 36 h-218z" fill="${d}" opacity=".35"/>
      <rect x="185" y="196" width="30" height="20" rx="3" fill="#d9bf86"/>`,
    Watches: (c, d) => `
      <rect x="168" y="60" width="64" height="300" rx="16" fill="${d}"/>
      <circle cx="200" cy="210" r="78" fill="${c}"/>
      <circle cx="200" cy="210" r="62" fill="#fbf7ef"/>
      <circle cx="200" cy="210" r="62" fill="none" stroke="${d}" stroke-width="2" opacity=".4"/>
      <path d="M200 210 V166 M200 210 L232 226" stroke="#1d1a17" stroke-width="5" stroke-linecap="round"/>
      <circle cx="200" cy="210" r="5" fill="#1d1a17"/>
      <rect x="276" y="200" width="14" height="20" rx="3" fill="${c}"/>`,
    Fragrance: (c, d) => `
      <rect x="178" y="78" width="44" height="50" rx="6" fill="#2a2622"/>
      <rect x="190" y="124" width="20" height="18" fill="#cdb78b"/>
      <rect x="120" y="140" width="160" height="200" rx="18" fill="${c}" opacity=".88"/>
      <rect x="132" y="152" width="40" height="176" rx="12" fill="#fff" opacity=".18"/>
      <rect x="150" y="225" width="100" height="40" rx="2" fill="#fbf7ef" opacity=".85"/>`,
    Eyewear: (c, d) => `
      <path d="M70 190 h260" stroke="${d}" stroke-width="8"/>
      <rect x="80" y="176" width="105" height="80" rx="30" fill="${c}"/>
      <rect x="215" y="176" width="105" height="80" rx="30" fill="${c}"/>
      <path d="M185 200 q15 -14 30 0" fill="none" stroke="${c}" stroke-width="9"/>
      <path d="M96 196 l30 0" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/>
      <path d="M231 196 l30 0" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/>`,
    Accessories: (c, d) => `
      <rect x="70" y="180" width="260" height="56" rx="6" fill="${c}"/>
      <rect x="70" y="180" width="260" height="8" fill="${d}" opacity=".4"/>
      <rect x="170" y="166" width="72" height="84" rx="10" fill="none" stroke="#d9bf86" stroke-width="10"/>
      <circle cx="280" cy="208" r="5" fill="${d}"/><circle cx="305" cy="208" r="5" fill="${d}"/>`,
    Drinkware: (c, d) => `
      <rect x="224" y="40" width="10" height="80" rx="4" fill="${d}" transform="rotate(10 229 80)"/>
      <rect x="128" y="96" width="144" height="34" rx="10" fill="${shade(c, -25)}"/>
      <path d="M134 130 h132 l-14 230 a10 10 0 0 1 -10 9 h-84 a10 10 0 0 1 -10 -9z" fill="${c}"/>
      <path d="M262 160 h18 a26 26 0 0 1 26 26 v70 a26 26 0 0 1 -26 26 h-26" fill="none" stroke="${d}" stroke-width="14"/>
      <rect x="146" y="150" width="18" height="180" rx="9" fill="#fff" opacity=".2"/>`,
    Shoes: (c, d) => `
      <path d="M60 300 v-50 q0-18 18-20 l90-10 q30 0 50 25 l40 20 q60 10 80 20 q20 10 20 30 v5z" fill="${c}" stroke="${shade(c, -40)}" stroke-width="3"/>
      <rect x="56" y="300" width="306" height="22" rx="8" fill="#fff" stroke="${shade(c, -40)}" stroke-width="3"/>
      <rect x="170" y="240" width="60" height="9" fill="#2f7a4d"/><rect x="170" y="249" width="60" height="9" fill="#a3312b"/><rect x="170" y="258" width="60" height="9" fill="#2f7a4d"/>`,
  };

  function illustration(p) {
    const c = /^#[0-9a-fA-F]{6}$/.test(p.color) ? p.color : "#c9a27e";
    const d = shade(c, -45);
    const draw = SHAPES[p.category] || SHAPES.Accessories;
    return `<svg viewBox="0 0 400 500" role="img" aria-label="${escapeHtml(p.brand + " " + p.name)}">
      <defs><radialGradient id="g-${p.id}" cx="50%" cy="40%" r="75%">
        <stop offset="0" stop-color="${shade(c, 95)}"/><stop offset="1" stop-color="${shade(c, 55)}"/>
      </radialGradient></defs>
      <rect width="400" height="500" fill="url(#g-${p.id})"/>
      <ellipse cx="200" cy="372" rx="130" ry="12" fill="#000" opacity=".08"/>
      <g transform="translate(0 20)">${draw(c, d)}</g>
      <text x="200" y="455" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="22" letter-spacing="6" fill="${shade(c, -70)}" opacity=".7">${escapeHtml(p.brand.toUpperCase())}</text>
    </svg>`;
  }

  const safeImage = (url) => typeof url === "string" && /^(https:\/\/|images\/)/.test(url) ? url : "";
  function media(p) {
    return safeImage(p.image)
      ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.brand + " " + p.name)}" loading="lazy" />`
      : illustration(p);
  }

  function priceHtml(p) {
    return p.was && p.was > p.price
      ? `<span class="now-sale">${money.format(p.price)}</span><s>${money.format(p.was)}</s>`
      : money.format(p.price);
  }

  const heart = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.2C1.1 8.4 3.3 5 6.8 5c2 0 3.4 1.1 4.2 2.3h2C13.8 6.1 15.2 5 17.2 5c3.5 0 5.7 3.4 4.3 6.8C19.5 16.4 12 21 12 21z"/></svg>`;

  /* ---------- Rendering ---------- */

  function filtered() {
    const q = state.query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) =>
      (state.category === "All" || p.category === state.category) &&
      (state.brand === "All" || p.brand === state.brand) &&
      (!q || `${p.brand} ${p.name} ${p.category}`.toLowerCase().includes(q))
    );
    const sorters = {
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      name: (a, b) => a.name.localeCompare(b.name),
    };
    if (sorters[state.sort]) list = [...list].sort(sorters[state.sort]);
    return list;
  }

  function renderNav() {
    $("#categoryNav").innerHTML = CATEGORIES.map((c) =>
      `<button data-category="${c}" class="${c === state.category ? "active" : ""}">${c === "All" ? "Shop all" : c}</button>`).join("");
    $("#brandStrip").innerHTML = BRANDS.map((b) =>
      `<button data-brand="${escapeHtml(b.name)}" class="${b.name === state.brand ? "active" : ""}">${escapeHtml(b.name)}</button>`).join("");
    $("#brandSelect").innerHTML = `<option value="All">All brands</option>` +
      BRANDS.map((b) => `<option ${b.name === state.brand ? "selected" : ""}>${escapeHtml(b.name)}</option>`).join("");
  }

  function renderGrid() {
    const list = filtered();
    const titleParts = [state.brand !== "All" ? state.brand : "", state.category !== "All" ? state.category : ""].filter(Boolean);
    $("#resultsTitle").textContent = titleParts.length ? titleParts.join(" · ") : "All products";
    $("#resultsCount").textContent = `${list.length} ${list.length === 1 ? "piece" : "pieces"}`;
    $("#emptyState").hidden = list.length > 0;

    $("#productGrid").innerHTML = list.map((p) => {
      const onSale = p.was && p.was > p.price;
      const badge = onSale ? `<span class="badge sale">Sale</span>` : p.badge ? `<span class="badge">${escapeHtml(p.badge)}</span>` : "";
      const wished = state.wishlist.has(p.id);
      return `<article class="card" data-id="${p.id}" tabindex="0" aria-label="${escapeHtml(p.brand + " " + p.name)}">
        <div class="card-media">
          ${media(p)}${badge}
          <button class="wish-toggle ${wished ? "on" : ""}" data-wish="${p.id}" aria-label="${wished ? "Remove from" : "Add to"} wishlist" aria-pressed="${wished}">${heart}</button>
          <button class="quick-add" data-add="${p.id}">Add to bag</button>
        </div>
        <div class="card-body">
          <p class="brand-label">${escapeHtml(p.brand)}</p>
          <h3 class="card-name">${escapeHtml(p.name)}</h3>
          <p class="price">${priceHtml(p)}</p>
        </div>
      </article>`;
    }).join("");
  }

  function renderCounts() {
    const bagQty = Object.values(state.bag).reduce((a, b) => a + b, 0);
    const setCount = (el, n) => { el.textContent = n; n ? el.removeAttribute("data-zero") : el.setAttribute("data-zero", ""); };
    setCount($("#bagCount"), bagQty);
    setCount($("#wishlistCount"), state.wishlist.size);
  }

  const WA_NUMBER = String(STORE.whatsapp || "").replace(/\D/g, "");
  const IG_HANDLE = String(STORE.instagram || "").replace(/[^A-Za-z0-9._]/g, "");
  function whatsappLink(text) {
    return WA_NUMBER ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}` : "";
  }

  function openProduct(id) {
    const p = byId[id];
    if (!p) return;
    state.open = p;
    $("#modalMedia").innerHTML = media(p);
    $("#modalBrand").textContent = p.brand;
    $("#modalTitle").textContent = p.name;
    $("#modalPrice").innerHTML = priceHtml(p);
    $("#modalDesc").textContent = p.description || "";
    const origin = BRANDS.find((b) => b.name === p.brand)?.origin;
    $("#modalMeta").textContent = [p.category, origin ? `Maison: ${origin}` : "", "Authenticity guaranteed"].filter(Boolean).join(" · ");
    updateModalWish();
    const wa = whatsappLink(`Hi ${STORE.name}, I'm interested in the ${p.brand} ${p.name} (${money.format(p.price)}). Is it available?`);
    $("#modalWhatsapp").hidden = !wa;
    if (wa) $("#modalWhatsapp").href = wa;
    $("#productModal").hidden = false;
    document.body.style.overflow = "hidden";
    $("#productModal .close-btn").focus();
  }

  function updateModalWish() {
    if (!state.open) return;
    const on = state.wishlist.has(state.open.id);
    const btn = $("#modalWish");
    btn.textContent = on ? "♥ In wishlist" : "♡ Wishlist";
    btn.classList.toggle("on", on);
  }

  function closeModal() {
    $("#productModal").hidden = true;
    state.open = null;
    if (!state.drawer) document.body.style.overflow = "";
  }

  function openDrawer(kind) {
    state.drawer = kind;
    renderDrawer();
    $("#drawer").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    $("#drawer").hidden = true;
    state.drawer = null;
    if (!state.open) document.body.style.overflow = "";
  }

  function renderDrawer() {
    const body = $("#drawerBody"), foot = $("#drawerFoot");
    if (state.drawer === "wishlist") {
      $("#drawerTitle").textContent = "Wishlist";
      const items = [...state.wishlist].map((id) => byId[id]).filter(Boolean);
      body.innerHTML = items.length ? items.map((p) => `
        <div class="line-item">
          <div class="line-thumb" data-view="${p.id}">${media(p)}</div>
          <div><p class="brand-label">${escapeHtml(p.brand)}</p><p class="line-name">${escapeHtml(p.name)}</p><p class="price">${priceHtml(p)}</p></div>
          <div class="line-right"><button class="btn btn-dark btn-small" data-add="${p.id}">Add</button>
            <button class="remove" data-wish="${p.id}">Remove</button></div>
        </div>`).join("") : `<p class="drawer-empty">Your wishlist is empty.<br />Tap ♡ on any piece to save it here.</p>`;
      foot.innerHTML = "";
      return;
    }

    $("#drawerTitle").textContent = "Your bag";
    const lines = Object.entries(state.bag).map(([id, qty]) => ({ p: byId[id], qty })).filter((l) => l.p);
    if (!lines.length) {
      body.innerHTML = `<p class="drawer-empty">Your bag is empty.</p>`;
      foot.innerHTML = "";
      return;
    }
    body.innerHTML = lines.map(({ p, qty }) => `
      <div class="line-item">
        <div class="line-thumb" data-view="${p.id}">${media(p)}</div>
        <div><p class="brand-label">${escapeHtml(p.brand)}</p><p class="line-name">${escapeHtml(p.name)}</p>
          <div class="qty"><button data-dec="${p.id}" aria-label="Decrease">−</button><span>${qty}</span><button data-inc="${p.id}" aria-label="Increase">+</button></div></div>
        <div class="line-right">${money.format(p.price * qty)}<button class="remove" data-remove="${p.id}">Remove</button></div>
      </div>`).join("");
    const total = lines.reduce((s, { p, qty }) => s + p.price * qty, 0);
    const summary = lines.map(({ p, qty }) => `• ${qty} × ${p.brand} ${p.name} — ${money.format(p.price * qty)}`).join("\n");
    const wa = whatsappLink(`Hi ${STORE.name}, I'd like to order:\n${summary}\nTotal: ${money.format(total)}`);
    const mail = `mailto:${encodeURIComponent(STORE.email)}?subject=${encodeURIComponent("Order enquiry")}&body=${encodeURIComponent(`I'd like to order:\n${summary}\nTotal: ${money.format(total)}`)}`;
    foot.innerHTML = `
      <div class="subtotal"><span>Subtotal</span><span>${money.format(total)}</span></div>
      <p class="note">Complimentary shipping. Taxes calculated at checkout.</p>
      ${wa ? `<a class="btn btn-whatsapp btn-stack" href="${escapeHtml(wa)}" target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>` : ""}
      <a class="btn btn-dark" href="${escapeHtml(mail)}">Request order by email</a>`;
  }

  /* ---------- Actions ---------- */

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function addToBag(id) {
    if (!isKnownId(id)) return;
    if ((state.bag[id] || 0) >= MAX_QTY) return toast(`Maximum ${MAX_QTY} per item. Message us for larger orders.`);
    state.bag[id] = (state.bag[id] || 0) + 1;
    save(); renderCounts();
    if (state.drawer) renderDrawer();
    toast(`Added ${byId[id].name} to your bag`);
  }

  function setQty(id, qty) {
    if (!isKnownId(id)) return;
    if (!(qty > 0)) delete state.bag[id]; else state.bag[id] = Math.min(qty, MAX_QTY);
    save(); renderCounts(); renderDrawer();
  }

  function toggleWish(id) {
    if (!isKnownId(id)) return;
    const on = !state.wishlist.has(id);
    on ? state.wishlist.add(id) : state.wishlist.delete(id);
    save(); renderCounts(); renderGrid(); updateModalWish();
    if (state.drawer === "wishlist") renderDrawer();
    toast(on ? "Saved to wishlist" : "Removed from wishlist");
  }

  function setFilter(patch) {
    Object.assign(state, patch);
    renderNav(); renderGrid();
  }

  /* ---------- Events ---------- */

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, [data-view], .card");
    if (!t) return;
    const d = t.dataset;
    if (d.category) return setFilter({ category: d.category });
    if (d.brand) {
      setFilter({ brand: state.brand === d.brand ? "All" : d.brand });
      return $("#shop").scrollIntoView({ behavior: "smooth" });
    }
    if (d.wish) return toggleWish(d.wish);
    if (d.add) return addToBag(d.add);
    if (d.inc) return setQty(d.inc, state.bag[d.inc] + 1);
    if (d.dec) return setQty(d.dec, state.bag[d.dec] - 1);
    if (d.remove) return setQty(d.remove, 0);
    if (d.view) { closeDrawer(); return openProduct(d.view); }
    if (t.classList.contains("card")) return openProduct(d.id);
  });

  document.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeModal));
  document.querySelectorAll("[data-close-drawer]").forEach((el) => el.addEventListener("click", closeDrawer));
  $("#modalAdd").addEventListener("click", () => state.open && addToBag(state.open.id));
  $("#modalWish").addEventListener("click", () => state.open && toggleWish(state.open.id));
  $("#bagBtn").addEventListener("click", () => openDrawer("bag"));
  $("#wishlistBtn").addEventListener("click", () => openDrawer("wishlist"));
  $("#searchInput").addEventListener("input", (e) => setFilter({ query: e.target.value }));
  $("#brandSelect").addEventListener("change", (e) => setFilter({ brand: e.target.value }));
  $("#sortSelect").addEventListener("change", (e) => setFilter({ sort: e.target.value }));
  $("#clearFilters").addEventListener("click", () => {
    $("#searchInput").value = "";
    setFilter({ category: "All", brand: "All", query: "" });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (state.open) closeModal(); else if (state.drawer) closeDrawer(); }
    if (e.key === "Enter" && e.target.classList?.contains("card")) openProduct(e.target.dataset.id);
  });

  /* ---------- Init ---------- */

  $("#heroTagline").textContent = STORE.tagline;
  $("#year").textContent = new Date().getFullYear();
  const contact = [`<a href="mailto:${escapeHtml(STORE.email)}">${escapeHtml(STORE.email)}</a>`];
  if (WA_NUMBER) contact.push(`<a href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener noreferrer">WhatsApp</a>`);
  if (IG_HANDLE) contact.push(`<a href="https://instagram.com/${IG_HANDLE}" target="_blank" rel="noopener noreferrer">Instagram</a>`);
  $("#footerContact").innerHTML = contact.join(" · ");

  renderNav();
  renderGrid();
  renderCounts();
})();
