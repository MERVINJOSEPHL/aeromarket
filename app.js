// Application State and Controller
document.addEventListener("DOMContentLoaded", () => {
  
  // --- STATE ---
  let cart = JSON.parse(localStorage.getItem("aeromarket_cart")) || [];
  let theme = localStorage.getItem("aeromarket_theme") || "light";
  let orders = JSON.parse(localStorage.getItem("aeromarket_orders")) || [];
  
  let currentCategory = "All";
  let currentSearch = "";
  let currentRatingFilter = 0;
  let currentSort = "featured";
  
  let appliedPromo = false;
  const PROMO_CODE = "AMAZON20";
  const PROMO_DISCOUNT = 0.20; // 20% Off
  
  let checkoutStep = 1;
  let heroTimer = null;
  let currentSlide = 0;

  // --- SELECTORS ---
  const productGrid = document.getElementById("product-grid-container");
  const resultsCountText = document.getElementById("results-count-text");
  const sortSelect = document.getElementById("sort-select");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const suggestionsBox = document.getElementById("suggestions-box");
  const categoryFilterList = document.getElementById("category-filter-list");
  
  // Theme & Modals
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const themeIcon = document.getElementById("theme-icon");
  const ordersToggleBtn = document.getElementById("orders-toggle-btn");
  const cartToggleBtn = document.getElementById("cart-toggle-btn");
  const cartBadgeCount = document.getElementById("cart-badge-count");
  
  // Cart Drawer
  const cartDrawerOverlay = document.getElementById("cart-drawer-overlay");
  const cartCloseBtn = document.getElementById("cart-close-btn");
  const cartItemsList = document.getElementById("cart-items-list");
  const cartSubtotal = document.getElementById("cart-subtotal");
  const cartShipping = document.getElementById("cart-shipping");
  const cartDiscount = document.getElementById("cart-discount");
  const discountSummaryRow = document.getElementById("discount-summary-row");
  const cartTax = document.getElementById("cart-tax");
  const cartTotalPrice = document.getElementById("cart-total-price");
  const promoInput = document.getElementById("promo-input");
  const promoApplyBtn = document.getElementById("promo-apply-btn");
  const promoStatusMsg = document.getElementById("promo-status-msg");
  const cartCheckoutBtn = document.getElementById("cart-checkout-btn");
  
  // Quick View Modal
  const quickviewModalOverlay = document.getElementById("quickview-modal-overlay");
  const quickviewCloseBtn = document.getElementById("quickview-close-btn");
  const quickviewContentBody = document.getElementById("quickview-content-body");
  
  // Checkout Modal Wizard
  const checkoutModalOverlay = document.getElementById("checkout-modal-overlay");
  const checkoutCloseBtn = document.getElementById("checkout-close-btn");
  const wizardBackBtn = document.getElementById("wizard-back-btn");
  const wizardNextBtn = document.getElementById("wizard-next-btn");
  const stepPanel1 = document.getElementById("checkout-form-step-1");
  const stepPanel2 = document.getElementById("checkout-form-step-2");
  const stepPanel3 = document.getElementById("checkout-success-panel");
  const wizardFooter = document.getElementById("checkout-wizard-footer");
  const checkoutReviewItemsList = document.getElementById("checkout-review-items-list");
  const checkoutReviewTotalPrice = document.getElementById("checkout-review-total-price");
  const successOrderId = document.getElementById("success-order-id");
  
  // Orders Modal
  const ordersModalOverlay = document.getElementById("orders-modal-overlay");
  const ordersCloseBtn = document.getElementById("orders-close-btn");
  const ordersHistoryList = document.getElementById("orders-history-list");
  
  // Toast Container
  const toastContainer = document.getElementById("toast-container");

  // --- INITIALIZATION ---
  initTheme();
  renderCategoryFilter();
  renderProducts();
  updateCartUI();
  initHeroSlider();
  setupEventListeners();

  // --- THEME ---
  function initTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    updateThemeIcon();
  }

  function toggleTheme() {
    theme = theme === "light" ? "dark" : "light";
    localStorage.setItem("aeromarket_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
    updateThemeIcon();
    showToast(`Switched to ${theme} theme`, "success");
  }

  function updateThemeIcon() {
    if (theme === "dark") {
      themeIcon.setAttribute("data-lucide", "sun");
    } else {
      themeIcon.setAttribute("data-lucide", "moon");
    }
    lucide.createIcons();
  }

  // --- TOAST NOTIFICATIONS ---
  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    let iconName = "check-circle";
    if (type === "error") iconName = "alert-circle";
    if (type === "info") iconName = "info";
    
    toast.innerHTML = `
      <i data-lucide="${iconName}"></i>
      <span class="toast-message">${message}</span>
      <span class="toast-close"><i data-lucide="x"></i></span>
    `;
    
    toastContainer.appendChild(toast);
    lucide.createIcons();
    
    // Add close listener
    toast.querySelector(".toast-close").addEventListener("click", () => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      setTimeout(() => toast.remove(), 300);
    });
    
    // Auto remove
    setTimeout(() => {
      if (toast.parentNode) {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(10px)";
        setTimeout(() => toast.remove(), 300);
      }
    }, 3500);
  }

  // --- PRODUCT CATALOG RENDERING ---
  function renderCategoryFilter() {
    const categories = window.ProductDB.getCategories();
    categoryFilterList.innerHTML = categories.map(cat => `
      <button class="category-item ${cat === currentCategory ? 'active' : ''}" data-category="${cat}">
        <span>${cat}</span>
        <i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>
      </button>
    `).join("");
    lucide.createIcons();
  }

  function renderProducts() {
    const filtered = window.ProductDB.searchAndFilter(currentSearch, currentCategory, currentSort);
    
    // Filter by rating if applied
    let finalProducts = filtered;
    if (currentRatingFilter > 0) {
      finalProducts = filtered.filter(p => p.rating >= currentRatingFilter);
    }
    
    // Update count text
    resultsCountText.innerHTML = `Showing <strong>${finalProducts.length}</strong> of <strong>${window.ProductDB.getAll().length}</strong> products`;
    
    if (finalProducts.length === 0) {
      productGrid.innerHTML = `
        <div class="empty-catalog" style="grid-column: 1 / -1;">
          <i data-lucide="search-code" style="width: 48px; height: 48px; margin-bottom: 1rem; color: var(--text-muted);"></i>
          <h3>No Products Found</h3>
          <p style="margin-top: 0.5rem;">We couldn't find anything matching your filters or search terms. Try modifying your search.</p>
          <button id="reset-all-filters" class="hero-btn" style="background: var(--accent); color:#fff; margin-top:1.5rem; font-size:0.9rem;">Reset All Filters</button>
        </div>
      `;
      lucide.createIcons();
      document.getElementById("reset-all-filters")?.addEventListener("click", resetFilters);
      return;
    }

    productGrid.innerHTML = finalProducts.map(p => {
      const originalPrice = p.discountPrice ? `<span class="price-original">$${p.price.toFixed(2)}</span>` : "";
      const displayPrice = p.discountPrice ? p.discountPrice : p.price;
      const discountPercentage = p.discountPrice ? `<span class="price-discount-badge">${Math.round((1 - p.discountPrice/p.price)*100)}% OFF</span>` : "";
      const bestsellerBadge = p.bestSeller ? `<div class="badge-bestseller">Best Seller</div>` : "";
      
      // Render star icons
      let starHtml = "";
      const fullStars = Math.floor(p.rating);
      const halfStar = p.rating % 1 >= 0.5;
      for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
          starHtml += `<i data-lucide="star" fill="currentColor"></i>`;
        } else if (i === fullStars + 1 && halfStar) {
          starHtml += `<i data-lucide="star-half" fill="currentColor"></i>`;
        } else {
          starHtml += `<i data-lucide="star"></i>`;
        }
      }

      return `
        <div class="product-card" data-id="${p.id}">
          ${bestsellerBadge}
          <div class="product-image-container">
            <img src="${p.image}" alt="${p.title}" class="quickview-trigger">
          </div>
          <div class="product-info">
            <span class="product-cat">${p.category}</span>
            <h4 class="product-title-text quickview-trigger">${p.title}</h4>
            <div class="rating-stars">
              ${starHtml}
              <span class="rating-number">(${p.ratingCount})</span>
            </div>
            <div class="price-row">
              <span class="price-current">$${displayPrice.toFixed(2)}</span>
              ${originalPrice}
              ${discountPercentage}
            </div>
          </div>
          <button class="add-cart-btn" data-id="${p.id}">
            <i data-lucide="shopping-cart" style="width: 16px; height: 16px;"></i> Add to Cart
          </button>
        </div>
      `;
    }).join("");
    
    lucide.createIcons();
  }

  function resetFilters() {
    currentCategory = "All";
    currentSearch = "";
    currentRatingFilter = 0;
    currentSort = "featured";
    
    searchInput.value = "";
    clearSearchBtn.style.display = "none";
    sortSelect.value = "featured";
    document.getElementById("reset-rating-filter").style.display = "none";
    
    // Remove active rating filter classes
    document.querySelectorAll(".rating-star-row").forEach(el => el.classList.remove("active"));
    
    renderCategoryFilter();
    renderProducts();
    showToast("Filters successfully reset", "info");
  }

  // --- AUTO-SUGGEST SEARCH ---
  function handleSearchInput(e) {
    const val = e.target.value;
    currentSearch = val;
    
    if (val.trim().length > 0) {
      clearSearchBtn.style.display = "flex";
      renderSuggestions(val);
    } else {
      clearSearchBtn.style.display = "none";
      suggestionsBox.style.display = "none";
    }
    
    renderProducts();
  }

  function renderSuggestions(query) {
    const q = query.toLowerCase().trim();
    const allProducts = window.ProductDB.getAll();
    
    const matched = allProducts.filter(p => 
      p.title.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q)
    ).slice(0, 5); // limit to 5
    
    if (matched.length === 0) {
      suggestionsBox.style.display = "none";
      return;
    }
    
    suggestionsBox.innerHTML = matched.map(p => {
      // Bold the matching text
      const regex = new RegExp(`(${q})`, "gi");
      const highlightedTitle = p.title.replace(regex, "<strong>$1</strong>");
      return `
        <div class="suggestion-item" data-id="${p.id}">
          <i data-lucide="search" style="width: 14px; height: 14px;"></i>
          <span>${highlightedTitle} <small style="color:var(--text-muted); margin-left:0.5rem;">in ${p.category}</small></span>
        </div>
      `;
    }).join("");
    
    suggestionsBox.style.display = "block";
    lucide.createIcons();
  }

  // --- CART OPERATIONS ---
  function addToCart(id) {
    const product = window.ProductDB.getById(id);
    if (!product) return;
    
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      if (existing.quantity >= product.inStock) {
        showToast(`Cannot add more. Only ${product.inStock} items in stock.`, "error");
        return;
      }
      existing.quantity += 1;
    } else {
      cart.push({ product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    showToast(`Added "${product.title}" to cart!`, "success");
    
    // Header cart button shake micro-animation
    cartToggleBtn.classList.add("shake");
    setTimeout(() => cartToggleBtn.classList.remove("shake"), 400);
  }

  function removeFromCart(id) {
    cart = cart.filter(item => item.product.id !== Number(id));
    saveCart();
    updateCartUI();
    showToast("Item removed from cart", "info");
  }

  function updateQuantity(id, newQty) {
    const item = cart.find(item => item.product.id === Number(id));
    if (!item) return;
    
    if (newQty <= 0) {
      removeFromCart(id);
      return;
    }
    
    if (newQty > item.product.inStock) {
      showToast(`Only ${item.product.inStock} items in stock.`, "error");
      return;
    }
    
    item.quantity = Number(newQty);
    saveCart();
    updateCartUI();
  }

  function saveCart() {
    localStorage.setItem("aeromarket_cart", JSON.stringify(cart));
  }

  function updateCartUI() {
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartBadgeCount.textContent = count;
    
    // Add bounce animation
    cartBadgeCount.classList.add("bounce");
    setTimeout(() => cartBadgeCount.classList.remove("bounce"), 300);
    
    if (cart.length === 0) {
      cartItemsList.innerHTML = `
        <div class="cart-empty-message">
          <i data-lucide="shopping-cart"></i>
          <p>Your cart is empty.</p>
          <button class="hero-btn" id="cart-continue-shopping" style="background: var(--text-primary); color: var(--bg-primary); padding: 0.5rem 1.25rem; font-size: 0.85rem; margin-top: 0.5rem; border-radius: var(--radius-full);">Discover Products</button>
        </div>
      `;
      document.getElementById("cart-continue-shopping")?.addEventListener("click", () => {
        cartDrawerOverlay.classList.remove("active");
      });
      
      cartSubtotal.textContent = "$0.00";
      cartShipping.textContent = "$0.00";
      cartTax.textContent = "$0.00";
      cartTotalPrice.textContent = "$0.00";
      discountSummaryRow.style.display = "none";
      cartCheckoutBtn.disabled = true;
      cartCheckoutBtn.style.opacity = "0.5";
      cartCheckoutBtn.style.cursor = "not-allowed";
      return;
    }
    
    cartCheckoutBtn.disabled = false;
    cartCheckoutBtn.style.opacity = "1";
    cartCheckoutBtn.style.cursor = "pointer";

    // Populate drawer list
    cartItemsList.innerHTML = cart.map(item => {
      const p = item.product;
      const displayPrice = p.discountPrice || p.price;
      const totalItemCost = displayPrice * item.quantity;
      return `
        <div class="cart-item" data-id="${p.id}">
          <img src="${p.image}" alt="${p.title}">
          <div class="cart-item-info">
            <h4 class="cart-item-title">${p.title}</h4>
            <span class="cart-item-price">$${displayPrice.toFixed(2)}</span>
            <div class="cart-item-actions">
              <div class="quantity-controls">
                <button class="quantity-btn dec-qty" data-id="${p.id}"><i data-lucide="minus" style="width: 12px; height:12px;"></i></button>
                <span class="quantity-value">${item.quantity}</span>
                <button class="quantity-btn inc-qty" data-id="${p.id}"><i data-lucide="plus" style="width: 12px; height:12px;"></i></button>
              </div>
              <button class="remove-item-btn" data-id="${p.id}">
                <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i> Remove
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");
    
    lucide.createIcons();

    // Calculations
    const subtotal = cart.reduce((acc, item) => {
      const price = item.product.discountPrice || item.product.price;
      return acc + (price * item.quantity);
    }, 0);
    
    // Free shipping if order > $100 or contains free shipping products
    const hasFreeShipping = subtotal >= 100 || cart.some(item => item.product.freeShipping);
    const shipping = hasFreeShipping ? 0 : 9.99;
    
    let discount = 0;
    if (appliedPromo) {
      discount = subtotal * PROMO_DISCOUNT;
      discountSummaryRow.style.display = "flex";
      cartDiscount.textContent = `-$${discount.toFixed(2)}`;
    } else {
      discountSummaryRow.style.display = "none";
    }
    
    const taxableSubtotal = subtotal - discount;
    const tax = taxableSubtotal * 0.0875; // 8.75% tax rate
    const total = taxableSubtotal + shipping + tax;
    
    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    cartShipping.textContent = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
    cartTax.textContent = `$${tax.toFixed(2)}`;
    cartTotalPrice.textContent = `$${total.toFixed(2)}`;
  }

  function handlePromoCode() {
    const code = promoInput.value.trim().toUpperCase();
    if (code === "") {
      showToast("Please enter a coupon code", "error");
      return;
    }
    
    if (code === PROMO_CODE) {
      if (appliedPromo) {
        showToast("Promo code already applied", "info");
        return;
      }
      appliedPromo = true;
      promoStatusMsg.innerHTML = `<span style="color: var(--success); font-size: 0.8rem; font-weight:600;"><i data-lucide="check" style="width:12px; height:12px;"></i> Coupon AMAZON20 applied (20% Off)!</span>`;
      lucide.createIcons();
      updateCartUI();
      showToast("20% Discount applied successfully!", "success");
    } else {
      appliedPromo = false;
      promoStatusMsg.innerHTML = `<span style="color: var(--error); font-size: 0.8rem; font-weight:600;"><i data-lucide="alert-triangle" style="width:12px; height:12px;"></i> Invalid coupon code.</span>`;
      lucide.createIcons();
      updateCartUI();
      showToast("Invalid coupon code.", "error");
    }
  }

  // --- QUICK VIEW MODAL ---
  function openQuickview(id) {
    const p = window.ProductDB.getById(id);
    if (!p) return;
    
    const displayPrice = p.discountPrice ? p.discountPrice : p.price;
    const originalPrice = p.discountPrice ? `<span class="price-original" style="font-size: 1.1rem;">$${p.price.toFixed(2)}</span>` : "";
    const discountPercentage = p.discountPrice ? `<span class="price-discount-badge" style="font-size: 0.85rem;">${Math.round((1 - p.discountPrice/p.price)*100)}% OFF</span>` : "";
    
    // Rating star icons
    let starHtml = "";
    const fullStars = Math.floor(p.rating);
    const halfStar = p.rating % 1 >= 0.5;
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        starHtml += `<i data-lucide="star" fill="currentColor"></i>`;
      } else if (i === fullStars + 1 && halfStar) {
        starHtml += `<i data-lucide="star-half" fill="currentColor"></i>`;
      } else {
        starHtml += `<i data-lucide="star"></i>`;
      }
    }

    // Specifications Grid
    let specsHtml = "";
    if (p.specs) {
      specsHtml = `<div class="specs-container">
        <h4 class="specs-title">Technical Specifications</h4>
        <div class="specs-grid">
          ${Object.entries(p.specs).map(([key, val]) => `
            <div class="spec-item">
              <span class="spec-name">${key}</span>
              <span class="spec-value">${val}</span>
            </div>
          `).join("")}
        </div>
      </div>`;
    }

    // Reviews list
    const reviewsHtml = p.reviews && p.reviews.length > 0 ? `
      <div class="reviews-section">
        <h4 class="reviews-section-title">Customer Reviews</h4>
        <div class="reviews-list">
          ${p.reviews.map(rev => {
            let revStars = "";
            for (let k = 1; k <= 5; k++) {
              revStars += k <= rev.rating ? `<i data-lucide="star" fill="currentColor" style="width:12px; height:12px;"></i>` : `<i data-lucide="star" style="width:12px; height:12px;"></i>`;
            }
            return `
              <div class="review-item">
                <div class="review-header">
                  <span class="review-author">${rev.name}</span>
                  <span class="review-date">${rev.date}</span>
                </div>
                <div class="rating-stars" style="margin-bottom: 0.25rem;">
                  ${revStars}
                </div>
                <p class="review-comment">"${rev.comment}"</p>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    ` : "";

    // Stock Status
    let stockHtml = "";
    if (p.inStock > 10) {
      stockHtml = `<span class="stock-status in"><i data-lucide="check-circle" style="width: 16px; height: 16px;"></i> In Stock (${p.inStock} available)</span>`;
    } else {
      stockHtml = `<span class="stock-status low"><i data-lucide="alert-circle" style="width: 16px; height: 16px;"></i> Only ${p.inStock} left in stock - order soon!</span>`;
    }

    // Modal layout body
    quickviewContentBody.innerHTML = `
      <div class="quickview-gallery">
        <div class="quickview-main-img">
          <img src="${p.image}" alt="${p.title}" id="modal-main-image">
        </div>
        <div class="quickview-thumbs">
          ${p.images.map((img, idx) => `
            <img src="${img}" alt="thumbnail" class="quickview-thumb ${idx === 0 ? 'active' : ''}" data-img-src="${img}">
          `).join("")}
        </div>
      </div>
      <div class="quickview-info">
        <span class="quickview-cat">${p.category}</span>
        <h2 class="quickview-title">${p.title}</h2>
        <div class="quickview-rating-row">
          <div class="rating-stars">${starHtml}</div>
          <span style="font-size:0.9rem; color:var(--text-secondary);">${p.ratingCount} customer reviews</span>
        </div>
        <div class="quickview-price-row">
          <span class="quickview-price-current">$${displayPrice.toFixed(2)}</span>
          ${originalPrice}
          ${discountPercentage}
        </div>
        <p class="quickview-desc">${p.description}</p>
        ${stockHtml}
        
        <div class="quickview-actions">
          <button class="quickview-add-btn modal-add-cart-btn" data-id="${p.id}">
            <i data-lucide="shopping-cart"></i> Add to Shopping Cart
          </button>
        </div>
        
        ${specsHtml}
        ${reviewsHtml}
      </div>
    `;

    lucide.createIcons();
    quickviewModalOverlay.classList.add("active");
    
    // Thumbnail handlers
    document.querySelectorAll(".quickview-thumb").forEach(thumb => {
      thumb.addEventListener("click", (e) => {
        document.querySelectorAll(".quickview-thumb").forEach(t => t.classList.remove("active"));
        e.target.classList.add("active");
        document.getElementById("modal-main-image").src = e.target.getAttribute("data-img-src");
      });
    });

    // Add to cart in modal handler
    document.querySelector(".modal-add-cart-btn").addEventListener("click", () => {
      addToCart(p.id);
      quickviewModalOverlay.classList.remove("active");
    });
  }

  // --- CHECKOUT WIZARD PROCESS ---
  function openCheckout() {
    if (cart.length === 0) return;
    
    checkoutStep = 1;
    updateCheckoutWizardUI();
    
    // Populate form fields if previously entered, or blank
    document.getElementById("shipping-name").value = "";
    document.getElementById("shipping-address").value = "";
    document.getElementById("shipping-city").value = "";
    document.getElementById("shipping-zip").value = "";
    document.getElementById("payment-card-name").value = "";
    document.getElementById("payment-card-number").value = "";
    document.getElementById("payment-card-expiry").value = "";
    document.getElementById("payment-card-cvv").value = "";
    
    cartDrawerOverlay.classList.remove("active");
    checkoutModalOverlay.classList.add("active");
  }

  function updateCheckoutWizardUI() {
    // Hide all panels
    stepPanel1.classList.remove("active");
    stepPanel2.classList.remove("active");
    stepPanel3.classList.remove("active");
    
    // Step indicators
    document.getElementById("step-indicator-1").className = "checkout-step-indicator";
    document.getElementById("step-indicator-2").className = "checkout-step-indicator";
    document.getElementById("step-indicator-3").className = "checkout-step-indicator";

    if (checkoutStep === 1) {
      stepPanel1.classList.add("active");
      document.getElementById("step-indicator-1").classList.add("active");
      wizardBackBtn.style.display = "none";
      wizardNextBtn.innerHTML = `Next Step <i data-lucide="arrow-right"></i>`;
      wizardFooter.style.display = "flex";
    } else if (checkoutStep === 2) {
      stepPanel2.classList.add("active");
      document.getElementById("step-indicator-1").classList.add("completed");
      document.getElementById("step-indicator-2").classList.add("active");
      wizardBackBtn.style.display = "block";
      wizardNextBtn.innerHTML = `<i data-lucide="shield-check"></i> Place Order`;
      
      // Populate order review sub-panel
      checkoutReviewItemsList.innerHTML = cart.map(item => {
        const price = item.product.discountPrice || item.product.price;
        return `
          <div class="checkout-summary-item">
            <span class="checkout-summary-title">${item.product.title.substring(0, 30)}... (x${item.quantity})</span>
            <span class="checkout-summary-price">$${(price * item.quantity).toFixed(2)}</span>
          </div>
        `;
      }).join("");
      checkoutReviewTotalPrice.textContent = cartTotalPrice.textContent;
      
      wizardFooter.style.display = "flex";
    } else if (checkoutStep === 3) {
      stepPanel3.classList.add("active");
      document.getElementById("step-indicator-1").classList.add("completed");
      document.getElementById("step-indicator-2").classList.add("completed");
      document.getElementById("step-indicator-3").classList.add("completed");
      wizardFooter.style.display = "none"; // Hide controls on success
    }
    
    lucide.createIcons();
  }

  function handleWizardNext() {
    if (checkoutStep === 1) {
      // Validate step 1 shipping fields
      const name = document.getElementById("shipping-name").value.trim();
      const addr = document.getElementById("shipping-address").value.trim();
      const city = document.getElementById("shipping-city").value.trim();
      const zip = document.getElementById("shipping-zip").value.trim();
      
      if (!name || !addr || !city || !zip) {
        showToast("Please fill out all shipping details", "error");
        return;
      }
      
      checkoutStep = 2;
      updateCheckoutWizardUI();
    } else if (checkoutStep === 2) {
      // Validate step 2 payment fields
      const cardName = document.getElementById("payment-card-name").value.trim();
      const cardNum = document.getElementById("payment-card-number").value.trim();
      const cardExp = document.getElementById("payment-card-expiry").value.trim();
      const cardCvv = document.getElementById("payment-card-cvv").value.trim();
      
      if (!cardName || !cardNum || !cardExp || !cardCvv) {
        showToast("Please fill out all payment details", "error");
        return;
      }
      
      // Submit order
      processOrderSubmission();
    }
  }

  function processOrderSubmission() {
    const orderId = `AMZ-${Math.floor(1000000 + Math.random() * 9000000)}`;
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    const customerName = document.getElementById("shipping-name").value.trim();
    
    // Create new order log
    const orderItems = cart.map(item => ({
      id: item.product.id,
      title: item.product.title,
      quantity: item.quantity,
      price: item.product.discountPrice || item.product.price,
      image: item.product.image
    }));
    
    const finalOrder = {
      orderId,
      date: dateStr,
      items: orderItems,
      total: parseFloat(cartTotalPrice.textContent.replace("$", "")),
      name: customerName
    };
    
    orders.unshift(finalOrder); // Add to beginning
    localStorage.setItem("aeromarket_orders", JSON.stringify(orders));
    
    // Clear cart state
    cart = [];
    saveCart();
    updateCartUI();
    appliedPromo = false;
    promoInput.value = "";
    promoStatusMsg.innerHTML = "";
    
    // Set success screen UI elements
    successOrderId.textContent = `#${orderId}`;
    
    // Move wizard to step 3 success
    checkoutStep = 3;
    updateCheckoutWizardUI();
    
    showToast("Order placed successfully!", "success");
    
    // Confetti effect!
    triggerConfetti();
  }

  function triggerConfetti() {
    if (typeof confetti === "function") {
      // Launch confetti
      const duration = 3 * 1000;
      const end = Date.now() + duration;

      (function frame() {
        confetti({
          particleCount: 4,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#fbbf24', '#f59e0b', '#d97706', '#34d399']
        });
        confetti({
          particleCount: 4,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#fbbf24', '#f59e0b', '#d97706', '#34d399']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      }());
    }
  }

  // --- ORDER HISTORY MODAL ---
  function openOrdersHistory() {
    if (orders.length === 0) {
      ordersHistoryList.innerHTML = `
        <div style="text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
          <i data-lucide="package-open" style="width: 48px; height: 48px; margin-bottom: 1rem; color: var(--text-muted);"></i>
          <p>You haven't placed any orders yet.</p>
          <button class="hero-btn" id="orders-discover-btn" style="background: var(--accent); color:#fff; margin-top: 1rem; font-size: 0.85rem; border-radius: var(--radius-full);">Shop Our Store</button>
        </div>
      `;
      lucide.createIcons();
      document.getElementById("orders-discover-btn")?.addEventListener("click", () => {
        ordersModalOverlay.classList.remove("active");
      });
    } else {
      ordersHistoryList.innerHTML = orders.map(ord => `
        <div class="order-card">
          <div class="order-card-header">
            <div class="order-card-header-cell">
              <span class="order-card-header-label">Order Placed</span>
              <span class="order-card-header-value">${ord.date}</span>
            </div>
            <div class="order-card-header-cell">
              <span class="order-card-header-label">Total</span>
              <span class="order-card-header-value">$${ord.total.toFixed(2)}</span>
            </div>
            <div class="order-card-header-cell">
              <span class="order-card-header-label">Ship To</span>
              <span class="order-card-header-value">${ord.name}</span>
            </div>
            <div class="order-card-header-cell" style="text-align: right;">
              <span class="order-card-header-label">Order #</span>
              <span class="order-card-header-value">${ord.orderId}</span>
            </div>
          </div>
          <div class="order-card-items">
            ${ord.items.map(item => `
              <div class="order-card-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="order-card-item-title">${item.title}</div>
                <div class="order-card-item-qty">Qty: ${item.quantity} | $${item.price.toFixed(2)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `).join("");
    }
    
    lucide.createIcons();
    ordersModalOverlay.classList.add("active");
  }

  // --- HERO SLIDER CAROUSEL ---
  function initHeroSlider() {
    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".hero-indicator");
    
    function showSlide(index) {
      slides.forEach(s => s.classList.remove("active"));
      dots.forEach(d => d.classList.remove("active"));
      
      slides[index].classList.add("active");
      dots[index].classList.add("active");
      currentSlide = index;
    }
    
    function nextSlide() {
      let next = currentSlide + 1;
      if (next >= slides.length) next = 0;
      showSlide(next);
    }
    
    // Auto slide
    heroTimer = setInterval(nextSlide, 5000);
    
    // Dot click listeners
    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        clearInterval(heroTimer);
        showSlide(idx);
        heroTimer = setInterval(nextSlide, 5000);
      });
    });
  }

  // --- EVENT LISTENERS REGISTRATION ---
  function setupEventListeners() {
    
    // Global Body clicks for autosuggest dismissal
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrapper")) {
        suggestionsBox.style.display = "none";
      }
    });

    // Logo click reset
    document.getElementById("logo-btn").addEventListener("click", (e) => {
      e.preventDefault();
      resetFilters();
    });

    // Theme Switcher
    themeToggleBtn.addEventListener("click", toggleTheme);
    
    // Search Actions
    searchInput.addEventListener("input", handleSearchInput);
    searchInput.addEventListener("focus", (e) => {
      if (e.target.value.trim().length > 0) {
        renderSuggestions(e.target.value);
      }
    });
    
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      currentSearch = "";
      clearSearchBtn.style.display = "none";
      suggestionsBox.style.display = "none";
      renderProducts();
    });

    // Autosuggest click selection
    suggestionsBox.addEventListener("click", (e) => {
      const suggestItem = e.target.closest(".suggestion-item");
      if (!suggestItem) return;
      
      const prodId = suggestItem.getAttribute("data-id");
      suggestionsBox.style.display = "none";
      searchInput.value = "";
      currentSearch = "";
      openQuickview(prodId);
    });

    // Sort Handler
    sortSelect.addEventListener("change", (e) => {
      currentSort = e.target.value;
      renderProducts();
    });

    // Category click handler
    categoryFilterList.addEventListener("click", (e) => {
      const catBtn = e.target.closest(".category-item");
      if (!catBtn) return;
      
      currentCategory = catBtn.getAttribute("data-category");
      renderCategoryFilter();
      renderProducts();
    });

    // Rating star filter clicks
    document.querySelectorAll(".rating-star-row").forEach(row => {
      row.addEventListener("click", () => {
        // Toggle selected rating
        const targetRating = Number(row.getAttribute("data-rating-filter"));
        
        document.querySelectorAll(".rating-star-row").forEach(el => el.classList.remove("active"));
        
        if (currentRatingFilter === targetRating) {
          // Deselect
          currentRatingFilter = 0;
          document.getElementById("reset-rating-filter").style.display = "none";
        } else {
          currentRatingFilter = targetRating;
          row.classList.add("active");
          document.getElementById("reset-rating-filter").style.display = "block";
        }
        renderProducts();
      });
    });

    document.getElementById("reset-rating-filter").addEventListener("click", () => {
      currentRatingFilter = 0;
      document.getElementById("reset-rating-filter").style.display = "none";
      document.querySelectorAll(".rating-star-row").forEach(el => el.classList.remove("active"));
      renderProducts();
    });

    // Product Grid Actions (Add to Cart / Quickview trigger)
    productGrid.addEventListener("click", (e) => {
      // Add to cart click
      const addCartBtn = e.target.closest(".add-cart-btn");
      if (addCartBtn) {
        const id = addCartBtn.getAttribute("data-id");
        addToCart(id);
        return;
      }
      
      // Quick view triggers
      const quickTrigger = e.target.closest(".quickview-trigger");
      if (quickTrigger) {
        const card = quickTrigger.closest(".product-card");
        const id = card.getAttribute("data-id");
        openQuickview(id);
      }
    });

    // Hero Buy-now buttons
    document.querySelectorAll(".buy-now-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const prodId = btn.getAttribute("data-product-id");
        openQuickview(prodId);
      });
    });

    // Cart Drawer Toggle controls
    cartToggleBtn.addEventListener("click", () => cartDrawerOverlay.classList.add("active"));
    cartCloseBtn.addEventListener("click", () => cartDrawerOverlay.classList.remove("active"));
    cartDrawerOverlay.addEventListener("click", (e) => {
      if (e.target === cartDrawerOverlay) cartDrawerOverlay.classList.remove("active");
    });
    
    // Cart Actions (Remove, Quantity Adjustments)
    cartItemsList.addEventListener("click", (e) => {
      const target = e.target;
      
      // Remove button
      const removeBtn = target.closest(".remove-item-btn");
      if (removeBtn) {
        const id = removeBtn.getAttribute("data-id");
        removeFromCart(id);
        return;
      }
      
      // Quantity controls
      const incBtn = target.closest(".inc-qty");
      if (incBtn) {
        const id = incBtn.getAttribute("data-id");
        const valSpan = incBtn.parentNode.querySelector(".quantity-value");
        updateQuantity(id, Number(valSpan.textContent) + 1);
        return;
      }
      
      const decBtn = target.closest(".dec-qty");
      if (decBtn) {
        const id = decBtn.getAttribute("data-id");
        const valSpan = decBtn.parentNode.querySelector(".quantity-value");
        updateQuantity(id, Number(valSpan.textContent) - 1);
        return;
      }
    });

    // Promo code apply action
    promoApplyBtn.addEventListener("click", handlePromoCode);
    promoInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") handlePromoCode();
    });

    // Quickview Modal Close
    quickviewCloseBtn.addEventListener("click", () => quickviewModalOverlay.classList.remove("active"));
    quickviewModalOverlay.addEventListener("click", (e) => {
      if (e.target === quickviewModalOverlay) quickviewModalOverlay.classList.remove("active");
    });

    // Checkout wizard actions
    cartCheckoutBtn.addEventListener("click", openCheckout);
    checkoutCloseBtn.addEventListener("click", () => {
      if (checkoutStep === 3) {
        checkoutModalOverlay.classList.remove("active");
      } else {
        if (confirm("Are you sure you want to cancel the checkout process?")) {
          checkoutModalOverlay.classList.remove("active");
        }
      }
    });
    checkoutModalOverlay.addEventListener("click", (e) => {
      if (e.target === checkoutModalOverlay) {
        if (checkoutStep === 3) {
          checkoutModalOverlay.classList.remove("active");
        } else {
          if (confirm("Are you sure you want to cancel the checkout process?")) {
            checkoutModalOverlay.classList.remove("active");
          }
        }
      }
    });
    
    wizardBackBtn.addEventListener("click", () => {
      if (checkoutStep > 1) {
        checkoutStep--;
        updateCheckoutWizardUI();
      }
    });
    
    wizardNextBtn.addEventListener("click", handleWizardNext);

    // Shipping form submission (to catch Enter key)
    stepPanel1.addEventListener("submit", (e) => {
      e.preventDefault();
      handleWizardNext();
    });
    
    stepPanel2.addEventListener("submit", (e) => {
      e.preventDefault();
      handleWizardNext();
    });

    // Orders History toggle controls
    ordersToggleBtn.addEventListener("click", openOrdersHistory);
    ordersCloseBtn.addEventListener("click", () => ordersModalOverlay.classList.remove("active"));
    ordersModalOverlay.addEventListener("click", (e) => {
      if (e.target === ordersModalOverlay) ordersModalOverlay.classList.remove("active");
    });

    // Footer actions
    document.getElementById("footer-orders-btn").addEventListener("click", (e) => {
      e.preventDefault();
      openOrdersHistory();
    });
    
    document.getElementById("footer-help-btn").addEventListener("click", (e) => {
      e.preventDefault();
      showToast("Help & FAQ center is currently online. Contact details: support@aeromarket.com", "info");
    });

    document.querySelectorAll(".footer-cat-link").forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        currentCategory = link.getAttribute("data-cat");
        renderCategoryFilter();
        renderProducts();
        // scroll to catalog
        document.querySelector(".catalog-section").scrollIntoView({ behavior: "smooth" });
      });
    });

  }

});
