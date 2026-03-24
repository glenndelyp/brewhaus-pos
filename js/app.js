// ── MENU DATA ──────────────────────────────────────────────
const MENU = [
  { id: 1,  cat: 'coffee',  name: 'Caramel frappuccino',      desc: 'Caramel syrup with coffee, milk, and whipped cream',       price: 185, tag: 'pop', icon: 'frapp'    },
  { id: 2,  cat: 'coffee',  name: 'Chocolate frappuccino',    desc: 'Sweet chocolate with coffee, milk, and whipped cream',     price: 195, tag: 'pop', icon: 'choco'    },
  { id: 3,  cat: 'coffee',  name: 'Peppermint macchiato',     desc: 'Fresh peppermint mixed with choc. and blended cream',      price: 175, tag: 'new', icon: 'mint'     },
  { id: 4,  cat: 'coffee',  name: 'Coffee latte frappuccino', desc: 'Special coffee, choco cream, and whipped cream',           price: 165, tag: '',    icon: 'latte'    },
  { id: 5,  cat: 'coffee',  name: 'Oat flat white',           desc: 'Smooth espresso with creamy oat milk',                     price: 190, tag: 'pop', icon: 'oat'      },
  { id: 6,  cat: 'coffee',  name: 'Spanish latte',            desc: 'Condensed milk with bold espresso shots',                  price: 180, tag: '',    icon: 'spanish'  },
  { id: 7,  cat: 'juice',   name: 'Mango sunrise',            desc: 'Fresh mango blended with orange and passion fruit',        price: 145, tag: 'new', icon: 'juice'    },
  { id: 8,  cat: 'juice',   name: 'Green detox',              desc: 'Spinach, cucumber, apple, and lemon',                      price: 155, tag: '',    icon: 'juice2'   },
  { id: 9,  cat: 'juice',   name: 'Strawberry lemonade',      desc: 'Fresh strawberries with squeezed lemon and soda',          price: 150, tag: 'pop', icon: 'straw'    },
  { id: 10, cat: 'milk',    name: 'Matcha latte',             desc: 'Premium matcha with steamed whole milk',                   price: 170, tag: 'new', icon: 'matcha'   },
  { id: 11, cat: 'milk',    name: 'Brown sugar milk',         desc: 'Tiger sugar syrup with fresh whole milk',                  price: 150, tag: 'pop', icon: 'brown'    },
  { id: 12, cat: 'milk',    name: 'Taro milk tea',            desc: 'Creamy taro root blended with silky milk tea',             price: 165, tag: '',    icon: 'taro'     },
  { id: 13, cat: 'snack',   name: 'Butter croissant',         desc: 'Freshly baked flaky butter croissant',                     price: 90,  tag: '',    icon: 'snack'    },
  { id: 14, cat: 'snack',   name: 'Banana walnut muffin',     desc: 'Moist banana muffin with toasted walnuts',                 price: 105, tag: 'new', icon: 'muffin'   },
  { id: 15, cat: 'rice',    name: 'Garlic fried rice bowl',   desc: 'Crispy garlic fried rice with soft-boiled egg',            price: 165, tag: '',    icon: 'rice'     },
  { id: 16, cat: 'dessert', name: 'Tiramisu cup',             desc: 'Classic tiramisu with espresso-soaked ladyfingers',        price: 135, tag: 'new', icon: 'tiramisu' },
  { id: 17, cat: 'dessert', name: 'Molten choco cake',        desc: 'Warm chocolate cake with gooey molten center',             price: 145, tag: 'pop', icon: 'chocake'  },
];

// ── SVG ICONS ──────────────────────────────────────────────
const SVGS = {
  frapp:    `<svg viewBox="0 0 56 56" fill="none"><path d="M16 22h24l-3.5 26H19.5L16 22z" fill="#C09060"/><path d="M14 22h28" stroke="#8B5E2A" stroke-width="2" stroke-linecap="round"/><ellipse cx="28" cy="22" rx="14" ry="3.5" fill="#D4A870"/><path d="M21 16c0-4 3-7 7-7s7 3 7 7" stroke="#8B5E2A" stroke-width="2" stroke-linecap="round"/><ellipse cx="28" cy="15" rx="7" ry="3.5" fill="#E8D0A0"/><path d="M21 31c3 3 11 3 14 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".5"/></svg>`,
  choco:    `<svg viewBox="0 0 56 56" fill="none"><path d="M16 22h24l-3.5 26H19.5L16 22z" fill="#7A4A20"/><path d="M14 22h28" stroke="#5A3010" stroke-width="2" stroke-linecap="round"/><ellipse cx="28" cy="22" rx="14" ry="3.5" fill="#9B6A38"/><ellipse cx="28" cy="15" rx="10" ry="5" fill="#D4B090"/><path d="M22 32c2 2.5 10 2.5 12 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".4"/></svg>`,
  mint:     `<svg viewBox="0 0 56 56" fill="none"><path d="M16 22h24l-3.5 26H19.5L16 22z" fill="#4A9870"/><path d="M14 22h28" stroke="#2A7850" stroke-width="2" stroke-linecap="round"/><ellipse cx="28" cy="22" rx="14" ry="3.5" fill="#6AB890"/><ellipse cx="28" cy="15" rx="8" ry="4" fill="#C8EDD8"/><path d="M21 32c3 3 11 3 14 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".5"/></svg>`,
  latte:    `<svg viewBox="0 0 56 56" fill="none"><path d="M16 22h24l-3.5 26H19.5L16 22z" fill="#B87840"/><path d="M14 22h28" stroke="#8B5820" stroke-width="2" stroke-linecap="round"/><ellipse cx="28" cy="22" rx="14" ry="3.5" fill="#D49860"/><path d="M21 30c2-2 12-2 14 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".5"/><path d="M23 34c2-1.5 8-1.5 10 0" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".35"/></svg>`,
  oat:      `<svg viewBox="0 0 56 56" fill="none"><path d="M16 24h24l-2.5 24H18.5L16 24z" fill="#D4A870"/><ellipse cx="28" cy="24" rx="12" ry="3" fill="#EDD4A0"/><path d="M19 33c2 2.5 16 2.5 18 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".45"/></svg>`,
  spanish:  `<svg viewBox="0 0 56 56" fill="none"><path d="M17 24h22l-2.5 22H19.5L17 24z" fill="#8B5030"/><ellipse cx="28" cy="24" rx="11" ry="3" fill="#C07840"/><path d="M22 19v-4a6 6 0 0112 0v4" stroke="#8B5030" stroke-width="2" stroke-linecap="round"/><path d="M21 33c2 2 14 2 14 0" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".4"/></svg>`,
  juice:    `<svg viewBox="0 0 56 56" fill="none"><path d="M18 18h20l-2.5 26H20.5L18 18z" fill="#F0A030"/><path d="M16 18h24" stroke="#D08010" stroke-width="2" stroke-linecap="round"/><path d="M21 30c2 2 12 2 14 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".4"/></svg>`,
  juice2:   `<svg viewBox="0 0 56 56" fill="none"><path d="M18 18h20l-2.5 26H20.5L18 18z" fill="#5A9840"/><path d="M16 18h24" stroke="#3A7820" stroke-width="2" stroke-linecap="round"/><path d="M22 30c2 1.5 10 1.5 12 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".4"/></svg>`,
  straw:    `<svg viewBox="0 0 56 56" fill="none"><path d="M18 18h20l-2.5 26H20.5L18 18z" fill="#E86070"/><path d="M16 18h24" stroke="#C84050" stroke-width="2" stroke-linecap="round"/><path d="M22 28c2 2 10 2 12 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".4"/></svg>`,
  matcha:   `<svg viewBox="0 0 56 56" fill="none"><path d="M16 24h24l-2.5 24H18.5L16 24z" fill="#7AB050"/><ellipse cx="28" cy="24" rx="12" ry="3" fill="#A0CC78"/><path d="M20 32c2 2.5 14 2.5 16 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".4"/></svg>`,
  brown:    `<svg viewBox="0 0 56 56" fill="none"><path d="M16 24h24l-2.5 24H18.5L16 24z" fill="#C09060"/><ellipse cx="28" cy="24" rx="12" ry="3" fill="#E0B880"/><path d="M20 31c2 2 14 2 14 0" stroke="#8B5020" stroke-width="2.5" stroke-linecap="round" opacity=".35"/></svg>`,
  taro:     `<svg viewBox="0 0 56 56" fill="none"><path d="M16 24h24l-2.5 24H18.5L16 24z" fill="#9878C0"/><ellipse cx="28" cy="24" rx="12" ry="3" fill="#C0A0E0"/><path d="M20 32c2 2 14 2 16 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".4"/></svg>`,
  snack:    `<svg viewBox="0 0 56 56" fill="none"><path d="M12 30c0-10 7.2-18 16-18s16 8 16 18" fill="#E8C878"/><path d="M12 30c0 5.5 3.6 9 9 9h18c5.4 0 9-3.5 9-9" fill="#D4A840"/><path d="M18 27c3-4 17-4 20 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".35"/></svg>`,
  muffin:   `<svg viewBox="0 0 56 56" fill="none"><path d="M14 28c0-8 6.3-14 14-14s14 6 14 14" fill="#C09050"/><rect x="12" y="28" width="32" height="14" rx="5" fill="#A07040"/><path d="M18 26c2-3 18-3 20 0" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".3"/></svg>`,
  rice:     `<svg viewBox="0 0 56 56" fill="none"><ellipse cx="28" cy="36" rx="18" ry="8" fill="#F0E8C8"/><path d="M10 36V28c0-5 8-10 18-10s18 5 18 10v8" fill="#E8D8A8"/><circle cx="22" cy="28" r="3" fill="#FFD080"/><path d="M18 34c3-2 17-2 20 0" stroke="#C8A860" stroke-width="1.5" stroke-linecap="round" opacity=".5"/></svg>`,
  tiramisu: `<svg viewBox="0 0 56 56" fill="none"><rect x="10" y="18" width="36" height="24" rx="5" fill="#D4B090"/><rect x="10" y="18" width="36" height="12" rx="5" fill="#8B5A30"/><path d="M16 30c4-2 20-2 24 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".4"/></svg>`,
  chocake:  `<svg viewBox="0 0 56 56" fill="none"><rect x="12" y="22" width="32" height="22" rx="5" fill="#5A3018"/><rect x="12" y="14" width="32" height="12" rx="5" fill="#8B4820"/><circle cx="28" cy="20" r="4" fill="#FFD080" opacity=".8"/></svg>`,
};

// ── STATE ──────────────────────────────────────────────────
const REQS        = ['size', 'temp', 'sugar', 'milk'];
const CORRECT_PIN = '1234';

let sel             = { size: null, temp: null, sugar: null, milk: null };
let addonAmt        = 0;
let currentItem     = null;
let cart            = {};
let currentCat      = 'all';
let searchQ         = '';
let discountApplied = false;
let discountPct     = 20;
let pinEntered      = '';
let pinAttempts     = 0;
let lockTimer       = null;

// ── MENU RENDERING ─────────────────────────────────────────
function getFiltered() {
  return MENU.filter(m => {
    const catMatch    = currentCat === 'all' || m.cat === currentCat;
    const searchMatch = !searchQ || m.name.toLowerCase().includes(searchQ.toLowerCase());
    return catMatch && searchMatch;
  });
}

function renderMenu() {
  const list     = getFiltered();
  const catNames = { all: 'All menu', coffee: 'Coffee menu', juice: 'Juice menu', milk: 'Milk based', snack: 'Snacks', rice: 'Rice bowls', dessert: 'Desserts' };
  document.getElementById('menuLabel').textContent = catNames[currentCat] || 'Menu';
  document.getElementById('menuCount').textContent = list.length + ' results';
  document.getElementById('menuGrid').innerHTML = list.map((it, i) => `
    <div class="menu-card" style="animation-delay:${i * 0.05}s" onclick="openSheet(${it.id})">
      ${it.tag ? `<span class="tag ${it.tag === 'pop' ? 'tag-pop' : 'tag-new'}">${it.tag === 'pop' ? 'Popular' : 'New'}</span>` : ''}
      <div class="menu-card-img">${SVGS[it.icon] || ''}</div>
      <div class="menu-card-body">
        <div class="menu-card-top">
          <div class="menu-card-name">${it.name}</div>
          <div class="menu-card-desc">${it.desc}</div>
        </div>
        <div class="menu-card-footer">
          <div class="menu-card-price">${it.price}</div>
          <button class="add-quick" onclick="event.stopPropagation(); openSheet(${it.id})" title="Customize & add">
            <svg width="13" height="13" viewBox="0 0 15 15" fill="none"><path d="M7.5 2v11M2 7.5h11" stroke="#F5D9A8" stroke-width="2" stroke-linecap="round"/></svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterCat(cat, btn) {
  currentCat = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu();
}

function filterMenu(val) {
  searchQ = val;
  renderMenu();
}

// ── CUSTOMIZATION SHEET ────────────────────────────────────
function openSheet(id) {
  const it = MENU.find(m => m.id === id);
  if (!it) return;
  currentItem = it;
  sel         = { size: null, temp: null, sugar: null, milk: null };
  addonAmt    = 0;
  document.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('sel'));
  document.getElementById('noteInput').value            = '';
  document.getElementById('sheetImg').innerHTML         = SVGS[it.icon] || '';
  document.getElementById('sheetName').textContent      = it.name;
  document.getElementById('sheetDesc').textContent      = it.desc;
  document.getElementById('sheetPrice').textContent     = '₱' + it.price;
  updateProgress();
  document.getElementById('customOverlay').classList.add('show');
  setTimeout(() => document.getElementById('customSheet').classList.add('open'), 10);
}

function closeSheet() {
  document.getElementById('customSheet').classList.remove('open');
  document.getElementById('customOverlay').classList.remove('show');
}

function pick(btn, type) {
  btn.closest('.opt-group').querySelectorAll('.opt-btn').forEach(b => b.classList.remove('sel'));
  btn.classList.add('sel');
  sel[type] = btn.textContent.trim().replace(/[+₱0-9]/g, '').trim() || btn.textContent.trim();
  updatePrice();
  updateProgress();
}

function toggleAddon(btn, amt) {
  if (btn.classList.contains('sel')) {
    btn.classList.remove('sel');
    addonAmt -= amt;
  } else {
    btn.classList.add('sel');
    addonAmt += amt;
  }
  updatePrice();
}

function updatePrice() {
  if (!currentItem) return;
  const milkAdd = (sel.milk && (sel.milk.includes('Oat') || sel.milk.includes('Almond'))) ? 15 : 0;
  const sizeAdd = (sel.size && sel.size.includes('Large')) ? 20 : 0;
  document.getElementById('sheetPrice').textContent = '₱' + (currentItem.price + addonAmt + milkAdd + sizeAdd);
}

function updateProgress() {
  const done = REQS.filter(k => sel[k]).length;
  const pct  = Math.round((done / REQS.length) * 100);
  document.getElementById('progressFill').style.width    = pct + '%';
  document.getElementById('progressFrac').textContent    = done + ' of ' + REQS.length;
  const btn      = document.getElementById('addCartBtn');
  const ico      = document.getElementById('lockIco');
  const txt      = document.getElementById('addCartTxt');
  const milkAdd  = (sel.milk && (sel.milk.includes('Oat') || sel.milk.includes('Almond'))) ? 15 : 0;
  const sizeAdd  = (sel.size && sel.size.includes('Large')) ? 20 : 0;
  if (done === REQS.length) {
    btn.className = 'add-cart-btn ready';
    ico.style.display = 'none';
    txt.textContent = 'Add to cart — ₱' + (currentItem.price + addonAmt + milkAdd + sizeAdd);
    document.getElementById('progressLabel').textContent = 'All set — ready to add!';
  } else {
    btn.className = 'add-cart-btn locked';
    ico.style.display = '';
    const missing = REQS.filter(k => !sel[k]).map(k => ({ size: 'size', temp: 'temperature', sugar: 'sugar level', milk: 'milk type' }[k]));
    txt.textContent = 'Pick ' + missing.join(', ');
    document.getElementById('progressLabel').textContent = 'Complete all required options';
  }
}

function applyLast() {
  const defaults = { size: 'Medium', temp: 'Hot', sugar: '50%', milk: 'Whole' };
  ['Size', 'Temp', 'Sugar', 'Milk'].forEach(g => {
    const key = g.toLowerCase();
    document.querySelectorAll(`#grp${g} .opt-btn`).forEach(b => {
      b.classList.toggle('sel', b.textContent.trim().startsWith(defaults[key]));
    });
    sel[key] = defaults[key];
  });
  updatePrice();
  updateProgress();
  showToast('Last settings applied');
}

function confirmAdd() {
  if (REQS.some(k => !sel[k])) return;
  const milkAdd   = (sel.milk && (sel.milk.includes('Oat') || sel.milk.includes('Almond'))) ? 15 : 0;
  const sizeAdd   = (sel.size && sel.size.includes('Large')) ? 20 : 0;
  const unitPrice = currentItem.price + addonAmt + milkAdd + sizeAdd;
  const note      = document.getElementById('noteInput').value.trim();
  const key       = [currentItem.id, sel.size, sel.temp, sel.sugar, sel.milk, addonAmt].join('_');
  if (cart[key]) {
    cart[key].qty++;
  } else {
    cart[key] = { ...currentItem, qty: 1, size: sel.size, temp: sel.temp, sugar: sel.sugar, milk: sel.milk, unitPrice, note };
  }
  closeSheet();
  renderCart();
  showToast(currentItem.name + ' added to order');
}

// ── PAGE SWITCHING — defined in js/home.js ─────────────────

// ── BILLS PANEL TOGGLE ─────────────────────────────────────
function hideBillsPanel() {
  document.getElementById('orderPanel').classList.add('hidden');
  document.getElementById('showBillsBtn').classList.add('visible');
}

function showBillsPanel() {
  document.getElementById('orderPanel').classList.remove('hidden');
  document.getElementById('showBillsBtn').classList.remove('visible');
}

// ── MOBILE BILLS ───────────────────────────────────────────
function openMobileBills() {
  document.getElementById('mobileBills').classList.add('open');
}

function closeMobileBills() {
  document.getElementById('mobileBills').classList.remove('open');
}

// ── CART ───────────────────────────────────────────────────
function changeQty(key, delta) {
  if (!cart[key]) return;
  cart[key].qty += delta;
  if (cart[key].qty <= 0) delete cart[key];
  renderCart();
}

function renderCart() {
  const list     = Object.entries(cart);
  const sub      = list.reduce((s, [, i]) => s + i.unitPrice * i.qty, 0);
  const discAmt  = discountApplied ? Math.round(sub * discountPct / 100) : 0;
  const afterDisc = sub - discAmt;
  const tax      = Math.round(afterDisc * 0.1);
  const grand    = afterDisc + tax;

  document.getElementById('subtotalAmt').textContent = '₱' + sub.toLocaleString();
  document.getElementById('taxAmt').textContent      = '₱' + tax.toLocaleString();
  document.getElementById('grandAmt').textContent    = '₱' + grand.toLocaleString();

  const discRow = document.getElementById('discountRow');
  if (discountApplied && sub > 0) {
    discRow.style.display = 'flex';
    discRow.className = 'total-row discount-line';
    document.getElementById('discountAmt').textContent = '−₱' + discAmt.toLocaleString();
  } else {
    discRow.style.display = 'none';
  }

  const totalQty = list.reduce((s, [, i]) => s + i.qty, 0);
  document.getElementById('orderSub').textContent = totalQty === 0
    ? 'No items yet'
    : totalQty + ' item' + (totalQty === 1 ? '' : 's') + ' · ₱' + grand.toLocaleString();

  const badge = document.getElementById('opBadge');
  if (badge) {
    if (totalQty > 0) { badge.textContent = totalQty; badge.classList.add('show'); }
    else { badge.textContent = ''; badge.classList.remove('show'); }
  }

  document.getElementById('printBtn').disabled = list.length === 0;

  // ── sync show bills floating button ──
  const showBillsCount = document.getElementById('showBillsCount');
  const showBillsBadge = document.getElementById('showBillsBadge');
  if (showBillsCount) showBillsCount.textContent = totalQty === 0 ? '0 items' : totalQty + ' item' + (totalQty === 1 ? '' : 's') + ' · ₱' + grand.toLocaleString();
  if (showBillsBadge) showBillsBadge.textContent = totalQty;

  // ── sync cart bar (mobile/tablet) ──
  const cartBarBadge = document.getElementById('cartBarBadge');
  const cartBarTotal = document.getElementById('cartBarTotal');
  const cartBarSub   = document.getElementById('cartBarSub');
  if (cartBarBadge) cartBarBadge.textContent = totalQty;
  if (cartBarTotal) cartBarTotal.textContent = '₱' + grand.toLocaleString();
  if (cartBarSub)   cartBarSub.textContent   = totalQty === 0 ? 'No items yet' : totalQty + ' item' + (totalQty === 1 ? '' : 's');

  // ── sync mobile bills panel ──
  const mSub   = document.getElementById('mSubtotalAmt');
  const mTax   = document.getElementById('mTaxAmt');
  const mGrand = document.getElementById('mGrandAmt');
  const mPrint = document.getElementById('mPrintBtn');
  const mDiscRow = document.getElementById('mDiscountRow');
  const mDiscAmt = document.getElementById('mDiscountAmt');
  if (mSub)   mSub.textContent   = '₱' + sub.toLocaleString();
  if (mTax)   mTax.textContent   = '₱' + tax.toLocaleString();
  if (mGrand) mGrand.textContent = '₱' + grand.toLocaleString();
  if (mPrint) mPrint.disabled = list.length === 0;
  if (mDiscRow && mDiscAmt) {
    if (discountApplied && sub > 0) {
      mDiscRow.style.display = 'flex';
      mDiscAmt.textContent = '−₱' + discAmt.toLocaleString();
    } else {
      mDiscRow.style.display = 'none';
    }
  }

  // ── mobile bills items ──
  const mContainer = document.getElementById('mobileBillsItems');
  const mEmpty     = document.getElementById('mobileBillsEmpty');
  if (mContainer) {
    if (list.length === 0) {
      mContainer.innerHTML = '';
      if (mEmpty) { mEmpty.style.display = 'flex'; mContainer.appendChild(mEmpty); }
    } else {
      if (mEmpty) mEmpty.style.display = 'none';
      mContainer.innerHTML = list.map(([key, it]) => `
        <div class="bill-item">
          <div class="bill-thumb">${SVGS[it.icon] || ''}</div>
          <div class="bill-info">
            <div class="bill-name">${it.name}</div>
            <div class="bill-opts">${it.size} · ${it.temp} · ${it.sugar} sugar · ${it.milk} milk${it.note ? ' · ' + it.note : ''}</div>
            <div class="bill-qty-row">
              <button class="qty-btn" onclick="changeQty('${key}', -1)">−</button>
              <span class="qty-val">${it.qty}</span>
              <button class="qty-btn" onclick="changeQty('${key}', 1)">+</button>
            </div>
          </div>
          <div class="bill-price">₱${(it.unitPrice * it.qty).toLocaleString()}</div>
        </div>
      `).join('');
    }
  }

  // ── main bills panel items ──
  const container = document.getElementById('opItems');
  const emptyEl   = document.getElementById('opEmpty');

  if (list.length === 0) {
    // Remove any rendered bill items but keep the empty div
    Array.from(container.children).forEach(child => {
      if (child.id !== 'opEmpty') child.remove();
    });
    if (emptyEl) emptyEl.style.display = 'flex';
    return;
  }

  // Hide empty state
  if (emptyEl) emptyEl.style.display = 'none';

  // Remove old bill items (not the empty div)
  Array.from(container.children).forEach(child => {
    if (child.id !== 'opEmpty') child.remove();
  });

  // Append fresh bill items
  const fragment = document.createDocumentFragment();
  list.forEach(([key, it]) => {
    const div = document.createElement('div');
    div.className = 'bill-item';
    div.innerHTML = `
      <div class="bill-thumb">${SVGS[it.icon] || ''}</div>
      <div class="bill-info">
        <div class="bill-name">${it.name}</div>
        <div class="bill-opts">${it.size} · ${it.temp} · ${it.sugar} sugar · ${it.milk} milk${it.note ? ' · ' + it.note : ''}</div>
        <div class="bill-qty-row">
          <button class="qty-btn" onclick="changeQty('${key}', -1)">−</button>
          <span class="qty-val">${it.qty}</span>
          <button class="qty-btn" onclick="changeQty('${key}', 1)">+</button>
        </div>
      </div>
      <div class="bill-price">₱${(it.unitPrice * it.qty).toLocaleString()}</div>
    `;
    fragment.appendChild(div);
  });
  container.appendChild(fragment);
}

// ── PAYMENT ────────────────────────────────────────────────
function selectPay(btn) {
  document.querySelectorAll('.pay-method').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function printBills() {
  showToast('Order confirmed — sent to kitchen printer!');
  setTimeout(() => {
    cart = {};
    discountApplied = false;
    document.getElementById('discountBtn').classList.remove('applied');
    document.getElementById('discountBtnText').textContent = 'Apply discount';
    const mBtn = document.getElementById('mDiscountBtn');
    const mBtnTxt = document.getElementById('mDiscountBtnText');
    if (mBtn) mBtn.classList.remove('applied');
    if (mBtnTxt) mBtnTxt.textContent = 'Apply discount';
    closeMobileBills();
    renderCart();
  }, 2000);
}

// ── DISCOUNT + PIN LOGIC ───────────────────────────────────
function openPinModal() {
  if (discountApplied) {
    removeDiscount();
    return;
  }
  const list = Object.entries(cart);
  if (list.length === 0) { showToast('Add items first'); return; }

  pinEntered  = '';
  pinAttempts = 0;
  document.getElementById('pinError').textContent    = '';
  document.getElementById('pinAttempts').textContent = 'Hint: PIN is 1 2 3 4';
  syncPinDots('neutral');

  const sub     = list.reduce((s, [, i]) => s + i.unitPrice * i.qty, 0);
  const discAmt = Math.round(sub * discountPct / 100);
  document.getElementById('pinActionLabel').textContent = `Apply ${discountPct}% discount — −₱${discAmt.toLocaleString()}`;
  document.getElementById('pinOverlay').classList.add('show');
}

function closePinModal() {
  document.getElementById('pinOverlay').classList.remove('show');
  pinEntered = '';
  syncPinDots('neutral');
  document.getElementById('pinError').textContent = '';
}

function pinKey(k) {
  if (pinEntered.length >= 4) return;
  pinEntered += k;
  syncPinDots('neutral');
  if (pinEntered.length === 4) setTimeout(checkPin, 100);
}

function pinDel() {
  pinEntered = pinEntered.slice(0, -1);
  syncPinDots('neutral');
  document.getElementById('pinError').textContent = '';
}

function syncPinDots(state) {
  for (let i = 0; i < 4; i++) {
    const d = document.getElementById('pd' + i);
    d.className = 'pin-dot';
    if (state === 'error') {
      d.classList.add('error');
    } else if (i < pinEntered.length) {
      d.classList.add('filled');
    }
  }
}

function checkPin() {
  if (pinEntered === CORRECT_PIN) {
    syncPinDots('neutral');
    document.getElementById('pinModal').classList.add('pin-success');
    setTimeout(() => {
      document.getElementById('pinModal').classList.remove('pin-success');
      closePinModal();
      discountApplied = true;
      const btn = document.getElementById('discountBtn');
      btn.classList.add('applied');
      document.getElementById('discountBtnText').textContent = `${discountPct}% discount applied — tap to remove`;
      renderCart();
      showToast(`${discountPct}% discount approved by manager`);
    }, 380);
    pinAttempts = 0;
  } else {
    pinAttempts++;
    syncPinDots('error');
    document.getElementById('pinModal').classList.add('pin-shake');
    setTimeout(() => document.getElementById('pinModal').classList.remove('pin-shake'), 380);
    pinEntered = '';
    const rem = 3 - pinAttempts;
    if (pinAttempts >= 3) {
      closePinModal();
      startLockout();
    } else {
      document.getElementById('pinError').textContent    = 'Incorrect PIN. Try again.';
      document.getElementById('pinAttempts').textContent = rem + ' attempt' + (rem === 1 ? '' : 's') + ' remaining';
    }
  }
}

function removeDiscount() {
  discountApplied = false;
  const btn = document.getElementById('discountBtn');
  btn.classList.remove('applied');
  document.getElementById('discountBtnText').textContent = 'Apply discount';
  renderCart();
  showToast('Discount removed');
}

function startLockout() {
  const ls = document.getElementById('lockScreen');
  ls.classList.add('show');
  let secs = 120;
  function tick() {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    document.getElementById('lockCountdown').textContent = m + ':' + String(s).padStart(2, '0');
    if (secs <= 0) {
      ls.classList.remove('show');
      pinAttempts = 0;
      clearInterval(lockTimer);
    }
    secs--;
  }
  tick();
  lockTimer = setInterval(tick, 1000);
}

// ── TOAST ──────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2400);
}

// ── INIT ───────────────────────────────────────────────────
renderMenu();
renderCart();