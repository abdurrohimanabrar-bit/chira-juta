/* =========================================================
   CHIRA JUTA — Interactive Storefront Logic
   ========================================================= */

const PRODUCTS = [
  {
    id: "cj-101",
    name: "FATAK Pro High-Top Street",
    brand: "FATAK",
    category: "Sneakers",
    gender: "Men",
    price: 3490,
    oldPrice: 4190,
    rating: 4.9,
    badge: "BESTSELLER",
    onSale: true,
    color: "Crimson / Jet Black",
    upperHex: "#D9232E",
    trimHex: "#141414",
    soleHex: "#FFFFFF",
    sizes: [39, 40, 41, 42, 43, 44],
    desc: "High-ankle street sneaker engineered with water-repellent ripstop panels, signature CHIRA slash stitching, and high-grip gum-rubber outsole."
  },
  {
    id: "cj-102",
    name: "Gulshan Full-Grain Derby",
    brand: "CHIRA LUXE",
    category: "Formal",
    gender: "Men",
    price: 5890,
    oldPrice: null,
    rating: 4.9,
    badge: "NEW",
    onSale: false,
    color: "Espresso Tan",
    upperHex: "#7A3E22",
    trimHex: "#4A2311",
    soleHex: "#1E1410",
    sizes: [40, 41, 42, 43, 44, 45],
    desc: "Hand-burnished Bangladeshi crust leather derby with memory-foam footbed and Blake-stitched welt built for executive comfort."
  },
  {
    id: "cj-103",
    name: "TALI Campus Canvas Low",
    brand: "TALI",
    category: "Sneakers",
    gender: "Men",
    price: 1690,
    oldPrice: 1990,
    rating: 4.7,
    badge: "-15%",
    onSale: true,
    color: "Chalk White / Black",
    upperHex: "#F1F1F1",
    trimHex: "#111111",
    soleHex: "#D9232E",
    sizes: [38, 39, 40, 41, 42, 43],
    desc: "14oz heavy-weave cotton canvas everyday low-top with reinforced toe cap and dual-density cushioned insole."
  },
  {
    id: "cj-104",
    name: "DOUR Nitro Pulse Runner",
    brand: "DOUR",
    category: "Sneakers",
    gender: "Men",
    price: 2890,
    oldPrice: null,
    rating: 4.8,
    badge: "NEW",
    onSale: false,
    color: "Teal / Carbon",
    upperHex: "#008B8B",
    trimHex: "#182026",
    soleHex: "#FFFFFF",
    sizes: [39, 40, 41, 42, 43, 44],
    desc: "Breathable engineered mesh runner with nitrogen-infused EVA midsole for morning runs at Hatirjheel or all-day commute."
  },
  {
    id: "cj-105",
    name: "Banani Block-Heel Slingback",
    brand: "CHIRA LUXE",
    category: "Formal",
    gender: "Women",
    price: 2790,
    oldPrice: 3290,
    rating: 4.8,
    badge: "SALE",
    onSale: true,
    color: "Burgundy Wine",
    upperHex: "#8C1D35",
    trimHex: "#2B0911",
    soleHex: "#1C1C1C",
    sizes: [36, 37, 38, 39, 40],
    desc: "Sculpted 2-inch block heel in supple nappa leather with padded arch support for effortless office-to-dinner wear."
  },
  {
    id: "cj-106",
    name: "TALI Aura Platform Sneaker",
    brand: "TALI",
    category: "Sneakers",
    gender: "Women",
    price: 2390,
    oldPrice: null,
    rating: 4.8,
    badge: "TRENDING",
    onSale: false,
    color: "Blush Rose / White",
    upperHex: "#E8A5B0",
    trimHex: "#FFFFFF",
    soleHex: "#F7F7F7",
    sizes: [36, 37, 38, 39, 40, 41],
    desc: "Featherlight platform court sneaker pairing soft pastel suede overlays with a cloud-soft OrthoLite-feel footbed."
  },
  {
    id: "cj-107",
    name: "Monsoon Hydro-Grip Sandal",
    brand: "TALI",
    category: "Sandals",
    gender: "Men",
    price: 1490,
    oldPrice: 1790,
    rating: 4.6,
    badge: "-17%",
    onSale: true,
    color: "Charcoal / Red",
    upperHex: "#2E2E2E",
    trimHex: "#D9232E",
    soleHex: "#111111",
    sizes: [39, 40, 41, 42, 43, 44],
    desc: "Quick-dry webbing straps with anti-skid drainage grooves designed specifically for Dhaka's monsoon showers."
  },
  {
    id: "cj-108",
    name: "Baridhara Tassel Loafer",
    brand: "CHIRA LUXE",
    category: "Formal",
    gender: "Men",
    price: 6490,
    oldPrice: null,
    rating: 5.0,
    badge: "LUXE",
    onSale: false,
    color: "Obsidian Black",
    upperHex: "#161616",
    trimHex: "#383838",
    soleHex: "#0D0D0D",
    sizes: [40, 41, 42, 43, 44],
    desc: "Hand-lasted calfskin tassel loafer with breathable sheepskin lining and slip-resistant rubber forepart insert."
  },
  {
    id: "cj-109",
    name: "DOUR Breeze Knit Slip-On",
    brand: "DOUR",
    category: "Sandals",
    gender: "Women",
    price: 1890,
    oldPrice: null,
    rating: 4.7,
    badge: "NEW",
    onSale: false,
    color: "Olive Sage",
    upperHex: "#556B2F",
    trimHex: "#2F3E18",
    soleHex: "#F4F4F4",
    sizes: [36, 37, 38, 39, 40],
    desc: "3D-knit ventilated walking mule that slips on in one second and cushions every step."
  },
  {
    id: "cj-110",
    name: "Chhoto Tiger Velcro Runner",
    brand: "DOUR",
    category: "Kids",
    gender: "Kids",
    price: 1590,
    oldPrice: 1890,
    rating: 4.9,
    badge: "KIDS HIT",
    onSale: true,
    color: "Royal Blue / Volt",
    upperHex: "#1D4ED8",
    trimHex: "#FACC15",
    soleHex: "#FFFFFF",
    sizes: [28, 30, 32, 34, 35],
    desc: "Easy-fasten dual Velcro straps with scuff-proof bumper toe for active school days and playground sprints."
  },
  {
    id: "cj-111",
    name: "FATAK Volt Court Mid",
    brand: "FATAK",
    category: "Sneakers",
    gender: "Women",
    price: 3190,
    oldPrice: 3690,
    rating: 4.8,
    badge: "SALE",
    onSale: true,
    color: "Off-White / Crimson",
    upperHex: "#ECEBE6",
    trimHex: "#D9232E",
    soleHex: "#181818",
    sizes: [36, 37, 38, 39, 40, 41],
    desc: "Retro 90s basketball mid-cut reimagined with tumbled synthetic leather and signature red slash heel tab."
  },
  {
    id: "cj-112",
    name: "Cox's Recovery Cloud Slide",
    brand: "TALI",
    category: "Sandals",
    gender: "Kids",
    price: 1290,
    oldPrice: null,
    rating: 4.7,
    badge: "VALUE",
    onSale: false,
    color: "Sunset Coral",
    upperHex: "#EA580C",
    trimHex: "#111111",
    soleHex: "#EA580C",
    sizes: [30, 32, 34, 36, 38, 40, 42],
    desc: "40mm ultra-plush molded EVA recovery slide for post-match relaxation, beach trips, and home comfort."
  }
];

const STORES = [
  { name: "CHIRA JUTA Flagship — Banani", address: "House 42, Road 11, Block F, Banani, Dhaka 1213", hours: "10:00 AM – 10:00 PM (Daily)", phone: "01700-112233" },
  { name: "CHIRA JUTA Experience Store — Dhanmondi", address: "Plot 74, Satmasjid Road, Dhanmondi, Dhaka 1209", hours: "10:00 AM – 10:00 PM (Daily)", phone: "01700-112234" },
  { name: "CHIRA JUTA Hub — Uttara", address: "House 19, Gareeb-e-Nawaz Ave, Sector 11, Uttara, Dhaka", hours: "10:00 AM – 9:30 PM (Daily)", phone: "01700-112235" },
  { name: "CHIRA JUTA Outlet — Mirpur 10", address: "Begum Rokeya Sarani, Mirpur 10 Circle, Dhaka 1216", hours: "10:00 AM – 9:30 PM (Daily)", phone: "01700-112236" },
  { name: "CHIRA JUTA Port City Flagship — Chattogram", address: "OR Nizam Road, GEC Circle, Chattogram 4000", hours: "10:00 AM – 10:00 PM (Daily)", phone: "01700-112237" }
];

// STATE
let state = {
  filterType: "category",
  filterValue: "All",
  searchQuery: "",
  sortBy: "featured",
  cart: JSON.parse(localStorage.getItem("cj_cart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("cj_wishlist") || "[]"),
  promoApplied: false,
  orders: JSON.parse(localStorage.getItem("cj_orders") || JSON.stringify({
    "CJ-2026-884": {
      id: "CJ-2026-884",
      customer: "Demo Customer (Banani, Dhaka)",
      status: "Out for Delivery via Pathao Courier",
      eta: "Today by 7:30 PM",
      total: "৳3,490"
    }
  }))
};

// SVG SHOE GENERATOR
function renderShoeSVG(p) {
  return `
    <svg viewBox="0 0 260 150" width="220" height="128" aria-label="${p.name}">
      <ellipse cx="132" cy="132" rx="96" ry="9" fill="rgba(0,0,0,0.08)"/>
      <path d="M36 105 C48 68, 92 52, 130 60 L156 36 L216 58 C228 65, 232 84, 224 105 Z" fill="${p.upperHex}"/>
      <path d="M74 105 C90 76, 126 68, 162 76 L205 68 L220 105 Z" fill="${p.trimHex}" opacity="0.9"/>
      <path d="M114 62 L130 94 L108 100" stroke="#D9232E" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <rect x="33" y="104" width="194" height="15" rx="6" fill="${p.soleHex}" stroke="#D4D4D4" stroke-width="1"/>
    </svg>
  `;
}

function formatBDT(amount) {
  return "৳" + amount.toLocaleString("en-US");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function saveStorage() {
  localStorage.setItem("cj_cart", JSON.stringify(state.cart));
  localStorage.setItem("cj_wishlist", JSON.stringify(state.wishlist));
  localStorage.setItem("cj_orders", JSON.stringify(state.orders));
}

// FILTER & RENDER CATALOG
function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (state.filterValue !== "All") {
    if (state.filterType === "brand") {
      list = list.filter(p => p.brand === state.filterValue);
    } else if (state.filterType === "category") {
      if (state.filterValue === "Sale") {
        list = list.filter(p => p.onSale);
      } else if (["Men", "Women", "Kids"].includes(state.filterValue)) {
        list = list.filter(p => p.gender === state.filterValue);
      } else {
        list = list.filter(p => p.category === state.filterValue);
      }
    }
  }

  if (state.searchQuery.trim() !== "") {
    const q = state.searchQuery.trim().toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.gender.toLowerCase().includes(q)
    );
  }

  if (state.sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
  if (state.sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
  if (state.sortBy === "rating") list.sort((a, b) => b.rating - a.rating);

  return list;
}

function renderCatalog() {
  const grid = document.getElementById("productGrid");
  const label = document.getElementById("activeFilterLabel");
  const items = getFilteredProducts();

  label.textContent = `SHOWING: ${state.filterValue.toUpperCase()} (${items.length} STYLES)`;

  if (items.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:42px 16px;">
      <h3>No footwear matched "${state.searchQuery || state.filterValue}"</h3>
      <p style="color:#666;">Try clearing your search or switching back to All Footwear.</p>
    </div>`;
    return;
  }

  grid.innerHTML = items.map(p => {
    const isWished = state.wishlist.includes(p.id);
    return `
      <article class="product-card">
        <div class="product-media">
          <div class="product-badges">
            ${p.badge ? `<span class="p-badge ${p.onSale ? 'sale' : 'new'}">${p.badge}</span>` : ""}
          </div>
          <button type="button" class="wish-icon-btn ${isWished ? 'active' : ''}" data-wish-id="${p.id}" aria-label="Toggle Wishlist">
            ${isWished ? "♥" : "♡"}
          </button>
          ${renderShoeSVG(p)}
        </div>
        <div class="product-info">
          <div class="p-brand-row">
            <span>${p.brand} &bull; ${p.gender}</span>
            <span>★ ${p.rating}</span>
          </div>
          <h3 class="p-title">${p.name}</h3>
          <div class="p-price-row">
            <span class="p-price">${formatBDT(p.price)}</span>
            ${p.oldPrice ? `<span class="p-old-price">${formatBDT(p.oldPrice)}</span>` : ""}
          </div>
          <div class="p-card-actions">
            <button type="button" class="btn-card-outline" data-qv-id="${p.id}">Quick View</button>
            <button type="button" class="btn-card-solid" data-quick-add="${p.id}">+ Add to Bag</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function applyFilter(type, value, scrollToCatalog = false) {
  state.filterType = type;
  state.filterValue = value;

  document.querySelectorAll(".nav-link").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filterType === type && btn.dataset.filterValue === value);
  });
  document.querySelectorAll(".pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filterType === type && btn.dataset.filterValue === value);
  });

  renderCatalog();
  if (scrollToCatalog) {
    document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
  }
}

// QUICK VIEW MODAL
function openQuickView(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;

  let selectedSize = p.sizes[Math.floor(p.sizes.length / 2)];
  const modal = document.getElementById("quickViewModal");
  const container = document.getElementById("quickViewContent");

  container.innerHTML = `
    <div class="qv-visual">
      ${renderShoeSVG(p)}
      <p style="text-align:center; font-size:0.78rem; color:#666; margin:10px 0 0;">Colorway: <strong>${p.color}</strong></p>
    </div>
    <div>
      <span class="eyebrow">${p.brand} &bull; ${p.category}</span>
      <h2 style="margin-bottom:8px;">${p.name}</h2>
      <div class="p-price-row" style="margin-bottom:12px;">
        <span class="p-price" style="font-size:1.3rem;">${formatBDT(p.price)}</span>
        ${p.oldPrice ? `<span class="p-old-price">${formatBDT(p.oldPrice)}</span>` : ""}
      </div>
      <p style="font-size:0.88rem; color:#444; margin:0 0 14px;">${p.desc}</p>

      <div style="font-size:0.82rem; font-weight:800;">Select EU / BD Size:</div>
      <div class="size-grid" id="qvSizeGrid">
        ${p.sizes.map(s => `<button type="button" class="size-btn ${s === selectedSize ? 'selected' : ''}" data-size="${s}">${s}</button>`).join("")}
      </div>

      <details class="size-chart-details">
        <summary>EU / UK / Foot Length (CM) Size Chart</summary>
        <table class="size-table">
          <thead><tr><th>EU / BD</th><th>UK</th><th>Foot (cm)</th></tr></thead>
          <tbody>
            <tr><td>38</td><td>5</td><td>24.0 cm</td></tr>
            <tr><td>40</td><td>6.5</td><td>25.4 cm</td></tr>
            <tr><td>41</td><td>7.5</td><td>26.0 cm</td></tr>
            <tr><td>42</td><td>8</td><td>26.7 cm</td></tr>
            <tr><td>43</td><td>9</td><td>27.3 cm</td></tr>
            <tr><td>44</td><td>9.5</td><td>28.0 cm</td></tr>
          </tbody>
        </table>
      </details>

      <div style="display:flex; gap:10px;">
        <button type="button" class="btn btn-primary" style="flex:1;" id="qvAddBtn">Add to Bag — ${formatBDT(p.price)}</button>
        <button type="button" class="btn btn-card-outline" style="padding:0 16px;" id="qvWishBtn">♡ Save</button>
      </div>
    </div>
  `;

  container.querySelectorAll(".size-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedSize = Number(btn.dataset.size);
      container.querySelectorAll(".size-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });

  document.getElementById("qvAddBtn").addEventListener("click", () => {
    addToCart(p.id, selectedSize);
    modal.classList.remove("open");
  });

  document.getElementById("qvWishBtn").addEventListener("click", () => {
    toggleWishlist(p.id);
  });

  modal.classList.add("open");
}

// CART & WISHLIST
function addToCart(productId, size = null) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  const chosenSize = size || p.sizes[Math.floor(p.sizes.length / 2)];
  const existing = state.cart.find(item => item.id === productId && item.size === chosenSize);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, size: chosenSize, qty: 1 });
  }

  saveStorage();
  updateBadgesAndDrawers();
  showToast(`Added ${p.name} (Size ${chosenSize}) to bag`);
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast("Removed from wishlist");
  } else {
    state.wishlist.push(productId);
    showToast("Saved to wishlist");
  }
  saveStorage();
  renderCatalog();
  updateBadgesAndDrawers();
}

function getCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => {
    const p = PRODUCTS.find(x => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const zone = document.getElementById("deliveryZone")?.value || "dhaka";
  const baseShip = zone === "outside" ? 130 : 70;
  const shipping = subtotal === 0 ? 0 : (afterDiscount >= 2500 ? 0 : baseShip);
  const total = afterDiscount + shipping;

  return { subtotal, discount, afterDiscount, shipping, total };
}

function updateBadgesAndDrawers() {
  const totalItems = state.cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById("cartCount").textContent = totalItems;
  document.getElementById("drawerCartCount").textContent = totalItems;
  document.getElementById("wishlistCount").textContent = state.wishlist.length;
  document.getElementById("drawerWishlistCount").textContent = state.wishlist.length;

  // Render Wishlist
  const wishContainer = document.getElementById("wishlistItemsContainer");
  if (state.wishlist.length === 0) {
    wishContainer.innerHTML = `<p style="color:#666; text-align:center; padding:32px 0;">Your wishlist is empty. Tap ♡ on any shoe to save it.</p>`;
  } else {
    wishContainer.innerHTML = state.wishlist.map(id => {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) return "";
      return `
        <div class="bag-item">
          <div class="bag-thumb">${renderShoeSVG(p)}</div>
          <div class="bag-meta">
            <strong>${p.name}</strong>
            <div>${formatBDT(p.price)}</div>
            <div style="margin-top:6px; display:flex; gap:8px;">
              <button type="button" class="btn-card-solid" data-move-bag="${p.id}">Move to Bag</button>
              <button type="button" class="btn-card-outline" data-remove-wish="${p.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  // Render Cart
  const cartList = document.getElementById("cartItemsList");
  const summaryBox = document.getElementById("cartSummaryBox");
  const { subtotal, discount, afterDiscount, shipping, total } = getCartTotals();

  // Shipping bar
  const pct = Math.min(100, Math.round((afterDiscount / 2500) * 100));
  document.getElementById("shippingProgressFill").style.width = pct + "%";
  document.getElementById("shippingProgressText").innerHTML = afterDiscount >= 2500
    ? `You unlocked <strong>FREE Nationwide Delivery!</strong>`
    : `Add <strong>${formatBDT(2500 - afterDiscount)}</strong> more for <strong>FREE Nationwide Delivery!</strong>`;

  if (state.cart.length === 0) {
    cartList.innerHTML = `<p style="color:#666; text-align:center; padding:36px 0;">Your shopping bag is currently empty.</p>`;
    summaryBox.classList.add("hidden");
    document.getElementById("bdCheckoutForm").classList.add("hidden");
  } else {
    summaryBox.classList.remove("hidden");
    cartList.innerHTML = state.cart.map((item, idx) => {
      const p = PRODUCTS.find(x => x.id === item.id);
      if (!p) return "";
      return `
        <div class="bag-item">
          <div class="bag-thumb">${renderShoeSVG(p)}</div>
          <div class="bag-meta">
            <strong>${p.name}</strong>
            <div style="color:#666;">Size: EU ${item.size} &bull; ${formatBDT(p.price)}</div>
            <div class="bag-qty-row">
              <button type="button" class="qty-btn" data-qty-dec="${idx}">-</button>
              <strong>${item.qty}</strong>
              <button type="button" class="qty-btn" data-qty-inc="${idx}">+</button>
              <button type="button" class="back-to-bag-btn" style="margin-left:auto;" data-qty-del="${idx}">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    document.getElementById("summarySubtotal").textContent = formatBDT(subtotal);
    document.getElementById("summaryDiscount").textContent = "-" + formatBDT(discount);
    document.getElementById("summaryShipping").textContent = shipping === 0 ? "FREE" : formatBDT(shipping);
    document.getElementById("summaryTotal").textContent = formatBDT(total);
    document.getElementById("checkoutConfirmTotal").textContent = formatBDT(total);
  }
}

// HERO SLIDER
let currentSlide = 0;
function showSlide(idx) {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".dot");
  currentSlide = (idx + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
  dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
}

// INIT EVENT LISTENERS
document.addEventListener("DOMContentLoaded", () => {
  renderCatalog();
  updateBadgesAndDrawers();

  // Auto-advance hero
  setInterval(() => showSlide(currentSlide + 1), 6000);
  document.getElementById("heroPrev").addEventListener("click", () => showSlide(currentSlide - 1));
  document.getElementById("heroNext").addEventListener("click", () => showSlide(currentSlide + 1));
  document.querySelectorAll(".dot").forEach(dot => {
    dot.addEventListener("click", () => showSlide(Number(dot.dataset.slide)));
  });

  // Hero CTA filters
  document.querySelectorAll("[data-hero-filter]").forEach(btn => {
    btn.addEventListener("click", () => applyFilter("category", btn.dataset.heroFilter, true));
  });

  // Nav, Category strip, Sub-brands, Pills
  document.querySelectorAll("[data-filter-type]").forEach(btn => {
    btn.addEventListener("click", () => {
      const shouldScroll = !btn.closest(".catalog-toolbar");
      applyFilter(btn.dataset.filterType, btn.dataset.filterValue, shouldScroll);
      document.getElementById("mainNav").classList.remove("open");
    });
  });

  document.getElementById("resetAllFiltersBtn").addEventListener("click", () => {
    state.searchQuery = "";
    document.getElementById("searchInput").value = "";
    applyFilter("category", "All", true);
  });

  document.querySelectorAll("[data-footer-cat]").forEach(link => {
    link.addEventListener("click", () => applyFilter("category", link.dataset.footerCat, true));
  });

  // Search & Sort
  document.getElementById("searchInput").addEventListener("input", e => {
    state.searchQuery = e.target.value;
    renderCatalog();
  });

  document.getElementById("sortSelect").addEventListener("change", e => {
    state.sortBy = e.target.value;
    renderCatalog();
  });

  // Product Grid Delegation
  document.getElementById("productGrid").addEventListener("click", e => {
    const qvBtn = e.target.closest("[data-qv-id]");
    const addBtn = e.target.closest("[data-quick-add]");
    const wishBtn = e.target.closest("[data-wish-id]");
    if (qvBtn) openQuickView(qvBtn.dataset.qvId);
    if (addBtn) addToCart(addBtn.dataset.quickAdd);
    if (wishBtn) toggleWishlist(wishBtn.dataset.wishId);
  });

  // Mobile Menu
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("open");
  });

  // Modals & Drawers Open/Close
  const openModal = id => document.getElementById(id).classList.add("open");
  const closeModal = id => document.getElementById(id).classList.remove("open");

  document.getElementById("openStoreLocatorBtn").addEventListener("click", () => {
    document.getElementById("storeList").innerHTML = STORES.map(s => `
      <div class="store-card">
        <strong>${s.name}</strong>
        <span>${s.address}</span>
        <span>Hours: ${s.hours} &bull; Tel: ${s.phone}</span>
      </div>
    `).join("");
    openModal("storeLocatorModal");
  });
  document.getElementById("footerStoreBtn").addEventListener("click", () => {
    document.getElementById("openStoreLocatorBtn").click();
  });

  document.getElementById("openTrackOrderBtn").addEventListener("click", () => {
    openModal("trackOrderModal");
    document.getElementById("trackOrderForm").dispatchEvent(new Event("submit"));
  });
  document.getElementById("footerTrackBtn").addEventListener("click", () => {
    document.getElementById("openTrackOrderBtn").click();
  });

  document.getElementById("footerSizeGuideBtn").addEventListener("click", () => openQuickView("cj-101"));

  document.getElementById("trackOrderForm").addEventListener("submit", e => {
    e.preventDefault();
    const id = document.getElementById("trackOrderInput").value.trim().toUpperCase();
    const ord = state.orders[id];
    const res = document.getElementById("trackOrderResult");
    if (ord) {
      res.innerHTML = `
        <strong>Order #${ord.id}</strong><br/>
        Customer: ${ord.customer}<br/>
        Status: <span style="color:#15803D; font-weight:700;">${ord.status}</span><br/>
        Estimated Delivery: ${ord.eta} &bull; Total: <strong>${ord.total}</strong>
      `;
    } else {
      res.innerHTML = `No parcel found for <strong>${id}</strong>. Check your SMS confirmation or try <strong>CJ-2026-884</strong>.`;
    }
  });

  document.getElementById("openWishlistBtn").addEventListener("click", () => openModal("wishlistDrawer"));
  document.getElementById("openCartBtn").addEventListener("click", () => openModal("cartDrawer"));

  document.getElementById("closeQuickViewBtn").addEventListener("click", () => closeModal("quickViewModal"));
  document.getElementById("closeStoreLocatorBtn").addEventListener("click", () => closeModal("storeLocatorModal"));
  document.getElementById("closeTrackOrderBtn").addEventListener("click", () => closeModal("trackOrderModal"));
  document.getElementById("closeWishlistBtn").addEventListener("click", () => closeModal("wishlistDrawer"));
  document.getElementById("closeCartBtn").addEventListener("click", () => closeModal("cartDrawer"));

  // Backdrop click to close
  document.querySelectorAll(".modal-backdrop, .drawer-backdrop").forEach(bg => {
    bg.addEventListener("click", e => {
      if (e.target === bg) bg.classList.remove("open");
    });
  });

  // Wishlist Drawer Actions
  document.getElementById("wishlistItemsContainer").addEventListener("click", e => {
    const moveBtn = e.target.closest("[data-move-bag]");
    const remBtn = e.target.closest("[data-remove-wish]");
    if (moveBtn) {
      addToCart(moveBtn.dataset.moveBag);
      toggleWishlist(moveBtn.dataset.moveBag);
    }
    if (remBtn) toggleWishlist(remBtn.dataset.removeWish);
  });

  // Cart Quantity Actions
  document.getElementById("cartItemsList").addEventListener("click", e => {
    const inc = e.target.closest("[data-qty-inc]");
    const dec = e.target.closest("[data-qty-dec]");
    const del = e.target.closest("[data-qty-del]");
    if (inc) state.cart[Number(inc.dataset.qtyInc)].qty += 1;
    if (dec) {
      const idx = Number(dec.dataset.qtyDec);
      if (state.cart[idx].qty > 1) state.cart[idx].qty -= 1;
      else state.cart.splice(idx, 1);
    }
    if (del) state.cart.splice(Number(del.dataset.qtyDel), 1);
    if (inc || dec || del) {
      saveStorage();
      updateBadgesAndDrawers();
    }
  });

  // Promo Code
  document.getElementById("applyPromoBtn").addEventListener("click", () => {
    const code = document.getElementById("promoCodeInput").value.trim().toUpperCase();
    const msg = document.getElementById("promoMessage");
    if (code === "CHIRA10") {
      state.promoApplied = true;
      msg.style.color = "#15803D";
      msg.textContent = "Code CHIRA10 applied! 10% discount unlocked.";
    } else {
      state.promoApplied = false;
      msg.style.color = "#D9232E";
      msg.textContent = "Invalid promo code. Try CHIRA10.";
    }
    updateBadgesAndDrawers();
  });

  // Checkout Toggle & Submit
  document.getElementById("proceedCheckoutBtn").addEventListener("click", () => {
    document.getElementById("cartSummaryBox").classList.add("hidden");
    document.getElementById("bdCheckoutForm").classList.remove("hidden");
  });

  document.getElementById("backToBagBtn").addEventListener("click", () => {
    document.getElementById("bdCheckoutForm").classList.add("hidden");
    document.getElementById("cartSummaryBox").classList.remove("hidden");
  });

  document.getElementById("deliveryZone").addEventListener("change", updateBadgesAndDrawers);

  document.getElementById("bdCheckoutForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("custName").value.trim();
    const addr = document.getElementById("custAddress").value.trim();
    const pay = document.querySelector("input[name='payMethod']:checked").value;
    const { total } = getCartTotals();

    const newId = "CJ-2026-" + Math.floor(100 + Math.random() * 900);
    state.orders[newId] = {
      id: newId,
      customer: `${name} (${addr})`,
      status: `Order Confirmed (${pay}) — Preparing Dispatch`,
      eta: "Within 24–48 Hours",
      total: formatBDT(total)
    };

    state.cart = [];
    state.promoApplied = false;
    saveStorage();
    updateBadgesAndDrawers();
    closeModal("cartDrawer");

    document.getElementById("trackOrderInput").value = newId;
    openModal("trackOrderModal");
    document.getElementById("trackOrderForm").dispatchEvent(new Event("submit"));
    showToast(`Order ${newId} confirmed!`);
  });
});
