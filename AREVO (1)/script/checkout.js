document.addEventListener('DOMContentLoaded', () => {
  const badge = document.querySelector('.navbar__cart-badge');

  function getCart() {
    return JSON.parse(localStorage.getItem('arevo_cart')) || [];
  }

  function updateCartBadge() {
    const total = getCart().reduce((s, i) => s + i.quantity, 0);
    if (badge) badge.textContent = total;
  }

  updateCartBadge();

  const cart = getCart();
  if (cart.length === 0) {
    window.location.href = 'cart.html';
    return;
  }

  const summaryItemsEl = document.getElementById('summary-items');
  const summarySubtotalEl = document.getElementById('summary-subtotal');
  const summaryTotalEl = document.getElementById('summary-total');

  let subtotal = 0;

  cart.forEach((item) => {
    const price = parseFloat(item.price.replace('$', ''));
    const lineTotal = price * item.quantity;
    subtotal += lineTotal;

    const el = document.createElement('div');
    el.className = 'summary-item';
    el.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="summary-item__img">
      <div class="summary-item__info">
        <div class="summary-item__name" title="${item.name}">${item.name}</div>
        <div class="summary-item__qty">Qty: ${item.quantity}</div>
      </div>
      <span class="summary-item__price">$${lineTotal.toFixed(2)}</span>
    `;
    summaryItemsEl.appendChild(el);
  });

  summarySubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  summaryTotalEl.textContent = `$${subtotal.toFixed(2)}`;

  let currentStep = 1;
  const stepEls = document.querySelectorAll('.step');
  const lineEls = document.querySelectorAll('.step__line');

  function goToStep(n) {

    document.querySelectorAll('.checkout-step-panel').forEach((p) => (p.style.display = 'none'));
    document.getElementById(`step-${n}`).style.display = '';

    stepEls.forEach((el, i) => {
      const stepNum = i + 1;
      el.classList.remove('active', 'done');
      if (stepNum < n) el.classList.add('done');
      if (stepNum === n) el.classList.add('active');
    });

    lineEls.forEach((line, i) => {
      if (i < n - 1) {
        line.classList.add('done');
      } else {
        line.classList.remove('done');
      }
    });

    currentStep = n;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const data = { shipping: {}, payment: {} };

  function showError(elId, msg) {
    const el = document.getElementById(elId);
    if (el) el.textContent = msg;
  }

  function clearError(elId) {
    const el = document.getElementById(elId);
    if (el) el.textContent = '';
  }

  function validateField(input) {
    if (!input.value.trim()) {
      input.classList.add('error');
      return false;
    }
    input.classList.remove('error');
    return true;
  }

  document.getElementById('shipping-form').addEventListener('submit', (e) => {
    e.preventDefault();
    clearError('shipping-error');

    const fields = ['sh-fname', 'sh-lname', 'sh-email', 'sh-address', 'sh-city', 'sh-zip', 'sh-country'];
    let valid = true;
    fields.forEach((id) => {
      if (!validateField(document.getElementById(id))) valid = false;
    });

    const emailInput = document.getElementById('sh-email');
    if (emailInput.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
      emailInput.classList.add('error');
      showError('shipping-error', 'Please enter a valid email address.');
      return;
    }

    if (!valid) {
      showError('shipping-error', 'Please fill in all required fields.');
      return;
    }

    data.shipping = {
      firstName: document.getElementById('sh-fname').value.trim(),
      lastName: document.getElementById('sh-lname').value.trim(),
      email: document.getElementById('sh-email').value.trim(),
      address: document.getElementById('sh-address').value.trim(),
      city: document.getElementById('sh-city').value.trim(),
      zip: document.getElementById('sh-zip').value.trim(),
      country: document.getElementById('sh-country').value,
    };

    goToStep(2);
  });

  const cardInput = document.getElementById('py-card');
  cardInput.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 16);
    e.target.value = val.replace(/(.{4})/g, '$1 ').trim();

    const icon = document.getElementById('card-type-icon');
    if (val.startsWith('4')) icon.textContent = '💳'; 
    else if (/^5[1-5]/.test(val)) icon.textContent = '💳'; 
    else if (/^3[47]/.test(val)) icon.textContent = '💳'; 
    else icon.textContent = '💳';
  });

  const expiryInput = document.getElementById('py-expiry');
  expiryInput.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (val.length >= 3) val = val.slice(0, 2) + ' / ' + val.slice(2);
    e.target.value = val;
  });

  document.getElementById('py-cvv').addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
  });

  document.getElementById('back-to-shipping').addEventListener('click', () => goToStep(1));

  document.getElementById('payment-form').addEventListener('submit', (e) => {
    e.preventDefault();
    clearError('payment-error');

    const cardNum = cardInput.value.replace(/\s/g, '');
    const expiry = document.getElementById('py-expiry').value;
    const cvv = document.getElementById('py-cvv').value;
    const name = document.getElementById('py-name').value.trim();

    let valid = true;
    if (!name) { document.getElementById('py-name').classList.add('error'); valid = false; }
    else document.getElementById('py-name').classList.remove('error');

    if (cardNum.length < 13 || cardNum.length > 19) {
      cardInput.classList.add('error'); valid = false;
    } else cardInput.classList.remove('error');

    if (!expiry || expiry.replace(/\D/g, '').length < 4) {
      document.getElementById('py-expiry').classList.add('error'); valid = false;
    } else document.getElementById('py-expiry').classList.remove('error');

    if (!cvv || cvv.length < 3) {
      document.getElementById('py-cvv').classList.add('error'); valid = false;
    } else document.getElementById('py-cvv').classList.remove('error');

    if (!valid) {
      showError('payment-error', 'Please check your payment details.');
      return;
    }

    data.payment = { name, cardLast4: cardNum.slice(-4), expiry };

    const { firstName, lastName, address, city, zip, country } = data.shipping;
    document.getElementById('review-shipping-info').innerHTML =
      `${firstName} ${lastName}<br>${address}, ${city} ${zip}<br>${country}<br>${data.shipping.email}`;

    document.getElementById('review-payment-info').innerHTML =
      `${name}<br>Card ending in •••• ${data.payment.cardLast4} &nbsp;|&nbsp; Exp ${expiry}`;

    goToStep(3);
  });

  document.getElementById('edit-shipping').addEventListener('click', () => goToStep(1));
  document.getElementById('edit-payment').addEventListener('click', () => goToStep(2));

  document.getElementById('place-order-btn').addEventListener('click', () => {
    const btn = document.getElementById('place-order-btn');
    const text = document.getElementById('place-order-text');
    const spinner = document.getElementById('place-order-spinner');

    btn.disabled = true;
    text.textContent = 'Processing…';
    spinner.style.display = '';

    setTimeout(() => {
      placeOrder();
    }, 1800);
  });

  function generateOrderNumber() {
    return 'AB-' + Date.now().toString(36).toUpperCase().slice(-6);
  }

  function placeOrder() {
    const orderNum = generateOrderNumber();
    const orderTotal = `$${subtotal.toFixed(2)}`;

    const orders = JSON.parse(localStorage.getItem('arevo_orders') || '[]');
    orders.unshift({
      orderNum,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      items: cart,
      total: orderTotal,
      shipping: data.shipping,
    });
    localStorage.setItem('arevo_orders', JSON.stringify(orders));

    localStorage.removeItem('arevo_cart');

    document.getElementById('checkout-steps').style.display = 'none';
    document.getElementById('checkout-layout').style.display = 'none';

    const confScreen = document.getElementById('confirmation-screen');
    confScreen.style.display = '';

    document.getElementById('conf-email').textContent = data.shipping.email;
    document.getElementById('conf-order-num').textContent = orderNum;
    document.getElementById('conf-total').textContent = orderTotal;

    const confItems = document.getElementById('conf-items');
    cart.forEach((item) => {
      const price = parseFloat(item.price.replace('$', ''));
      const el = document.createElement('div');
      el.className = 'conf-item';
      el.innerHTML = `
        <span class="conf-item__name">${item.name} <span style="color:#aaa;">×${item.quantity}</span></span>
        <span class="conf-item__price">$${(price * item.quantity).toFixed(2)}</span>
      `;
      confItems.appendChild(el);
    });

    if (badge) badge.textContent = '0';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});
