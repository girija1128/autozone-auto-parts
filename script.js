/* AutoZone - frontend-only auto parts store (HTML + CSS + JavaScript, no database).
   Data lives in JS arrays and is saved in the browser with localStorage. */

// ---------- Helpers ----------
const $ = s => document.querySelector(s);
const money = n => '$' + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
const store = {
    get(k, d) { try { const v = localStorage.getItem('az_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('az_' + k, JSON.stringify(v)); } catch {} }
};

// ---------- Data ----------
const CATS = {
    engine: ['⚙️', 'Engine Parts', 'Filters, plugs, belts and oil'],
    brakes: ['🛞', 'Brakes & Tires', 'Pads, rotors, tires and fluid'],
    lighting: ['💡', 'Lighting & Electrical', 'Bulbs, batteries, alternators'],
    accessories: ['🧰', 'Accessories', 'Mats, covers, mounts, cleaning']
};
const VEH = { sedan: 'Sedan', suv: 'SUV', truck: 'Truck', hatchback: 'Hatchback' };

// [id, name, brand, category, price, old price (0 = none), fits, icon, rating, description]
const products = [
    [1, 'Premium Oil Filter', 'Bosch', 'engine', 12.99, 0, 'all', '🛢️', 4.8, 'High-flow spin-on filter that traps dirt and protects your engine between oil changes.'],
    [2, 'Iridium Spark Plugs (4-pack)', 'NGK', 'engine', 34.99, 42.99, 'all', '⚡', 4.7, 'Long-life iridium tips give a steady spark and smoother starts.'],
    [3, 'Engine Air Filter', 'K&N', 'engine', 24.5, 0, 'sedan,suv,hatchback', '🌀', 4.6, 'Washable, reusable filter that improves airflow to the engine.'],
    [4, 'Serpentine Belt', 'Gates', 'engine', 29.99, 0, 'sedan,suv,truck', '➰', 4.5, 'Reinforced belt that drives the alternator, pump and A/C.'],
    [5, 'Synthetic Motor Oil 5W-30 (5 qt)', 'Mobil 1', 'engine', 27.99, 0, 'all', '🛢️', 4.9, 'Full synthetic oil for wear protection in hot and cold weather.'],
    [6, 'Ceramic Brake Pads', 'Akebono', 'brakes', 89.99, 109.99, 'sedan,suv', '🛑', 4.9, 'Quiet, low-dust ceramic pads for strong, steady stopping power.'],
    [7, 'Slotted Brake Rotors (pair)', 'Brembo', 'brakes', 119, 0, 'sedan,hatchback', '💿', 4.8, 'Slotted rotors that clear heat and gas for firm braking.'],
    [8, 'All-Season Tire 205/55R16', 'Michelin', 'brakes', 112, 0, 'sedan,hatchback', '🛞', 4.7, 'Long-wearing all-season tire with good wet grip.'],
    [9, 'DOT 4 Brake Fluid 1L', 'Castrol', 'brakes', 11.49, 0, 'all', '🧴', 4.6, 'High boiling point fluid for reliable pedal feel.'],
    [10, 'LED Headlight Bulbs (H11)', 'Philips', 'lighting', 45.5, 59.99, 'all', '💡', 4.7, 'Bright white LEDs that light up the road further ahead.'],
    [11, '12V Car Battery 60Ah', 'Exide', 'lighting', 129.99, 0, 'sedan,suv,hatchback', '🔋', 4.6, 'Maintenance-free battery with strong cold-start power.'],
    [12, 'LED Light Bar 20"', 'Rigid', 'lighting', 99, 0, 'suv,truck', '🔦', 4.8, 'Waterproof light bar for off-road and night driving.'],
    [13, 'Heavy-Duty Alternator', 'Denso', 'lighting', 134, 0, 'suv,truck', '🔌', 4.5, 'High-output alternator that keeps the battery charged.'],
    [14, 'All-Weather Floor Mats', 'WeatherTech', 'accessories', 59, 0, 'all', '🧰', 4.8, 'Laser-fit mats that hold water, mud and snow.'],
    [15, 'Waterproof Car Cover', 'Covercraft', 'accessories', 48.75, 0, 'sedan,suv,hatchback', '🚗', 4.4, 'Breathable cover that protects paint from sun, rain and dust.'],
    [16, 'Magnetic Phone Mount', 'iOttie', 'accessories', 19.99, 24.99, 'all', '📱', 4.5, 'Strong magnet holds your phone steady on the vent.'],
    [17, 'Microfiber Cleaning Kit', 'Chemical Guys', 'accessories', 22, 0, 'all', '🧽', 4.7, 'Towels, wash mitt and applicators for a scratch-free clean.'],
    [18, 'Tire Pressure Monitor Set', 'Autel', 'brakes', 64, 0, 'all', '📟', 4.3, 'Set of 4 sensors that warn you about low tire pressure.']
].map(([id, name, brand, cat, price, was, veh, icon, rating, desc]) =>
    ({ id, name, brand, cat, price, was, veh: veh.split(','), icon, rating, desc }));

const byId = id => products.find(p => p.id === +id);
const fits = (p, v) => !v || p.veh.includes('all') || p.veh.includes(v);

// ---------- State (saved in localStorage) ----------
let cart = store.get('cart', []);        // [{id, qty}]
let wish = store.get('wish', []);        // [productId]
let orders = store.get('orders', []);
let users = store.get('users', []);      // demo only: never store real passwords like this
let session = store.get('session', null);
let garage = store.get('garage', []);    // saved vehicles [{label, type}]
let accTab = 'profile', curP = null;

// ---------- Small UI helpers ----------
let toastTimer;
function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}
function updateNav() { $('#acct-link').textContent = session ? session.name.split(' ')[0] : 'Sign in'; }

// ---------- Product card ----------
const card = p => `
<article class="card">
  <button class="heart ${wish.includes(p.id) ? 'on' : ''}" data-act="wish" data-id="${p.id}" aria-label="Toggle wishlist">♥</button>
  <a class="thumb" href="#product/${p.id}" aria-label="${p.name}">${p.icon}</a>
  <div class="info">
    <span class="brand">${p.brand}</span>
    <a class="name" href="#product/${p.id}">${p.name}</a>
    <span class="stars">${stars(p.rating)} ${p.rating}</span>
    <div class="price">${money(p.price)} ${p.was ? `<s>${money(p.was)}</s>` : ''}</div>
    <button class="btn sm" data-act="add" data-id="${p.id}">Add to cart</button>
  </div>
</article>`;

// ---------- Home ----------
function renderHome() {
    $('#cats').innerHTML = Object.entries(CATS).map(([k, [i, n, d]]) =>
        `<a class="cat" href="#products/${k}"><span>${i}</span><h3>${n}</h3><p>${d}</p></a>`).join('');
    $('#featured').innerHTML = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4).map(card).join('');
    $('#deals').innerHTML = products.filter(p => p.was).slice(0, 4).map(card).join('');
}

// ---------- Product listing with filters ----------
function renderProducts() {
    const q = $('#f-search').value.trim().toLowerCase(), cat = $('#f-cat').value, br = $('#f-brand').value,
        v = $('#f-veh').value, max = +$('#f-price').value, sort = $('#f-sort').value;
    $('#f-price-out').textContent = '$' + max;
    let list = products.filter(p =>
        (!q || (p.name + ' ' + p.brand).toLowerCase().includes(q)) &&
        (!cat || p.cat === cat) && (!br || p.brand === br) && fits(p, v) && p.price <= max);
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    if (sort === 'high') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    $('#count').textContent = `${list.length} part${list.length === 1 ? '' : 's'} found`;
    $('#grid').innerHTML = list.length ? list.map(card).join('')
        : '<div class="empty"><p>No parts match these filters. Try a higher price or clear the filters.</p></div>';
}

// ---------- Product detail ----------
function renderProduct(id) {
    const el = $('#v-product'), p = curP = byId(id);
    if (!p) { el.innerHTML = '<h2>Part not found</h2><a class="btn" href="#products">Browse all parts</a>'; return; }
    const related = products.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    const defV = garage[0] ? garage[0].type : '';
    const saved = wish.includes(p.id);
    el.innerHTML = `
  <p class="crumb"><a href="#products">Shop</a> / <a href="#products/${p.cat}">${CATS[p.cat][1]}</a> / ${p.name}</p>
  <div class="detail">
    <div class="big">${p.icon}</div>
    <div>
      <span class="brand">${p.brand}</span>
      <h2>${p.name}</h2>
      <span class="stars">${stars(p.rating)} ${p.rating} / 5</span>
      <div class="price lg">${money(p.price)} ${p.was ? `<s>${money(p.was)}</s>` : ''}</div>
      <p>${p.desc}</p>
      <table class="specs">
        <tr><th>Brand</th><td>${p.brand}</td></tr>
        <tr><th>Category</th><td>${CATS[p.cat][1]}</td></tr>
        <tr><th>Fits</th><td>${p.veh.map(x => VEH[x] || 'All vehicles').join(', ')}</td></tr>
        <tr><th>Part no.</th><td>AZ-${String(p.id).padStart(4, '0')}</td></tr>
      </table>
      <div class="fitbox">
        <label>Check if it fits your vehicle
          <select id="fit-v"><option value="">Choose vehicle type</option>
          ${Object.entries(VEH).map(([k, n]) => `<option value="${k}" ${k === defV ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <p id="fit-out" aria-live="polite"></p>
      </div>
      <div class="buy">
        <div class="qty"><button data-act="dq" data-d="-1" aria-label="Decrease">−</button><span id="d-qty">1</span><button data-act="dq" data-d="1" aria-label="Increase">+</button></div>
        <button class="btn" data-act="add" data-id="${p.id}" data-from="detail">Add to cart</button>
        <button class="btn ghost heartbtn ${saved ? 'on' : ''}" data-act="wish" data-id="${p.id}" data-label="1">${saved ? '♥ Saved' : '♡ Save'}</button>
      </div>
    </div>
  </div>
  <h3>Related parts</h3><div class="grid">${related.map(card).join('')}</div>`;
    fitCheck();
}
function fitCheck() {
    const sel = $('#fit-v'); if (!sel) return;
    const v = sel.value, out = $('#fit-out');
    if (!v) { out.textContent = ''; return; }
    const ok = fits(curP, v);
    out.className = ok ? 'ok' : 'bad';
    out.textContent = ok ? `Fits your ${VEH[v]}.` : `Not listed for ${VEH[v]}. Fits: ${curP.veh.map(x => VEH[x] || 'All vehicles').join(', ')}.`;
}

// ---------- Cart ----------
function totals() {
    const sub = cart.reduce((s, i) => s + byId(i.id).price * i.qty, 0);
    const ship = sub === 0 || sub >= 100 ? 0 : 9.99;     // free shipping on $100+
    const tax = +(sub * 0.08).toFixed(2);                // 8% tax
    return { sub, ship, tax, total: sub + ship + tax };
}
function summary(lines) {
    const t = totals();
    return `<h3>Order summary</h3>
  ${lines ? cart.map(i => { const p = byId(i.id); return `<div class="sum"><span>${p.name} × ${i.qty}</span><span>${money(p.price * i.qty)}</span></div>`; }).join('') + '<hr>' : ''}
  <div class="sum"><span>Subtotal</span><span>${money(t.sub)}</span></div>
  <div class="sum"><span>Shipping</span><span>${t.ship ? money(t.ship) : 'Free'}</span></div>
  <div class="sum"><span>Tax (8%)</span><span>${money(t.tax)}</span></div>
  <div class="sum total"><span>Total</span><span>${money(t.total)}</span></div>
  <p class="note">Free shipping on orders of $100 or more.</p>`;
}
function renderCart() {
    $('#cart-body').innerHTML = cart.length ? `
  <div class="two"><div>${cart.map(i => { const p = byId(i.id); return `
    <div class="line"><span class="ico">${p.icon}</span>
      <div><a href="#product/${p.id}">${p.name}</a><small>${p.brand}, ${money(p.price)} each</small></div>
      <div class="qty"><button data-act="cq" data-id="${p.id}" data-d="-1" aria-label="Decrease">−</button><span>${i.qty}</span><button data-act="cq" data-id="${p.id}" data-d="1" aria-label="Increase">+</button></div>
      <strong>${money(p.price * i.qty)}</strong>
      <button class="x" data-act="rm" data-id="${p.id}" aria-label="Remove ${p.name}">✕</button></div>`; }).join('')}</div>
    <aside class="panel">${summary(false)}<a class="btn block" href="#checkout">Proceed to checkout</a></aside></div>`
        : '<div class="empty"><p>Your cart is empty.</p><a class="btn" href="#products">Browse parts</a></div>';
}
function saveCart() {
    store.set('cart', cart);
    $('#cart-count').textContent = cart.reduce((s, i) => s + i.qty, 0);
    if (!$('#v-cart').hidden) renderCart();
    if (!$('#v-checkout').hidden) $('#co-summary').innerHTML = summary(true);
}
function addToCart(id, n = 1) {
    const line = cart.find(i => i.id === id);
    if (line) line.qty = Math.min(10, line.qty + n); else cart.push({ id, qty: n });
    saveCart(); toast(byId(id).name + ' added to cart');
}

// ---------- Checkout (payment simulated) ----------
function placeOrder(e) {
    const f = new FormData(e.target), err = $('#co-err');
    if (!cart.length) return;
    if (f.get('pay') === 'Card') {
        if (!/^\d{12,19}$/.test((f.get('card') || '').replace(/\s/g, ''))) { err.textContent = 'Enter a valid card number (digits only).'; return; }
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(f.get('exp') || '')) { err.textContent = 'Enter the expiry as MM/YY.'; return; }
        if (!/^\d{3,4}$/.test(f.get('cvv') || '')) { err.textContent = 'Enter the 3 or 4 digit CVV.'; return; }
    }
    err.textContent = '';
    const btn = $('#pay-btn'); btn.disabled = true; btn.textContent = 'Processing payment...';
    setTimeout(() => {
        const t = totals();
        orders.unshift({
            id: 'AZ' + Date.now().toString().slice(-7), email: session.email, date: Date.now(), total: t.total,
            name: f.get('name'), addr: `${f.get('address')}, ${f.get('city')} ${f.get('zip')}`, pay: f.get('pay'),
            items: cart.map(i => { const p = byId(i.id); return { name: p.name, qty: i.qty }; })
        });
        store.set('orders', orders);
        cart = []; saveCart();
        e.target.reset(); btn.disabled = false; btn.textContent = 'Place order';
        toast('Order placed. Thank you!');
        location.hash = '#account/orders';
    }, 1200);
}

// ---------- Account ----------
const STAGES = ['Order placed', 'Packed', 'Shipped', 'Out for delivery', 'Delivered'];
const stageOf = o => Math.min(4, Math.floor((Date.now() - o.date) / 60000)); // demo: advances every minute
function renderAccount() {
    const mine = orders.filter(o => o.email === session.email);
    const tabs = { profile: 'Profile', orders: `Orders (${mine.length})`, wish: `Wishlist (${wish.length})`, garage: 'My vehicles' };
    let body = '';
    if (accTab === 'profile') {
        body = `<div class="panel"><h3>${esc(session.name)}</h3><p>${esc(session.email)}</p>
      <p class="note">${mine.length} order(s), ${wish.length} wishlist item(s), ${garage.length} saved vehicle(s).</p>
      <p><button class="btn ghost" data-act="logout">Sign out</button></p></div>`;
    } else if (accTab === 'orders') {
        body = mine.length ? mine.map(o => { const st = stageOf(o); return `
      <div class="panel order"><div class="ohead"><strong>Order ${o.id}</strong><span>${new Date(o.date).toLocaleDateString()}</span><strong>${money(o.total)}</strong></div>
      <p>${o.items.map(i => `${esc(i.name)} × ${i.qty}`).join(', ')}</p>
      <p class="note">Ship to: ${esc(o.name)}, ${esc(o.addr)}. Paid by ${esc(o.pay)}.</p>
      <ol class="track">${STAGES.map((s, n) => `<li class="${n <= st ? 'done' : ''}">${s}</li>`).join('')}</ol></div>`; }).join('')
            : '<div class="empty"><p>You have no orders yet.</p><a class="btn" href="#products">Start shopping</a></div>';
    } else if (accTab === 'wish') {
        body = wish.length ? `<div class="grid">${wish.map(byId).filter(Boolean).map(card).join('')}</div>`
            : '<div class="empty"><p>Your wishlist is empty. Tap the heart on any part to save it.</p><a class="btn" href="#products">Browse parts</a></div>';
    } else {
        body = `${garage.map((g, n) => `<div class="panel order ohead"><span><strong>${esc(g.label)}</strong> (${VEH[g.type]})</span><button class="btn sm ghost" data-act="gdel" data-i="${n}">Remove</button></div>`).join('')}
      <form id="garage-form" class="panel"><label>Vehicle name<input name="label" required placeholder="2019 Honda City"></label>
      <label>Type<select name="type">${Object.entries(VEH).map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></label>
      <button class="btn">Save vehicle</button></form>`;
    }
    $('#v-account').innerHTML = `<h2>My account</h2><div class="tabs">${Object.entries(tabs).map(([k, n]) =>
        `<a class="tab ${k === accTab ? 'on' : ''}" href="#account/${k}">${n}</a>`).join('')}</div>${body}`;
}

// ---------- Router: each "page" is a section shown by the URL hash ----------
const VIEWS = ['home', 'products', 'product', 'cart', 'checkout', 'account', 'login', 'about', 'contact'];
function route() {
    let [name, arg] = (location.hash.slice(1) || 'home').split('/');
    if (!VIEWS.includes(name)) name = 'home';
    if ((name === 'account' || name === 'checkout') && !session) { store.set('next', location.hash); location.hash = '#login'; return; }
    if (name === 'checkout' && !cart.length) { location.hash = '#cart'; return; }
    document.querySelectorAll('.view').forEach(v => v.hidden = v.id !== 'v-' + name);
    if (name === 'home') renderHome();
    if (name === 'products') { if (arg !== undefined) $('#f-cat').value = CATS[arg] ? arg : ''; renderProducts(); }
    if (name === 'product') renderProduct(arg);
    if (name === 'cart') renderCart();
    if (name === 'checkout') {
        $('#co-summary').innerHTML = summary(true);
        const n = $('#co-form [name=name]'); if (!n.value) n.value = session.name;
    }
    if (name === 'account') { accTab = ['profile', 'orders', 'wish', 'garage'].includes(arg) ? arg : 'profile'; renderAccount(); }
    if (name === 'login') $('#login-note').textContent = store.get('next', '') ? 'Sign in or create an account to continue.' : '';
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === (location.hash || '#home')));
    $('#nav').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false');
    window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);

// ---------- Click actions (one listener for every data-act button) ----------
document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const id = +b.dataset.id, d = +b.dataset.d;
    switch (b.dataset.act) {
        case 'add': addToCart(id, b.dataset.from === 'detail' ? +$('#d-qty').textContent : 1); break;
        case 'wish': {
            const on = !wish.includes(id);
            wish = on ? [...wish, id] : wish.filter(x => x !== id);
            store.set('wish', wish);
            document.querySelectorAll(`[data-act=wish][data-id="${id}"]`).forEach(x => {
                x.classList.toggle('on', on); if (x.dataset.label) x.textContent = on ? '♥ Saved' : '♡ Save';
            });
            toast(on ? 'Saved to wishlist' : 'Removed from wishlist');
            if (!$('#v-account').hidden) renderAccount();
            break;
        }
        case 'dq': { const s = $('#d-qty'); s.textContent = Math.min(10, Math.max(1, +s.textContent + d)); break; }
        case 'cq': {
            const l = cart.find(i => i.id === id); if (!l) break;
            l.qty = Math.min(10, l.qty + d);
            if (l.qty <= 0) cart = cart.filter(i => i.id !== id);
            saveCart(); break;
        }
        case 'rm': cart = cart.filter(i => i.id !== id); saveCart(); break;
        case 'authtab':
            document.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t === b));
            $('#login-form').hidden = b.dataset.t !== 'login'; $('#reg-form').hidden = b.dataset.t !== 'register'; break;
        case 'logout': session = null; store.set('session', null); updateNav(); location.hash = '#home'; break;
        case 'gdel': garage.splice(+b.dataset.i, 1); store.set('garage', garage); renderAccount(); break;
    }
});

// ---------- Forms ----------
function goShop() { location.hash === '#products' ? renderProducts() : (location.hash = '#products'); }
function signIn(u) {
    session = { name: u.name, email: u.email }; store.set('session', session); updateNav();
    const next = store.get('next', ''); store.set('next', '');
    toast('Welcome, ' + u.name.split(' ')[0]); location.hash = next || '#account';
}
const forms = {
    'nav-search': () => { $('#f-search').value = $('#q').value; goShop(); },
    'finder': () => {
        $('#f-veh').value = $('#fv').value; $('#f-cat').value = $('#fc').value;
        $('#f-search').value = ''; $('#f-brand').value = ''; goShop();
    },
    'co-form': placeOrder,
    'login-form': e => {
        const f = new FormData(e.target), email = f.get('email').trim().toLowerCase();
        const u = users.find(x => x.email === email && x.pass === f.get('pass'));
        if (!u) { $('#login-err').textContent = 'Email or password is incorrect.'; return; }
        $('#login-err').textContent = ''; e.target.reset(); signIn(u);
    },
    'reg-form': e => {
        const f = new FormData(e.target), email = f.get('email').trim().toLowerCase();
        if (users.some(x => x.email === email)) { $('#reg-err').textContent = 'An account with this email already exists. Sign in instead.'; return; }
        const u = { name: f.get('name').trim(), email, pass: f.get('pass') };
        users.push(u); store.set('users', users);
        $('#reg-err').textContent = ''; e.target.reset(); signIn(u);
    },
    'contact-form': e => { e.target.reset(); $('#contact-ok').textContent = 'Thanks! We received your message and will reply within 1 business day.'; },
    'garage-form': e => {
        const f = new FormData(e.target);
        garage.push({ label: f.get('label').trim(), type: f.get('type') });
        store.set('garage', garage); renderAccount();
    }
};
document.addEventListener('submit', e => { const h = forms[e.target.id]; if (h) { e.preventDefault(); h(e); } });
document.addEventListener('change', e => {
    if (e.target.id === 'fit-v') fitCheck();
    if (e.target.name === 'pay') $('#card-fields').hidden = e.target.value !== 'Card';
});
$('#burger').addEventListener('click', () => {
    const open = $('#nav').classList.toggle('open'); $('#burger').setAttribute('aria-expanded', open);
});
['f-search', 'f-cat', 'f-brand', 'f-veh', 'f-price', 'f-sort'].forEach(id => $('#' + id).addEventListener('input', renderProducts));
$('#f-clear').addEventListener('click', () => {
    ['f-search', 'f-cat', 'f-brand', 'f-veh', 'f-sort'].forEach(id => $('#' + id).value = '');
    $('#f-price').value = 150; renderProducts();
});

// ---------- Start ----------
const opts = (obj, first) => `<option value="">${first}</option>` + Object.entries(obj).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
const catNames = Object.fromEntries(Object.entries(CATS).map(([k, v]) => [k, v[1]]));
$('#f-cat').innerHTML = $('#fc').innerHTML = opts(catNames, 'All categories');
$('#f-veh').innerHTML = $('#fv').innerHTML = opts(VEH, 'Any vehicle');
$('#f-brand').innerHTML = '<option value="">All brands</option>' + [...new Set(products.map(p => p.brand))].sort().map(b => `<option>${b}</option>`).join('');
updateNav();
$('#cart-count').textContent = cart.reduce((s, i) => s + i.qty, 0);
route();