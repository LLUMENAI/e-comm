const FALLBACK_PRODUCTS = [
  { id: "aero-lamp", name: "Aero Minimal Desk Lamp", price: 1899, category: "Lighting", stock: 14, badge: "Best Seller", accent: "#38bdf8", description: "Matte aluminum body with warm-to-cool stepless dimming and USB-C power." },
  { id: "halo-lightbar", name: "Halo Monitor Light Bar", price: 2499, category: "Lighting", stock: 9, badge: "Zero Glare", accent: "#60a5fa", description: "Asymmetric LED optics that illuminate your desk without washing out your screen." },
  { id: "obsidian-mug", name: "Obsidian Ceramic Mug", price: 649, category: "Desk", stock: 0, badge: "Restocking", accent: "#a78bfa", description: "350ml double-walled matte black stoneware that keeps coffee warm longer." },
  { id: "slate-deskmat", name: "Slate Felt Desk Mat (XL)", price: 999, category: "Desk", stock: 22, badge: "Popular", accent: "#94a3b8", description: "900x400mm charcoal wool-felt mat with anti-slip backing and stitched edges." },
  { id: "orbit-stand", name: "Orbit Aluminum Laptop Stand", price: 1599, category: "Desk", stock: 11, badge: "Ergonomic", accent: "#2dd4bf", description: "Foldable CNC-machined riser that lifts laptops 15cm for better posture and airflow." },
  { id: "pulse-keycap-set", name: "Pulse PBT Keycap Set", price: 2199, category: "Accessories", stock: 7, badge: "Limited", accent: "#f472b6", description: "120-key double-shot matte PBT set in midnight charcoal with subtle cyan legends." },
  { id: "nomad-hub", name: "Nomad 7-in-1 USB-C Hub", price: 1799, category: "Accessories", stock: 16, badge: "Essential", accent: "#fbbf24", description: "Compact aluminum dongle with 4K HDMI, 100W PD pass-through, SD, and 3x USB 3.0." },
  { id: "mag-cable-trio", name: "Braided Magnetic Cable Pack", price: 599, category: "Accessories", stock: 30, badge: "Value Pack", accent: "#34d399", description: "Three self-coiling 1.5m nylon USB-C cables rated for 100W fast charging." },
  { id: "echo-desk-speaker", name: "Echo Compact Studio Speaker", price: 3299, category: "Audio", stock: 5, badge: "New", accent: "#fb7185", description: "Dual-driver Bluetooth 5.3 and USB-C desktop monitor with a minimalist volume dial." },
  { id: "whisper-mic", name: "Whisper USB Condenser Mic", price: 2899, category: "Audio", stock: 0, badge: "Sold Out", accent: "#818cf8", description: "Cardioid pickup pattern with touch-mute LED ring and weighted shock mount." }
];

const CAT_ICONS = {
  All: "⭐",
  Lighting: "💡",
  Desk: "🖥️",
  Accessories: "⌨️",
  Audio: "🎧"
};

const HERO_SLIDES = [
  { title: "Minimal Desk Setup<br />Mega Bundle", desc: "Inventory, pricing, and stock live as JSON files in GitHub. Every commit updates the storefront.", icon: "💡", name: "Aero Minimal Desk Lamp", price: 1899, cat: "Lighting" },
  { title: "Crisp Studio Audio<br />For Creators", desc: "Compact speakers and USB condenser mics crafted for clean desktop sound.", icon: "🎧", name: "Echo Compact Studio Speaker", price: 3299, cat: "Audio" },
  { title: "Essential USB-C<br />Accessories", desc: "Hubs, PBT keycaps, and braided magnetic cables built to keep cables tidy.", icon: "⌨️", name: "Nomad 7-in-1 USB-C Hub", price: 1799, cat: "Accessories" }
];

const state = {
  products: [],
  category: "All",
  query: "",
  onlyInStock: false,
  sort: "default",
  slide: 0,
  cart: JSON.parse(localStorage.getItem("gitstore_cart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("gitstore_wish") || "[]")
};

const grid = document.getElementById("productGrid");
const tabsEl = document.getElementById("trendingTabs");
const dropdownEl = document.getElementById("catDropdown");
const metaEl = document.getElementById("catalogMeta");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const wishCount = document.getElementById("wishlistCount");
const headerTotal = document.getElementById("headerTotal");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const drawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Number(amount) || 0);
}

async function loadCatalog() {
  try {
    const res = await fetch(`./data/catalog.json?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const list = Array.isArray(data) ? data : data.products;
    if (!Array.isArray(list) || list.length === 0) {
      throw new Error("catalog.json is empty or missing a 'products' array");
    }

    state.products = list;
    const inStock = state.products.filter((p) => Number(p.stock) > 0).length;
    const updated = data.generated_at ? new Date(data.generated_at).toLocaleString() : "Live";
    metaEl.textContent = `${state.products.length} products (${inStock} in stock) • Updated: ${updated}`;
  } catch (err) {
    console.warn("Could not load data/catalog.json:", err);
    state.products = FALLBACK_PRODUCTS;
    metaEl.textContent = `Fallback mode (${err.message}) — showing ${state.products.length} sample items.`;
  }

  renderCategoryControls();
  renderProducts();
  renderCart();
  updateWishCount();
}

function renderCategoryControls() {
  const categories = ["All", ...new Set(state.products.map((p) => p.category))];

  tabsEl.innerHTML = categories
    .map((cat) => `
      <button class="trend-tab ${cat === state.category ? "active" : ""}" data-cat="${cat}">
        <span class="tab-icon">${CAT_ICONS[cat] || "📦"}</span>
        <span>${cat === "All" ? "Hot Trending" : cat}</span>
      </button>
    `)
    .join("");

  dropdownEl.innerHTML = categories
    .map((cat) => `
      <button data-cat="${cat}">${CAT_ICONS[cat] || "📦"} ${cat}</button>
    `)
    .join("");

  [...tabsEl.querySelectorAll("button"), ...dropdownEl.querySelectorAll("button")].forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat;
      state.onlyInStock = false;
      state.sort = "default";
      dropdownEl.classList.add("hidden");
      renderCategoryControls();
      renderProducts();
      document.getElementById("trending").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderProducts() {
  const q = state.query.trim().toLowerCase();
  const visible = state.products
    .filter((p) => {
      const matchCat = state.category === "All" || p.category === state.category;
      const matchStock = !state.onlyInStock || Number(p.stock) > 0;
      const matchQuery =
        !q ||
        String(p.name).toLowerCase().includes(q) ||
        String(p.description).toLowerCase().includes(q);
      return matchCat && matchStock && matchQuery;
    })
    .sort((a, b) => (state.sort === "price-asc" ? Number(a.price) - Number(b.price) : 0));

  if (!visible.length) {
    grid.innerHTML = `<p class="meta-bar">No products match your filter.</p>`;
    return;
  }

  grid.innerHTML = visible
    .map((p) => {
      const stock = Number(p.stock) || 0;
      const out = stock <= 0;
      const saved = state.wishlist.includes(p.id);
      const accent = p.accent || "#38bdf8";
      return `
        <article class="card">
          <div class="card-thumb" style="background: linear-gradient(135deg, ${accent}33, transparent);">
            ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
            <button class="wish-btn ${saved ? "saved" : ""}" data-wish="${p.id}" aria-label="Save to wishlist">
              ${saved ? "♥" : "♡"}
            </button>
            <span>${CAT_ICONS[p.category] || "📦"}</span>
          </div>
          <div class="card-body">
            <span class="card-cat">${p.category}</span>
            <h3 class="card-title">${p.name}</h3>
            <p class="card-desc">${p.description}</p>
            <div class="card-footer">
              <div>
                <div class="price">${formatINR(p.price)}</div>
                ${out ? `<span class="stock-out">Out of stock</span>` : `<span class="stock-ok">${stock} left</span>`}
              </div>
              <button class="btn-crimson add-btn" data-add="${p.id}" ${out ? "disabled" : ""}>
                ${out ? "Sold Out" : "Add to Cart"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-add]").forEach((btn) =>
    btn.addEventListener("click", () => addToCart(btn.dataset.add))
  );
  grid.querySelectorAll("[data-wish]").forEach((btn) =>
    btn.addEventListener("click", () => toggleWish(btn.dataset.wish))
  );
}

function toggleWish(id) {
  state.wishlist = state.wishlist.includes(id)
    ? state.wishlist.filter((x) => x !== id)
    : [...state.wishlist, id];
  localStorage.setItem("gitstore_wish", JSON.stringify(state.wishlist));
  updateWishCount();
  renderProducts();
}

function updateWishCount() {
  wishCount.textContent = state.wishlist.length;
}

function addToCart(id) {
  const product = state.products.find((p) => p.id === id);
  const stock = Number(product?.stock) || 0;
  if (!product || stock <= 0) return;

  const existing = state.cart.find((item) => item.id === id);
  if (existing) {
    if (existing.qty < stock) existing.qty += 1;
  } else {
    state.cart.push({ id: product.id, name: product.name, price: Number(product.price), qty: 1 });
  }
  saveCart();
  renderCart();
}

function removeFromCart(id) {
  state.cart = state.cart.filter((item) => item.id !== id);
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem("gitstore_cart", JSON.stringify(state.cart));
}

function renderCart() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  cartCount.textContent = count;
  cartTotalEl.textContent = formatINR(total);
  headerTotal.textContent = formatINR(total);

  if (!state.cart.length) {
    cartItemsEl.innerHTML = `<p class="meta-bar">Your cart is empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = state.cart
    .map((item) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div class="hint" style="text-align:left">${item.qty} × ${formatINR(item.price)}</div>
        </div>
        <button class="remove-btn" data-remove="${item.id}">Remove</button>
      </div>
    `)
    .join("");

  cartItemsEl.querySelectorAll("[data-remove]").forEach((btn) =>
    btn.addEventListener("click", () => removeFromCart(btn.dataset.remove))
  );
}

function setSlide(idx) {
  state.slide = idx;
  const s = HERO_SLIDES[idx];
  document.getElementById("heroTitle").innerHTML = s.title;
  document.getElementById("heroDesc").textContent = s.desc;
  document.getElementById("heroPreviewIcon").textContent = s.icon;
  document.getElementById("heroPreviewName").textContent = s.name;
  document.getElementById("heroPreviewPrice").textContent = formatINR(s.price);
  document.querySelectorAll(".hero-dots .dot").forEach((d, i) => d.classList.toggle("active", i === idx));
}

// Top nav (Home, Trending, Shop, Deals, About) + utility Shop link
document.querySelectorAll(".nav-link, .util-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    const mode = (link.dataset.nav || link.textContent).trim().toLowerCase();
    if (mode === "about") return;

    e.preventDefault();
    document.querySelectorAll(".nav-link").forEach((el) => {
      el.classList.toggle("active", el === link);
    });

    if (mode === "home") {
      state.category = "All";
      state.onlyInStock = false;
      state.sort = "default";
      state.query = "";
      searchInput.value = "";
      renderCategoryControls();
      renderProducts();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (mode === "deals") {
      state.category = "All";
      state.onlyInStock = true;
      state.sort = "price-asc";
    } else {
      // "shop" or "trending"
      state.category = "All";
      state.onlyInStock = false;
      state.sort = "default";
    }

    renderCategoryControls();
    renderProducts();
    document.getElementById("trending").scrollIntoView({ behavior: "smooth" });
  });
});

// Category dropdown & search
document.getElementById("catMenuBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  dropdownEl.classList.toggle("hidden");
});

document.addEventListener("click", () => dropdownEl.classList.add("hidden"));

document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.query = searchInput.value;
  renderProducts();
  document.getElementById("trending").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", (e) => {
  state.query = e.target.value;
  renderProducts();
});

// Hero controls
document.querySelectorAll(".hero-dots .dot").forEach((dot) => {
  dot.addEventListener("click", () => setSlide(Number(dot.dataset.slide)));
});

document.getElementById("heroShopBtn").addEventListener("click", () => {
  state.category = HERO_SLIDES[state.slide].cat;
  state.onlyInStock = false;
  state.sort = "default";
  renderCategoryControls();
  renderProducts();
  document.getElementById("trending").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("heroFilterBtn").addEventListener("click", () => {
  state.category = "All";
  state.onlyInStock = true;
  state.sort = "price-asc";
  renderCategoryControls();
  renderProducts();
  document.getElementById("trending").scrollIntoView({ behavior: "smooth" });
});

// Wishlist, Cart, Theme, Checkout
document.getElementById("wishlistBtn").addEventListener("click", () => {
  alert(
    state.wishlist.length
      ? `Saved Wishlist Items: ${state.wishlist.length}\n${state.wishlist.join(", ")}`
      : "Your wishlist is empty. Click the heart icon on any product to save it."
  );
});

document.getElementById("cartToggle").addEventListener("click", () => {
  drawer.classList.add("open");
  overlay.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
});

function closeDrawer() {
  drawer.classList.remove("open");
  overlay.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

document.getElementById("closeCart").addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);

document.getElementById("themeToggle").addEventListener("click", (e) => {
  const root = document.documentElement;
  const isDark = root.getAttribute("data-theme") === "dark";
  root.setAttribute("data-theme", isDark ? "light" : "dark");
  e.target.textContent = isDark ? "🌙 Dark Mode" : "☀️ Light Mode";
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!state.cart.length) return;
  alert(`Order simulated! Total: ${cartTotalEl.textContent}`);
  state.cart = [];
  saveCart();
  renderCart();
  closeDrawer();
});

loadCatalog();
