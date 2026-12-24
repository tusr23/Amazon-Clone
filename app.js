// ========================================================
// AMAZON CLONE - REALISTIC STOREFRONT SCRIPT
// ========================================================

const $ = (id) => document.getElementById(id);

const FREE_SHIPPING_THRESHOLD = 35;
const STANDARD_SHIPPING_FEE = 5.99;
const TAX_RATE = 0.08;

const store = {
  get: (key, defaultValue = null) => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : defaultValue;
    } catch (error) {
      console.warn(`Storage get error for key "${key}":`, error);
      return defaultValue;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Storage set error for key "${key}":`, error);
    }
  },
  str: (key, defaultValue = '') => {
    try {
      return localStorage.getItem(key) || defaultValue;
    } catch (error) {
      return defaultValue;
    }
  }
};

// --------------------------------------------------------
// 1. PRODUCTS CATALOG & SPECS
// --------------------------------------------------------
const products = [
  { id: 1, title: "Wireless Noise-Canceling Headphones", category: "electronics", price: 49.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
  { id: 2, title: "Smart Fitness Watch with Heart Rate", category: "electronics", price: 79.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" },
  { id: 3, title: "Portable Waterproof Bluetooth Speaker", category: "electronics", price: 34.99, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400" },
  { id: 4, title: "3-in-1 Fast Wireless Charging Stand", category: "electronics", price: 27.99, image: "https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?w=400" },
  { id: 5, title: "RGB Wireless Gaming Controller", category: "gaming", price: 44.99, image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=400" },
  { id: 6, title: "Mechanical Backlit Gaming Keyboard", category: "gaming", price: 59.99, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400" },
  { id: 7, title: "Pro Surround Sound Gaming Headset", category: "gaming", price: 39.99, image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=400" },
  { id: 8, title: "Lightweight Breathable Running Shoes", category: "fashion", price: 59.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
  { id: 9, title: "Classic Men's Quartz Leather Watch", category: "fashion", price: 39.99, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400" },
  { id: 10, title: "Polarized Retro UV400 Sunglasses", category: "fashion", price: 18.99, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400" },
  { id: 11, title: "Water-Resistant Travel Laptop Backpack", category: "fashion", price: 32.99, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400" },
  { id: 12, title: "Espresso & Cappuccino Coffee Maker", category: "home", price: 89.99, image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400" },
  { id: 13, title: "Digital Touchscreen Air Fryer 4-Quart", category: "home", price: 69.99, image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=400" },
  { id: 14, title: "Stainless Steel Vacuum Water Bottle", category: "home", price: 19.99, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400" },
  { id: 15, title: "Atomic Habits Bestseller Hardcover", category: "books", price: 14.99, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400" },
  { id: 16, title: "The Psychology of Money Paperback", category: "books", price: 15.99, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400" },
  { id: 17, title: "Vitamin C Radiance Face Serum 30ml", category: "beauty", price: 16.99, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400" },
  { id: 18, title: "Ionic Ceramic Salon Hair Dryer", category: "beauty", price: 36.99, image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400" }
];

const productSpecs = {
  1: { brand: "Sony SoundCore", rating: 4.8, reviews: 3420, oldPrice: 69.99, stock: 4, badge: "bestseller", bought: "5K+ bought in past month", features: ["Industry-leading Active Noise Cancellation with dual mics", "Up to 40 hours playtime with USB-C quick charge", "Plush protein leather memory foam ear cushions", "Bluetooth 5.3 multipoint audio connectivity"] },
  2: { brand: "FitPro Tech", rating: 4.7, reviews: 1890, oldPrice: 99.99, stock: 8, badge: "choice", bought: "2K+ bought in past month", features: ["All-day real-time heart rate & SpO2 blood oxygen tracking", "1.78\" Vibrant AMOLED display with customizable dials", "IP68 water resistant with 14-day ultra-long battery life", "Smart notifications for calls, texts, and sports apps"] },
  3: { brand: "JBL Audio", rating: 4.6, reviews: 2110, oldPrice: 49.99, stock: 12, badge: "deal", bought: "3K+ bought in past month", features: ["Rich 360-degree punchy bass with dual passive radiators", "Rugged IPX7 waterproof & dustproof outdoor chassis", "Up to 16 hours continuous playtime per charge", "Built-in noise-canceling microphone for speakerphone"] },
  4: { brand: "Anker Power", rating: 4.5, reviews: 940, oldPrice: 39.99, stock: 6, badge: "deal", bought: "1K+ bought in past month", features: ["Fast 15W wireless charging for phone, watch & earbuds", "Intelligent safety system with overcharge temperature control", "Case-friendly wireless induction design up to 5mm", "Sleek weighted anti-slip aluminum alloy base"] },
  5: { brand: "SteelPlay Gaming", rating: 4.9, reviews: 4210, oldPrice: 59.99, stock: 5, badge: "bestseller", bought: "4K+ bought in past month", features: ["Zero-drift Hall Effect magnetic triggers and joysticks", "Customizable dynamic RGB lighting with 6 color modes", "Ultra-low latency 2.4GHz wireless plus Bluetooth multi-platform", "Textured ergonomic rubber grips for competitive marathons"] },
  6: { brand: "Razer Mech", rating: 4.8, reviews: 3100, oldPrice: 79.99, stock: 7, badge: "choice", bought: "2K+ bought in past month", features: ["Tactile clicky mechanical switches rated for 80M keystrokes", "Full RGB per-key backlighting with dynamic reactive animations", "Durable aircraft-grade aluminum alloy top plate construction", "Detachable braided USB-C cable for easy travel"] },
  7: { brand: "HyperSound", rating: 4.6, reviews: 1450, oldPrice: 54.99, stock: 10, badge: "deal", bought: "1K+ bought in past month", features: ["Immersive 7.1 virtual surround sound with 50mm drivers", "Noise-canceling detachable microphone with LED mute indicator", "Breathable memory foam ear pads for pressure-free gaming", "Universal 3.5mm and USB compatibility with PC and consoles"] },
  8: { brand: "SwiftRun Athletic", rating: 4.7, reviews: 5200, oldPrice: 85.00, stock: 3, badge: "bestseller", bought: "6K+ bought in past month", features: ["Ultra-responsive air-cushioned foam midsole for soft landings", "Engineered lightweight mesh upper for 360-degree breathability", "Durable grooved rubber traction outsole for wet and dry pavement", "Reinforced heel support counter to prevent pronation"] },
  9: { brand: "Fossil Quartz", rating: 4.5, reviews: 880, oldPrice: 59.99, stock: 9, badge: "deal", bought: "800+ bought in past month", features: ["Precision Japanese quartz three-hand movement mechanism", "Genuine brown stitched leather strap with stainless steel buckle", "Scratch-resistant hardened mineral crystal glass dial", "Water resistant to 50 meters (165 ft) for recreational swimming"] },
  10: { brand: "Ray-Style", rating: 4.4, reviews: 1620, oldPrice: 29.99, stock: 15, badge: "deal", bought: "3K+ bought in past month", features: ["100% UV400 protective polarized lenses blocking 99.9% UVA/UVB", "Durable lightweight polycarbonate frame with spring-hinge arms", "Eliminates glare from water, snow, and driving surfaces", "Includes protective hardshell travel case and cleaning cloth"] },
  11: { brand: "SwissGear Travel", rating: 4.8, reviews: 2940, oldPrice: 48.99, stock: 6, badge: "choice", bought: "4K+ bought in past month", features: ["Padded dedicated laptop compartment holding up to 17-inch laptops", "Water-resistant ballistic nylon exterior with anti-theft pockets", "Built-in external USB charging port with internal pass-through", "Ergonomic air-mesh ventilated back panel and luggage strap"] },
  12: { brand: "De'Longhi Brew", rating: 4.7, reviews: 3870, oldPrice: 129.99, stock: 4, badge: "choice", bought: "2K+ bought in past month", features: ["Authentic 15-bar Italian pump for optimal espresso extraction", "Manual swivel steam frothing wand for rich creamy lattes", "Removable 44-ounce transparent water reservoir for easy refills", "Dual-wall stainless steel filter holder for 1 or 2 shots"] },
  13: { brand: "Ninja AirFlow", rating: 4.9, reviews: 6410, oldPrice: 99.99, stock: 5, badge: "bestseller", bought: "10K+ bought in past month", features: ["Rapid 360-degree cyclonic air circulation with 75% less oil", "4-Quart nonstick ceramic-coated basket holds 2 lbs of food", "One-touch digital touchscreen with 6 customizable cooking presets", "Dishwasher-safe removable basket for 60-second cleanup"] },
  14: { brand: "Hydro Flask", rating: 4.6, reviews: 1730, oldPrice: 28.00, stock: 14, badge: "deal", bought: "3K+ bought in past month", features: ["TempShield double-wall vacuum keeps cold 24h or hot 12h", "18/8 pro-grade food-safe stainless steel with zero flavor transfer", "ColorLast powder-coat finish won't sweat, slip, or fade", "100% leakproof flex cap with flexible TPU carry strap"] },
  15: { brand: "Penguin Random", rating: 4.9, reviews: 18400, oldPrice: 27.00, stock: 20, badge: "bestseller", bought: "20K+ bought in past month", features: ["#1 New York Times Bestseller by James Clear with 15M+ copies sold", "Proven framework for forming good habits and 1% daily improvement", "Includes practical habit tracking scorecards and actionable tools", "Deluxe embossed hardcover presentation with gold foil accents"] },
  16: { brand: "Harriman House", rating: 4.8, reviews: 12100, oldPrice: 22.00, stock: 18, badge: "bestseller", bought: "10K+ bought in past month", features: ["Acclaimed international bestseller by author Morgan Housel", "19 short compelling stories exploring how people think about money", "Timeless lessons on greed, risk, compounding, and financial freedom", "Compact readable paperback printed on acid-free archival paper"] },
  17: { brand: "TruSkin Organics", rating: 4.6, reviews: 2280, oldPrice: 24.99, stock: 11, badge: "choice", bought: "7K+ bought in past month", features: ["Potent 20% Vitamin C + Hyaluronic Acid & Vitamin E radiance formula", "Formulated to target dark spots, fine lines, and brighten skin tone", "Plant-based, cruelty-free, paraben-free, and dermatologist-tested", "Gentle non-greasy formula suitable for all skin types"] },
  18: { brand: "Revlon Salon", rating: 4.7, reviews: 3150, oldPrice: 52.00, stock: 7, badge: "deal", bought: "5K+ bought in past month", features: ["1875-Watt professional ionic ceramic motor cuts drying time in half", "Tourmaline ionic technology tames frizz and seals cuticles for shine", "3 heat / 2 speed settings plus cold shot lock button to set style", "Includes styling smoothing concentrator nozzle and diffuser"] }
};

function getProductSpec(product) {
  return productSpecs[product.id] || {
    brand: product.category.toUpperCase(),
    rating: 4.7,
    reviews: 1200,
    oldPrice: Number((product.price * 1.25).toFixed(2)),
    stock: 10,
    badge: "choice",
    bought: "500+ bought in past month",
    features: [
      "Premium quality materials engineered for longevity",
      "Fast and free shipping on eligible orders",
      "Amazon customer satisfaction guaranteed"
    ]
  };
}

// --------------------------------------------------------
// 2. FORMATTING HELPERS
// --------------------------------------------------------
function renderStars(rating) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.4;
  const empty = 5 - full - (hasHalf ? 1 : 0);
  return (
    '<i class="fa-solid fa-star"></i>'.repeat(full) +
    (hasHalf ? '<i class="fa-solid fa-star-half-stroke"></i>' : '') +
    '<i class="fa-regular fa-star"></i>'.repeat(empty)
  );
}

function formatAmazonPrice(price) {
  const [whole, fraction] = price.toFixed(2).split('.');
  return `
    <span class="amazon-price">
      <span class="price-symbol">$</span>
      <span class="price-whole">${whole}</span>
      <span class="price-fraction">${fraction}</span>
    </span>
  `;
}

function renderCardBadge(badgeType, discountPct) {
  if (badgeType === 'bestseller') {
    return `<span class="card-tag bestseller">Best Seller</span>`;
  }
  if (badgeType === 'choice') {
    return `<span class="card-tag choice">Amazon's <span>Choice</span></span>`;
  }
  if (discountPct > 0) {
    return `<span class="card-tag deal">${discountPct}% off • Deal</span>`;
  }
  return `<span></span>`;
}

// --------------------------------------------------------
// 3. PRODUCT GRID & DEALS STRIP RENDERING
// --------------------------------------------------------
let wishlist = store.get('amazon_clone_wishlist', []);

function isWishlisted(id) {
  return wishlist.includes(id);
}

function updateWishlistBadges() {
  const count = wishlist.length;
  const subnavBadge = $('subnav-wishlist-count');
  const dropdownBadge = $('dropdown-wishlist-count');
  if (subnavBadge) subnavBadge.innerText = count;
  if (dropdownBadge) dropdownBadge.innerText = count;
}

function toggleWishlist(id, event) {
  if (event) event.stopPropagation();
  const product = products.find((p) => p.id === id);
  if (!product) return;

  if (isWishlisted(id)) {
    wishlist = wishlist.filter((x) => x !== id);
    showToast(`Removed from Wish List`);
  } else {
    wishlist.push(id);
    showToast(`Saved "${product.title.slice(0, 22)}..." to Wish List`);
  }

  store.set('amazon_clone_wishlist', wishlist);
  updateWishlistBadges();
  applyFilters();

  if ($('wishlist-overlay')?.classList.contains('open')) {
    renderWishlistModal();
  }
}

function renderDealsStrip() {
  const track = $('deals-strip-track');
  if (!track) return;

  const deals = products.filter((p) => {
    const spec = getProductSpec(p);
    return spec.oldPrice > p.price;
  }).slice(0, 10);

  track.innerHTML = deals.map((p) => {
    const spec = getProductSpec(p);
    const pct = Math.round(((spec.oldPrice - p.price) / spec.oldPrice) * 100);
    return `
      <div class="deal-mini-card" onclick="openProductModal(${p.id})">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        <div class="deal-mini-badges">
          <span class="deal-pct-badge">${pct}% off</span>
          <span class="deal-limited-text">Limited time deal</span>
        </div>
        <div class="deal-mini-price">$${p.price.toFixed(2)} <del>$${spec.oldPrice.toFixed(2)}</del></div>
        <div class="deal-mini-title">${p.title}</div>
      </div>
    `;
  }).join('');
}

function scrollDealsStrip(direction) {
  const track = $('deals-strip-track');
  if (!track) return;
  track.scrollBy({ left: direction * 440, behavior: 'smooth' });
}

function renderProducts(list) {
  const grid = $('products-grid');
  const resultsCount = $('results-count');
  if (resultsCount) {
    resultsCount.innerText = list.length
      ? `1–${list.length} of ${list.length} results`
      : '0 results';
  }
  if (!grid) return;

  if (!list.length) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 44px 16px; background: var(--bg-card); border-radius: 8px; border: 1px solid var(--border);">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 2rem; color: var(--orange); margin-bottom: 10px; display: block;"></i>
        <h4 style="margin-bottom: 6px; color: var(--text-main);">No matching products found</h4>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 14px;">Try checking your spelling or use more general terms.</p>
        <button onclick="clearSearch()" class="btn-yellow" style="padding: 8px 20px;">Show All Products</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map((p) => {
    const spec = getProductSpec(p);
    const discount = spec.oldPrice ? Math.round(((spec.oldPrice - p.price) / spec.oldPrice) * 100) : 0;
    const saved = isWishlisted(p.id);
    const freeThresholdText = p.price >= FREE_SHIPPING_THRESHOLD
      ? '<b>FREE delivery Tomorrow</b>'
      : 'FREE delivery on $35+';

    return `
      <div class="card" onclick="openProductModal(${p.id})">
        <div class="card-top-badges">
          ${renderCardBadge(spec.badge, discount)}
          <button
            class="wishlist-heart-btn ${saved ? 'saved' : ''}"
            onclick="toggleWishlist(${p.id}, event)"
            aria-label="${saved ? 'Remove from Wish List' : 'Save to Wish List'}"
            title="${saved ? 'Saved in Wish List' : 'Save to Wish List'}"
          >
            <i class="fa-${saved ? 'solid' : 'regular'} fa-heart"></i>
          </button>
        </div>

        <div class="card-img-wrap">
          <img src="${p.image}" alt="${p.title}" loading="lazy">
          <button class="quick-view-badge" onclick="event.stopPropagation(); openProductModal(${p.id})" aria-label="Quick preview of ${p.title}">
            <i class="fa-solid fa-eye"></i> Quick View
          </button>
        </div>

        <div class="card-brand">${spec.brand}</div>
        <h4>${p.title}</h4>

        <div class="card-rating-row">
          <span class="card-stars" aria-label="${spec.rating} out of 5 stars">${renderStars(spec.rating)}</span>
          <span class="card-review-count">${spec.reviews.toLocaleString()}</span>
        </div>

        <div class="card-bought-line">${spec.bought}</div>

        <div class="card-price-row">
          ${formatAmazonPrice(p.price)}
          ${spec.oldPrice ? `<span class="card-old-price">List: $${spec.oldPrice.toFixed(2)}</span>` : ''}
          ${discount > 0 ? `<span class="card-save-pct">(${discount}% off)</span>` : ''}
        </div>

        <div class="card-delivery-line">
          <span class="prime-inline-badge"><i class="fa-solid fa-check"></i>prime</span>
          ${freeThresholdText}
        </div>

        <button class="buy-btn" onclick="event.stopPropagation(); addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  }).join('');
}

// --------------------------------------------------------
// 4. CART MANAGEMENT (PERSISTED & GROUPED BY QUANTITY)
// --------------------------------------------------------
function loadNormalizedCart() {
  const raw = store.get('amazon_clone_cart', []);
  if (!Array.isArray(raw)) return [];
  const grouped = new Map();
  raw.forEach((entry) => {
    const id = typeof entry === 'number' ? entry : entry?.id;
    const qty = typeof entry === 'object' && entry?.qty ? Number(entry.qty) : 1;
    if (!id || !products.some((p) => p.id === id) || qty <= 0) return;
    grouped.set(id, (grouped.get(id) || 0) + qty);
  });
  return Array.from(grouped.entries()).map(([id, qty]) => ({ id, qty }));
}

let cart = loadNormalizedCart();

function saveCart() {
  store.set('amazon_clone_cart', cart);
}

function getCartTotals() {
  let totalItems = 0;
  let subtotal = 0;
  cart.forEach((entry) => {
    const product = products.find((p) => p.id === entry.id);
    if (product) {
      totalItems += entry.qty;
      subtotal += product.price * entry.qty;
    }
  });
  const qualifiesFreeShipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping = qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const tax = subtotal * TAX_RATE;
  const grandTotal = subtotal + shipping + tax;
  return { totalItems, subtotal, shipping, tax, grandTotal, qualifiesFreeShipping };
}

function addToCart(id, qty = 1) {
  const item = products.find((p) => p.id === id);
  if (!item) return;

  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, qty });
  }

  saveCart();
  updateCart();
  const prefix = qty > 1 ? `${qty}x ` : '';
  showToast(`Added ${prefix}"${item.title.slice(0, 22)}..." to cart!`);
}

function changeCartQty(id, delta) {
  const index = cart.findIndex((c) => c.id === id);
  if (index === -1) return;

  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
  updateCart();
}

function removeCartProduct(id) {
  cart = cart.filter((c) => c.id !== id);
  saveCart();
  updateCart();
}

function saveForLaterFromCart(id) {
  if (!isWishlisted(id)) {
    wishlist.push(id);
    store.set('amazon_clone_wishlist', wishlist);
    updateWishlistBadges();
  }
  removeCartProduct(id);
  applyFilters();
  showToast('Saved item to your Wish List!');
}

function updateCart() {
  const { totalItems, subtotal, shipping, tax, grandTotal } = getCartTotals();

  const countEl = $('cart-count');
  if (countEl) countEl.innerText = totalItems;

  const headerSub = $('cart-header-sub');
  if (headerSub) headerSub.innerText = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;

  const subtotalCountEl = $('cart-subtotal-count');
  if (subtotalCountEl) subtotalCountEl.innerText = totalItems;

  // Shipping progress bar
  const shippingText = $('cart-shipping-text');
  const progressFill = $('shipping-progress-fill');
  if (shippingText && progressFill) {
    if (subtotal === 0) {
      shippingText.innerHTML = `Add <b>$${FREE_SHIPPING_THRESHOLD.toFixed(2)}</b> of eligible items to qualify for FREE Shipping.`;
      progressFill.style.width = '0%';
    } else if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      shippingText.innerHTML = `<b>Your order qualifies for FREE Shipping!</b>`;
      progressFill.style.width = '100%';
    } else {
      const remaining = (FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2);
      const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
      shippingText.innerHTML = `Add <b>$${remaining}</b> more for <b>FREE Shipping</b>.`;
      progressFill.style.width = `${pct}%`;
    }
  }

  const itemsEl = $('cart-items');
  if (itemsEl) {
    if (cart.length > 0) {
      itemsEl.innerHTML = cart.map((entry) => {
        const p = products.find((prod) => prod.id === entry.id);
        if (!p) return '';
        return `
          <div class="cart-item-card">
            <img src="${p.image}" alt="${p.title}">
            <div class="cart-item-info">
              <div class="cart-item-title" onclick="toggleCart(); openProductModal(${p.id})">${p.title}</div>
              <div class="cart-item-stock">In Stock • <span class="prime-inline-badge"><i class="fa-solid fa-check"></i>prime</span></div>
              <div class="cart-item-price">$${(p.price * entry.qty).toFixed(2)}</div>
              <div class="cart-item-controls">
                <div class="qty-stepper">
                  <button onclick="changeCartQty(${p.id}, -1)" aria-label="Decrease quantity">−</button>
                  <span>${entry.qty}</span>
                  <button onclick="changeCartQty(${p.id}, 1)" aria-label="Increase quantity">+</button>
                </div>
                <button class="cart-text-action" onclick="removeCartProduct(${p.id})">Delete</button>
                <button class="cart-text-action" onclick="saveForLaterFromCart(${p.id})">Save for later</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    } else {
      itemsEl.innerHTML = `
        <div style="text-align:center; padding:40px 16px; color:var(--text-muted);">
          <i class="fa-solid fa-cart-shopping" style="font-size:2.2rem; opacity:0.45; margin-bottom:10px; display:block;"></i>
          <p style="font-weight:700; color:var(--text-main); margin-bottom:4px;">Your Amazon Cart is empty</p>
          <p style="font-size:0.82rem;">Browse Today's Deals or add items to get started.</p>
        </div>
      `;
    }
  }

  if ($('cart-subtotal')) $('cart-subtotal').innerText = `$${subtotal.toFixed(2)}`;
  if ($('cart-shipping-fee')) $('cart-shipping-fee').innerText = subtotal === 0 ? '$0.00' : (shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`);
  if ($('cart-tax')) $('cart-tax').innerText = `$${tax.toFixed(2)}`;
  if ($('cart-total')) $('cart-total').innerText = `$${grandTotal.toFixed(2)}`;
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  updateCart();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCart();
}

function toggleCart() {
  $('cart-drawer')?.classList.toggle('open');
  $('cart-overlay')?.classList.toggle('open');
}

function checkout() {
  if (!cart.length) {
    showToast('Your cart is empty! Add items before checking out.');
    return;
  }

  toggleCart();
  openCheckoutModal();
}

// --------------------------------------------------------
// 5. CHECKOUT & ORDER PLACEMENT
// --------------------------------------------------------
const defaultOrders = [
  {
    id: '114-8932471-0491822',
    placedLabel: 'Yesterday',
    total: 49.99,
    productId: 1,
    title: 'Wireless Noise-Canceling Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200',
    status: 'delivered',
    statusText: 'Delivered yesterday',
    note: 'Package was handed directly to resident.'
  },
  {
    id: '114-5542893-7721045',
    placedLabel: '3 days ago',
    total: 79.99,
    productId: 2,
    title: 'Smart Fitness Watch with Heart Rate',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200',
    status: 'in-transit',
    statusText: 'Arriving Tomorrow by 9 PM',
    note: 'Carrier: Amazon Logistics (Tracking: TBA39812401)'
  }
];

let userOrders = store.get('amazon_clone_orders', defaultOrders);

function openCheckoutModal() {
  const body = $('checkout-modal-body');
  if (!body) return;

  const { totalItems, subtotal, shipping, tax, grandTotal } = getCartTotals();
  const recipient = currentUser ? currentUser.name : 'Guest Shopper';
  const deliverTo = $('delivery-location-label')?.innerText || 'Worldwide';

  const itemsHtml = cart.map((entry) => {
    const p = products.find((prod) => prod.id === entry.id);
    if (!p) return '';
    return `
      <div class="checkout-item-row">
        <img src="${p.image}" alt="${p.title}">
        <div style="flex:1;">
          <b>${p.title}</b>
          <div style="color:var(--text-muted); font-size:0.76rem;">Qty: ${entry.qty} • $${p.price.toFixed(2)} each</div>
        </div>
        <b>$${(p.price * entry.qty).toFixed(2)}</b>
      </div>
    `;
  }).join('');

  body.innerHTML = `
    <div class="checkout-step">
      <div class="checkout-step-head">
        <h4>1. Shipping address</h4>
        <button class="cart-text-action" onclick="closeCheckoutModal(); openLocationModal();">Change</button>
      </div>
      <p><b>${recipient}</b><br>410 Terry Ave N, Seattle, WA • Deliver to: <b>${deliverTo}</b></p>
    </div>

    <div class="checkout-step">
      <div class="checkout-step-head">
        <h4>2. Payment method</h4>
        <span style="font-size:0.76rem; color:#067d62; font-weight:700;"><i class="fa-solid fa-shield-halved"></i> Encrypted</span>
      </div>
      <p><i class="fa-brands fa-cc-visa" style="font-size:1.1rem; margin-right:6px;"></i> <b>Amazon Rewards Visa</b> ending in 4242</p>
    </div>

    <div class="checkout-step">
      <div class="checkout-step-head">
        <h4>3. Review items &amp; delivery (${totalItems} ${totalItems === 1 ? 'item' : 'items'})</h4>
        <span style="font-size:0.78rem; color:#067d62; font-weight:700;">Guaranteed delivery: Tomorrow</span>
      </div>
      <div class="checkout-items-preview">${itemsHtml}</div>
    </div>

    <div class="checkout-summary-box">
      <div>
        <div style="font-size:0.8rem; color:var(--text-muted);">
          Items: $${subtotal.toFixed(2)} • Shipping: ${shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`} • Tax: $${tax.toFixed(2)}
        </div>
        <div class="checkout-grand-total">Order total: $${grandTotal.toFixed(2)}</div>
      </div>
      <button class="btn-yellow" style="padding:10px 24px; font-size:0.92rem;" onclick="placeOrder()">
        <i class="fa-solid fa-check"></i> Place your order
      </button>
    </div>
  `;

  toggleModal('checkout-overlay', true);
}

function closeCheckoutModal(event) {
  closeModalOnBackdrop(event, 'checkout-overlay', 'orders-close-btn');
}

function placeOrder() {
  if (!cart.length) return;
  const { grandTotal } = getCartTotals();
  const firstProduct = products.find((p) => p.id === cart[0].id);
  const itemCount = cart.reduce((acc, c) => acc + c.qty, 0);

  const randomSegment = Math.floor(1000000 + Math.random() * 9000000);
  const newOrder = {
    id: `114-${randomSegment}-8421099`,
    placedLabel: 'Just now',
    total: Number(grandTotal.toFixed(2)),
    productId: firstProduct?.id || 1,
    title: itemCount > 1
      ? `${firstProduct?.title || 'Order'} (+${itemCount - 1} more ${itemCount - 1 === 1 ? 'item' : 'items'})`
      : (firstProduct?.title || 'Amazon Order'),
    image: firstProduct?.image || products[0].image,
    status: 'in-transit',
    statusText: 'Preparing for shipment • Arriving Tomorrow',
    note: `Delivering to ${$('delivery-location-label')?.innerText || 'Worldwide'}`
  };

  userOrders.unshift(newOrder);
  store.set('amazon_clone_orders', userOrders);

  clearCart();
  toggleModal('checkout-overlay', false);
  showToast(`Order #${newOrder.id.slice(0, 11)} placed! Thank you!`);
  showOrdersModal();
}

// --------------------------------------------------------
// 6. CATEGORIES, SORTING & SEARCH AUTOCOMPLETE
// --------------------------------------------------------
let currentCategory = 'all';
let currentSort = 'featured';

const categoryTitles = {
  all: 'Featured Products',
  deals: "Today's Top Deals",
  electronics: 'Electronics & Gadgets',
  fashion: 'Fashion & Apparel',
  gaming: 'Gaming & Accessories',
  home: 'Home & Kitchen Essentials',
  books: 'Books & Bestsellers',
  beauty: 'Beauty & Personal Care'
};

function updateCategoryHeading(cat) {
  const heading = $('category-title');
  if (heading) {
    heading.innerText = categoryTitles[cat] || `${cat.toUpperCase()} Products`;
  }
}

function filterCategory(cat, btn) {
  currentCategory = cat;

  document.querySelectorAll('.subnav .tab-btn').forEach((b) => b.classList.remove('active'));
  if (btn) {
    btn.classList.add('active');
  } else {
    document.querySelectorAll('.subnav .tab-btn[data-cat]').forEach((b) => {
      if (b.dataset.cat === cat) b.classList.add('active');
    });
  }

  const selector = $('search-category-select');
  if (selector) selector.value = cat;

  updateCategoryHeading(cat);
  applyFilters();
}

function filterCategoryAndScroll(cat) {
  filterCategory(cat);
  $('store-container')?.scrollIntoView({ behavior: 'smooth' });
}

function resetStoreHome() {
  clearSearch();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleCategorySelectChange(cat) {
  filterCategory(cat);
}

function handleSortChange(sortValue) {
  currentSort = sortValue;
  applyFilters();
}

function handleSearchInput(query) {
  const clearBtn = $('search-clear-btn');
  if (clearBtn) clearBtn.classList.toggle('visible', query.trim().length > 0);
  renderSearchSuggestions(query);
  applyFilters(query);
}

function handleSearchFocus() {
  const val = $('search-input')?.value || '';
  if (val.trim().length > 0) renderSearchSuggestions(val);
}

function handleSearchKeydown(event) {
  if (event.key === 'Enter') {
    closeSearchSuggestions();
    executeSearch();
  }
}

function clearSearchInputOnly() {
  const input = $('search-input');
  if (input) {
    input.value = '';
    input.focus();
  }
  $('search-clear-btn')?.classList.remove('visible');
  closeSearchSuggestions();
  applyFilters('');
}

function renderSearchSuggestions(query) {
  const box = $('search-suggestions');
  if (!box) return;
  const term = query.toLowerCase().trim();

  if (!term) {
    closeSearchSuggestions();
    return;
  }

  const matches = products
    .filter((p) => {
      const brand = getProductSpec(p).brand.toLowerCase();
      return p.title.toLowerCase().includes(term) || p.category.toLowerCase().includes(term) || brand.includes(term);
    })
    .slice(0, 6);

  if (!matches.length) {
    closeSearchSuggestions();
    return;
  }

  box.innerHTML = matches.map((p) => `
    <div class="suggestion-item" onclick="selectSearchSuggestion(${p.id})">
      <img src="${p.image}" alt="${p.title}">
      <div class="suggestion-meta">
        <span class="suggestion-title">${p.title}</span>
        <span class="suggestion-cat">in ${categoryTitles[p.category] || p.category}</span>
      </div>
      <span class="suggestion-price">$${p.price.toFixed(2)}</span>
    </div>
  `).join('');

  box.classList.add('open');
}

function selectSearchSuggestion(id) {
  closeSearchSuggestions();
  openProductModal(id);
}

function closeSearchSuggestions() {
  $('search-suggestions')?.classList.remove('open');
}

function searchProducts(query) {
  applyFilters(query);
}

function executeSearch() {
  closeSearchSuggestions();
  applyFilters();
  $('store-container')?.scrollIntoView({ behavior: 'smooth' });
}

function applyFilters(query) {
  const searchInput = $('search-input');
  const term = (query !== undefined ? query : (searchInput?.value || '')).toLowerCase().trim();

  let filtered = [...products];

  if (currentCategory === 'deals') {
    filtered = filtered.filter((p) => {
      const spec = getProductSpec(p);
      return spec.oldPrice > p.price && Math.round(((spec.oldPrice - p.price) / spec.oldPrice) * 100) >= 25;
    });
  } else if (currentCategory !== 'all') {
    filtered = filtered.filter((p) => p.category === currentCategory);
  }

  if (term) {
    filtered = filtered.filter((p) => {
      const brand = getProductSpec(p).brand.toLowerCase();
      return p.title.toLowerCase().includes(term) || p.category.toLowerCase().includes(term) || brand.includes(term);
    });
  }

  if (currentSort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'rating') {
    filtered.sort((a, b) => getProductSpec(b).rating - getProductSpec(a).rating);
  } else if (currentSort === 'bestsellers') {
    filtered.sort((a, b) => getProductSpec(b).reviews - getProductSpec(a).reviews);
  }

  const resetChip = $('reset-filter-chip');
  if (resetChip) {
    resetChip.style.display = (currentCategory !== 'all' || term.length > 0 || currentSort !== 'featured')
      ? 'inline-flex'
      : 'none';
  }

  renderProducts(filtered);
}

function clearSearch() {
  const input = $('search-input');
  if (input) input.value = '';
  $('search-clear-btn')?.classList.remove('visible');
  closeSearchSuggestions();

  currentSort = 'featured';
  const sortSelect = $('sort-select');
  if (sortSelect) sortSelect.value = 'featured';

  const selector = $('search-category-select');
  if (selector) selector.value = 'all';

  const firstTab = $('tab-featured');
  filterCategory('all', firstTab);
}

// --------------------------------------------------------
// 7. HERO CAROUSEL & SIDE MENU DRAWER
// --------------------------------------------------------
let heroSlideIndex = 0;
let heroAutoTimer = null;

function showHeroSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  heroSlideIndex = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('active', i === heroSlideIndex));
  dots.forEach((d, i) => d.classList.toggle('active', i === heroSlideIndex));
}

function moveHeroSlide(delta) {
  showHeroSlide(heroSlideIndex + delta);
  restartHeroAutoPlay();
}

function goToHeroSlide(index) {
  showHeroSlide(index);
  restartHeroAutoPlay();
}

function restartHeroAutoPlay() {
  clearInterval(heroAutoTimer);
  heroAutoTimer = setInterval(() => {
    showHeroSlide(heroSlideIndex + 1);
  }, 6000);
}

function openSideMenu() {
  $('side-menu-drawer')?.classList.add('open');
  $('side-menu-overlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSideMenu(event) {
  if (!event || event.target === event.currentTarget) {
    $('side-menu-drawer')?.classList.remove('open');
    $('side-menu-overlay')?.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function selectFromSideMenu(cat, sort = 'featured') {
  closeSideMenu();
  currentSort = sort;
  const sortSelect = $('sort-select');
  if (sortSelect) sortSelect.value = sort;
  filterCategoryAndScroll(cat);
}

// --------------------------------------------------------
// 8. TOAST NOTIFICATIONS & MODAL CONTROLLER
// --------------------------------------------------------
let toastTimer;

function showToast(message) {
  const toast = $('toast');
  if (!toast) return;
  toast.innerText = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

function toggleModal(id, forceShow) {
  const modal = $(id);
  if (!modal) return;
  const shouldOpen = forceShow !== undefined ? forceShow : !modal.classList.contains('open');
  modal.classList.toggle('open', shouldOpen);
  document.body.style.overflow = shouldOpen ? 'hidden' : '';
}

function closeModalOnBackdrop(event, modalId, closeClass) {
  if (!event || event.target === event.currentTarget || event.target?.classList.contains(closeClass)) {
    toggleModal(modalId, false);
  }
}

// --------------------------------------------------------
// 9. AUTHENTICATION STATE & ACCOUNT DROPDOWN
// --------------------------------------------------------
let currentUser = null;

function initAuth() {
  currentUser = store.get('amazon_clone_user', null);
  updateAuthUI();
}

function updateAuthUI() {
  const greeting = $('user-greeting');
  const authText = $('nav-auth-text');
  const authIcon = $('nav-auth-icon');
  const authBtn = $('nav-auth-btn');
  const footerPrompt = $('auth-footer-prompt');
  const dropdownHeader = $('dropdown-header');
  const signoutLink = $('dropdown-signout-link');
  const sideGreeting = $('side-menu-greeting');
  const sideAuthBtn = $('side-menu-auth-btn');
  const bentoSigninBox = $('bento-signin-box');

  if (currentUser) {
    if (greeting) greeting.innerText = `Hello, ${currentUser.name}`;
    if (sideGreeting) sideGreeting.innerText = `Hello, ${currentUser.name}`;
    if (sideAuthBtn) sideAuthBtn.innerText = 'Sign Out';
    if (authText) authText.innerText = 'Sign Out';
    if (authIcon) authIcon.className = 'fa-solid fa-arrow-right-from-bracket';
    if (authBtn) {
      authBtn.classList.add('logged-in');
      authBtn.title = `Signed in as ${currentUser.name}`;
    }
    if (footerPrompt) footerPrompt.style.display = 'none';
    if (dropdownHeader) {
      dropdownHeader.innerHTML = `
        <p>Hello, <strong>${currentUser.name}</strong></p>
        <small style="color:var(--text-muted);">${currentUser.email || ''}</small>
      `;
    }
    if (signoutLink) signoutLink.style.display = 'flex';
    if (bentoSigninBox) {
      bentoSigninBox.innerHTML = `
        <h3>Hi ${currentUser.name}, welcome back</h3>
        <button class="bento-signin-btn" onclick="showOrdersModal()">Track your orders</button>
      `;
    }
  } else {
    if (greeting) greeting.innerText = 'Hello, Sign in';
    if (sideGreeting) sideGreeting.innerText = 'Hello, Sign in';
    if (sideAuthBtn) sideAuthBtn.innerText = 'Sign In';
    if (authText) authText.innerText = 'Sign In';
    if (authIcon) authIcon.className = 'fa-solid fa-arrow-right-to-bracket';
    if (authBtn) {
      authBtn.classList.remove('logged-in');
      authBtn.title = 'Sign In to your Amazon account';
    }
    if (footerPrompt) footerPrompt.style.display = 'block';
    if (dropdownHeader) {
      dropdownHeader.innerHTML = `
        <p>Welcome to Amazon</p>
        <button class="dropdown-signin-btn" onclick="openLoginModal()">Sign in</button>
        <small>New customer? <a href="#" onclick="openLoginModal(); return false;">Start here.</a></small>
      `;
    }
    if (signoutLink) signoutLink.style.display = 'none';
    if (bentoSigninBox) {
      bentoSigninBox.innerHTML = `
        <h3>Sign in for the best experience</h3>
        <button class="bento-signin-btn" onclick="openLoginModal()">Sign in securely</button>
      `;
    }
  }
}

function openLoginModal() {
  closeAccountDropdown();
  toggleModal('auth-overlay', true);
  setTimeout(() => $('login-email')?.focus(), 100);
}

function closeLoginModal(event) {
  closeModalOnBackdrop(event, 'auth-overlay', 'auth-close-btn');
}

function handleAccountClick() {
  if (!currentUser) {
    openLoginModal();
  } else {
    toggleAccountDropdown();
  }
}

function handleAuthBtnClick() {
  if (currentUser) {
    logout();
  } else {
    openLoginModal();
  }
}

function toggleAccountDropdown() {
  $('account-dropdown')?.classList.toggle('open');
}

function closeAccountDropdown() {
  $('account-dropdown')?.classList.remove('open');
}

function handleLoginSubmit(event) {
  event.preventDefault();
  const email = ($('login-email')?.value || '').trim();
  if (!email) return;

  const username = email.split('@')[0];
  const capitalizedName = username.charAt(0).toUpperCase() + username.slice(1);
  currentUser = { name: capitalizedName, email };

  store.set('amazon_clone_user', currentUser);
  updateAuthUI();
  toggleModal('auth-overlay', false);
  showToast(`Welcome back, ${currentUser.name}!`);
  $('auth-form')?.reset();
}

function demoLogin() {
  currentUser = { name: 'John Doe', email: 'john.doe@amazonclone.demo' };
  store.set('amazon_clone_user', currentUser);
  updateAuthUI();
  toggleModal('auth-overlay', false);
  showToast('Signed in as John Doe (Demo Account)!');
}

function logout() {
  const name = currentUser?.name;
  currentUser = null;
  localStorage.removeItem('amazon_clone_user');
  closeAccountDropdown();
  updateAuthUI();
  showToast(name ? `Signed out ${name}. See you soon!` : 'Signed out successfully.');
}

// --------------------------------------------------------
// 10. ORDERS & WISH LIST MODALS
// --------------------------------------------------------
function handleOrdersClick() {
  if (!currentUser) {
    openLoginModal();
    showToast('Please sign in to view orders & returns.');
  } else {
    showOrdersModal();
  }
}

function renderOrders() {
  const listEl = $('orders-list');
  const countLabel = $('orders-count-label');
  if (countLabel) {
    countLabel.innerText = `Showing ${userOrders.length} recent ${userOrders.length === 1 ? 'order' : 'orders'}`;
  }
  if (!listEl) return;

  listEl.innerHTML = userOrders.map((order) => `
    <div class="order-card">
      <div class="order-card-header">
        <div><small>ORDER PLACED</small><div>${order.placedLabel}</div></div>
        <div><small>TOTAL</small><div>$${Number(order.total).toFixed(2)}</div></div>
        <div class="order-id"><small>ORDER # ${order.id}</small></div>
      </div>
      <div class="order-card-body">
        <img src="${order.image}" alt="${order.title}">
        <div class="order-details">
          <span class="status-badge ${order.status === 'delivered' ? 'delivered' : 'in-transit'}">
            <i class="fa-solid ${order.status === 'delivered' ? 'fa-circle-check' : 'fa-truck-fast'}"></i>
            ${order.statusText}
          </span>
          <h5>${order.title}</h5>
          <p>${order.note}</p>
        </div>
        <div class="order-actions">
          <button class="order-action-btn primary" onclick="showToast('${order.statusText}')"><i class="fa-solid fa-truck"></i> Track package</button>
          <button class="order-action-btn" onclick="addToCart(${order.productId}); closeOrdersModal();"><i class="fa-solid fa-rotate-right"></i> Buy it again</button>
        </div>
      </div>
    </div>
  `).join('');
}

function showOrdersModal() {
  closeAccountDropdown();
  renderOrders();
  toggleModal('orders-overlay', true);

  const info = $('orders-user-info');
  if (info && currentUser) {
    info.innerHTML = `
      <span>Signed in as <b>${currentUser.name}</b> (${currentUser.email || 'Member'})</span>
      <span class="orders-count" id="orders-count-label">Showing ${userOrders.length} recent orders</span>
    `;
  }
}

function closeOrdersModal(event) {
  closeModalOnBackdrop(event, 'orders-overlay', 'orders-close-btn');
}

function renderWishlistModal() {
  const body = $('wishlist-modal-body');
  if (!body) return;

  const savedProducts = wishlist
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  if (!savedProducts.length) {
    body.innerHTML = `
      <div style="text-align:center; padding:34px 16px; color:var(--text-muted);">
        <i class="fa-regular fa-heart" style="font-size:2.2rem; margin-bottom:10px; display:block;"></i>
        <p style="font-weight:700; color:var(--text-main); margin-bottom:6px;">Your Wish List is empty</p>
        <p style="font-size:0.84rem;">Click the heart icon on any product to save it here for later.</p>
      </div>
    `;
    return;
  }

  body.innerHTML = `
    <div class="wishlist-grid">
      ${savedProducts.map((p) => `
        <div class="wishlist-row">
          <img src="${p.image}" alt="${p.title}">
          <div class="wishlist-row-info">
            <h5>${p.title}</h5>
            <div style="font-weight:700; font-size:0.9rem;">$${p.price.toFixed(2)}</div>
          </div>
          <div class="wishlist-row-actions">
            <button class="btn-yellow" style="padding:6px 14px; font-size:0.8rem;" onclick="addToCart(${p.id}); toggleWishlist(${p.id});">Move to Cart</button>
            <button class="order-action-btn" onclick="toggleWishlist(${p.id})">Remove</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function openWishlistModal() {
  closeAccountDropdown();
  renderWishlistModal();
  toggleModal('wishlist-overlay', true);
}

function closeWishlistModal(event) {
  closeModalOnBackdrop(event, 'wishlist-overlay', 'orders-close-btn');
}

// --------------------------------------------------------
// 11. DELIVERY LOCATION
// --------------------------------------------------------
function openLocationModal() {
  closeAccountDropdown();
  toggleModal('location-overlay', true);
}

function closeLocationModal(event) {
  closeModalOnBackdrop(event, 'location-overlay', 'location-close-btn');
}

function setDeliveryCountry(country) {
  const label = $('delivery-location-label');
  if (label) label.innerText = country;
  localStorage.setItem('amazon_clone_delivery_loc', country);
  showToast(`Deliver to updated: ${country}`);
}

function applyZipCode() {
  const zip = ($('zip-code-input')?.value || '').trim();
  if (!zip) {
    showToast('Please enter a valid zip or postal code.');
    return;
  }
  setDeliveryCountry(`ZIP ${zip}`);
  toggleModal('location-overlay', false);
}

function initDeliveryLocation() {
  const loc = store.str('amazon_clone_delivery_loc');
  if (loc) {
    const label = $('delivery-location-label');
    if (label) label.innerText = loc;
    const selector = $('country-selector');
    if (selector) selector.value = loc.startsWith('ZIP') ? 'United States' : loc;
  }
}

// --------------------------------------------------------
// 12. AMAZON DARK THEME MANAGEMENT
// --------------------------------------------------------
function initTheme() {
  const saved = localStorage.getItem('amazon_clone_theme');
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  const isDark = saved ? saved === 'dark' : Boolean(prefersDark);

  applyTheme(isDark, false);

  window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('amazon_clone_theme')) {
      applyTheme(e.matches, false);
    }
  });
}

function applyTheme(isDark, notify = true) {
  document.body.classList.toggle('dark-mode', isDark);

  try {
    localStorage.setItem('amazon_clone_theme', isDark ? 'dark' : 'light');
  } catch (error) {}

  if ($('theme-label')) $('theme-label').innerText = isDark ? 'Light' : 'Dark';

  const themeBtn = $('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    themeBtn.title = isDark ? 'Switch to Light Theme' : 'Switch to Amazon Dark Theme';
  }

  if ($('dropdown-theme-text')) $('dropdown-theme-text').innerText = isDark ? 'Light Theme' : 'Dark Theme';
  if ($('footer-theme-text')) $('footer-theme-text').innerText = isDark ? 'Light Mode' : 'Dark Mode';
  if ($('footer-theme-icon')) $('footer-theme-icon').className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';

  if (notify) {
    showToast(isDark ? 'Switched to Amazon Dark Theme' : 'Switched to Light Theme');
  }
}

function toggleTheme() {
  applyTheme(!document.body.classList.contains('dark-mode'), true);
}

// --------------------------------------------------------
// 13. PRODUCT QUICK VIEW MODAL
// --------------------------------------------------------
function openProductModal(id) {
  const product = products.find((x) => x.id === id);
  if (!product) return;

  const details = getProductSpec(product);
  const discount = details.oldPrice
    ? Math.round(((details.oldPrice - product.price) / details.oldPrice) * 100)
    : 0;
  const saved = isWishlisted(product.id);
  const locationText = $('delivery-location-label')?.innerText || 'Worldwide';
  const modalBody = $('product-modal-body');

  if (modalBody) {
    modalBody.innerHTML = `
      <div class="pm-layout">
        <div class="pm-visual-col">
          <div class="pm-badge-row">
            <span class="pm-prime-badge"><i class="fa-solid fa-check"></i> prime</span>
            ${discount > 0 ? `<span class="pm-deal-badge">Save ${discount}%</span>` : ''}
          </div>
          <div class="pm-img-container">
            <img src="${product.image}" alt="${product.title}" class="pm-main-img">
          </div>
          <div class="pm-delivery-pill">
            <i class="fa-solid fa-truck-fast"></i>
            <span>FREE delivery <b>Tomorrow</b> on orders over $35</span>
          </div>
          <button class="pm-wishlist-btn ${saved ? 'saved' : ''}" id="pm-wishlist-btn" onclick="handleModalWishlist(${product.id})">
            <i class="fa-${saved ? 'solid' : 'regular'} fa-heart"></i>
            <span>${saved ? 'Saved in Wish List' : 'Add to Wish List'}</span>
          </button>
        </div>

        <div class="pm-info-col">
          <div class="pm-brand-tag">Visit the ${details.brand} Store</div>
          <h2 class="pm-title">${product.title}</h2>
          <div class="pm-rating-row">
            <span class="pm-score">${details.rating.toFixed(1)}</span>
            <span class="pm-stars">${renderStars(details.rating)}</span>
            <span class="pm-reviews-link">${details.reviews.toLocaleString()} ratings</span>
            <span class="pm-choice-badge">Amazon's <span>Choice</span></span>
          </div>

          <div class="pm-price-box">
            ${formatAmazonPrice(product.price)}
            ${details.oldPrice ? `<span class="pm-old-price">List: $${details.oldPrice.toFixed(2)}</span>` : ''}
            <span class="pm-tax-note">FREE Returns</span>
          </div>

          <div class="pm-stock-badge ${details.stock <= 5 ? 'low-stock' : 'in-stock'}">
            <i class="fa-solid fa-circle-check"></i>
            ${details.stock <= 5 ? `Only ${details.stock} left in stock - order soon.` : 'In Stock. Ships from Amazon.'}
          </div>

          <div class="pm-about-section">
            <h4>About this item</h4>
            <ul class="pm-bullets">
              ${details.features.map((feature) => `
                <li><i class="fa-solid fa-circle-dot"></i> <span>${feature}</span></li>
              `).join('')}
            </ul>
          </div>

          <div class="pm-action-box">
            <div class="pm-qty-row">
              <label for="pm-qty-select">Quantity:</label>
              <select id="pm-qty-select" class="pm-qty-select">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
              <span class="pm-shipping-loc"><i class="fa-solid fa-location-dot"></i> Deliver to <b>${locationText}</b></span>
            </div>

            <div class="pm-btn-group">
              <button class="pm-btn-cart" onclick="addToCartFromModal(${product.id})">
                <i class="fa-solid fa-cart-shopping"></i> Add to Cart
              </button>
              <button class="pm-btn-buy" onclick="buyNowFromModal(${product.id})">
                <i class="fa-solid fa-bolt"></i> Buy Now
              </button>
            </div>

            <div class="pm-guarantees">
              <span><i class="fa-solid fa-rotate-left"></i> 30-Day Returns</span>
              <span><i class="fa-solid fa-shield-halved"></i> Secure Transaction</span>
              <span><i class="fa-solid fa-box"></i> Amazon Logistics</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  toggleModal('product-modal-overlay', true);
}

function handleModalWishlist(id) {
  toggleWishlist(id);
  const btn = $('pm-wishlist-btn');
  if (!btn) return;
  const saved = isWishlisted(id);
  btn.classList.toggle('saved', saved);
  btn.innerHTML = `<i class="fa-${saved ? 'solid' : 'regular'} fa-heart"></i> <span>${saved ? 'Saved in Wish List' : 'Add to Wish List'}</span>`;
}

function closeProductModal(event) {
  closeModalOnBackdrop(event, 'product-modal-overlay', 'product-modal-close');
}

function addToCartFromModal(id) {
  const qty = parseInt($('pm-qty-select')?.value || '1', 10);
  addToCart(id, qty);
  toggleModal('product-modal-overlay', false);
}

function buyNowFromModal(id) {
  addToCartFromModal(id);
  openCheckoutModal();
}

// --------------------------------------------------------
// 14. GLOBAL EVENT LISTENERS & STARTUP
// --------------------------------------------------------
window.addEventListener('click', (event) => {
  const wrapper = document.querySelector('.account-wrapper');
  if (wrapper && !wrapper.contains(event.target)) {
    closeAccountDropdown();
  }

  const searchWrap = document.querySelector('.search-box-wrap');
  if (searchWrap && !searchWrap.contains(event.target)) {
    closeSearchSuggestions();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    ['auth-overlay', 'orders-overlay', 'wishlist-overlay', 'checkout-overlay', 'location-overlay', 'product-modal-overlay']
      .forEach((id) => toggleModal(id, false));

    if ($('cart-drawer')?.classList.contains('open')) toggleCart();
    if ($('side-menu-drawer')?.classList.contains('open')) closeSideMenu();
    closeAccountDropdown();
    closeSearchSuggestions();
  }
});

const heroCarouselEl = $('hero-carousel');
if (heroCarouselEl) {
  heroCarouselEl.addEventListener('mouseenter', () => clearInterval(heroAutoTimer));
  heroCarouselEl.addEventListener('mouseleave', restartHeroAutoPlay);
}

// App Bootstrap
initTheme();
initAuth();
initDeliveryLocation();
updateWishlistBadges();
updateCart();
renderDealsStrip();
renderProducts(products);
restartHeroAutoPlay();
