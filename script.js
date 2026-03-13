// ===== FAQ Accordion =====
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const isActive = item.classList.contains('active');

    // Close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

    // Open clicked if it wasn't active
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

// ===== Color Swatches =====
document.querySelectorAll('.swatch').forEach(swatch => {
  swatch.addEventListener('click', () => {
    document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
    swatch.classList.add('active');
  });
});

// ===== Size Selector =====
document.querySelectorAll('.size-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ===== Quantity Selector =====
const qtyInput = document.getElementById('qtyInput');
const qtyMinus = document.getElementById('qtyMinus');
const qtyPlus = document.getElementById('qtyPlus');

if (qtyMinus && qtyPlus && qtyInput) {
  qtyMinus.addEventListener('click', () => {
    const val = parseInt(qtyInput.value, 10);
    if (val > 1) qtyInput.value = val - 1;
    updatePrice();
  });

  qtyPlus.addEventListener('click', () => {
    const val = parseInt(qtyInput.value, 10);
    if (val < 10) qtyInput.value = val + 1;
    updatePrice();
  });

  qtyInput.addEventListener('change', () => {
    let val = parseInt(qtyInput.value, 10);
    if (isNaN(val) || val < 1) val = 1;
    if (val > 10) val = 10;
    qtyInput.value = val;
    updatePrice();
  });
}

// ===== Pack Options =====
const packPrices = { 1: 24.99, 3: 59.99, 5: 89.99 };
let selectedPack = 1;

document.querySelectorAll('.pack-option').forEach(option => {
  option.addEventListener('click', () => {
    document.querySelectorAll('.pack-option').forEach(o => o.classList.remove('active'));
    option.classList.add('active');
    selectedPack = parseInt(option.dataset.pack, 10);
    updatePrice();
  });
});

function updatePrice() {
  const qty = parseInt(qtyInput.value, 10) || 1;
  const basePrice = packPrices[selectedPack] || 24.99;
  const total = (basePrice * qty).toFixed(2);

  const cartBtn = document.querySelector('.add-to-cart');
  if (cartBtn) {
    cartBtn.textContent = `Add to Cart — $${total}`;
  }
}

// ===== Gallery Thumbs =====
document.querySelectorAll('.thumb').forEach(thumb => {
  thumb.addEventListener('click', () => {
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
  });
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== Add to Cart Animation =====
const addToCartBtn = document.querySelector('.add-to-cart');
if (addToCartBtn) {
  addToCartBtn.addEventListener('click', () => {
    const originalText = addToCartBtn.textContent;
    addToCartBtn.textContent = 'Added to Cart!';
    addToCartBtn.style.background = '#2e7d32';

    setTimeout(() => {
      addToCartBtn.textContent = originalText;
      addToCartBtn.style.background = '';
    }, 2000);
  });
}

// ===== Header Scroll Effect =====
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
  } else {
    header.style.boxShadow = 'none';
  }

  lastScroll = currentScroll;
});
