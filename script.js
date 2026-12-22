/* WAY STUDIO — interactions */

// ---- Mobile menu ----
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
}

// ---- Accordion ----
function toggleAccordion(btn) {
  const item = btn.closest('.accordion-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.accordion-item.open').forEach(el => {
    if (el !== item) el.classList.remove('open');
  });
  item.classList.toggle('open', !isOpen);
}

// ---- Wishlist ----
const wishlist = [];

function toggleHeart(btn) {
  btn.classList.toggle('active');
  const card = btn.closest('.product-card');
  const name  = card.querySelector('.product-card__name').textContent;
  const price = card.querySelector('.product-card__price').textContent;

  if (btn.classList.contains('active')) {
    if (!wishlist.find(i => i.name === name)) wishlist.push({ name, price });
  } else {
    const idx = wishlist.findIndex(i => i.name === name);
    if (idx > -1) wishlist.splice(idx, 1);
  }
  renderWishlist();
}

function renderWishlist() {
  const el = document.getElementById('wishlist-content');
  if (!wishlist.length) {
    el.innerHTML = '<p class="side-section__empty">В избранном нет товаров.</p>';
    return;
  }
  el.innerHTML = wishlist.map((item, i) => `
    <div class="wishlist-item">
      <span class="wishlist-item__name">${item.name}</span>
      <span>${item.price}</span>
      <button class="wishlist-item__remove" onclick="removeFromWishlist(${i})">✕</button>
    </div>`).join('');
}

function removeFromWishlist(idx) {
  wishlist.splice(idx, 1);
  renderWishlist();
}

// ---- Cart ----
const cart = [];

function addToCart(btn, name, price) {
  btn.classList.toggle('active');
  const inCart = cart.find(i => i.name === name);
  if (!inCart) {
    cart.push({ name, price });
  } else {
    cart.splice(cart.indexOf(inCart), 1);
  }
  renderCart();
}

function renderCart() {
  const el = document.getElementById('cart-content');
  if (!cart.length) {
    el.innerHTML = '<p class="side-section__empty">Ваша корзина пуста.</p>';
    return;
  }
  const total = cart.reduce((sum, i) => sum + i.price, 0);
  el.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <span class="cart-item__name">${item.name}</span>
      <span class="cart-item__price">${item.price.toLocaleString('ru-RU')}&nbsp;₽</span>
      <button class="cart-item__remove" onclick="removeFromCart(${i})">✕</button>
    </div>`).join('')
    + `<p class="cart-total">Итого: ${total.toLocaleString('ru-RU')}&nbsp;₽</p>`;
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  renderCart();
}

// ---- Smooth scroll helper ----
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}