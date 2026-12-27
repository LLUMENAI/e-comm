// =========================================================================
// FALLBACK DATA (used only if data/catalog.json is missing/unreachable)
// =========================================================================
const FALLBACK_PRODUCTS = [
  {
    id: 'air-jordan-1-low',
    title: 'Air Jordan 1 Mid Blue',
    category: 'Shoes',
    gender: 'Men',
    price: 129,
    trending: true,
    rating: 4.8,
    reviewCount: 42,
    colors: [{ name: 'Royal Blue', hex: '#2563eb' }, { name: 'Obsidian', hex: '#18181b' }],
    sizes: ['6.0', '6.5', '7.0', '7.5', '8.0', '8.5', '9.0', '9.5', '10.0', '10.5', '11.0', '12.0'],
    fit: 'True to size',
    description: 'Classic leather high-top sneaker rebuilt with crisp blue overlays, Air-Sole cushioning, and a durable rubber cupsole built for all-day street wear.',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80'
    ]
  },
  {
    id: 'slim-lyocell-tee',
    title: 'Slim Lyocell Graphic Tee',
    category: 'T Shirt',
    gender: 'Men',
    price: 48,
    trending: true,
    rating: 4.6,
    reviewCount: 18,
    colors: [{ name: 'Jet Black', hex: '#111111' }, { name: 'Slate Gray', hex: '#64748b' }],
    sizes: ['6.0', '7.0', '8.0', '9.0', '10.0', '11.0'],
    fit: 'Slim Fit',
    description: 'Breathable organic cotton-lyocell blend with a clean minimalist silhouette and soft pre-washed finish.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=80'
    ]
  },
  {
    id: 'classic-denim-jacket',
    title: 'Classic Denim Jacket',
    category: 'Jackets',
    gender: 'Men',
    price: 118,
    trending: true,
    rating: 4.9,
    reviewCount: 31,
    colors: [{ name: 'Midnight', hex: '#1e293b' }, { name: 'Indigo', hex: '#3b82f6' }],
    sizes: ['7.0', '8.0', '9.0', '10.0', '11.0', '12.0'],
    fit: 'Regular Fit',
    description: 'Heavyweight 13oz cotton denim jacket with matte metal hardware, dual chest pockets, and tonal stitching.',
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80'
    ]
  },
  {
    id: 'cotton-crew-hoodie',
    title: 'Cotton Crew Hoodie',
    category: 'Jackets',
    gender: 'Men',
    price: 89,
    trending: false,
    rating: 4.7,
    reviewCount: 25,
    colors: [{ name: 'Charcoal', hex: '#27272a' }, { name: 'Cream', hex: '#e7e5e4' }],
    sizes: ['6.5', '7.5', '8.5', '9.5', '10.5', '11.5'],
    fit: 'Relaxed Fit',
    description: '420gsm brushed French terry fleece hoodie with dropped shoulders and double-layered hood.',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=900&q=80'
    ]
  },
  {
    id: 'womens-faux-fur-coat',
    title: 'Noir Faux Fur Coat',
    category: 'Jackets',
    gender: 'Women',
    price: 165,
    trending: true,
    rating: 4.9,
    reviewCount: 54,
    colors: [{ name: 'Noir', hex: '#18181b' }, { name: 'Mocha', hex: '#78350f' }],
    sizes: ['6.0', '7.0', '8.0', '9.0', '10.0'],
    fit: 'Regular Fit',
    description: 'Plush cruelty-free tailored coat featuring a structured collar, satin lining, and concealed hook closures.',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80'
    ]
  },
  {
    id: 'womens-tailored-trousers',
    title: 'Pleated Wide Trousers',
    category: 'Trousers',
    gender: 'Women',
    price: 78,
    trending: true,
    rating: 4.7,
    reviewCount: 19,
    colors: [{ name: 'Sand', hex: '#d6d3d1' }, { name: 'Black', hex: '#111111' }],
    sizes: ['6.0', '6.5', '7.0', '8.0', '9.0'],
    fit: 'Relaxed Fit',
    description: 'Fluid high-waisted trousers with sharp front pleats and effortless drape from desk to dinner.',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=80'
    ]
  },
  {
    id: 'mens-tapered-trousers',
    title: 'Tapered Tech Trousers',
    category: 'Trousers',
    gender: 'Men',
    price: 74,
    trending: false,
    rating: 4.5,
    reviewCount: 12,
    colors: [{ name: 'Olive', hex: '#3f6212' }, { name: 'Black', hex: '#111111' }],
    sizes: ['7.0', '8.0', '9.0', '10.0', '11.0'],
    fit: 'Slim Fit',
    description: 'Four-way stretch water-repellent commuter trousers with hidden zip pocket.',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80'
    ]
  },
  {
    id: 'leather-crossbody-bag',
    title: 'Minimal Leather Tote',
    category: 'Accessories',
    gender: 'Women',
    price: 95,
    trending: true,
    rating: 4.8,
    reviewCount: 29,
    colors: [{ name: 'Espresso', hex: '#451a03' }, { name: 'Black', hex: '#111111' }],
    sizes: ['One Size'],
    fit: 'One Size',
    description: 'Full-grain matte leather carryall sized to fit a 14-inch laptop with internal suede zip pouch.',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80'
    ]
  }
];

let PRODUCTS = [...FALLBACK_PRODUCTS];

const HERO_SLIDES = [
  {
    title: 'Fall favorites',
    subtitle: 'Our always-in-season staple, in brand new colors and your favorite fits.',
    cta: "Shop women's clothing",
    gender: 'Women',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80'
  },
  {
    title: '50% OFF Summer Sale',
    subtitle: 'Limited-edition sneakers, jackets, and everyday essentials. Use code SUMMER.',
    cta: 'Shop the Sale',
    gender: 'All',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80'
  }
];

const DEFAULT_ADDRESSES = [
  { id: 'addr-1', label: 'Home', name: 'James Collins', street: '280 Suzanne Throughway', city: 'Broombury', state: 'Bihar', zip: '45801', phone: '+44 000 000 0001', isDefault: true },
  { id: 'addr-2', label: 'Office', name: 'James Collins', street: '175 Business Park Blvd', city: 'Gottland', state: 'Uttar Pradesh', zip: '57035', phone: '+44 000 000 0002', isDefault: false }
];

const DEFAULT_ORDERS = [
  {
    id: '98765',
    date: '04/06/2026',
    status: 'Preparing order',
    step: 2,
    total: 247,
    items: [
      { id: 'classic-denim-jacket', title: 'Classic Denim Jacket', color: 'Midnight', size: '9.0', qty: 1, price: 118, img: FALLBACK_PRODUCTS[2].images[0] },
      { id: 'air-jordan-1-low', title: 'Air Jordan 1 Mid Blue', color: 'Royal Blue', size: '10.0', qty: 1, price: 129, img: FALLBACK_PRODUCTS[0].images[0] }
    ]
  },
  {
    id: '98412',
    date: '01/03/2026',
    status: 'Delivered',
    step: 4,
    total: 48,
    items: [
      { id: 'slim-lyocell-tee', title: 'Slim Lyocell Graphic Tee', color: 'Jet Black', size: '9.0', qty: 1, price: 48, img: FALLBACK_PRODUCTS[1].images[0] }
    ]
  }
];

const MEGA_DATA = {
  Men: {
    cols: [
      { heading: 'Featured', items: ['New Arrivals', 'Best Sellers', 'Fall Essentials', 'Summer Sale'] },
      { heading: 'Clothing', items: ['T Shirt', 'Trousers', 'Jackets', 'Hoodies'] },
      { heading: 'Shoes', items: ['Sneakers', 'Air Jordan 1', 'Running', 'Lifestyle'] },
      { heading: 'Accessories', items: ['Backpacks', 'Caps', 'Belts', 'Wallets'] }
    ],
    img: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=600&q=80',
    label: 'Shop Men'
  },
  Women: {
    cols: [
      { heading: 'Featured', items: ['New Arrivals', 'Fall Favorites', 'Trending Now', 'Summer Sale'] },
      { heading: 'Clothing', items: ['Jackets', 'Trousers', 'Dresses', 'Knitwear'] },
      { heading: 'Shoes', items: ['Sneakers', 'Boots', 'Flats', 'Heels'] },
      { heading: 'Accessories', items: ['Bags & Totes', 'Jewelry', 'Sunglasses', 'Scarves'] }
    ],
    img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=600&q=80',
    label: 'Shop Women'
  },
  Kids: {
    cols: [
      { heading: 'Get Set for School', items: ['New Arrivals', 'Backpacks', 'Uniforms', 'Sale'] },
      { heading: 'Clothing', items: ['T Shirt', 'Jackets', 'Trousers', 'Sets'] },
      { heading: 'Shoes', items: ['Sneakers', 'Slip-ons', 'Sports'] },
      { heading: 'Accessories', items: ['Caps', 'Socks', 'Bottles'] }
    ],
    img: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=600&q=80',
    label: 'Shop Kids'
  },
  Accessories: {
    cols: [
      { heading: 'Bags', items: ['Totes', 'Backpacks', 'Crossbody', 'Travel'] },
      { heading: 'Everyday', items: ['Wallets', 'Belts', 'Caps', 'Socks'] },
      { heading: 'Eyewear', items: ['Sunglasses', 'Blue Light'] },
      { heading: 'Collections', items: ['Minimal Leather', 'Street'] }
    ],
    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
    label: 'Shop Accessories'
  },
  Sale: {
    cols: [
      { heading: 'Featured Sale', items: ['Up to 50% Off', 'Buy 2, Get 15% Off', 'Under $100'] },
      { heading: 'Men Sale', items: ['Shoes', 'Jackets', 'T Shirt'] },
      { heading: 'Women Sale', items: ['Coats', 'Trousers', 'Bags'] },
      { heading: 'Promo Code', items: ['Use SUMMER for $20 Off'] }
    ],
    img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=600&q=80',
    label: 'Shop All Deals'
  }
};

const state = {
  view: 'home',
  heroSlide: 0,
  trendingGender: 'Men',
  shopGender: 'All',
  shopCategory: 'All',
  shopQuery: '',
  shopSort: 'featured',
  shopPriceMax: 300,
  selectedProductId: FALLBACK_PRODUCTS[0].id,
  pdpColorIdx: 0,
  pdpSize: '9.0',
  pdpMainImgIdx: 0,
  pdpStarFilter: 0,
  promoCode: '',
  discount: 0,
  accountTab: 'info',
  orderTab: 'all',
  user: JSON.parse(localStorage.getItem('oncart_user') || JSON.stringify({
    name: 'James Collins',
    email: 'james.collins@oncart.io',
    phone: '+44 000 000 0001',
    twoFA: false
  })),
  cart: JSON.parse(localStorage.getItem('oncart_cart') || JSON.stringify([
    { id: FALLBACK_PRODUCTS[0].id, title: FALLBACK_PRODUCTS[0].title, color: 'Royal Blue', size: '9.0', qty: 1, price: FALLBACK_PRODUCTS[0].price, img: FALLBACK_PRODUCTS[0].images[0] }
  ])),
  wishlist: JSON.parse(localStorage.getItem('oncart_wishlist') || '[]'),
  addresses: JSON.parse(localStorage.getItem('oncart_addresses') || JSON.stringify(DEFAULT_ADDRESSES)),
  orders: JSON.parse(localStorage.getItem('oncart_orders') || JSON.stringify(DEFAULT_ORDERS))
};

// =========================================================================
// GIT-DRIVEN CATALOG LOADER
// =========================================================================
async function loadCatalog() {
  const statusEl = document.getElementById('catalogStatus');
  try {
    const res = await fetch(`./data/catalog.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const list = Array.isArray(data) ? data : data.products;
    if (Array.isArray(list) && list.length > 0) {
      PRODUCTS = list;
      state.selectedProductId = PRODUCTS[0].id;
      if (statusEl) statusEl.textContent = `Catalog live: ${PRODUCTS.length} items from data/catalog.json`;
    }
  } catch (err) {
    if (statusEl) statusEl.textContent = `Using fallback catalog (${PRODUCTS.length} items)`;
  }
  render();
}

// =========================================================================
// PERSISTENCE & HELPERS
// =========================================================================
function saveState() {
  localStorage.setItem('oncart_cart', JSON.stringify(state.cart));
  localStorage.setItem('oncart_wishlist', JSON.stringify(state.wishlist));
  localStorage.setItem('oncart_addresses', JSON.stringify(state.addresses));
  localStorage.setItem('oncart_orders', JSON.stringify(state.orders));
  localStorage.setItem('oncart_user', JSON.stringify(state.user));
  updateCartBadge();
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'pointer-events-auto px-4 py-2.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-[#111111] text-xs font-semibold shadow-xl border border-zinc-700 dark:border-gray-200 animate-fade';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('oncart_theme', isDark ? 'dark' : 'light');
  const badge = document.getElementById('themeLabelBadge');
  if (badge) badge.textContent = isDark ? 'Dark' : 'Light';
}

function initTheme() {
  const saved = localStorage.getItem('oncart_theme');
  const isDark = saved ? saved === 'dark' : true;
  document.documentElement.classList.toggle('dark', isDark);
  const badge = document.getElementById('themeLabelBadge');
  if (badge) badge.textContent = isDark ? 'Dark' : 'Light';
}

function updateCartBadge() {
  const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartBadge').textContent = count;
  document.getElementById('drawerCartCount').textContent = count;
}

function getCartSubtotal() {
  return state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

// =========================================================================
// NAVIGATION & HEADER CONTROLS
// =========================================================================
function navigate(view) {
  state.view = view;
  hideMegaMenu();
  closeUserDropdown();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterAndGo(gender, category) {
  state.shopGender = gender || 'All';
  state.shopCategory = category || 'All';
  state.shopQuery = '';
  navigate('shop');
}

function openProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  state.selectedProductId = id;
  state.pdpColorIdx = 0;
  state.pdpSize = p.sizes?.[0] || 'One Size';
  state.pdpMainImgIdx = 0;
  state.pdpStarFilter = 0;
  navigate('product');
}

function openAccountTab(tab) {
  state.accountTab = tab;
  closeUserDropdown();
  navigate('account');
}

function toggleSearchBar() {
  const bar = document.getElementById('searchBar');
  bar.classList.toggle('hidden');
  if (!bar.classList.contains('hidden')) document.getElementById('globalSearchInput').focus();
}

function submitGlobalSearch() {
  state.shopQuery = document.getElementById('globalSearchInput').value.trim();
  state.shopGender = 'All';
  state.shopCategory = 'All';
  document.getElementById('searchBar').classList.add('hidden');
  navigate('shop');
}

function toggleUserDropdown(e) {
  e.stopPropagation();
  document.getElementById('userDropdown').classList.toggle('hidden');
}

function closeUserDropdown() {
  document.getElementById('userDropdown').classList.add('hidden');
}

let megaHideTimer = null;
function showMegaMenu(key) {
  clearTimeout(megaHideTimer);
  const data = MEGA_DATA[key];
  if (!data) return;
  document.getElementById('megaMenuContent').innerHTML = `
    <div class="grid grid-cols-12 gap-8 items-start">
      <div class="col-span-9 grid grid-cols-4 gap-6">
        ${data.cols.map(col => `
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-[#a0a0a0] mb-3">${col.heading}</h4>
            <ul class="space-y-2 text-sm">
              ${col.items.map(item => `
                <li>
                  <button onclick="filterAndGo('${key === 'Sale' ? 'All' : key}', '${['T Shirt','Trousers','Shoes','Jackets'].includes(item) ? item : 'All'}')" class="hover:text-rose-500 transition text-left">${item}</button>
                </li>
              `).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
      <div class="col-span-3">
        <div onclick="filterAndGo('${key === 'Sale' ? 'All' : key}', 'All')" class="group relative h-52 rounded-2xl overflow-hidden cursor-pointer border border-gray-200 dark:border-[#262626]">
          <img src="${data.img}" alt="${key}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
            <span class="px-3.5 py-1.5 rounded-full bg-white text-[#111111] text-xs font-bold">${data.label}</span>
          </div>
        </div>
      </div>
    </div>
  `;
  const menu = document.getElementById('megaMenu');
  menu.classList.remove('hidden-menu');
  menu.classList.add('visible-menu');
}

function hideMegaMenu() {
  const menu = document.getElementById('megaMenu');
  menu.classList.add('hidden-menu');
  menu.classList.remove('visible-menu');
}

document.querySelectorAll('#mainNav [data-mega]').forEach(btn => {
  btn.addEventListener('mouseenter', () => showMegaMenu(btn.dataset.mega));
  btn.addEventListener('click', () => filterAndGo(btn.dataset.mega === 'Sale' ? 'All' : btn.dataset.mega, 'All'));
});
document.querySelector('header').addEventListener('mouseleave', () => { megaHideTimer = setTimeout(hideMegaMenu, 180); });
document.addEventListener('click', () => closeUserDropdown());

// =========================================================================
// CART & CHECKOUT
// =========================================================================
function openCartDrawer() {
  renderCartDrawer();
  document.getElementById('cartDrawerBackdrop').classList.remove('hidden');
  document.getElementById('cartDrawer').classList.remove('translate-x-full');
}

function closeCartDrawer() {
  document.getElementById('cartDrawerBackdrop').classList.add('hidden');
  document.getElementById('cartDrawer').classList.add('translate-x-full');
}

function addToCart(productId, colorName, sizeName) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  const color = colorName || p.colors?.[0]?.name || 'Default';
  const size = sizeName || p.sizes?.[0] || 'One Size';
  const existing = state.cart.find(i => i.id === p.id && i.color === color && i.size === size);
  if (existing) existing.qty += 1;
  else state.cart.push({ id: p.id, title: p.title, color, size, qty: 1, price: p.price, img: p.images[0] });
  saveState();
  showToast(`Added ${p.title} to cart`);
  openCartDrawer();
}

function removeFromCart(idx) {
  state.cart.splice(idx, 1);
  saveState();
  renderCartDrawer();
  if (state.view === 'cart') render();
}

function toggleWishlist(id, e) {
  if (e) e.stopPropagation();
  const idx = state.wishlist.indexOf(id);
  if (idx > -1) { state.wishlist.splice(idx, 1); showToast('Removed from wishlist'); }
  else { state.wishlist.push(id); showToast('Saved to wishlist ♥'); }
  saveState();
  render();
}

function renderCartDrawer() {
  const container = document.getElementById('cartDrawerItems');
  document.getElementById('drawerSubtotal').textContent = `$${getCartSubtotal()}`;
  if (!state.cart.length) {
    container.innerHTML = `<div class="text-center py-12 text-sm text-gray-500 dark:text-[#a0a0a0]">Your cart is empty.</div>`;
    return;
  }
  container.innerHTML = state.cart.map((item, idx) => `
    <div class="flex gap-3 p-3 rounded-xl bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626]">
      <img src="${item.img}" alt="${item.title}" class="w-16 h-20 rounded-lg object-cover shrink-0" />
      <div class="flex-1 min-w-0">
        <p class="text-sm font-semibold truncate">${item.title}</p>
        <p class="text-xs text-gray-500 dark:text-[#a0a0a0]">Color: ${item.color} · Size: ${item.size}</p>
        <p class="text-xs text-gray-500 dark:text-[#a0a0a0]">Qty: ${item.qty}</p>
        <div class="flex items-center justify-between mt-1.5">
          <span class="text-sm font-bold">$${item.price * item.qty}</span>
          <button onclick="removeFromCart(${idx})" class="text-xs text-rose-500 hover:underline">Remove</button>
        </div>
      </div>
    </div>
  `).join('');
}

function applyPromoCode() {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  if (code === 'SUMMER') { state.promoCode = 'SUMMER'; state.discount = 20; showToast('Promo code SUMMER applied! -$20 off'); }
  else { state.discount = 0; showToast('Invalid promo code. Try SUMMER'); }
  render();
}

function simulateCheckout() {
  if (!state.cart.length) { showToast('Add an item to your cart first!'); return; }
  const total = Math.max(0, getCartSubtotal() - state.discount);
  const newOrder = {
    id: String(Math.floor(10000 + Math.random() * 89999)),
    date: new Date().toLocaleDateString(),
    status: 'Preparing order',
    step: 2,
    total,
    items: state.cart.map(i => ({ ...i }))
  };
  state.orders.unshift(newOrder);
  state.cart = [];
  state.discount = 0;
  state.promoCode = '';
  saveState();
  showToast(`Order #${newOrder.id} placed successfully!`);
  openAccountTab('orders');
}

function handleNewsletter(e) {
  e.preventDefault();
  e.target.reset();
  showToast('Subscribed! Check your inbox for 10% off.');
}

// =========================================================================
// REUSABLE CARD & VIEW RENDERERS
// =========================================================================
function renderProductCard(p) {
  const wished = state.wishlist.includes(p.id);
  return `
    <div onclick="openProduct('${p.id}')" class="group cursor-pointer flex flex-col">
      <div class="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gray-200 dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626] mb-3">
        <img src="${p.images[0]}" alt="${p.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy" />
        ${p.trending ? `<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-rose-600/95 text-white text-[10px] font-bold tracking-wide">● Trending</span>` : ''}
        <button onclick="toggleWishlist('${p.id}', event)" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-black/60 backdrop-blur flex items-center justify-center text-sm hover:scale-110 transition ${wished ? 'text-rose-500' : 'text-zinc-700 dark:text-white'}" aria-label="Wishlist">${wished ? '♥' : '♡'}</button>
        <div class="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition duration-200">
          <button onclick="event.stopPropagation(); addToCart('${p.id}')" class="w-full py-2 rounded-xl bg-white text-[#111111] text-xs font-bold shadow-lg hover:bg-gray-100">Quick Add +</button>
        </div>
      </div>
      <h3 class="text-sm font-semibold truncate group-hover:text-rose-500 transition">${p.title}</h3>
      <p class="text-xs text-gray-500 dark:text-[#a0a0a0]">${p.gender}'s ${p.category}</p>
      <p class="text-sm font-bold mt-1">$${p.price}</p>
    </div>
  `;
}

function renderHome() {
  const slide = HERO_SLIDES[state.heroSlide];
  const trendingProducts = PRODUCTS.filter(p => p.gender === state.trendingGender).slice(0, 4);
  return `
    <div class="animate-fade">
      <section class="relative w-full h-[460px] sm:h-[540px] overflow-hidden bg-zinc-900">
        <img src="${slide.image}" alt="${slide.title}" class="w-full h-full object-cover opacity-85 transition-all duration-500" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex flex-col items-center justify-center text-center px-6">
          <h1 class="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-3 drop-shadow-lg">${slide.title}</h1>
          <p class="text-sm sm:text-base text-white/90 max-w-xl mb-6">${slide.subtitle}</p>
          <button onclick="filterAndGo('${slide.gender}', 'All')" class="px-6 py-3 rounded-full bg-white text-[#111111] text-sm font-bold hover:scale-105 transition shadow-xl">${slide.cta}</button>
        </div>
        <button onclick="state.heroSlide = (state.heroSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length; render();" class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 dark:bg-black/50 text-zinc-900 dark:text-white flex items-center justify-center hover:bg-white dark:hover:bg-black transition">‹</button>
        <button onclick="state.heroSlide = (state.heroSlide + 1) % HERO_SLIDES.length; render();" class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 dark:bg-black/50 text-zinc-900 dark:text-white flex items-center justify-center hover:bg-white dark:hover:bg-black transition">›</button>
        <div class="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
          ${HERO_SLIDES.map((_, idx) => `<button onclick="state.heroSlide=${idx}; render();" class="h-2 rounded-full transition-all ${idx === state.heroSlide ? 'w-7 bg-white' : 'w-2 bg-white/50'}"></button>`).join('')}
        </div>
      </section>

      <section class="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div class="flex items-center justify-center gap-6 sm:gap-12 overflow-x-auto no-scrollbar pb-2">
          ${[
            { label: 'T Shirt', img: FALLBACK_PRODUCTS[1].images[0] },
            { label: 'Trousers', img: FALLBACK_PRODUCTS[6].images[0] },
            { label: 'Shoes', img: FALLBACK_PRODUCTS[0].images[0] },
            { label: 'Jackets', img: FALLBACK_PRODUCTS[2].images[0] }
          ].map(cat => `
            <button onclick="filterAndGo('All', '${cat.label}')" class="flex flex-col items-center gap-2.5 group shrink-0">
              <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-gray-200 dark:border-[#262626] group-hover:border-rose-500 transition shadow-md">
                <img src="${cat.img}" alt="${cat.label}" class="w-full h-full object-cover group-hover:scale-110 transition duration-300" />
              </div>
              <span class="text-xs font-semibold group-hover:text-rose-500 transition">${cat.label}</span>
            </button>
          `).join('')}
        </div>
      </section>

      <section class="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 class="text-2xl font-bold tracking-tight">Trending Now</h2>
          <div class="inline-flex rounded-full p-1 bg-gray-200 dark:bg-[#1a1a1a] border border-gray-300 dark:border-[#262626]">
            <button onclick="state.trendingGender='Men'; render();" class="px-5 py-1.5 rounded-full text-xs font-semibold transition ${state.trendingGender === 'Men' ? 'bg-zinc-900 text-white dark:bg-white dark:text-[#111111]' : 'text-gray-600 dark:text-[#a0a0a0]'}">Men</button>
            <button onclick="state.trendingGender='Women'; render();" class="px-5 py-1.5 rounded-full text-xs font-semibold transition ${state.trendingGender === 'Women' ? 'bg-zinc-900 text-white dark:bg-white dark:text-[#111111]' : 'text-gray-600 dark:text-[#a0a0a0]'}">Women</button>
          </div>
        </div>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-5">${trendingProducts.map(renderProductCard).join('')}</div>
        <div class="text-center mt-8">
          <button onclick="filterAndGo('${state.trendingGender}', 'All')" class="px-6 py-2.5 rounded-full border border-gray-300 dark:border-[#333] text-sm font-semibold hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-[#111111] transition">Show all ${state.trendingGender.toLowerCase()} →</button>
        </div>
      </section>

      <section class="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div onclick="filterAndGo('Men', 'All')" class="group relative h-72 sm:h-80 rounded-3xl overflow-hidden cursor-pointer border border-gray-200 dark:border-[#262626]">
            <img src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1000&q=80" alt="Men" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-8">
              <div><h3 class="text-3xl font-extrabold text-white">Men</h3><p class="text-sm text-white/80">Explore outerwear, sneakers & essentials</p></div>
            </div>
          </div>
          <div onclick="filterAndGo('Women', 'All')" class="group relative h-72 sm:h-80 rounded-3xl overflow-hidden cursor-pointer border border-gray-200 dark:border-[#262626]">
            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80" alt="Women" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-8">
              <div><h3 class="text-3xl font-extrabold text-white">Women</h3><p class="text-sm text-white/80">Tailored coats, trousers & accessories</p></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderShop() {
  let list = PRODUCTS.filter(p => {
    const gOk = state.shopGender === 'All' || state.shopGender === 'Kids' || p.gender === state.shopGender || (state.shopGender === 'Accessories' && p.category === 'Accessories');
    const cOk = state.shopCategory === 'All' || p.category === state.shopCategory;
    const qOk = !state.shopQuery || p.title.toLowerCase().includes(state.shopQuery.toLowerCase()) || p.category.toLowerCase().includes(state.shopQuery.toLowerCase());
    return gOk && cOk && qOk && p.price <= state.shopPriceMax;
  });
  if (state.shopSort === 'low') list = [...list].sort((a, b) => a.price - b.price);
  if (state.shopSort === 'high') list = [...list].sort((a, b) => b.price - a.price);

  return `
    <section class="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade">
      <p class="text-xs text-gray-500 dark:text-[#a0a0a0] mb-2">Home / ${state.shopGender} / ${state.shopCategory}</p>
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 class="text-3xl font-extrabold tracking-tight">${state.shopCategory !== 'All' ? state.shopCategory : (state.shopGender !== 'All' ? `${state.shopGender}'s Collection` : 'All Products')}</h1>
          ${state.shopQuery ? `<p class="text-sm text-gray-500 dark:text-[#a0a0a0] mt-1">Search results for "${state.shopQuery}"</p>` : ''}
        </div>
        <div class="flex items-center gap-3 text-xs">
          <span class="text-gray-500 dark:text-[#a0a0a0]">${list.length} items</span>
          <select onchange="state.shopSort=this.value; render();" class="px-3 py-2 rounded-xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626] focus:outline-none">
            <option value="featured" ${state.shopSort==='featured'?'selected':''}>Sort: Featured</option>
            <option value="low" ${state.shopSort==='low'?'selected':''}>Price: Low to High</option>
            <option value="high" ${state.shopSort==='high'?'selected':''}>Price: High to Low</option>
          </select>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-2 pb-6 mb-6 border-b border-gray-200 dark:border-[#262626]">
        ${['All', 'T Shirt', 'Trousers', 'Shoes', 'Jackets', 'Accessories'].map(cat => `
          <button onclick="state.shopCategory='${cat}'; render();" class="px-4 py-1.5 rounded-full text-xs font-semibold border transition ${state.shopCategory === cat ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-[#111111] dark:border-white' : 'bg-white dark:bg-[#1a1a1a] border-gray-200 dark:border-[#262626] hover:border-gray-400'}">${cat === 'All' ? 'All Categories' : cat}</button>
        `).join('')}
        <button onclick="state.shopGender='All'; state.shopCategory='All'; state.shopQuery=''; render();" class="ml-auto px-3 py-1.5 text-xs text-rose-500 hover:underline font-medium">Reset filters</button>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">${list.length ? list.map(renderProductCard).join('') : `<div class="col-span-full py-20 text-center text-gray-500">No products match your filters.</div>`}</div>
    </section>
  `;
}

function renderProductDetail() {
  const p = PRODUCTS.find(x => x.id === state.selectedProductId) || PRODUCTS[0];
  const activeColor = p.colors?.[state.pdpColorIdx] || { name: 'Default', hex: '#111111' };
  const reviews = [
    { author: 'runMiles', stars: 5, title: 'Comfortable relaxed fit', body: 'The most stylish and versatile piece I have owned. Great materials and fast shipping.', date: '10 hours ago' },
    { author: 'arjunK', stars: 5, title: 'Worth every penny', body: 'Quality feels premium right out of the box. True to size and looks even better in dark mode lighting.', date: '2 days ago' },
    { author: 'mayaS', stars: 4, title: 'Really clean silhouette', body: 'Soft finish and very durable. Slightly roomy in the shoulders which I actually like.', date: '1 week ago' }
  ].filter(r => state.pdpStarFilter === 0 || r.stars === state.pdpStarFilter);

  return `
    <section class="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade">
      <p class="text-xs text-gray-500 dark:text-[#a0a0a0] mb-6">
        <button onclick="navigate('home')" class="hover:underline">Home</button> /
        <button onclick="filterAndGo('${p.gender}','All')" class="hover:underline">${p.gender}</button> /
        <span class="text-zinc-900 dark:text-white">${p.title}</span>
      </p>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div class="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          <div class="flex sm:flex-col gap-3 overflow-x-auto no-scrollbar sm:w-20 shrink-0">
            ${p.images.map((img, i) => `
              <button onclick="state.pdpMainImgIdx=${i}; render();" class="w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden border-2 shrink-0 transition ${i === state.pdpMainImgIdx ? 'border-rose-500' : 'border-transparent opacity-70 hover:opacity-100'}"><img src="${img}" alt="thumb" class="w-full h-full object-cover" /></button>
            `).join('')}
          </div>
          <div class="flex-1 aspect-[4/5] sm:aspect-auto sm:h-[580px] rounded-2xl overflow-hidden bg-gray-200 dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626]">
            <img src="${p.images[state.pdpMainImgIdx]}" alt="${p.title}" class="w-full h-full object-cover" />
          </div>
        </div>
        <div class="lg:col-span-5 flex flex-col">
          <p class="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-[#a0a0a0]">${p.gender}'s ${p.category}</p>
          <h1 class="text-3xl font-extrabold mt-1">${p.title}</h1>
          <div class="flex items-center gap-3 mt-2">
            <span class="text-2xl font-bold">$${p.price}</span>
            <span class="text-xs text-amber-400">★★★★★</span>
            <span class="text-xs text-gray-500 dark:text-[#a0a0a0]">${p.rating || 4.7} (${p.reviewCount || 12} reviews)</span>
          </div>
          <div class="mt-6">
            <p class="text-xs font-semibold mb-2">Color: <span class="text-gray-500 dark:text-[#a0a0a0]">${activeColor.name}</span></p>
            <div class="flex gap-2.5">${(p.colors || []).map((c, idx) => `<button onclick="state.pdpColorIdx=${idx}; render();" title="${c.name}" class="w-8 h-8 rounded-full border-2 transition ${idx === state.pdpColorIdx ? 'border-rose-500 scale-110' : 'border-gray-300 dark:border-[#333]'}" style="background:${c.hex}"></button>`).join('')}</div>
          </div>
          <div class="mt-6">
            <div class="flex justify-between text-xs mb-2"><span class="font-semibold">Sizes</span><span class="text-emerald-500 font-semibold">● In stock & ready to ship</span></div>
            <div class="grid grid-cols-4 gap-2">${(p.sizes || ['One Size']).map(sz => `<button onclick="state.pdpSize='${sz}'; render();" class="py-2.5 rounded-xl text-xs font-semibold border transition ${state.pdpSize === sz ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-[#111111] dark:border-white' : 'bg-white dark:bg-[#1a1a1a] border-gray-200 dark:border-[#262626] hover:border-gray-400'}">${sz}</button>`).join('')}</div>
          </div>
          <div class="mt-6 flex gap-3">
            <button onclick="addToCart('${p.id}', '${activeColor.name}', '${state.pdpSize}')" class="flex-1 py-3.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-[#111111] text-sm font-bold hover:opacity-90 transition">Add to cart — $${p.price}</button>
            <button onclick="toggleWishlist('${p.id}', event)" class="px-4 rounded-xl border border-gray-300 dark:border-[#333] text-lg hover:border-rose-500 transition ${state.wishlist.includes(p.id) ? 'text-rose-500' : ''}">${state.wishlist.includes(p.id) ? '♥' : '♡'}</button>
          </div>
          <div class="mt-8 border-t border-gray-200 dark:border-[#262626] divide-y divide-gray-200 dark:divide-[#262626] text-sm">
            <details open class="py-4"><summary class="font-semibold cursor-pointer">Description</summary><p class="mt-2 text-gray-500 dark:text-[#a0a0a0] text-xs leading-relaxed">${p.description}</p></details>
            <details class="py-4"><summary class="font-semibold cursor-pointer">Size & Fit</summary><p class="mt-2 text-gray-500 dark:text-[#a0a0a0] text-xs">Fit profile: ${p.fit || 'True to size'}.</p></details>
            <details class="py-4"><summary class="font-semibold cursor-pointer">Shipping & Returns</summary><p class="mt-2 text-gray-500 dark:text-[#a0a0a0] text-xs">Free standard shipping on orders over $50. Free 30-day returns on all unworn items.</p></details>
          </div>
        </div>
      </div>
      <div class="mt-16 pt-12 border-t border-gray-200 dark:border-[#262626]">
        <h2 class="text-2xl font-bold mb-6">Reviews</h2>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div class="lg:col-span-4 space-y-5">
            <div class="flex items-end gap-3"><span class="text-5xl font-extrabold">4.7</span><div class="pb-1"><div class="text-amber-400 text-sm">★★★★★</div><p class="text-xs text-gray-500 dark:text-[#a0a0a0]">Based on ${p.reviewCount || 12} verified reviews</p></div></div>
            <div class="flex flex-wrap gap-2 pt-2">${[0, 5, 4, 3].map(s => `<button onclick="state.pdpStarFilter=${s}; render();" class="px-3 py-1 rounded-full text-xs border transition ${state.pdpStarFilter === s ? 'bg-zinc-900 text-white dark:bg-white dark:text-[#111111]' : 'border-gray-300 dark:border-[#333]'}">${s === 0 ? 'All' : `${s} ★`}</button>`).join('')}</div>
          </div>
          <div class="lg:col-span-8 space-y-4">
            ${reviews.map(r => `
              <div class="p-5 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626]">
                <div class="flex items-center justify-between text-xs mb-2"><span class="text-amber-400">${'★'.repeat(r.stars)}</span><span class="text-gray-500 dark:text-[#a0a0a0]">${r.date}</span></div>
                <h4 class="font-bold text-sm">${r.title}</h4>
                <p class="text-xs text-gray-500 dark:text-[#a0a0a0] mt-1">${r.body}</p>
                <div class="flex items-center justify-between mt-3 pt-3 border-t border-gray-200 dark:border-[#262626] text-xs"><span class="font-medium">${r.author} <span class="text-emerald-500">· Verified</span></span><button onclick="showToast('Marked review as helpful!')" class="text-gray-500 hover:text-white">Helpful (2)</button></div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCartPage() {
  const subtotal = getCartSubtotal();
  const total = Math.max(0, subtotal - state.discount);
  return `
    <section class="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade">
      <h1 class="text-3xl font-extrabold mb-8">Your Cart</h1>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div class="lg:col-span-8 space-y-4">
          ${!state.cart.length ? `<div class="p-12 text-center rounded-2xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626]"><p class="text-gray-500 mb-4">Your cart is currently empty.</p><button onclick="navigate('shop')" class="px-5 py-2.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-[#111111] text-sm font-semibold">Continue Shopping</button></div>`
          : state.cart.map((item, idx) => `
            <div class="flex gap-4 p-4 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626]">
              <img src="${item.img}" alt="${item.title}" class="w-24 h-28 rounded-xl object-cover" />
              <div class="flex-1 flex flex-col justify-between">
                <div><div class="flex justify-between gap-2"><h3 class="font-bold text-base">${item.title}</h3><span class="font-bold">$${item.price * item.qty}</span></div><p class="text-xs text-gray-500 mt-1">Color: ${item.color} · Size: ${item.size} · Qty: ${item.qty}</p></div>
                <button onclick="removeFromCart(${idx})" class="self-start text-xs text-rose-500 hover:underline font-medium">Remove</button>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="lg:col-span-4">
          <div class="p-6 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626] sticky top-24">
            <h2 class="text-lg font-bold mb-4">Order Summary</h2>
            <div class="space-y-2.5 text-sm pb-4 border-b border-gray-200 dark:border-[#262626]">
              <div class="flex justify-between"><span class="text-gray-500">Subtotal</span><span>$${subtotal}</span></div>
              <div class="flex justify-between"><span class="text-gray-500">Shipping</span><span class="text-emerald-500">Free</span></div>
              ${state.discount > 0 ? `<div class="flex justify-between text-emerald-500"><span>Promo (${state.promoCode})</span><span>-$${state.discount}</span></div>` : ''}
            </div>
            <div class="flex gap-2 my-4">
              <input id="promoInput" value="${state.promoCode}" placeholder="Promo code (SUMMER)" class="flex-1 px-3 py-2 rounded-lg bg-gray-100 dark:bg-[#111111] border border-gray-200 dark:border-[#262626] text-xs focus:outline-none" />
              <button onclick="applyPromoCode()" class="px-3.5 py-2 rounded-lg border border-gray-300 dark:border-[#333] text-xs font-semibold">Apply</button>
            </div>
            <div class="flex justify-between text-base font-bold mb-5"><span>Total</span><span>USD $${total}</span></div>
            <button onclick="simulateCheckout()" class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition">Checkout</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderAccount() {
  const tab = state.accountTab;
  const filteredOrders = state.orders.filter(o => {
    if (state.orderTab === 'open') return o.status !== 'Delivered' && o.status !== 'Cancelled';
    if (state.orderTab === 'cancelled') return o.status === 'Cancelled';
    return true;
  });

  return `
    <section class="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
        <aside class="md:col-span-3">
          <div class="p-4 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626] space-y-1 text-sm">
            <h2 class="px-3 py-2 font-bold text-base">Account</h2>
            ${[['info', 'Personal Info'], ['orders', 'Orders'], ['addresses', 'Addresses']].map(([k, label]) => `
              <button onclick="state.accountTab='${k}'; render();" class="w-full text-left px-3 py-2.5 rounded-xl font-medium transition ${tab === k ? 'bg-zinc-900 text-white dark:bg-white dark:text-[#111111]' : 'hover:bg-gray-100 dark:hover:bg-[#262626]'}">${label}</button>
            `).join('')}
            <button onclick="navigate('cart')" class="w-full text-left px-3 py-2.5 rounded-xl font-medium hover:bg-gray-100 dark:hover:bg-[#262626]">Cart</button>
            <button onclick="showToast('Logged out (Demo Mode)')" class="w-full text-left px-3 py-2.5 rounded-xl font-medium text-rose-500 hover:bg-rose-500/10">Logout</button>
          </div>
        </aside>
        <div class="md:col-span-9">
          ${tab === 'info' ? `
            <div class="p-6 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626]">
              <div class="flex items-center gap-4 mb-6">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80" class="w-16 h-16 rounded-full object-cover" />
                <div><h3 class="text-lg font-bold">${state.user.name}</h3><p class="text-xs text-gray-500">${state.user.email}</p></div>
              </div>
              <div class="divide-y divide-gray-200 dark:divide-[#262626] text-sm">
                ${[['name', 'Name', state.user.name], ['email', 'Email', state.user.email], ['phone', 'Phone', state.user.phone]].map(([field, label, val]) => `
                  <div class="py-4 flex items-center justify-between gap-4">
                    <div class="flex-1"><p class="text-xs text-gray-500">${label}</p><input id="userField_${field}" value="${val}" class="mt-1 w-full max-w-md px-3 py-2 rounded-lg bg-gray-100 dark:bg-[#111111] border border-gray-200 dark:border-[#262626] text-sm focus:outline-none" /></div>
                    <button onclick="saveUserField('${field}')" class="text-xs font-semibold text-blue-500 hover:underline">Save</button>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
          ${tab === 'orders' ? `
            <div class="space-y-4">
              <div class="flex gap-2 mb-4">${[['all','Orders'],['open','Open orders'],['cancelled','Cancelled']].map(([k, lbl]) => `<button onclick="state.orderTab='${k}'; render();" class="px-4 py-1.5 rounded-full text-xs font-semibold border ${state.orderTab===k ? 'bg-zinc-900 text-white dark:bg-white dark:text-[#111111]' : 'border-gray-300 dark:border-[#333]'}">${lbl}</button>`).join('')}</div>
              ${filteredOrders.map(o => `
                <div class="p-6 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626]">
                  <div class="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-200 dark:border-[#262626] text-xs">
                    <div><span class="text-gray-500">Order #</span> <strong>${o.id}</strong></div>
                    <div><span class="text-gray-500">Date:</span> ${o.date}</div>
                    <div><span class="text-gray-500">Total:</span> <strong>$${o.total}</strong></div>
                    <span class="px-2.5 py-1 rounded-full font-semibold ${o.status==='Cancelled' ? 'bg-rose-500/15 text-rose-500' : 'bg-emerald-500/15 text-emerald-500'}">${o.status}</span>
                  </div>
                  <div class="space-y-3 mt-4">${o.items.map(it => `<div class="flex items-center gap-4"><img src="${it.img}" class="w-14 h-16 rounded-lg object-cover" /><div class="flex-1 text-xs"><p class="font-bold text-sm">${it.title}</p><p class="text-gray-500">${it.color} · Size ${it.size} · Qty ${it.qty}</p></div><button onclick="addToCart('${it.id}','${it.color}','${it.size}')" class="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-[#333] text-xs font-semibold">Buy it again</button></div>`).join('')}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}
          ${tab === 'addresses' ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              ${state.addresses.map(a => `
                <div class="p-5 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626] flex flex-col justify-between gap-4">
                  <div>
                    <div class="flex items-center justify-between mb-2"><h4 class="font-bold text-sm">${a.label}</h4>${a.isDefault ? `<span class="px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-500 text-[10px] font-bold">Default</span>` : ''}</div>
                    <p class="text-xs text-gray-500 leading-relaxed">${a.name}<br/>${a.street}<br/>${a.city}, ${a.state} ${a.zip}<br/>${a.phone}</p>
                  </div>
                  <div class="flex flex-wrap gap-3 text-xs pt-3 border-t border-gray-200 dark:border-[#262626]">
                    <button onclick="openAddressModal('${a.id}')" class="font-semibold hover:text-blue-500">Edit</button>
                    <button onclick="removeAddress('${a.id}')" class="text-rose-500 hover:underline">Remove</button>
                    ${!a.isDefault ? `<button onclick="setDefaultAddress('${a.id}')" class="text-gray-500 hover:text-white">Set as default</button>` : ''}
                  </div>
                </div>
              `).join('')}
              <button onclick="openAddressModal(null)" class="p-6 rounded-2xl border-2 border-dashed border-gray-300 dark:border-[#333] hover:border-rose-500 transition flex flex-col items-center justify-center gap-2 min-h-[180px] text-sm font-semibold text-gray-500 hover:text-white"><span class="text-2xl">+</span><span>Add address</span></button>
            </div>
          ` : ''}
        </div>
      </div>
    </section>
  `;
}

function saveUserField(field) {
  const val = document.getElementById(`userField_${field}`).value.trim();
  if (!val) return;
  state.user[field] = val;
  saveState();
  document.getElementById('dropdownUserName').textContent = state.user.name;
  document.getElementById('dropdownUserEmail').textContent = state.user.email;
  showToast(`Updated ${field}`);
}

function openAddressModal(id) {
  const addr = id ? state.addresses.find(a => a.id === id) : null;
  document.getElementById('addressModalTitle').textContent = addr ? 'Edit Address' : 'Add Address';
  document.getElementById('addrId').value = addr ? addr.id : '';
  document.getElementById('addrLabel').value = addr ? addr.label : '';
  document.getElementById('addrName').value = addr ? addr.name : state.user.name;
  document.getElementById('addrStreet').value = addr ? addr.street : '';
  document.getElementById('addrCity').value = addr ? addr.city : '';
  document.getElementById('addrState').value = addr ? addr.state : '';
  document.getElementById('addrZip').value = addr ? addr.zip : '';
  document.getElementById('addrPhone').value = addr ? addr.phone : state.user.phone;
  document.getElementById('addrDefault').checked = addr ? addr.isDefault : false;
  document.getElementById('addressModal').classList.remove('hidden');
}

function closeAddressModal() { document.getElementById('addressModal').classList.add('hidden'); }

function saveAddress(e) {
  e.preventDefault();
  const id = document.getElementById('addrId').value || `addr-${Date.now()}`;
  const isDefault = document.getElementById('addrDefault').checked;
  const entry = {
    id, label: document.getElementById('addrLabel').value.trim(), name: document.getElementById('addrName').value.trim(),
    street: document.getElementById('addrStreet').value.trim(), city: document.getElementById('addrCity').value.trim(),
    state: document.getElementById('addrState').value.trim(), zip: document.getElementById('addrZip').value.trim(),
    phone: document.getElementById('addrPhone').value.trim(), isDefault
  };
  if (isDefault) state.addresses.forEach(a => a.isDefault = false);
  const idx = state.addresses.findIndex(a => a.id === id);
  if (idx > -1) state.addresses[idx] = entry; else state.addresses.push(entry);
  saveState();
  closeAddressModal();
  showToast('Address saved!');
  render();
}

function setDefaultAddress(id) { state.addresses.forEach(a => a.isDefault = a.id === id); saveState(); showToast('Default address updated'); render(); }
function removeAddress(id) { state.addresses = state.addresses.filter(a => a.id !== id); saveState(); showToast('Address removed'); render(); }

function render() {
  const main = document.getElementById('appMain');
  if (state.view === 'home') main.innerHTML = renderHome();
  else if (state.view === 'shop') main.innerHTML = renderShop();
  else if (state.view === 'product') main.innerHTML = renderProductDetail();
  else if (state.view === 'cart') main.innerHTML = renderCartPage();
  else if (state.view === 'account') main.innerHTML = renderAccount();
}

window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateCartBadge();
  document.getElementById('dropdownUserName').textContent = state.user.name;
  document.getElementById('dropdownUserEmail').textContent = state.user.email;
  loadCatalog();
});
