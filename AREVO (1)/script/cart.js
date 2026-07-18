document.addEventListener('DOMContentLoaded', () => {
  const itemsContainer = document.querySelector('.cart-page__items');
  const subtotalElement = document.querySelector('.summary-subtotal');
  const finalTotalElement = document.querySelector('.summary-final-total');
  const badgeElement = document.querySelector('.navbar__cart-badge');

  function getCart() {
    return JSON.parse(localStorage.getItem('arevo_cart')) || [];
  }

  function saveCart(cart) {
    localStorage.setItem('arevo_cart', JSON.stringify(cart));
  }

  function renderCart() {
    const cart = getCart();

    if (!itemsContainer) return;
    itemsContainer.innerHTML = '';

    if (cart.length === 0) {
      itemsContainer.innerHTML =
        '<p class="empty-message" style="color:#666;font-size:14px;text-transform:uppercase;letter-spacing:1px;">Your cart is empty.</p>';
      if (subtotalElement) subtotalElement.textContent = '$0.00';
      if (finalTotalElement) finalTotalElement.textContent = '$0.00';
      if (badgeElement) badgeElement.textContent = '0';
      return;
    }

    let subtotal = 0;
    let totalItems = 0;

    cart.forEach((item, index) => {
      const priceNum = parseFloat(item.price.replace('$', ''));
      const itemTotal = priceNum * item.quantity;
      subtotal += itemTotal;
      totalItems += item.quantity;

      const itemHTML = `
        <div class="cart-item">
          <div class="cart-item__image-wrapper">
            <img src="${item.image}" alt="${item.name}" class="cart-item__image">
          </div>
          <div class="cart-item__details">
            <h2 class="cart-item__name">${item.name}</h2>
            <span class="cart-item__price">${item.price}</span>
            <div class="cart-item__actions">
              <div class="quantity-selector">
                <button class="quantity-btn minus" data-index="${index}">-</button>
                <input type="number" value="${item.quantity}" min="1" class="quantity-input" readonly>
                <button class="quantity-btn plus" data-index="${index}">+</button>
              </div>
              <button class="cart-item__remove" data-index="${index}">Remove</button>
            </div>
          </div>
        </div>
      `;
      itemsContainer.insertAdjacentHTML('beforeend', itemHTML);
    });

    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (finalTotalElement) finalTotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (badgeElement) badgeElement.textContent = totalItems;

    setupEventListeners();
  }

  function setupEventListeners() {
    document.querySelectorAll('.quantity-btn.plus').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(e.target.getAttribute('data-index'));
        const cart = getCart();
        cart[index].quantity += 1;
        saveCart(cart);
        renderCart();
      });
    });

    document.querySelectorAll('.quantity-btn.minus').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(e.target.getAttribute('data-index'));
        const cart = getCart();
        if (cart[index].quantity > 1) {
          cart[index].quantity -= 1;
          saveCart(cart);
          renderCart();
        }
      });
    });

    document.querySelectorAll('.cart-item__remove').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(e.target.getAttribute('data-index'));
        const cart = getCart();
        cart.splice(index, 1);
        saveCart(cart);
        renderCart();
      });
    });
  }

  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (getCart().length === 0) return;
      window.location.href = 'checkout.html';
    });
  }

  renderCart();
});
