const state = {
  products: [],
  category: "All",
  query: "",
  cart: JSON.parse(localStorage.getItem("gitstore_cart") || "[]"),
};

const grid = document.getElementById("productGrid");
const filtersEl = document.getElementById("categoryFilters");
const metaEl = document.getElementById("catalogMeta");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const drawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}

async function loadCatalog() {
  try {
    const res = await fetch("data/catalog.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.products = data.products || [];
    const updated = new Date(data.generated_at).toLocaleString();
    metaEl.textContent = `${data.total_items} products (${data.in_stock_items} in stock) • Last compiled: ${updated}`;
    renderFilters();
    renderProducts();
    renderCart();
  } catch (err) {
    metaEl.textContent = "Run `python scripts/build_catalog.py` or push to GitHub Actions to generate data/catalog.json.";
    console.error("Failed to load catalog:", err);
  }
}

function renderFilters() {
  const categories = ["All", ...new Set(state.products.map((p) => p.category))];
  filtersEl.innerHTML = categories
    .map(
      (cat) =>
        `<button class="filter-chip ${cat === state.category ? "active" : ""}" data-cat="${cat}">${cat}</button>`
    )
    .join("");

  filtersEl.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat;
      renderFilters();
      renderProducts();
    });
  });
}

function renderProducts() {
  const q = state.query.trim().toLowerCase();
  const visible = state.products.filter((p) => {
    const matchCat = state.category === "All" || p.category === state.category;
    const matchQuery = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  if (!visible.length) {
    grid.innerHTML = `<p class="subtitle">No products match your filter.</p>`;
    return;
  }

  grid.innerHTML = visible
    .map((p) => {
      const out = p.stock <= 0;
      const accent = p.accent || "#38bdf8";
      return `
        <article class="card">
          <div class="card-banner" style="background: linear-gradient(135deg, ${accent}33, transparent);">
            <span class="badge">${p.category}</span>
            ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
          </div>
          <div class="card-body">
            <h3 class="card-title">${p.name}</h3>
            <p class="card-desc">${p.description}</p>
            <div class="card-footer">
              <div>
                <div class="price">${formatINR(p.price)}</div>
                ${out ? `<span class="stock-out">Out of stock</span>` : `<span class="hint">${p.stock} left</span>`}
              </div>
              <button class="btn-primary" data-add="${p.id}" ${out ? "disabled" : ""}>
                ${out ? "Sold Out" : "Add"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.dataset.add));
  });
}

function addToCart(id) {
  const product = state.products.find((p) => p.id === id);
  if (!product || product.stock <= 0) return;

  const existing = state.cart.find((item) => item.id === id);
  if (existing) {
    if (existing.qty < product.stock) existing.qty += 1;
  } else {
    state.cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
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
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const total = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartCount.textContent = count;
  cartTotalEl.textContent = formatINR(total);

  if (!state.cart.length) {
    cartItemsEl.innerHTML = `<p class="subtitle">Your cart is empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div class="hint" style="text-align:left">${item.qty} × ${formatINR(item.price)}</div>
        </div>
        <button class="btn-ghost" data-remove="${item.id}" aria-label="Remove item">Remove</button>
      </div>
    `
    )
    .join("");

  cartItemsEl.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => removeFromCart(btn.dataset.remove));
  });
}

function toggleDrawer(open) {
  drawer.classList.toggle("open", open);
  overlay.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", String(!open));
}

searchInput.addEventListener("input", (e) => {
  state.query = e.target.value;
  renderProducts();
});

document.getElementById("cartToggle").addEventListener("click", () => toggleDrawer(true));
document.getElementById("closeCart").addEventListener("click", () => toggleDrawer(false));
overlay.addEventListener("click", () => toggleDrawer(false));

document.getElementById("themeToggle").addEventListener("click", (e) => {
  const root = document.documentElement;
  const isDark = root.getAttribute("data-theme") === "dark";
  root.setAttribute("data-theme", isDark ? "light" : "dark");
  e.target.textContent = isDark ? "🌙" : "☀️";
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!state.cart.length) return;
  alert(`Order simulated! Total: ${cartTotalEl.textContent}\n\nNext step: connect a GitHub Issue or Razorpay Test Mode link.`);
  state.cart = [];
  saveCart();
  renderCart();
  toggleDrawer(false);
});

loadCatalog();