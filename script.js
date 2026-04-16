'use strict';

/* ═══════════════════════════════════════
   PRODUCT DATA — 10 fragrances
═══════════════════════════════════════ */
const products = [
  {
    id:1, name:'Rose Eternelle', tag:'Bestseller', category:'floral', gender:'women',
    notes:'Rose · Peony · White Musk', desc:'A luminous bouquet of fresh rose petals over a soft musky base — eternally feminine.',
    top:'Bergamot, Rose Bud', mid:'Peony, Jasmine', base:'White Musk, Sandalwood',
    price:3499, hours:18, sizes:['50ml','100ml'], stock:4, isNew:false,
    img:'https://provenceharmonie.fr/1878-home_default/eau-de-toilette-eternal-rose-esprit-provence-45-ml.jpg',
    rating:4.8, reviews:24
  },
  {
    id:2, name:'Oud Soir', tag:'Premium', category:'oriental', gender:'unisex',
    notes:'Oud · Amber · Sandalwood', desc:'Deep, resinous oud layered with warm amber and creamy sandalwood — a night in Marrakech.',
    top:'Saffron, Black Pepper', mid:'Rose, Oud', base:'Amber, Sandalwood, Musk',
    price:5499, hours:24, sizes:['50ml','100ml'], stock:2, isNew:false,
    img:'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80',
    rating:4.9, reviews:31
  },
  {
    id:3, name:'Iris Lumière', tag:'New', category:'floral', gender:'women',
    notes:'Iris · Violet · Musk', desc:'Powdery iris kissed with delicate violet and a sheer musk — soft, radiant, effortless.',
    top:'Bergamot, Violet Leaf', mid:'Iris, Orris Root', base:'White Musk, Cedarwood',
    price:2999, hours:14, sizes:['50ml'], stock:8, isNew:true,
    img:'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80',
    rating:4.5, reviews:12
  },
  {
    id:4, name:'Nuit de Sable', tag:'Trending', category:'nocturnal', gender:'unisex',
    notes:'Vetiver · Dark Wood · Musk', desc:'Earthy vetiver wound around dark woods and smoky musk — a desert night made wearable.',
    top:'Black Cardamom, Grapefruit', mid:'Vetiver, Cedarwood', base:'Dark Musk, Labdanum',
    price:4299, hours:20, sizes:['50ml','100ml'], stock:3, isNew:false,
    img:'data:image/jpeg;base64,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',
    rating:4.7, reviews:18
  },
  {
    id:5, name:'Pétale Doré', tag:'Bestseller', category:'floral', gender:'women',
    notes:'Peony · Jasmine · Vanilla', desc:'Lush peony and jasmine warmed by a creamy vanilla base — joyful, romantic, golden.',
    top:'Citrus, Green Apple', mid:'Peony, Jasmine', base:'Vanilla, Musk, Benzoin',
    price:3199, hours:16, sizes:['50ml','100ml'], stock:6, isNew:false,
    img:'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=600&q=80',
    rating:4.8, reviews:29
  },
  {
    id:6, name:'Minuit Rose', tag:'Premium', category:'nocturnal', gender:'women',
    notes:'Rose · Oud · Dark Amber', desc:'A midnight rose — dramatic, deeply romantic, the scent of secrets and candlelight.',
    top:'Bergamot, Davana', mid:'Rose Absolute, Oud', base:'Dark Amber, Patchouli, Musk',
    price:4999, hours:22, sizes:['50ml','100ml'], stock:1, isNew:false,
    img:'https://i.etsystatic.com/47229657/r/il/293333/6436643782/il_570xN.6436643782_immm.jpg',
    rating:5.0, reviews:16
  },
  {
    id:7, name:'Safran Blanc', tag:'New', category:'oriental', gender:'unisex',
    notes:'Saffron · White Musk · Cedar', desc:'Golden saffron wrapped in white musk and cedar — warm, exotic, and luminous.',
    top:'Saffron, Pink Pepper', mid:'Rose, Iris', base:'White Musk, Cedarwood, Amber',
    price:3799, hours:18, sizes:['50ml','100ml'], stock:5, isNew:true,
    img:'https://mdfparfums.com/cdn/shop/files/Santal_Safran.png?v=1771404640',
    rating:4.6, reviews:9
  },
  {
    id:8, name:'Fleur de Sel', tag:'Trending', category:'fresh', gender:'unisex',
    notes:'Sea Salt · Rose · Driftwood', desc:'Crisp sea salt and airy rose over driftwood — a coastal morning in a bottle.',
    top:'Sea Salt, Bergamot', mid:'Aquatic Rose, Lily', base:'Driftwood, Musk, Ambrette',
    price:2799, hours:12, sizes:['50ml'], stock:7, isNew:false,
    img:'https://fimgs.net/mdimg/perfume/social.4831.jpg',
    rating:4.4, reviews:22
  },
  {
    id:9, name:'Vetiver Noir', tag:'New', category:'woody', gender:'men',
    notes:'Vetiver · Leather · Tobacco', desc:'Dark vetiver entwined with leather and light tobacco — brooding, refined, masculine.',
    top:'Grapefruit, Cardamom', mid:'Vetiver, Leather', base:'Tobacco, Dark Musk, Oakmoss',
    price:4599, hours:24, sizes:['50ml','100ml'], stock:4, isNew:true,
    img:'https://parfumexquis.com/cdn/shop/files/Mr.VetiverUneNuitNomade_7.jpg?v=1738271053&width=1400',
    rating:4.7, reviews:14
  },
  {
    id:10, name:'Amber Mystique', tag:'Bestseller', category:'oriental', gender:'women',
    notes:'Amber · Vanilla · Benzoin', desc:'A rich amber resin warmed by sweet vanilla and smoky benzoin — opulent and enveloping.',
    top:'Mandarin, Cinnamon', mid:'Amber, Rose', base:'Vanilla, Benzoin, Musk',
    price:3999, hours:20, sizes:['50ml','100ml'], stock:5, isNew:false,
    img:'https://cdn.riah.ae/storage/upload/images/2023/11/02/6542ed8489db7.jpg',
    rating:4.9, reviews:37
  }
];

/* ═══════════════════════════════════════
   STATE
═══════════════════════════════════════ */
let cart      = [];
let wishlist  = new Set();
let reviews   = loadReviews();
let selRating = 0;
let activeChip = 'all';

/* ═══════════════════════════════════════
   PAGE ROUTING
═══════════════════════════════════════ */
function goPage(p) {
  document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
  const pg = document.getElementById('page-' + p);
  if (pg) pg.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.querySelectorAll('.nl').forEach(a => {
    a.classList.toggle('active', a.dataset.p === p);
  });
  if (p === 'landing')  { renderBestsellers(); renderNewArrivals(); renderLandingReviews(); }
  if (p === 'shop')     renderShop();
  if (p === 'wishlist') renderWishlist();
  if (p === 'checkout') renderOrderSummary();
  if (p === 'reviews')  { renderRevSummary(); renderReviews(); initStars(); }
  updateBadges();
}

/* ═══════════════════════════════════════
   NAV HELPERS
═══════════════════════════════════════ */
function toggleMenu() {
  const m = document.getElementById('mobileMenu');
  m.classList.toggle('open');
}

/* ═══════════════════════════════════════
   PRODUCT CARD BUILDER
═══════════════════════════════════════ */
function buildCard(p) {
  const inWish = wishlist.has(p.id);
  const avgRating = avgForProduct(p.id);
  const starStr = '★'.repeat(Math.round(avgRating)) + '☆'.repeat(5 - Math.round(avgRating));
  return `
    <div class="pcard" onclick="openModal(${p.id})">
      <div class="pcard-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        <div class="pcard-badges">
          <span class="badge-tag tag-${tagClass(p.tag)}">${p.tag}</span>
          ${p.isNew ? '<span class="badge-tag tag-new">New</span>' : ''}
        </div>
        ${p.stock <= 3 ? `<div class="stock-alert">Only ${p.stock} left!</div>` : ''}
        <div class="pcard-fade"></div>
      </div>
      <div class="pcard-body">
        <div class="pcard-tag">${p.category} · ${p.gender}</div>
        <div class="pcard-rating">
          <span class="stars-small">${starStr}</span>
          <span class="rating-num">(${p.reviews})</span>
        </div>
        <div class="pcard-name">${p.name}</div>
        <div class="pcard-desc">${p.notes}</div>
        <div class="pcard-footer">
          <div class="pcard-price">₹${p.price.toLocaleString('en-IN')}</div>
          <div class="pcard-actions" onclick="event.stopPropagation()">
            <button class="btn-wish ${inWish ? 'active' : ''}" onclick="toggleWish(${p.id},this)" title="Wishlist">♡</button>
            <button class="btn-cart" onclick="addToCart(${p.id})">Add</button>
          </div>
        </div>
      </div>
    </div>`;
}

function tagClass(t) {
  if (t === 'Bestseller') return 'best';
  if (t === 'New') return 'new';
  if (t === 'Trending') return 'trending';
  return 'premium';
}

/* ═══════════════════════════════════════
   LANDING — BESTSELLERS & NEW ARRIVALS
═══════════════════════════════════════ */
function renderBestsellers() {
  const el = document.getElementById('bestsellerGrid');
  if (!el) return;
  el.innerHTML = products.filter(p => p.tag === 'Bestseller').slice(0, 4).map(buildCard).join('');
}

function renderNewArrivals() {
  const el = document.getElementById('newArrivalGrid');
  if (!el) return;
  el.innerHTML = products.filter(p => p.isNew).slice(0, 4).map(buildCard).join('');
}

/* ═══════════════════════════════════════
   LANDING REVIEWS SECTION
═══════════════════════════════════════ */
function renderLandingReviews() {
  const all    = reviews;
  const fives  = all.filter(r => r.rating === 5).length;
  const avg    = all.length
    ? (all.reduce((s, r) => s + r.rating, 0) / all.length).toFixed(1)
    : '—';

  // Stats
  const avgEl   = document.getElementById('lr-avg');
  const totalEl = document.getElementById('lr-total');
  const fivesEl = document.getElementById('lr-fives');
  const countEl = document.getElementById('lr-count');
  if (avgEl)   avgEl.textContent   = avg + ' ✦';
  if (totalEl) totalEl.textContent = all.length;
  if (fivesEl) fivesEl.textContent = fives;
  if (countEl) countEl.textContent = all.length + ' review' + (all.length !== 1 ? 's' : '');

  // Breakdown bars
  const bdEl = document.getElementById('lr-breakdown');
  if (bdEl) {
    const maxCount = Math.max(...[5,4,3,2,1].map(n => all.filter(r => r.rating === n).length), 1);
    bdEl.innerHTML = [5,4,3,2,1].map(n => {
      const count = all.filter(r => r.rating === n).length;
      const pct   = Math.round((count / maxCount) * 100);
      return `<div class="lr-bar-row">
        <span class="lr-bar-label">${n} ★</span>
        <div class="lr-bar-track"><div class="lr-bar-fill" style="width:${pct}%"></div></div>
        <span class="lr-bar-count">${count}</span>
      </div>`;
    }).join('');
  }

  // Cards — show newest 6
  const grid = document.getElementById('lr-grid');
  if (!grid) return;
  const shown = all.slice(0, 6);
  if (!shown.length) {
    grid.innerHTML = `<div class="lr-empty">
      <div style="font-size:32px;color:var(--border2);margin-bottom:.75rem">✿</div>
      <p style="font-family:'Cormorant Garamond',serif;font-style:italic;color:var(--sub)">
        No reviews yet. Be the first to share your experience.
      </p>
      <button class="btn-ghost" style="margin-top:1.25rem" onclick="goPage('reviews')">Leave a Review →</button>
    </div>`;
    return;
  }
  grid.innerHTML = shown.map((r, i) => `
    <div class="lr-card" style="animation-delay:${i * 0.07}s">
      <div class="lr-card-head">
        <div>
          <div class="lr-card-avatar">${r.name.charAt(0)}</div>
          <div class="lr-card-name">${r.name}</div>
          <div class="lr-card-meta">
            <span class="lr-card-product">${r.product}</span>
            ${r.verified ? '<span class="lr-card-verified">✓ Verified</span>' : ''}
          </div>
          <div class="lr-card-date">${r.date}</div>
        </div>
        <div class="lr-card-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
      </div>
      <div class="lr-card-body">"${r.text}"</div>
    </div>`).join('');
}

/* ═══════════════════════════════════════
   SHOP — FILTER / SORT
═══════════════════════════════════════ */
function renderShop() { applyFilters(); }

function setChip(val, el) {
  activeChip = val;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  applyFilters();
}

function updatePriceLabel(v) {
  const el = document.getElementById('priceLabel');
  if (el) el.textContent = parseInt(v).toLocaleString('en-IN');
}

function applyFilters() {
  const checkedCats = [...document.querySelectorAll('.sidebar .fcheck input[type=checkbox]:checked')].map(i => i.value);
  const cats    = checkedCats.filter(v => ['floral','oriental','woody','fresh','nocturnal'].includes(v));
  const genders = checkedCats.filter(v => ['women','men','unisex'].includes(v));
  const maxPrice = parseInt(document.getElementById('priceRange')?.value || 8000);
  const sort     = document.getElementById('sortSelect')?.value || 'default';

  let filtered = products.filter(p => {
    if (activeChip === 'bestseller' && p.tag !== 'Bestseller') return false;
    if (activeChip === 'new' && !p.isNew) return false;
    if (['floral','oriental','woody','fresh','nocturnal'].includes(activeChip) && p.category !== activeChip) return false;
    if (cats.length    && !cats.includes(p.category))  return false;
    if (genders.length && !genders.includes(p.gender)) return false;
    if (p.price > maxPrice) return false;
    return true;
  });

  if (sort === 'price-asc')  filtered.sort((a,b) => a.price - b.price);
  if (sort === 'price-desc') filtered.sort((a,b) => b.price - a.price);
  if (sort === 'popular')    filtered.sort((a,b) => b.reviews - a.reviews);
  if (sort === 'newest')     filtered.sort((a,b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));

  const grid  = document.getElementById('shopGrid');
  const count = document.getElementById('resCount');
  if (grid) grid.innerHTML = filtered.length
    ? filtered.map(buildCard).join('')
    : `<div style="padding:3rem;color:var(--sub);font-family:'Cormorant Garamond',serif;font-size:18px;grid-column:1/-1">No fragrances match your selection.</div>`;
  if (count) count.textContent = `${filtered.length} fragrance${filtered.length !== 1 ? 's' : ''}`;
}

function clearFilters() {
  document.querySelectorAll('.sidebar .fcheck input').forEach(i => i.checked = false);
  const pr = document.getElementById('priceRange');
  if (pr) { pr.value = 8000; updatePriceLabel(8000); }
  const ss = document.getElementById('sortSelect');
  if (ss) ss.value = 'default';
  activeChip = 'all';
  document.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c.textContent === 'All'));
  applyFilters();
}

/* ═══════════════════════════════════════
   SEARCH
═══════════════════════════════════════ */
function liveSearch(q) {
  const panel = document.getElementById('searchDropdown');
  if (!panel) return;
  q = q.trim().toLowerCase();
  if (!q) { panel.classList.remove('open'); return; }
  const matches = products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.notes.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  ).slice(0, 6);
  panel.innerHTML = !matches.length
    ? `<div style="padding:14px;font-size:12px;color:var(--sub)">No results for "${q}"</div>`
    : matches.map(p => `
        <div class="sd-item" onclick="openModal(${p.id});closeSearch()">
          <img class="sd-thumb" src="${p.img}" alt="${p.name}"/>
          <div><div class="sd-name">${p.name}</div><div class="sd-price">₹${p.price.toLocaleString('en-IN')}</div></div>
        </div>`).join('');
  panel.classList.add('open');
}

function closeSearch() {
  const panel = document.getElementById('searchDropdown');
  const input = document.getElementById('navSearch');
  if (panel) panel.classList.remove('open');
  if (input) input.value = '';
}

document.addEventListener('click', e => {
  if (!e.target.closest('.search-container')) closeSearch();
});

/* ═══════════════════════════════════════
   PRODUCT MODAL
═══════════════════════════════════════ */
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const avgR   = avgForProduct(id);
  const starStr = '★'.repeat(Math.round(avgR)) + '☆'.repeat(5 - Math.round(avgR));
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-img"><img src="${p.img}" alt="${p.name}"/></div>
    <div class="modal-info">
      <div class="modal-tag">${p.category} · ${p.gender}</div>
      <div class="modal-name">${p.name}</div>
      <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:.75rem">
        <span style="font-size:15px;color:var(--gold);letter-spacing:2px">${starStr}</span>
        <span style="font-size:12px;color:var(--sub)">${p.reviews} reviews</span>
      </div>
      <div class="modal-price">₹${p.price.toLocaleString('en-IN')}</div>
      <div class="modal-desc">${p.desc}</div>
      <div class="notes-grid">
        <div class="note-block"><div class="note-block-label">Top Notes</div><div class="note-block-val">${p.top}</div></div>
        <div class="note-block"><div class="note-block-label">Heart Notes</div><div class="note-block-val">${p.mid}</div></div>
        <div class="note-block"><div class="note-block-label">Base Notes</div><div class="note-block-val">${p.base}</div></div>
      </div>
      <div class="detail-chips">
        <span class="dchip">⏱ ${p.hours}h longevity</span>
        <span class="dchip">👤 ${p.gender}</span>
        ${p.stock <= 3 ? `<span class="dchip" style="color:#e07060;border-color:rgba(224,112,96,.3)">Only ${p.stock} left</span>` : ''}
      </div>
      <div class="modal-actions">
        <select class="size-select" id="modalSize">
          ${p.sizes.map(s => `<option>${s}</option>`).join('')}
        </select>
        <button class="btn-ghost" onclick="toggleWish(${p.id},null)">♡ Wishlist</button>
        <button class="btn-gold" onclick="addToCart(${p.id});closeModal()">Add to Cart</button>
      </div>
    </div>`;
  document.getElementById('productModal').classList.add('open');
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
  document.getElementById('modalOverlay').classList.remove('open');
}

/* ═══════════════════════════════════════
   CART
═══════════════════════════════════════ */
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const ex = cart.find(x => x.id === id);
  if (ex) ex.qty++;
  else cart.push({ ...p, qty: 1 });
  updateBadges();
  renderCartPanel();
  showToast(`${p.name} added to cart`);
}

function changeQty(i, d) {
  cart[i].qty += d;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  updateBadges();
  renderCartPanel();
}

function removeCartItem(i) {
  cart.splice(i, 1);
  updateBadges();
  renderCartPanel();
}

function cartSum() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }

function renderCartPanel() {
  const el = document.getElementById('cartItems');
  if (!el) return;
  if (!cart.length) {
    el.innerHTML = `<div class="cart-empty"><p>Your vault is empty</p><small style="font-size:11px;color:var(--muted)">Add a fragrance to begin</small></div>`;
    document.getElementById('cartTotal').textContent = '₹0';
    return;
  }
  el.innerHTML = cart.map((item, i) => `
    <div class="ci-item">
      <div class="ci-thumb"><img src="${item.img}" alt="${item.name}"/></div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">₹${item.price.toLocaleString('en-IN')}</div>
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty(${i},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${i}, 1)">+</button>
        </div>
      </div>
      <button class="ci-remove" onclick="removeCartItem(${i})">✕</button>
    </div>`).join('');
  document.getElementById('cartTotal').textContent = '₹' + cartSum().toLocaleString('en-IN');
}

function openCart() {
  renderCartPanel();
  document.getElementById('cartPanel').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartPanel').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

/* ═══════════════════════════════════════
   WISHLIST
═══════════════════════════════════════ */
function toggleWish(id, btn) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    if (btn) btn.classList.remove('active');
    showToast('Removed from wishlist');
  } else {
    wishlist.add(id);
    if (btn) btn.classList.add('active');
    showToast('Added to wishlist ♡');
  }
  updateBadges();
  document.querySelectorAll('.btn-wish').forEach(b => {
    const card   = b.closest('.pcard');
    if (!card) return;
    const addBtn = card.querySelector('.btn-cart');
    const m      = addBtn?.getAttribute('onclick')?.match(/\d+/);
    if (m) b.classList.toggle('active', wishlist.has(parseInt(m[0])));
  });
}

function renderWishlist() {
  const grid  = document.getElementById('wishGrid');
  const empty = document.getElementById('wishEmpty');
  if (!grid || !empty) return;
  const items = products.filter(p => wishlist.has(p.id));
  if (!items.length) {
    grid.innerHTML = '';
    empty.classList.add('show');
  } else {
    grid.innerHTML = items.map(buildCard).join('');
    empty.classList.remove('show');
  }
}

/* ═══════════════════════════════════════
   BADGES
═══════════════════════════════════════ */
function updateBadges() {
  const cartQ = cart.reduce((s, i) => s + i.qty, 0);
  const wb = document.getElementById('wishBadge');
  const cb = document.getElementById('cartBadge');
  if (wb) wb.textContent = wishlist.size;
  if (cb) cb.textContent = cartQ;
}

/* ═══════════════════════════════════════
   CHECKOUT
═══════════════════════════════════════ */
function renderOrderSummary() {
  const el  = document.getElementById('orderItems');
  const tot = document.getElementById('orderTotal');
  if (!el) return;
  if (!cart.length) {
    el.innerHTML = '<p style="font-size:12px;color:var(--sub)">No items in cart.</p>';
    if (tot) tot.textContent = '₹0';
    return;
  }
  el.innerHTML = cart.map(i => `
    <div class="order-item">
      <span>${i.name} ×${i.qty}</span>
      <span>₹${(i.price * i.qty).toLocaleString('en-IN')}</span>
    </div>`).join('');
  if (tot) tot.textContent = '₹' + cartSum().toLocaleString('en-IN');
}

function selPay(el) {
  document.querySelectorAll('.pay-opt').forEach(o => o.classList.remove('sel'));
  el.classList.add('sel');
}

function placeOrder() {
  const fname    = document.getElementById('fname')?.value.trim();
  const cemail   = document.getElementById('cemail')?.value.trim();
  const caddress = document.getElementById('caddress')?.value.trim();
  if (!fname || !cemail || !caddress) { showToast('Please fill in all required fields'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cemail)) { showToast('Please enter a valid email'); return; }
  if (!cart.length) { showToast('Your cart is empty'); return; }
  const si = document.getElementById('successItems');
  si.innerHTML = cart.map(i => `<p>✿ ${i.name} ×${i.qty} — ₹${(i.price*i.qty).toLocaleString('en-IN')}</p>`).join('') +
    `<p style="margin-top:8px;font-weight:500;color:var(--white)">Total: ₹${cartSum().toLocaleString('en-IN')}</p>`;
  document.getElementById('successOverlay').classList.add('open');
}

function closeSuccess() {
  cart = [];
  updateBadges();
  document.getElementById('successOverlay').classList.remove('open');
  ['fname','lname','cemail','cphone','caddress'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  goPage('landing');
}

/* ═══════════════════════════════════════
   CONTACT
═══════════════════════════════════════ */
function submitContact() {
  const name  = document.getElementById('cName')?.value.trim();
  const email = document.getElementById('cEmail')?.value.trim();
  const msg   = document.getElementById('cMsg')?.value.trim();
  if (!name || !email || !msg) { showToast('Please fill in all fields'); return; }
  const ok = document.getElementById('contactOk');
  if (ok) ok.style.display = 'block';
  ['cName','cEmail','cSubject','cMsg'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  showToast('Message sent! We will be in touch.');
}

/* ═══════════════════════════════════════
   AUTH
═══════════════════════════════════════ */
function switchTab(t) {
  document.getElementById('loginPane').style.display    = t === 'login'    ? 'block' : 'none';
  document.getElementById('registerPane').style.display = t === 'register' ? 'block' : 'none';
  document.getElementById('tabL').classList.toggle('active', t === 'login');
  document.getElementById('tabR').classList.toggle('active', t === 'register');
}

function togglePw(id, btn) {
  const inp = document.getElementById(id);
  if (!inp) return;
  inp.type   = inp.type === 'password' ? 'text' : 'password';
  btn.textContent = inp.type === 'password' ? '👁' : '🙈';
}

function doLogin() {
  const email = document.getElementById('lEmail')?.value.trim();
  const pw    = document.getElementById('lPw')?.value;
  if (!email || !pw) { showToast('Please enter your email and password'); return; }
  showToast('Welcome back to Lumière Rose ✿');
  setTimeout(() => goPage('landing'), 1000);
}

function doRegister() {
  const first = document.getElementById('rFirst')?.value.trim();
  const email = document.getElementById('rEmail')?.value.trim();
  const pw    = document.getElementById('rPw')?.value;
  if (!first || !email || !pw) { showToast('Please fill in all fields'); return; }
  if (pw.length < 8) { showToast('Password must be at least 8 characters'); return; }
  showToast('Account created! Welcome to Lumière Rose ✿');
  setTimeout(() => goPage('landing'), 1000);
}

/* ═══════════════════════════════════════
   REVIEWS
═══════════════════════════════════════ */
function loadReviews() {
  try { return JSON.parse(localStorage.getItem('lr_reviews')) || defaultReviews(); }
  catch(e) { return defaultReviews(); }
}

function saveReviews() {
  try { localStorage.setItem('lr_reviews', JSON.stringify(reviews)); } catch(e) {}
}

function defaultReviews() {
  return [
    { id:1, name:'Ananya R.',  product:'Rose Eternelle', rating:5, text:'Absolutely divine. The rose opens so gently and the musk base lasts all day. I have received more compliments wearing this than any other perfume I own.', date:'March 2025', verified:true },
    { id:2, name:'Meera S.',   product:'Oud Soir',       rating:5, text:'Rich, warm, deeply luxurious. Oud Soir is exactly what eveningwear should smell like — confident and unforgettable.', date:'February 2025', verified:true },
    { id:3, name:'Kavitha N.', product:'Iris Lumière',   rating:4, text:'A beautifully powdery iris with a modern twist. The violet note keeps it fresh. Perfect for office wear.', date:'January 2025', verified:true },
    { id:4, name:'Divya P.',   product:'Pétale Doré',    rating:5, text:'I bought this on my birthday and I do not regret it. Soft, romantic, and warm — it feels like wearing a hug.', date:'December 2024', verified:true },
    { id:5, name:'Rajan K.',   product:'Vetiver Noir',   rating:5, text:'Finally a woody fragrance that feels premium without being overpowering. The leather-vetiver combination is exceptional.', date:'January 2025', verified:true }
  ];
}

function avgForProduct(productId) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return 0;
  const prodReviews = reviews.filter(r => r.product === prod.name);
  if (!prodReviews.length) return prod.rating;
  return prodReviews.reduce((s, r) => s + r.rating, 0) / prodReviews.length;
}

function initStars() {
  const stars  = document.querySelectorAll('#starPicker .star');
  const lbl    = document.getElementById('starLbl');
  const labels = ['', 'Poor', 'Fair', 'Good', 'Great', 'Exceptional'];
  stars.forEach(s => {
    s.addEventListener('mouseenter', () => {
      const v = +s.dataset.v;
      stars.forEach(x => x.classList.toggle('on', +x.dataset.v <= v));
      if (lbl) lbl.textContent = labels[v];
    });
    s.addEventListener('mouseleave', () => {
      stars.forEach(x => x.classList.toggle('on', +x.dataset.v <= selRating));
      if (lbl) lbl.textContent = selRating ? labels[selRating] : 'Tap to rate';
    });
    s.addEventListener('click', () => {
      selRating = +s.dataset.v;
      stars.forEach(x => x.classList.toggle('on', +x.dataset.v <= selRating));
      if (lbl) lbl.textContent = labels[selRating];
    });
  });
}

function submitReview() {
  const name    = document.getElementById('rvName')?.value.trim();
  const product = document.getElementById('rvProduct')?.value;
  const text    = document.getElementById('rvText')?.value.trim();
  if (!name)     { showToast('Please enter your name'); return; }
  if (!product)  { showToast('Please select a fragrance'); return; }
  if (!selRating){ showToast('Please select a rating'); return; }
  if (!text)     { showToast('Please write a review'); return; }
  reviews.unshift({
    id: Date.now(), name, product, rating: selRating, text,
    date: new Date().toLocaleDateString('en-IN', { month:'long', year:'numeric' }),
    verified: true
  });
  saveReviews();
  document.getElementById('rvName').value    = '';
  document.getElementById('rvProduct').value = '';
  document.getElementById('rvText').value    = '';
  selRating = 0;
  document.querySelectorAll('#starPicker .star').forEach(s => s.classList.remove('on'));
  const lbl = document.getElementById('starLbl');
  if (lbl) lbl.textContent = 'Tap to rate';
  renderRevSummary();
  renderReviews();
  renderLandingReviews(); // keep landing in sync
  showToast('Thank you for your review ✿');
}

function renderReviews() {
  const list  = document.getElementById('revList');
  const count = document.getElementById('revCount');
  if (!list) return;
  const sortVal = document.getElementById('revSort')?.value || 'newest';
  let sorted = [...reviews];
  if (sortVal === 'highest') sorted.sort((a,b) => b.rating - a.rating);
  if (sortVal === 'lowest')  sorted.sort((a,b) => a.rating - b.rating);
  if (count) count.textContent = `${sorted.length} ${sorted.length === 1 ? 'review' : 'reviews'}`;
  if (!sorted.length) {
    list.innerHTML = `<div class="rev-empty"><div class="rev-empty-icon">✿</div><p>Be the first to share your experience.</p></div>`;
    return;
  }
  list.innerHTML = sorted.map(r => `
    <div class="rev-card">
      <div class="rev-head">
        <div>
          <div class="rev-avatar">${r.name.charAt(0)}</div>
          <div class="rev-name">${r.name}</div>
          <div class="rev-meta">
            <span class="rev-prod">${r.product}</span>
            ${r.verified ? '<span class="rev-verified">✓ Verified</span>' : ''}
          </div>
          <div class="rev-date">${r.date}</div>
        </div>
        <div class="rev-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div>
      </div>
      <div class="rev-text">"${r.text}"</div>
    </div>`).join('');
}

function renderRevSummary() {
  const el = document.getElementById('revSummary');
  if (!el || !reviews.length) { if (el) el.innerHTML = ''; return; }
  const avg    = reviews.reduce((s,r) => s+r.rating, 0) / reviews.length;
  const counts = [0,0,0,0,0];
  reviews.forEach(r => counts[r.rating-1]++);
  const starStr = '★'.repeat(Math.round(avg)) + '☆'.repeat(5 - Math.round(avg));
  el.innerHTML = `
    <div style="text-align:center">
      <div class="rev-score-num">${avg.toFixed(1)}</div>
      <div class="rev-score-stars">${starStr}</div>
      <div class="rev-score-count">${reviews.length} reviews</div>
    </div>
    <div class="rev-bars">
      ${[5,4,3,2,1].map(n => {
        const pct = Math.round((counts[n-1]/reviews.length)*100);
        return `<div class="bar-row"><span>${n}★</span><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div><span class="bar-pct">${pct}%</span></div>`;
      }).join('')}
    </div>`;
}

/* ═══════════════════════════════════════
   TOAST
═══════════════════════════════════════ */
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ═══════════════════════════════════════
   INIT
═══════════════════════════════════════ */
(function init() {
  goPage('landing');
  updateBadges();
})();
