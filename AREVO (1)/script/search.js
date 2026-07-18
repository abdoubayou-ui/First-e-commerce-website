(function () {
  
  const AREVO_PRODUCTS = [
    { id: 'stealth-chronograph', name: 'Stealth Chronograph', price: '$145.00', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500', category: 'accessories', badge: 'Limited', tag: 'Accessories', description: 'A precision-engineered timepiece that blends minimalist aesthetics with robust performance. Features a scratch-resistant sapphire crystal, 50m water resistance, and a refined matte finish that commands attention in every setting.', variants: ['Black', 'Silver', 'Gold'] },
    { id: 'acoustic-pro-headphones', name: 'Acoustic Pro Headphones', price: '$299.00', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=500', category: 'tech', badge: '', tag: 'Tech Gear', description: 'Studio-grade audio engineered for the discerning listener. Active noise cancellation, 40-hour battery life, and memory foam ear cushions deliver an immersive sound experience whether in transit or in the studio.', variants: ['Matte Black', 'Pearl White'] },
    { id: 'matte-crimson-trainer', name: 'Matte Crimson Trainer', price: '$120.00', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500', category: 'apparel', badge: '', tag: 'Premium Apparel', description: 'A bold statement in premium footwear. Cushioned sole for all-day comfort, breathable mesh upper, and an unmistakable crimson colorway that sets you apart from the crowd.', variants: ['US 8', 'US 9', 'US 10', 'US 11'] },
    { id: 'studio-sound-capsule', name: 'Studio Sound Capsule', price: '$85.00', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500', category: 'tech', badge: 'New', tag: 'Tech Gear', description: 'Compact and powerful, delivering rich, room-filling audio in a portable form. Bluetooth 5.3, IPX6 waterproofing, and 12-hour playtime make it your ideal companion for any occasion.', variants: ['Midnight', 'Ivory', 'Slate'] },
    { id: 'obsidian-tech-backpack', name: 'Obsidian Tech Backpack', price: '$165.00', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=500', category: 'accessories', badge: '', tag: 'Accessories', description: 'Engineered for the modern professional. Padded 16" laptop sleeve, hidden anti-theft pocket, USB charging port, and water-resistant 900D polyester construction.', variants: ['Obsidian Black', 'Charcoal Grey'] },
    { id: 'minimalist-windbreaker', name: 'Minimalist Windbreaker', price: '$195.00', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=500', category: 'apparel', badge: '', tag: 'Premium Apparel', description: 'Where function meets refined style. Lightweight, packable ripstop nylon with DWR coating for weather resistance, a clean silhouette, and a subtle tonal logo.', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  ];

  
  const path = window.location.pathname;
  function isActive(page) { return path.endsWith(page); }

  
  const navbarTools = document.querySelector('.navbar-tools');
  if (navbarTools) {
    const hamburger = document.createElement('button');
    hamburger.className = 'navbar__hamburger';
    hamburger.id = 'nav-hamburger';
    hamburger.setAttribute('aria-label', 'Menu');
    hamburger.innerHTML = `
      <svg id="hamburger-icon" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="3" y1="6"  x2="21" y2="6"></line>
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
      <svg id="close-icon" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none;">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6"  y1="6" x2="18" y2="18"></line>
      </svg>`;
    navbarTools.prepend(hamburger);
  }

  
  const headerContainer = document.querySelector('.header-container');
  if (headerContainer) {
    const mobileNav = document.createElement('div');
    mobileNav.id = 'mobile-nav';
    mobileNav.innerHTML = `
      <a href="main.html"    class="mobile-nav__link ${isActive('main.html')    ? 'mobile-nav__link--active' : ''}">New In</a>
      <a href="shop.html"    class="mobile-nav__link ${isActive('shop.html')    ? 'mobile-nav__link--active' : ''}">Collections</a>
      <a href="about.html"   class="mobile-nav__link ${isActive('about.html')   ? 'mobile-nav__link--active' : ''}">About Us</a>
      <div class="mobile-nav__divider"></div>
      <a href="account.html" class="mobile-nav__link ${isActive('account.html') ? 'mobile-nav__link--active' : ''}">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:8px;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>My Account
      </a>
      <button class="mobile-nav__link" id="mobile-search-btn" style="background:none;border:none;font-family:inherit;text-align:left;cursor:pointer;width:100%;">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:8px;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>Search
      </button>`;
    headerContainer.appendChild(mobileNav);
  }

  
  const hamburger    = document.getElementById('nav-hamburger');
  const mobileNav    = document.getElementById('mobile-nav');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeIconEl   = document.getElementById('close-icon');

  function openMobileNav() {
    mobileNav.classList.add('open');
    if (hamburgerIcon) hamburgerIcon.style.display = 'none';
    if (closeIconEl)   closeIconEl.style.display   = '';
  }
  function closeMobileNav() {
    mobileNav.classList.remove('open');
    if (hamburgerIcon) hamburgerIcon.style.display = '';
    if (closeIconEl)   closeIconEl.style.display   = 'none';
  }

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.contains('open') ? closeMobileNav() : openMobileNav();
    });
  }

  const mobileSearchBtn = document.getElementById('mobile-search-btn');
  if (mobileSearchBtn) {
    mobileSearchBtn.addEventListener('click', () => {
      closeMobileNav();
      openSearch();
    });
  }

  
  const overlay = document.createElement('div');
  overlay.id = 'search-overlay';
  overlay.innerHTML = `
    <div class="search-overlay__backdrop"></div>
    <div class="search-overlay__panel">
      <div class="search-overlay__header">
        <div class="search-input-wrapper">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="search-icon-inline"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input type="text" id="search-input" placeholder="Search products…" autocomplete="off" spellcheck="false">
        </div>
        <button id="search-close" aria-label="Close search">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
      <div id="search-results" class="search-overlay__results"></div>
    </div>`;
  document.body.appendChild(overlay);

  const searchInput   = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  const searchClose   = document.getElementById('search-close');
  const backdrop      = overlay.querySelector('.search-overlay__backdrop');

  function navigateToProduct(product) {
    localStorage.setItem('arevo_selected_product', JSON.stringify(product));
    window.location.href = 'product.html';
  }

  function renderResults(query) {
    if (!query.trim()) {
      searchResults.innerHTML = '<p class="search-hint">Type to search across all AREVO products</p>';
      return;
    }
    const q = query.toLowerCase();
    const matches = AREVO_PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q)
    );
    if (matches.length === 0) {
      searchResults.innerHTML = `<p class="search-no-results">No products found for "<strong>${query}</strong>".</p>`;
      return;
    }
    searchResults.innerHTML = matches.map((p) => `
      <button class="search-result-item" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}" class="search-result-img">
        <div class="search-result-info">
          <span class="search-result-name">${p.name}</span>
          <span class="search-result-price">${p.price}</span>
        </div>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="search-result-arrow"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </button>`).join('');

    searchResults.querySelectorAll('.search-result-item').forEach((item) => {
      item.addEventListener('click', () => {
        const product = AREVO_PRODUCTS.find((p) => p.id === item.dataset.id);
        if (product) navigateToProduct(product);
      });
    });
  }

  function openSearch() {
    closeMobileNav();
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput.focus(), 80);
    renderResults('');
  }

  function closeSearch() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    searchInput.value = '';
    searchResults.innerHTML = '';
  }

  document.querySelectorAll('[aria-label="search"]').forEach((el) => {
    el.addEventListener('click', (e) => { e.preventDefault(); openSearch(); });
  });

  searchClose.addEventListener('click', closeSearch);
  backdrop.addEventListener('click', closeSearch);
  searchInput.addEventListener('input', (e) => renderResults(e.target.value));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSearch(); });
})();
