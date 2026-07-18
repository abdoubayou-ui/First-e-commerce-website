document.addEventListener('DOMContentLoaded', () => {
  const badge = document.querySelector('.navbar__cart-badge');

  const AREVO_PRODUCTS = [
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

  function getProductById(id) {
    return AREVO_PRODUCTS.find((p) => p.id === id) || null;
  }

  const quickAddButtons = document.querySelectorAll('.product-card__btn');
  quickAddButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
      e.stopPropagation(); 
      const card = button.closest('.product-card');
      const id = card.dataset.productId;
      const product = getProductById(id);

      const name = product ? product.name : card.querySelector('.product-card__name').textContent;
      const price = product ? product.price : card.querySelector('.product-card__price').textContent;
      const image = card.querySelector('.product-card__image').src;

      let cart = JSON.parse(localStorage.getItem('arevo_cart')) || [];
      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ name, price, image, quantity: 1 });
      }
      localStorage.setItem('arevo_cart', JSON.stringify(cart));
      updateCartBadge();

      const original = button.textContent;
      button.textContent = 'Added!';
      setTimeout(() => { button.textContent = original; }, 1200);
    });
  });

  const productCards = document.querySelectorAll('.product-card');
  productCards.forEach((card) => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {

      if (e.target.closest('.product-card__btn')) return;
      const id = card.dataset.productId;
      const product = getProductById(id);
      if (product) {
        localStorage.setItem('arevo_selected_product', JSON.stringify(product));
        window.location.href = 'product.html';
      }
    });
  });

  updateCartBadge();
});
