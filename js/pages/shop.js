
/* ===== FILTER LOGIC ===== */
const filterTabs  = document.querySelectorAll('.filter-tab');
const cards       = document.querySelectorAll('.product-card');
const visibleCount = document.getElementById('visible-count');
const emptyState  = document.getElementById('empty-state');
const grid        = document.getElementById('products-grid');

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Update active tab
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;
    let visible = 0;

    cards.forEach((card, i) => {
      const cats = card.dataset.category || '';
      const match = filter === 'all' || cats.includes(filter);
      card.classList.toggle('hidden', !match);
      if (match) {
        card.style.animationDelay = (visible * 60) + 'ms';
        card.style.animation = 'none';
        void card.offsetWidth; // force reflow
        card.style.animation = '';
        visible++;
      }
    });

    visibleCount.textContent = visible;
    emptyState.style.display = visible === 0 ? 'block' : 'none';
  });
});

/* ===== SORT LOGIC ===== */
document.getElementById('sort-select').addEventListener('change', function() {
  const val = this.value;
  const cardsArr = Array.from(cards).filter(c => !c.classList.contains('hidden'));

  cardsArr.sort((a, b) => {
    if (val === 'price-asc')  return +a.dataset.price - +b.dataset.price;
    if (val === 'price-desc') return +b.dataset.price - +a.dataset.price;
    if (val === 'name')       return a.dataset.name.localeCompare(b.dataset.name, 'ar');
    return 0;
  });

  cardsArr.forEach(c => grid.appendChild(c));
});

/* ===== VIEW TOGGLE ===== */
document.getElementById('btn-grid').addEventListener('click', function() {
  grid.classList.remove('list-view');
  this.classList.add('active');
  document.getElementById('btn-list').classList.remove('active');
});
document.getElementById('btn-list').addEventListener('click', function() {
  grid.classList.add('list-view');
  this.classList.add('active');
  document.getElementById('btn-grid').classList.remove('active');
});

/* ===== CART ===== */
let cartCount = 0;
const cartBadge = document.getElementById('cart-count');
const toast     = document.getElementById('toast');
const toastMsg  = document.getElementById('toast-msg');
let toastTimer;

function addToCart(btn, name) {
  cartCount++;
  cartBadge.textContent = cartCount;
  // Animate badge
  cartBadge.style.transform = 'scale(1.4)';
  setTimeout(() => cartBadge.style.transform = '', 200);

  // Show toast
  toastMsg.textContent = '✓ تمت إضافة ' + name + ' للسلة';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ===== WISHLIST TOGGLE ===== */
function toggleWish(btn) {
  const active = btn.textContent === '♥';
  btn.textContent = active ? '♡' : '♥';
  btn.style.color  = active ? '' : '#E53935';
  btn.style.borderColor = active ? '' : '#E53935';
}
// \//////////////////////
// 
