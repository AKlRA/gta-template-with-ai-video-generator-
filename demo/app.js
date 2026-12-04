/* Lucci Locs demo storefront: data, routing, cart, pages. No backend. */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => '$' + n.toFixed(2).replace(/\.00$/, '');

/* ---------- product art for items without photography (sample) ---------- */
function art(kind, c = '#111', a = '#ff2f7d', bg = '#efebe7') {
  const shadow = `<ellipse cx="200" cy="462" rx="130" ry="14" fill="#000" opacity=".08"/>`;
  const body = {
    jersey: `<path d="M128 70h44q28 34 56 0h44l26 78q24 10 24 34v268H78V182q0-24 24-34z" fill="${c}"/><path d="M172 70q28 34 56 0" fill="none" stroke="${a}" stroke-width="10"/><path d="M102 148q6 40 0 70M298 148q-6 40 0 70" stroke="${a}" stroke-width="8" fill="none"/><text x="200" y="250" text-anchor="middle" font-family="Anton,Impact" font-size="46" fill="#fff">LOCS</text><text x="200" y="370" text-anchor="middle" font-family="Anton,Impact" font-size="110" fill="${a}">88</text>`,
    shorts: `<path d="M86 96h228l22 300-118 12-18-170-18 170-118-12z" fill="${c}"/><rect x="86" y="96" width="228" height="30" fill="#000" opacity=".25"/><path d="M96 140l-12 250M304 140l12 250" stroke="${a}" stroke-width="12"/><text x="146" y="350" font-family="Anton,Impact" font-size="30" fill="#fff" transform="rotate(-3 146 350)">LL</text>`,
    hat: `<path d="M90 300q0-170 110-170t110 170z" fill="${c}"/><path d="M200 130v170" stroke="#000" opacity=".2" stroke-width="4"/><circle cx="200" cy="132" r="9" fill="${c}" stroke="#000" stroke-opacity=".2"/><path d="M70 300h270q40 0 40 26-150 30-310 0z" fill="${c}" stroke="#000" stroke-opacity=".25" stroke-width="3"/><rect x="138" y="214" width="124" height="44" rx="4" fill="#fff"/><text x="200" y="248" text-anchor="middle" font-family="Anton,Impact" font-size="32" fill="${c === '#f4f1ee' ? '#111' : c}">LOCS</text>`,
    case: `<rect x="70" y="170" width="260" height="150" rx="70" fill="${c}"/><rect x="70" y="236" width="260" height="10" fill="#000" opacity=".3"/><rect x="176" y="226" width="48" height="28" rx="6" fill="${a}"/><text x="200" y="298" text-anchor="middle" font-family="Anton,Impact" font-size="26" fill="#fff" opacity=".9">LUCCI LOCS</text>`,
    cord: `<path d="M80 180q120 300 240 0" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/><rect x="62" y="150" width="36" height="46" rx="10" fill="${a}"/><rect x="302" y="150" width="36" height="46" rx="10" fill="${a}"/><rect x="186" y="310" width="28" height="40" rx="6" fill="#111"/>`
  }[kind];
  return `<svg viewBox="0 0 400 500" role="img" aria-label="${kind} illustration"><rect width="400" height="500" fill="${bg}"/>${shadow}${body}</svg>`;
}

/* ---------- catalog (sample data, first product is the client's real one) ---------- */
const CATS = [
  {id: 'sunglasses', name: 'Sunglasses'}, {id: 'hats', name: 'Hats'}, {id: 'jerseys', name: 'Jerseys and tops'},
  {id: 'shorts', name: 'Basketball shorts'}, {id: 'accessories', name: 'Accessories'}
];
const img = (src, pos = '50% 50%', alt = '') => `<img src="${src}" alt="${esc(alt)}" loading="lazy" style="object-position:${pos}">`;
const P = [
  {id: 'signature-locs', t: 'Signature Locs Sunglasses', cat: 'sunglasses', price: 25, badge: 'Best seller', rank: 1, age: 3,
   colors: [['Gloss black', '#111'], ['Matte black', '#3a3a3a']], media: () => [img('assets/shades-product.jpg', '50% 50%', 'Signature Locs sunglasses'), `<img src="assets/logo.png" alt="Lucci Locs logo" style="object-fit:contain;background:#0e0c0b;padding:12%">`, img('assets/still_0.3.jpg', '50% 25%', 'Locs worn on stage')],
   d: 'The original flat-top Locs. Black frame, dark smoke UV400 lenses, spring-free hinges.'},
  {id: 'locs-2pack', t: 'Signature Locs 2-Pack', cat: 'sunglasses', price: 45, was: 50, badge: 'Save $5', rank: 4, age: 1,
   colors: [['Black / black', '#111']], media: () => [img('assets/shades-product.jpg', '50% 85%', 'Two pairs of Locs'), img('assets/still_6.5.jpg', '50% 20%', 'Locs on stage')],
   d: 'Two pairs of Signature Locs. One for you, one for the crew.'},
  {id: 'logo-beanie', t: 'Lucci Locs Logo Beanie', cat: 'hats', price: 28, badge: 'New', isNew: true, rank: 2, age: 0,
   colors: [['Black', '#111'], ['Navy', '#1b2742']], media: () => [img('assets/still_0.3.jpg', '45% 6%', 'Lucci Locs beanie'), img('assets/still_9.6.jpg', '40% 0%', 'Beanie from the back')],
   d: 'Heavy rib knit with the woven Lucci Locs patch, as worn in the stage film.'},
  {id: 'stage-flannel', t: 'Stage Plaid Flannel', cat: 'jerseys', price: 65, badge: 'New', isNew: true, rank: 3, age: 0,
   colors: [['Black / white plaid', 'repeating-conic-gradient(#111 0 25%,#eee 0 50%) 0 0/12px 12px']], sizes: ['S', 'M', 'L', 'XL', '2XL'], soldOut: ['S'],
   media: () => [img('assets/still_9.6.jpg', '50% 60%', 'Flannel back print'), img('assets/still_6.5.jpg', '50% 50%', 'Flannel front')],
   d: 'Oversized brushed flannel with the Lucci Locs back print and chest patch.'},
  {id: 'locs-88-jersey', t: 'Locs 88 Mesh Jersey', cat: 'jerseys', price: 55, isNew: true, badge: 'New', rank: 5, age: 0,
   colors: [['Black', '#111'], ['Sunset', '#ff7a2f'], ['White', '#f4f1ee']], sizes: ['S', 'M', 'L', 'XL', '2XL'], art: 'jersey',
   d: 'Breathable mesh basketball jersey with tackle-twill 88.'},
  {id: 'mesh-shorts', t: 'Lucci Mesh Basketball Shorts', cat: 'shorts', price: 40, rank: 6, age: 2,
   colors: [['Black', '#111'], ['Royal', '#163f78'], ['Pink', '#ff2f7d']], sizes: ['S', 'M', 'L', 'XL', '2XL'], art: 'shorts',
   d: '9-inch inseam, drawcord waist, deep side pockets.'},
  {id: 'logo-snapback', t: 'Locs Logo Snapback', cat: 'hats', price: 32, rank: 7, age: 4,
   colors: [['Black', '#111'], ['Bone', '#f4f1ee']], art: 'hat', d: 'Structured six-panel snapback with the Locs box logo.'},
  {id: 'hard-case', t: 'Hard Case for Locs', cat: 'accessories', price: 12, rank: 8, age: 5,
   colors: [['Black', '#1a1a1a']], art: 'case', d: 'Zip hard-shell case sized for Signature Locs.'}
];
const byId = id => P.find(p => p.id === id);
const media = (p, ci = 0) => p.art ? [art(p.art, p.colors[ci][1]), art(p.art, p.colors[ci][1], '#29d0df', '#e5e0db')] : p.media();

function card(p) {
  return `<a class="card" href="#p-${p.id}"><div class="ph">${media(p)[0]}${p.badge ? `<span class="badge ${p.isNew ? 'new' : ''}">${esc(p.badge)}</span>` : ''}</div>
  <div class="dots">${p.colors.map(c => `<i style="background:${c[1]}" title="${esc(c[0])}"></i>`).join('')}</div>
  <div class="t">${esc(p.t)}</div><div class="p">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ''}</div></a>`;
}

/* ---------- reviews (sample) ---------- */
const REV = [
  ['Exactly like the ones my pops wore. Sit flat, lenses are dark, they feel solid.', 'Marcus T.', 'Signature Locs'],
  ['Made the Headliner video for my brother\'s birthday. He posted it the same night.', 'Dani R.', 'AI Studio'],
  ['Flannel runs big in the best way. The back print is clean.', 'Jay P.', 'Stage Plaid Flannel']
];
const revHTML = REV.map(r => `<div class="rev"><span class="stars" aria-label="5 out of 5">&#9733;&#9733;&#9733;&#9733;&#9733;</span><p>${esc(r[0])}</p><span class="verified">&#10003; Verified buyer</span><span class="who"><b>${esc(r[1])}</b> on ${esc(r[2])}</span></div>`).join('');

/* ---------- home ---------- */
$('#homeNew').innerHTML = P.slice().sort((a, b) => a.rank - b.rank).slice(0, 4).map(card).join('');
const catMedia = {sunglasses: img('assets/shades-product.jpg', '50% 50%'), hats: img('assets/still_0.3.jpg', '45% 6%'), jerseys: img('assets/still_9.6.jpg', '50% 55%'), shorts: art('shorts', '#163f78'), accessories: art('case', '#1a1a1a')};
$('#homeCats').innerHTML = CATS.map(c => `<a class="cat" href="#shop-${c.id}">${catMedia[c.id]}<h3>${esc(c.name)}</h3></a>`).join('');
$('#homeReviews').innerHTML = revHTML;
$('#lbReviews').innerHTML = revHTML;

/* palms + skyline silhouette in the hero */
(function palms() {
  const svg = $('#palms'), ink = '#120d14';
  let out = `<rect x="0" y="470" width="1440" height="50" fill="${ink}"/>`;
  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 26; i++) { const x = i * 58, h = 20 + rnd() * 50; out += `<rect x="${x}" y="${470 - h}" width="${40 + rnd() * 20}" height="${h}" fill="${ink}" opacity=".85"/>`; }
  const palm = (x, h, lean, sc) => {
    const tx = x + lean, ty = 470 - h;
    let g = `<path d="M${x - 9 * sc} 472 Q${x + lean * .3} ${470 - h * .55} ${tx - 3 * sc} ${ty} L${tx + 3 * sc} ${ty} Q${x + lean * .3 + 10 * sc} ${470 - h * .55} ${x + 9 * sc} 472Z" fill="${ink}"/>`;
    const fr = [[-170, 1], [-140, .9], [-110, .8], [-75, .7], [-40, .9], [-10, 1], [-200, .8]];
    fr.forEach(([a, l]) => {
      const r = 120 * sc * l, ang = a * Math.PI / 180;
      const ex = tx + Math.cos(ang) * r, ey = ty + Math.sin(ang) * r * .55 + 40 * sc * l;
      const cx = tx + Math.cos(ang) * r * .55, cy = ty + Math.sin(ang) * r * .9 - 10 * sc;
      g += `<path d="M${tx} ${ty} Q${cx} ${cy} ${ex} ${ey}" stroke="${ink}" stroke-width="${16 * sc}" stroke-linecap="round" fill="none"/>`;
    });
    return g;
  };
  out += palm(90, 400, 60, 1.1) + palm(250, 300, -30, .8) + palm(1250, 430, -70, 1.15) + palm(1380, 320, 30, .85) + palm(1120, 260, 20, .7);
  svg.innerHTML = out;
})();

/* ---------- shop ---------- */
let shopCat = 'all';
$('#chips').innerHTML = [{id: 'all', name: 'All'}, ...CATS].map(c => `<button class="chip" role="tab" data-cat="${c.id}">${esc(c.name)}</button>`).join('');
function renderShop() {
  const q = $('#q').value.trim().toLowerCase(), sort = $('#sort').value;
  let list = P.filter(p => (shopCat === 'all' || p.cat === shopCat) && (!q || (p.t + ' ' + p.cat + ' ' + p.d).toLowerCase().includes(q)));
  list.sort({feat: (a, b) => a.rank - b.rank, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, new: (a, b) => a.age - b.age}[sort]);
  $('#shopGrid').innerHTML = list.map(card).join('');
  $('#shopEmpty').hidden = list.length > 0;
  $$('.chip').forEach(c => { c.classList.toggle('on', c.dataset.cat === shopCat); c.setAttribute('aria-selected', c.dataset.cat === shopCat); });
}
$('#chips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; shopCat = b.dataset.cat; renderShop(); });
$('#q').addEventListener('input', renderShop);
$('#sort').addEventListener('change', renderShop);
$('#searchBtn').addEventListener('click', () => { location.hash = '#shop'; setTimeout(() => $('#q').focus(), 50); });

/* ---------- product page ---------- */
function renderPDP(p) {
  const st = {ci: 0, size: null, qty: 1};
  const draw = () => {
    const m = media(p, st.ci);
    $('#pdp').innerHTML = `<div class="pdp">
      <div class="gallery ${m.length % 2 ? "odd" : ""}">${m.map(x => `<div>${x}</div>`).join('')}</div>
      <div class="buy">
        <div><p class="sample" style="margin-bottom:6px">${esc(CATS.find(c => c.id === p.cat).name)}</p><h1 style="font-size:clamp(34px,4vw,52px)">${esc(p.t)}</h1></div>
        <p class="price">${money(p.price)} ${p.was ? `<s style="color:var(--mute);font-weight:500;font-size:18px">${money(p.was)}</s>` : ''}</p>
        <div><div class="opt-label">Colour <span style="font-weight:500">${esc(p.colors[st.ci][0])}</span></div><div class="swatches">${p.colors.map((c, i) => `<button class="sw ${i === st.ci ? 'on' : ''}" data-ci="${i}" style="background:${c[1]}" aria-label="${esc(c[0])}"></button>`).join('')}</div></div>
        ${p.sizes ? `<div><div class="opt-label">Size <a class="link" href="#p-${p.id}" id="sizeGuide" style="font-weight:600">Size guide</a></div><div class="sizes">${p.sizes.map(s => `<button class="sz ${s === st.size ? 'on' : ''}" data-s="${s}" ${p.soldOut?.includes(s) ? 'disabled' : ''}>${s}</button>`).join('')}</div></div>` : ''}
        <div class="buy-row"><div class="qty"><button data-q="-1" aria-label="Less">&minus;</button><span>${st.qty}</span><button data-q="1" aria-label="More">+</button></div><button class="btn" id="addBtn">Add to cart</button></div>
        <div class="express"><button class="btn ghost js-express">Shop Pay</button><button class="btn ghost js-express">Apple Pay</button></div>
        <div><details open><summary>Details</summary><p>${esc(p.d)}</p></details><details><summary>Shipping and returns</summary><p>Ships in 1 to 2 business days. Free US shipping over $75. 30-day returns on unworn items.</p></details><details><summary>Reviews (sample)</summary><p>&#9733;&#9733;&#9733;&#9733;&#9733; ${esc(REV[0][0])}</p></details></div>
      </div></div>`;
  };
  draw();
  $('#pdp').onclick = e => {
    const t = e.target;
    if (t.dataset.ci) { st.ci = +t.dataset.ci; draw(); }
    else if (t.dataset.s) { st.size = t.dataset.s; draw(); }
    else if (t.dataset.q) { st.qty = Math.max(1, st.qty + +t.dataset.q); draw(); }
    else if (t.id === 'sizeGuide') { e.preventDefault(); toast('Size guide: S 36in, M 40in, L 44in, XL 48in, 2XL 52in chest.'); }
    else if (t.classList.contains('js-express')) { addToCart(p, st); location.hash = '#checkout'; }
    else if (t.id === 'addBtn') {
      if (p.sizes && !st.size) { toast('Pick a size first'); return; }
      addToCart(p, st); openCart();
    }
  };
  const others = P.filter(x => x.id !== p.id && x.cat !== p.cat).slice(0, 4);
  $('#ctl').innerHTML = others.map(card).join('');
  document.title = p.t + ' | Lucci Locs';
}

/* ---------- cart ---------- */
const cart = [];
function addToCart(p, st) {
  const variant = [p.colors[st.ci][0], st.size].filter(Boolean).join(' / ');
  const key = p.id + variant;
  const ex = cart.find(l => l.key === key);
  if (ex) ex.qty += st.qty; else cart.push({key, title: p.t, variant, price: p.price, qty: st.qty, thumb: media(p, st.ci)[0]});
  renderCart();
}
window.LL = {addLine(line) { cart.push(line); renderCart(); }, toast, money};
function renderCart() {
  const n = cart.reduce((s, l) => s + l.qty, 0), sub = cart.reduce((s, l) => s + l.qty * l.price, 0);
  $('#cartCount').hidden = !n; $('#cartCount').textContent = n;
  $('#lines').innerHTML = cart.length ? cart.map((l, i) => `<div class="line"><div class="th">${l.thumb}</div><div><b>${esc(l.title)}</b><div class="meta">${esc(l.variant)}</div><div class="qty" style="height:36px;margin-top:6px"><button data-i="${i}" data-d="-1" style="width:34px;height:34px">&minus;</button><span>${l.qty}</span><button data-i="${i}" data-d="1" style="width:34px;height:34px">+</button></div></div><div style="text-align:right"><b>${money(l.price * l.qty)}</b><br><button class="rm" data-rm="${i}">Remove</button></div></div>`).join('') : '<p class="empty">Your cart is empty.</p>';
  const left = Math.max(0, 75 - sub);
  $('#cartFoot').innerHTML = cart.length ? `<p style="font-size:14px">${left ? `You're ${money(left)} away from free shipping.` : 'You get free shipping.'}</p><div class="ship-bar"><i style="width:${Math.min(100, sub / 75 * 100)}%"></i></div><div class="sub"><span>Subtotal</span><span>${money(sub)}</span></div><a class="btn block" href="#checkout">Check out</a><p class="sample">Taxes and shipping calculated at checkout.</p>` : `<a class="btn block" href="#shop">Start shopping</a>`;
  if (location.hash === '#checkout') renderCheckout();
}
$('#lines').addEventListener('click', e => {
  const t = e.target;
  if (t.dataset.rm) cart.splice(+t.dataset.rm, 1);
  else if (t.dataset.d) { const l = cart[+t.dataset.i]; l.qty += +t.dataset.d; if (l.qty < 1) cart.splice(+t.dataset.i, 1); }
  else return;
  renderCart();
});
const openCart = () => { $('#drawer').hidden = false; $('#scrim').hidden = false; $('#closeCart').focus(); };
const closeCart = () => { $('#drawer').hidden = true; $('#scrim').hidden = true; };
$('#cartBtn').onclick = openCart; $('#closeCart').onclick = closeCart; $('#scrim').onclick = closeCart;
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

function renderCheckout(done) {
  const sub = cart.reduce((s, l) => s + l.qty * l.price, 0), ship = sub >= 75 || !sub || cart.every(l => l.digital) ? 0 : 6.95, tax = +(sub * .0825).toFixed(2);
  if (done) {
    $('#co').innerHTML = `<div><h1 style="font-size:clamp(36px,5vw,60px)">Thanks, order #${done} is in</h1><p class="lede" style="margin-top:12px">Demo order. On the live store this is Shopify's own checkout with Shop Pay, Apple Pay, Google Pay and cards, and you'd get a confirmation email.</p><a class="btn" href="#shop" style="margin-top:24px">Keep shopping</a></div>`;
    return;
  }
  $('#co').innerHTML = `<div><h1 style="font-size:clamp(36px,5vw,60px)">Checkout</h1>
    <p class="lede" style="margin:12px 0 24px">On the live store this step is Shopify Checkout. This demo takes no payment details.</p>
    <div class="express" style="margin-bottom:20px"><button class="btn js-place">Shop Pay</button><button class="btn js-place">Apple Pay</button></div>
    <form class="form" id="coForm"><label>Email<input type="email" id="coEmail" required placeholder="you@email.com"></label><div class="row"><label>First name<input type="text" id="coFn" required></label><label>Last name<input type="text" id="coLn" required></label></div><label>Address<input type="text" id="coAddr" required placeholder="Street and number"></label><button class="btn sun" ${cart.length ? '' : 'disabled'}>Place demo order</button></form></div>
    <div class="sum">${cart.map(l => `<div class="r"><span>${l.qty} &times; ${esc(l.title)}<br><span class="sample">${esc(l.variant)}</span></span><b>${money(l.price * l.qty)}</b></div>`).join('') || '<p>Your cart is empty.</p>'}
    <div class="r" style="border-top:1px solid var(--line);padding-top:12px;margin-top:4px"><span>Subtotal</span><span>${money(sub)}</span></div><div class="r"><span>Shipping</span><span>${ship ? money(ship) : 'Free'}</span></div><div class="r"><span>Estimated tax</span><span>${money(tax)}</span></div><div class="r tot"><span>Total</span><span>${money(sub + ship + tax)}</span></div></div>`;
  const place = () => { const no = 1000 + Math.floor(Math.random() * 9000); cart.length = 0; renderCart(); renderCheckout(no); };
  $('#coForm').onsubmit = e => { e.preventDefault(); if (cart.length) place(); };
  $$('.js-place', $('#co')).forEach(b => b.onclick = () => cart.length ? place() : toast('Your cart is empty'));
}

/* ---------- lookbook ---------- */
const LOOKS = [
  ['assets/still_0.3.jpg', '', [[46, 9, 'logo-beanie'], [44, 25, 'signature-locs'], [50, 62, 'stage-flannel']]],
  ['assets/still_9.6.jpg', '', [[48, 52, 'stage-flannel'], [38, 10, 'logo-beanie']]],
  ['assets/still_6.5.jpg', '', [[42, 22, 'signature-locs'], [55, 60, 'stage-flannel']]],
  ['assets/still_11.8.jpg', 'wide', [[60, 70, 'stage-flannel']]],
  ['assets/still_2.2.jpg', '', [[42, 30, 'signature-locs']]]
];
$('#looks').innerHTML = LOOKS.map(([src, cls, hs], li) => `<div class="look ${cls}">${img(src, '50% 40%', 'Lookbook image ' + (li + 1))}${hs.map(([x, y, id], hi) => `<button class="hot" style="left:${x}%;top:${y}%" data-look="${li}" data-h="${hi}" aria-label="Shop ${esc(byId(id).t)}">+</button>`).join('')}</div>`).join('');
$('#looks').addEventListener('click', e => {
  $$('.hot-card').forEach(x => x.remove());
  const b = e.target.closest('.hot'); if (!b) return;
  const [x, y, id] = LOOKS[b.dataset.look][2][b.dataset.h], p = byId(id);
  const c = document.createElement('a'); c.className = 'hot-card'; c.href = '#p-' + id;
  c.style.left = Math.min(x, 45) + '%'; c.style.top = `calc(${y}% + 24px)`;
  c.innerHTML = `<div class="th">${media(p)[0]}</div><div><b>${esc(p.t)}</b><br>${money(p.price)}</div>`;
  b.parentElement.append(c);
});

/* ---------- QR hub ---------- */
const EPS = [
  {n: 1, t: 'Episode 1: Headliner', x: 'The night Lucci Locs took the main stage. Watch the full cut, unlock 15% off the early drop and make your own Headliner video.', drop: '2026-12-19T18:00:00', code: 'LOCSEP1'},
  {n: 2, t: 'Episode 2: Night Drive', x: 'Sunset on the boulevard, windows down. Early access to the Night Drive collection for Hub members.', drop: '2027-01-09T18:00:00', code: 'LOCSEP2'},
  {n: 3, t: 'Episode 3: Back Print', x: 'Behind the flannel. The making of the stage shirt, and a 48-hour drop for scanners only.', drop: '2027-01-30T18:00:00', code: 'LOCSEP3'}
];
let cdTimer;
function renderHub(n) {
  const ep = EPS.find(e => e.n === n) || EPS[0];
  $('#epTabs').innerHTML = EPS.map(e => `<a href="#hub-ep${e.n}" class="${e.n === ep.n ? 'on' : ''}">Ep ${e.n}</a>`).join('');
  $('#epTitle').textContent = ep.t; $('#epText').textContent = ep.x;
  $('#codeOut').hidden = true; $('#unlockForm').hidden = false; $('#codeVal').textContent = ep.code;
  const target = new Date(ep.drop).getTime();
  clearInterval(cdTimer);
  const tick = () => {
    let d = Math.max(0, target - Date.now()); const u = [86400000, 3600000, 60000, 1000].map(m => { const v = Math.floor(d / m); d -= v * m; return v; });
    $('#countdown').innerHTML = ['Days', 'Hours', 'Min', 'Sec'].map((l, i) => `<div><b>${String(u[i]).padStart(2, '0')}</b><span>${l}</span></div>`).join('');
  };
  tick(); cdTimer = setInterval(tick, 1000);
  const url = `https://www.luccilocs.com/pages/hub?ep=${ep.n}&utm_source=qr&utm_medium=video&utm_campaign=video-ep${ep.n}`;
  const box = $('#qrBox');
  if (window.qrcode) {
    const q = qrcode(0, 'M'); q.addData(url); q.make();
    const svg = q.createSvgTag({cellSize: 6, margin: 2, scalable: true});
    const href = URL.createObjectURL(new Blob([svg], {type: 'image/svg+xml'}));
    box.innerHTML = `${svg}<small>${esc(url)}</small><a class="btn" style="min-height:40px" href="${href}" download="lucci-locs-hub-ep${ep.n}.svg">Download SVG</a>`;
  } else box.innerHTML = `<small>${esc(url)}</small>`;
}
$('#unlockForm').addEventListener('submit', e => { e.preventDefault(); $('#unlockForm').hidden = true; $('#codeOut').hidden = false; });

/* ---------- misc ---------- */
let tt;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 3200); }
$$('.js-demo-form').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); toast(f.dataset.msg); f.reset(); }));
$('#menuBtn').onclick = () => { const o = $('#nav').classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded', o); };

/* ---------- downloads inside the Claude artifact viewer (plain links elsewhere) ---------- */
let dlApi = null;
if (window.claude?.use) window.claude.use('downloads').then(d => dlApi = d).catch(() => {});
document.addEventListener('click', async e => {
  const a = e.target.closest('a[download]');
  if (!a || !dlApi || !a.href) return;
  e.preventDefault();
  try { const blob = await (await fetch(a.href)).blob(); await dlApi.save({filename: a.getAttribute('download'), data: blob}); toast('Saved'); }
  catch (err) { if (err?.code !== 'declined') toast('Couldn\'t save here. Long-press or right-click the video to save it.'); }
});

/* ---------- router ---------- */
function route() {
  const h = (location.hash || '#home').slice(1);
  let page = h, title = 'Lucci Locs Demo Store';
  if (h.startsWith('p-') && byId(h.slice(2))) { page = 'product'; renderPDP(byId(h.slice(2))); title = null; }
  else if (h.startsWith('shop')) { page = 'shop'; shopCat = h.split('-')[1] || 'all'; renderShop(); }
  else if (h.startsWith('hub')) { page = 'hub'; renderHub(+(h.match(/ep(\d+)/) || [0, 1])[1]); }
  else if (h === 'checkout') renderCheckout();
  if (!$(`[data-page="${page}"]`)) page = 'home';
  $$('[data-page]').forEach(s => s.hidden = s.dataset.page !== page);
  $$('[data-nav]').forEach(a => a.classList.toggle('on', page.startsWith(a.dataset.nav)));
  $$('video').forEach(v => { if (v.closest('[hidden]')) v.pause(); else if (v.autoplay) v.play().catch(() => {}); });
  $('#nav').classList.remove('open'); closeCart();
  if (title) document.title = title;
  window.scrollTo(0, 0);
  document.dispatchEvent(new CustomEvent('ll:route', {detail: page}));
}
window.addEventListener('hashchange', route);
renderCart();
route();
}
