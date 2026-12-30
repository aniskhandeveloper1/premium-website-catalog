/* নকশা বুটিক — ওয়েবসাইটের সব কাজ (কার্ট, অর্ডার, সার্চ) এই ফাইলে।
   সাধারণত এখানে কিছু বদলানোর দরকার নেই; নাম/দাম/পণ্য বদলাতে products.js দেখুন। */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const taka = n => "৳" + n.toLocaleString("en-IN");
const categoryName = id => (CATEGORIES.find(c => c.id === id) || {}).name || "";
const byId = id => PRODUCTS.find(p => p.id === id);

let cart = [];
try { cart = JSON.parse(localStorage.getItem("naksha-cart") || "[]"); } catch (e) { cart = []; }
let activeCategory = "all";
let searchTerm = "";
let sortMode = "popular";
let couponDiscount = 0;

/* ---------- Settings বসানো ---------- */
function applySettings() {
  $$("[data-shop-name]").forEach(el => el.textContent = SETTINGS.shopName);
  $$("[data-phone-text]").forEach(el => el.textContent = SETTINGS.phoneDisplay);
  $$("[data-address]").forEach(el => el.textContent = SETTINGS.address);
  $$("[data-call]").forEach(el => el.href = "tel:" + SETTINGS.phoneLink);
  $$("[data-whatsapp]").forEach(el => {
    el.href = "https://wa.me/" + SETTINGS.whatsapp + "?text=" +
      encodeURIComponent("আসসালামু আলাইকুম! আমি " + SETTINGS.shopName + " থেকে একটি পণ্য অর্ডার করতে চাই।");
    el.target = "_blank"; el.rel = "noopener";
  });
  $$("[data-delivery-inside]").forEach(el => el.textContent = taka(SETTINGS.deliveryInsideDhaka));
  $$("[data-delivery-outside]").forEach(el => el.textContent = taka(SETTINGS.deliveryOutsideDhaka));
  $("#year").textContent = new Date().getFullYear();
  document.title = SETTINGS.shopName + " | শাড়ি, থ্রি-পিস, কুর্তি ও গিফট কালেকশন";
}

/* ---------- Navigation ও Category ---------- */
function renderNav() {
  const links = [{ id: "all", name: "সব পণ্য" }, ...CATEGORIES];
  $("#mainNav").innerHTML = links.map(c =>
    `<a href="#shop" data-goto-category="${c.id}">${c.name}</a>`).join("") +
    `<a href="#offer" style="color:#e03131">⚡ ফ্ল্যাশ সেল</a>`;
  $("#mobileNav").innerHTML = links.map(c =>
    `<a href="#shop" data-goto-category="${c.id}">${c.name}</a>`).join("") +
    `<a href="#offer">⚡ ফ্ল্যাশ সেল</a><a href="#about">আমাদের সম্পর্কে</a>`;
  $("#footerCategories").innerHTML = CATEGORIES.map(c =>
    `<a href="#shop" data-goto-category="${c.id}">${c.name}</a>`).join("");
  $("#categoryTiles").innerHTML = CATEGORIES.map(c => `
    <a class="category-tile" href="#shop" data-goto-category="${c.id}">
      <img src="${c.image}" alt="${c.name}" loading="lazy">
      <strong>${c.name}</strong><small>${c.en}</small>
    </a>`).join("");
  $("#filterChips").innerHTML = links.map(c =>
    `<button class="chip ${c.id === activeCategory ? "active" : ""}" data-filter="${c.id}">${c.name}</button>`).join("");
}

/* ---------- Product Card ---------- */
function cardHTML(p) {
  const off = p.oldPrice - p.price;
  return `
  <article class="product-card">
    <div class="card-media">
      ${off > 0 ? `<span class="badge">-${taka(off)}</span>` : ""}
      ${p.freeShipping ? `<span class="badge badge-free">Free Shipping</span>` : ""}
      <img src="${p.image}" alt="${p.name}" loading="lazy" data-quick="${p.id}" style="cursor:pointer">
      
    </div>
    <div class="card-body">
      <span class="card-cat">${categoryName(p.category)}</span>
      <h3 class="card-name" data-quick="${p.id}" style="cursor:pointer">${p.name}</h3>
      <div class="card-en">${p.en}</div>
      <div class="card-rating">${"★".repeat(Math.round(p.rating))} ${p.rating} <span>(${p.sold}টি বিক্রি)</span></div>
      <div class="card-price"><b>${taka(p.price)}</b>${off > 0 ? `<s>${taka(p.oldPrice)}</s>` : ""}</div>
      <div class="card-actions nk-actions">
        <button class="add-btn" data-add="${p.id}">কার্টে যোগ করুন</button>
        <button class="order-btn" data-order="${p.id}">এখনই কিনুন</button>
      </div>
    </div>
  </article>`;
}

function renderSections() {
  $("#offerRow").innerHTML = PRODUCTS.filter(p => p.featured).map(cardHTML).join("");
  $("#categorySections").innerHTML = CATEGORIES.map(c => {
    const items = PRODUCTS.filter(p => p.category === c.id).slice(0, 5);
    if (!items.length) return "";
    return `
    <section class="container section">
      <div class="section-head">
        <div><h2>${c.name}</h2><p>Products in this category — ${c.en}</p></div>
        <a class="view-all" href="#shop" data-goto-category="${c.id}">সব দেখুন →</a>
      </div>
      <div class="product-row">${items.map(cardHTML).join("")}</div>
    </section>`;
  }).join("");
  $("#reviewGrid").innerHTML = REVIEWS.map(r => `
    <div class="review-card">
      <div class="review-stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
      <p>“${r.text}”</p>
      <b>${r.name}</b><small>${r.area}</small>
      <div class="verified">✔ Verified Buyer</div>
    </div>`).join("");
}

function renderShop() {
  let items = PRODUCTS.filter(p =>
    (activeCategory === "all" || p.category === activeCategory) &&
    (p.name + " " + p.en + " " + categoryName(p.category)).toLowerCase().includes(searchTerm.toLowerCase()));
  if (sortMode === "price-low") items.sort((a, b) => a.price - b.price);
  else if (sortMode === "price-high") items.sort((a, b) => b.price - a.price);
  else if (sortMode === "discount") items.sort((a, b) => (b.oldPrice - b.price) - (a.oldPrice - a.price));
  else items.sort((a, b) => b.sold - a.sold);
  $("#allProducts").innerHTML = items.map(cardHTML).join("");
  $("#emptyState").hidden = items.length > 0;
  $("#resultCount").textContent = items.length + "টি পণ্য দেখানো হচ্ছে" +
    (activeCategory !== "all" ? " — " + categoryName(activeCategory) : "") +
    (searchTerm ? " — “" + searchTerm + "”" : "");
  $$("#filterChips .chip").forEach(ch => ch.classList.toggle("active", ch.dataset.filter === activeCategory));
}

function gotoCategory(id) {
  activeCategory = id;
  renderShop();
  closeDrawers();
}

/* ---------- Cart ---------- */
function saveCart() { try { localStorage.setItem("naksha-cart", JSON.stringify(cart)); } catch (e) {} }
function cartCount() { return cart.reduce((s, i) => s + i.qty, 0); }
function cartSubtotal() { return cart.reduce((s, i) => s + byId(i.id).price * i.qty, 0); }

function addToCart(id, size, qty = 1, silent = false) {
  const p = byId(id);
  size = size || p.sizes[Math.min(1, p.sizes.length - 1)];
  const found = cart.find(i => i.id === id && i.size === size);
  if (found) found.qty += qty; else cart.push({ id, size, qty });
  saveCart(); renderCart();
  if (!silent) showToast("🛍️ কার্টে যোগ হয়েছে: " + p.name);
}

function renderCart() {
  const count = cartCount(), subtotal = cartSubtotal();
  $("#cartCount").textContent = count;
  const bcc=$("#bottomCartCount"); if(bcc) bcc.textContent = count;
  $("#cartTotalMini").textContent = taka(subtotal);
  $("#cartDrawerCount").textContent = count ? "(" + count + "টি পণ্য)" : "";
  $("#cartSubtotal").textContent = taka(subtotal);
  const sticky = $("#stickyCart");
  if(sticky) sticky.hidden = count === 0;
  const sct=$("#stickyCartText"); if(sct) sct.textContent = count + "টি পণ্য — " + taka(subtotal) + " • কার্ট দেখুন";

  const remaining = SETTINGS.freeDeliveryAbove - subtotal;
  $("#freeShipProgress").innerHTML = subtotal === 0
    ? `🎁 ${taka(SETTINGS.freeDeliveryAbove)}+ অর্ডারে ডেলিভারি চার্জ সম্পূর্ণ ফ্রি!`
    : remaining > 0
      ? `আর মাত্র <b>${taka(remaining)}</b> কিনলেই ডেলিভারি ফ্রি!
         <div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, subtotal / SETTINGS.freeDeliveryAbove * 100)}%"></div></div>`
      : `🎉 অভিনন্দন! আপনার ডেলিভারি চার্জ সম্পূর্ণ ফ্রি।`;

  $("#cartItems").innerHTML = cart.length ? cart.map((i, idx) => {
    const p = byId(i.id);
    return `
    <div class="cart-item">
      <img src="${p.image}" alt="${p.name}">
      <div>
        <h4>${p.name}</h4>
        <small>সাইজ: ${i.size} • ${taka(p.price)}</small><br>
        <span class="qty-control">
          <button data-qty="${idx}|-1">−</button><b>${i.qty}</b><button data-qty="${idx}|1">+</button>
        </span>
      </div>
      <div class="cart-item-right">
        <b>${taka(p.price * i.qty)}</b><br>
        <button class="remove-btn" data-remove="${idx}">🗑 মুছুন</button>
      </div>
    </div>`;
  }).join("") : `
    <div class="cart-empty"><div>🛍️</div><b>আপনার কার্ট খালি</b><p>পছন্দের পণ্য কার্টে যোগ করুন।</p></div>`;
  $("#cartFoot").style.display = cart.length ? "" : "none";
}

/* ---------- Drawers / Modals ---------- */
function openDrawer(which) {
  closeDrawers();
  $(which).classList.add("open");
  $("#overlay").classList.add("show");
  document.body.style.overflow = "hidden";
}
function closeDrawers() {
  $$(".mobile-drawer,.cart-drawer").forEach(d => d.classList.remove("open"));
  $("#overlay").classList.remove("show");
  document.body.style.overflow = "";
}
function openModal(id) { $(id).hidden = false; document.body.style.overflow = "hidden"; }
function closeModals() {
  $$(".modal").forEach(m => m.hidden = true);
  document.body.style.overflow = "";
}
let toastTimer;
function showToast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.hidden = true, 2600);
}

/* ---------- Quick View ---------- */
let quickSize = "", quickQty = 1, quickId = null;
function openQuickView(id) {
  const p = byId(id);
  quickId = id; quickQty = 1;
  quickSize = p.sizes[Math.min(1, p.sizes.length - 1)];
  $("#quickViewContent").innerHTML = `
  <div class="quick-grid">
    <img src="${p.image}" alt="${p.name}">
    <div class="quick-info">
      <span class="card-cat">${categoryName(p.category)} • ${p.en}</span>
      <h2>${p.name}</h2>
      <div class="card-rating">${"★".repeat(Math.round(p.rating))} ${p.rating} <span>(${p.sold}টি বিক্রি হয়েছে)</span></div>
      <div class="quick-price"><b>${taka(p.price)}</b><s>${taka(p.oldPrice)}</s>
        <span class="badge" style="position:static">সাশ্রয় ${taka(p.oldPrice - p.price)}</span></div>
      <p>${p.desc}</p>
      <div class="quick-meta">
        <span>🧵 কাপড়: <b>${p.fabric}</b></span>
        <span>🟢 স্টকে আছে — আজই অর্ডার করুন</span>
        <span>💵 ক্যাশ অন ডেলিভারি ${p.freeShipping ? "• 🚚 ফ্রি ডেলিভারি" : ""}</span>
      </div>
      <b>সাইজ বেছে নিন:</b>
      <div class="size-row">${p.sizes.map(s =>
        `<button class="size-btn ${s === quickSize ? "active" : ""}" data-size="${s}">${s}</button>`).join("")}</div>
      <b>পরিমাণ:</b>
      <span class="qty-control"><button id="qMinus">−</button><b id="qQty">1</b><button id="qPlus">+</button></span>
      <div class="quick-actions">
        <button class="btn btn-primary" id="qOrder">এখনই কিনুন</button>
        <button class="btn btn-light" id="qAdd">কার্টে যোগ করুন</button>
      </div>
    </div>
  </div>`;
  openModal("#quickViewModal");
  $$("#quickViewContent .size-btn").forEach(b => b.onclick = () => {
    quickSize = b.dataset.size;
    $$("#quickViewContent .size-btn").forEach(x => x.classList.toggle("active", x === b));
  });
  $("#qMinus").onclick = () => { quickQty = Math.max(1, quickQty - 1); $("#qQty").textContent = quickQty; };
  $("#qPlus").onclick = () => { quickQty++; $("#qQty").textContent = quickQty; };
  $("#qAdd").onclick = () => { addToCart(quickId, quickSize, quickQty); closeModals(); };
  $("#qOrder").onclick = () => { addToCart(quickId, quickSize, quickQty, true); closeModals(); openCheckout(); };
}

/* ---------- Checkout ---------- */
function deliveryCharge(area, subtotal) {
  if (subtotal >= SETTINGS.freeDeliveryAbove) return 0;
  return area === "inside" ? SETTINGS.deliveryInsideDhaka : SETTINGS.deliveryOutsideDhaka;
}
function orderTotals() {
  const area = ($('input[name="area"]:checked') || {}).value || "inside";
  const subtotal = cartSubtotal();
  const delivery = deliveryCharge(area, subtotal);
  const discount = Math.min(couponDiscount, subtotal);
  return { area, subtotal, delivery, discount, total: subtotal + delivery - discount };
}
function renderOrderSummary() {
  const t = orderTotals();
  $("#orderSummary").innerHTML =
    cart.map(i => { const p = byId(i.id); return `<div class="row"><span>${p.name} (${i.size}) × ${i.qty}</span><b>${taka(p.price * i.qty)}</b></div>`; }).join("") +
    `<div class="row"><span>সাবটোটাল</span><b>${taka(t.subtotal)}</b></div>
     <div class="row"><span>ডেলিভারি চার্জ</span><b>${t.delivery === 0 ? "ফ্রি 🎉" : taka(t.delivery)}</b></div>
     ${t.discount ? `<div class="row"><span>কুপন ছাড়</span><b>−${taka(t.discount)}</b></div>` : ""}
     <div class="row total"><span>সর্বমোট</span><span>${taka(t.total)}</span></div>
     <div class="row" style="margin-top:6px">
       <input id="couponInput" placeholder="কুপন কোড (BOUTIQUE100)" style="flex:1">
       <button type="button" class="btn btn-light" id="couponBtn" style="padding:8px 18px">Apply</button>
     </div>`;
  $("#couponBtn").onclick = () => {
    const code = $("#couponInput").value.trim().toUpperCase();
    if (code === "BOUTIQUE100") { couponDiscount = 100; showToast("🎉 কুপনে ৳100 ছাড় পেয়েছেন!"); }
    else { couponDiscount = 0; showToast("❌ এই কুপন কোডটি সঠিক নয়"); }
    renderOrderSummary();
  };
}
function openCheckout() {
  if (!cart.length) { showToast("কার্ট খালি — আগে পণ্য যোগ করুন"); return; }
  closeDrawers();
  renderOrderSummary();
  openModal("#checkoutModal");
}
function orderMessage(form) {
  const t = orderTotals();
  const payment = ($('input[name="payment"]:checked') || {}).value || "ক্যাশ অন ডেলিভারি";
  const lines = cart.map(i => { const p = byId(i.id); return `• ${p.name} (সাইজ: ${i.size}) × ${i.qty} = ${taka(p.price * i.qty)}`; });
  return `আসসালামু আলাইকুম! আমি ${SETTINGS.shopName} থেকে অর্ডার করতে চাই।\n\n` +
    lines.join("\n") +
    `\n\nসাবটোটাল: ${taka(t.subtotal)}\nডেলিভারি: ${t.delivery === 0 ? "ফ্রি" : taka(t.delivery)}` +
    (t.discount ? `\nকুপন ছাড়: −${taka(t.discount)}` : "") +
    `\nসর্বমোট: ${taka(t.total)}\nপেমেন্ট: ${payment}` +
    `\n\nনাম: ${form.name.value}\nমোবাইল: ${form.phone.value}\nঠিকানা: ${form.address.value}` +
    `\nএলাকা: ${t.area === "inside" ? "ঢাকার ভিতরে" : "ঢাকার বাইরে"}`;
}

/* ---------- Hero slider ও countdown ---------- */
const HERO_SLIDES = [
  { badge: "✨ নতুন কালেকশন এসেছে", title: "উৎসবের সাজে<br><span>নকশার ছোঁয়া</span>", text: "প্রিমিয়াম শাড়ি, থ্রি-পিস ও কুর্তি — বাছাই করা কাপড়, যত্নে তৈরি ডিজাইন, সারাদেশে ক্যাশ অন ডেলিভারি।" },
  { badge: "⚡ ফ্ল্যাশ সেল চলছে", title: "আজকের অফারে<br><span>৳৭৫০ পর্যন্ত ছাড়</span>", text: "সবচেয়ে বেশি বিক্রিত শাড়ি ও থ্রি-পিসে বিশেষ ছাড়। স্টক শেষ হওয়ার আগেই অর্ডার করুন।" },
  { badge: "🚚 ফ্রি ডেলিভারি", title: "৳২,০০০+ অর্ডারে<br><span>ডেলিভারি সম্পূর্ণ ফ্রি</span>", text: "সারাদেশে ক্যাশ অন ডেলিভারি — পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন, নিশ্চিন্তে।" }
];
let heroIndex = 0, heroTimer;
function showSlide(i) {
  heroIndex = (i + HERO_SLIDES.length) % HERO_SLIDES.length;
  const s = HERO_SLIDES[heroIndex];
  $("#heroBadge").textContent = s.badge;
  $("#heroTitle").innerHTML = s.title;
  $("#heroText").textContent = s.text;
  $$("#heroDots button").forEach((d, j) => d.classList.toggle("active", j === heroIndex));
}
function startHero() {
  $("#heroDots").innerHTML = HERO_SLIDES.map((_, i) => `<button aria-label="স্লাইড ${i + 1}"></button>`).join("");
  $$("#heroDots button").forEach((d, i) => d.onclick = () => { showSlide(i); restartHero(); });
  showSlide(0); restartHero();
}
function restartHero() { clearInterval(heroTimer); heroTimer = setInterval(() => showSlide(heroIndex + 1), 4500); }

function startCountdown() {
  const tick = () => {
    const end = new Date(); end.setHours(23, 59, 59, 999);
    let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    const h = String(Math.floor(s / 3600)).padStart(2, "0");
    const m = String(Math.floor(s % 3600 / 60)).padStart(2, "0");
    const sec = String(s % 60).padStart(2, "0");
    $("#countdown").textContent = `⏰ শেষ হতে বাকি ${h}:${m}:${sec}`;
  };
  tick(); setInterval(tick, 1000);
}

/* ---------- Events ---------- */
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  const order = e.target.closest("[data-order]");
  const quick = e.target.closest("[data-quick]");
  const goCat = e.target.closest("[data-goto-category]");
  const filter = e.target.closest("[data-filter]");
  const qtyBtn = e.target.closest("[data-qty]");
  const removeBtn = e.target.closest("[data-remove]");
  if (add) addToCart(+add.dataset.add);
  if (order) { addToCart(+order.dataset.order, null, 1, true); openCheckout(); }
  if (quick) openQuickView(+quick.dataset.quick);
  if (goCat) gotoCategory(goCat.dataset.gotoCategory);
  if (filter) { activeCategory = filter.dataset.filter; renderShop(); }
  if (qtyBtn) {
    const [idx, delta] = qtyBtn.dataset.qty.split("|").map(Number);
    cart[idx].qty += delta;
    if (cart[idx].qty < 1) cart.splice(idx, 1);
    saveCart(); renderCart();
  }
  if (removeBtn) { cart.splice(+removeBtn.dataset.remove, 1); saveCart(); renderCart(); }
  if (e.target.closest("[data-close-drawers]")) closeDrawers();
  if (e.target.closest("[data-close-modal]")) closeModals();
  if (e.target.classList.contains("modal")) closeModals();
});

$("#menuBtn").onclick = () => openDrawer("#mobileDrawer");
$("#cartBtn").onclick = () => openDrawer("#cartDrawer");
const bcb=$("#bottomCartBtn"); if(bcb) bcb.onclick = () => openDrawer("#cartDrawer");
const scb=$("#stickyCart"); if(scb) scb.onclick = () => openDrawer("#cartDrawer");
$("#overlay").onclick = closeDrawers;
$("#checkoutBtn").onclick = openCheckout;
$("#deliveryInfoLink").onclick = e => { e.preventDefault(); openModal("#infoModal"); };
$$('input[name="area"]').forEach(r => r.onchange = renderOrderSummary);

function doSearch(value) {
  searchTerm = value.trim();
  activeCategory = "all";
  renderShop();
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
}
$("#searchBtn").onclick = () => doSearch($("#searchInput").value);
$("#searchInput").addEventListener("keydown", e => { if (e.key === "Enter") doSearch(e.target.value); });
$("#searchBtnMobile").onclick = () => doSearch($("#searchInputMobile").value);
$("#searchInputMobile").addEventListener("keydown", e => { if (e.key === "Enter") doSearch(e.target.value); });
$("#sortSelect").onchange = e => { sortMode = e.target.value; renderShop(); };

$("#whatsappOrderBtn").onclick = () => {
  const form = $("#checkoutForm");
  if (!form.reportValidity()) return;
  window.open("https://wa.me/" + SETTINGS.whatsapp + "?text=" + encodeURIComponent(orderMessage(form)), "_blank");
};

$("#checkoutForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target;
  const t = orderTotals();
  const orderId = "NB" + Date.now().toString().slice(-6);
  $("#successText").innerHTML =
    `ধন্যবাদ, <b>${form.name.value}</b>! আপনার অর্ডার নম্বর <b>#${orderId}</b>।<br>` +
    `সর্বমোট <b>${taka(t.total)}</b> — পণ্য হাতে পেয়ে পরিশোধ করবেন।<br>` +
    `নিশ্চিত করতে আমরা <b>${form.phone.value}</b> নম্বরে কল করব।`;
  cart = []; couponDiscount = 0;
  saveCart(); renderCart();
  closeModals();
  openModal("#successModal");
  form.reset();
});

document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModals(); closeDrawers(); } });

/* ---------- শুরু ---------- */
applySettings();
renderNav();
renderSections();
renderShop();
renderCart();
startHero();
startCountdown();

/* Hero arrows, back-to-top, newsletter, promo popup */
$("#heroPrev").onclick = () => { showSlide(heroIndex - 1); restartHero(); };
$("#heroNext").onclick = () => { showSlide(heroIndex + 1); restartHero(); };
window.addEventListener("scroll", () => { $("#backTop").hidden = window.scrollY < 600; });
$("#backTop").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
$("#newsletterForm").addEventListener("submit", e => {
  e.preventDefault();
  showToast("🎉 ধন্যবাদ! নতুন অফারের খবর আপনার ইমেইলে যাবে।");
  e.target.reset();
});
$("#promoShopBtn").onclick = () => { closeModals(); gotoCategory("combo"); document.getElementById("shop").scrollIntoView({ behavior: "smooth" }); };
try {
  if (!sessionStorage.getItem("naksha-promo-seen")) {
    setTimeout(() => { openModal("#promoModal"); try { sessionStorage.setItem("naksha-promo-seen", "1"); } catch (e) {} }, 3500);
  }
} catch (e) {}
