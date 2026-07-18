document.addEventListener('DOMContentLoaded', () => {
  const catalogGrid = document.getElementById('catalog-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const badge = document.querySelector('.navbar__cart-badge');

  const products = [
    { id: 'stealth-chronograph', name: 'Stealth Chronograph', price: '$145.00', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500', category: 'accessories', badge: 'Limited', tag: 'Accessories', description: 'A precision-engineered timepiece that blends minimalist aesthetics with robust performance. Features a scratch-resistant sapphire crystal, 50m water resistance, and a refined matte finish that commands attention in every setting.', variants: ['Black', 'Silver', 'Gold'] },
    { id: 'acoustic-pro-headphones', name: 'Acoustic Pro Headphones', price: '$299.00', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=500', category: 'tech', badge: '', tag: 'Tech Gear', description: 'Studio-grade audio engineered for the discerning listener. Active noise cancellation, 40-hour battery life, and memory foam ear cushions deliver an immersive sound experience whether in transit or in the studio.', variants: ['Matte Black', 'Pearl White'] },
    { id: 'matte-crimson-trainer', name: 'Matte Crimson Trainer', price: '$120.00', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500', category: 'apparel', badge: '', tag: 'Premium Apparel', description: 'A bold statement in premium footwear. Cushioned sole for all-day comfort, breathable mesh upper, and an unmistakable crimson colorway that sets you apart from the crowd.', variants: ['US 8', 'US 9', 'US 10', 'US 11'] },
    { id: 'studio-sound-capsule', name: 'Studio Sound Capsule', price: '$85.00', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500', category: 'tech', badge: 'New', tag: 'Tech Gear', description: 'Compact and powerful, delivering rich, room-filling audio in a portable form. Bluetooth 5.3, IPX6 waterproofing, and 12-hour playtime make it your ideal companion for any occasion.', variants: ['Midnight', 'Ivory', 'Slate'] },
    { id: 'obsidian-tech-backpack', name: 'Obsidian Tech Backpack', price: '$165.00', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=500', category: 'accessories', badge: '', tag: 'Accessories', description: 'Engineered for the modern professional. Padded 16" laptop sleeve, hidden anti-theft pocket, USB charging port, and water-resistant 900D polyester construction.', variants: ['Obsidian Black', 'Charcoal Grey'] },
    { id: 'minimalist-windbreaker', name: 'Minimalist Windbreaker', price: '$195.00', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=500', category: 'apparel', badge: '', tag: 'Premium Apparel', description: 'Where function meets refined style. Lightweight, packable ripstop nylon with DWR coating for weather resistance, a clean silhouette, and a subtle tonal logo.', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  ];

  function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('arevo_cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (badge) badge.textContent = totalItems;
  }

  function displayProducts(filterCategory) {
    if (!catalogGrid) return;
    catalogGrid.innerHTML = '';

    const filtered = filterCategory === 'all'
      ? products
      : products.filter((p) => p.category === filterCategory);

    filtered.forEach((product) => {
      const badgeHTML = product.badge
        ? `<span class="product-card__badge">${product.badge}</span>`
        : '';

      const cardHTML = `
        <div class="product-card" data-product-id="${product.id}" style="cursor:pointer;">
          <div class="product-card__image-container">
            ${badgeHTML}
            <img src="${product.image}" alt="${product.name}" class="product-card__image">
            <button class="product-card__btn">Quick Add</button>
          </div>
          <div class="product-card__meta">
            <h3 class="product-card__name">${product.name}</h3>
            <span class="product-card__price">${product.price}</span>
          </div>
        </div>
      `;
      catalogGrid.insertAdjacentHTML('beforeend', cardHTML);
    });

    setupCardEvents(filtered);
  }

  function setupCardEvents(filtered) {
    const cards = catalogGrid.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
      const product = filtered[index];

      const quickAddBtn = card.querySelector('.product-card__btn');
      quickAddBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        let cart = JSON.parse(localStorage.getItem('arevo_cart')) || [];
        const existing = cart.find((item) => item.name === product.name);
        if (existing) {
          existing.quantity += 1;
        } else {
          cart.push({ name: product.name, price: product.price, image: product.image, quantity: 1 });
        }
        localStorage.setItem('arevo_cart', JSON.stringify(cart));
        updateCartBadge();

        const original = quickAddBtn.textContent;
        quickAddBtn.textContent = 'Added!';
        setTimeout(() => { quickAddBtn.textContent = original; }, 1200);
      });

      card.addEventListener('click', (e) => {
        if (e.target.closest('.product-card__btn')) return;
        localStorage.setItem('arevo_selected_product', JSON.stringify(product));
        window.location.href = 'product.html';
      });
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      e.target.classList.add('active');
      displayProducts(e.target.getAttribute('data-category'));
    });
  });

  displayProducts('all');
  updateCartBadge();
});
