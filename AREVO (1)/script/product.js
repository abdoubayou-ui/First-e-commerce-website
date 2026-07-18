document.addEventListener('DOMContentLoaded', () => {
  const badge = document.querySelector('.navbar__cart-badge');
  const mainImg = document.getElementById('main-product-img');
  const thumbs = document.querySelectorAll('.thumbnail');
  const variantOptionsContainer = document.getElementById('variant-options');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');
  const qtyInput = document.getElementById('qty-input');
  const addToCartBtn = document.getElementById('add-to-cart-pdp');

  function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('arevo_cart')) || [];
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (badge) badge.textContent = total;
  }

  let product;
  try {
    product = JSON.parse(localStorage.getItem('arevo_selected_product'));
  } catch (e) {
    product = null;
  }

  if (!product) {

    window.location.href = 'shop.html';
    return;
  }

  document.title = `${product.name} — AREVO`;

  const tagEl = document.getElementById('product-tag');
  const titleEl = document.getElementById('product-title');
  const priceEl = document.getElementById('product-price');
  const descEl = document.getElementById('product-description');

  if (tagEl) tagEl.textContent = product.tag || product.category;
  if (titleEl) titleEl.textContent = product.name;
  if (priceEl) priceEl.textContent = product.price;
  if (descEl) descEl.textContent = product.description || '';

  const imgBase = product.image.split('?')[0];
  const thumbUrls = [
    `${imgBase}?q=80&w=500`,
    `${imgBase}?q=80&w=500&sat=-10`,
    `${imgBase}?q=75&w=500`,
  ];

  if (mainImg) {
    mainImg.src = thumbUrls[0];
    mainImg.alt = product.name;
  }

  thumbs.forEach((thumb, i) => {
    thumb.src = thumbUrls[i] || thumbUrls[0];
    thumb.alt = `${product.name} view ${i + 1}`;
    thumb.addEventListener('click', () => {
      thumbs.forEach((t) => t.classList.remove('active'));
      thumb.classList.add('active');
      if (mainImg) mainImg.src = thumb.src;
    });
  });

  if (variantOptionsContainer && product.variants && product.variants.length > 0) {
    const labelEl = document.getElementById('variant-label');
    if (labelEl) {
      labelEl.textContent = product.variants.some((v) => v.startsWith('US '))
        ? 'Select Size'
        : 'Select Option';
    }

    product.variants.forEach((variant, i) => {
      const btn = document.createElement('button');
      btn.className = 'variant-btn' + (i === 0 ? ' active' : '');
      btn.textContent = variant;
      btn.addEventListener('click', () => {
        variantOptionsContainer.querySelectorAll('.variant-btn').forEach((b) =>
          b.classList.remove('active')
        );
        btn.classList.add('active');
      });
      variantOptionsContainer.appendChild(btn);
    });
  }

  if (qtyMinus) {
    qtyMinus.addEventListener('click', () => {
      const current = parseInt(qtyInput.value);
      if (current > 1) qtyInput.value = current - 1;
    });
  }

  if (qtyPlus) {
    qtyPlus.addEventListener('click', () => {
      qtyInput.value = parseInt(qtyInput.value) + 1;
    });
  }

  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      const activeVariant = variantOptionsContainer
        ? variantOptionsContainer.querySelector('.variant-btn.active')
        : null;
      const variantText = activeVariant ? ` — ${activeVariant.textContent}` : '';
      const cartItemName = product.name + variantText;
      const quantity = parseInt(qtyInput ? qtyInput.value : 1);

      let cart = JSON.parse(localStorage.getItem('arevo_cart')) || [];
      const existing = cart.find((item) => item.name === cartItemName);

      if (existing) {
        existing.quantity += quantity;
      } else {
        cart.push({
          name: cartItemName,
          price: product.price,
          image: product.image,
          quantity,
        });
      }

      localStorage.setItem('arevo_cart', JSON.stringify(cart));
      updateCartBadge();

      addToCartBtn.textContent = '✓ Added to Bag';
      addToCartBtn.style.backgroundColor = '#2A9D2A';
      setTimeout(() => {
        addToCartBtn.textContent = 'Add to Bag';
        addToCartBtn.style.backgroundColor = '';
      }, 1500);

      if (qtyInput) qtyInput.value = 1;
    });
  }

  updateCartBadge();
});
