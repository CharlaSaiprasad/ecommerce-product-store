const products = [
      { id: 1, name: "Wireless Headphones", category: "Electronics", price: 1999, bg: "#dbeafe", icon: "headphones" },
      { id: 2, name: "Smart Watch", category: "Electronics", price: 2499, bg: "#e0e7ff", icon: "watch" },
      { id: 3, name: "Cotton T-Shirt", category: "Fashion", price: 599, bg: "#dcfce7", icon: "shirt" },
      { id: 4, name: "Denim Jacket", category: "Fashion", price: 1499, bg: "#fef3c7", icon: "jacket" },
      { id: 5, name: "Leather Backpack", category: "Accessories", price: 1299, bg: "#fee2e2", icon: "bag" },
      { id: 6, name: "Sunglasses", category: "Accessories", price: 799, bg: "#f3e8ff", icon: "glasses" }
    ];

    function getProductIcon(type) {
      const icons = {
        headphones: '<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" stroke-width="1.8"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
        watch: '<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#4338ca" stroke-width="1.8"><circle cx="12" cy="12" r="6"/><polyline points="12 10 12 12 13 13"/><path d="M9 2h6l1 4H8l1-4zM8 18h8l-1 4H9l-1-4z"/></svg>',
        shirt: '<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#15803d" stroke-width="1.8"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>',
        jacket: '<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#b45309" stroke-width="1.8"><path d="M12 2L8 4l-4 3 1.5 4H7v9h10v-9h1.5L20 7l-4-3-4-2z"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
        bag: '<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#b91c1c" stroke-width="1.8"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
        glasses: '<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#7e22ce" stroke-width="1.8"><circle cx="6" cy="14" r="4"/><circle cx="18" cy="14" r="4"/><path d="M10 14h4"/><path d="M2 14l2-6M22 14l-2-6"/></svg>'
      };
      return icons[type] || "";
    }

    let selectedCategory = "All";
    let searchQuery = "";
    let cart = [];

    try {
      const saved = localStorage.getItem("shopease_cart");
      if (saved) cart = JSON.parse(saved);
    } catch (e) {
      cart = [];
    }

    function saveCart() {
      try {
        localStorage.setItem("shopease_cart", JSON.stringify(cart));
      } catch (e) {
        // Ignore storage errors in restricted environments
      }
    }

    const productGrid = document.getElementById("productGrid");
    const cartItemsEl = document.getElementById("cartItems");
    const cartCountEl = document.getElementById("cartCount");
    const cartTotalEl = document.getElementById("cartTotal");
    const searchInput = document.getElementById("searchInput");
    const filterGroup = document.getElementById("filterGroup");
    const clearCartBtn = document.getElementById("clearCartBtn");
    const scrollCartBtn = document.getElementById("scrollCartBtn");
    const cartPanel = document.getElementById("cartPanel");

    function renderProducts() {
      const filtered = products.filter((item) => {
        const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      });

      if (filtered.length === 0) {
        productGrid.innerHTML = '<p class="empty-msg">No products match your search.</p>';
        return;
      }

      productGrid.innerHTML = filtered
        .map(
          (product) => `
          <div class="product-card">
            <div class="product-thumb" style="background-color: ${product.bg};">
              ${getProductIcon(product.icon)}
            </div>
            <div>
              <div class="product-category">${product.category}</div>
              <div class="product-title">${product.name}</div>
            </div>
            <div class="product-footer">
              <span class="product-price">&#8377;${product.price}</span>
              <button type="button" class="add-btn" data-id="${product.id}">Add to Cart</button>
            </div>
          </div>
        `
        )
        .join("");
    }

    function renderCart() {
      const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
      const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

      cartCountEl.textContent = totalItems;
      cartTotalEl.innerHTML = "&#8377;" + totalPrice;

      if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        return;
      }

      cartItemsEl.innerHTML = cart
        .map(
          (item) => `
          <div class="cart-item">
            <div class="cart-item-info">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-price">&#8377;${item.price} x ${item.qty}</div>
            </div>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}">-</button>
              <span>${item.qty}</span>
              <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
              <button type="button" class="remove-btn" data-action="remove" data-id="${item.id}">Remove</button>
            </div>
          </div>
        `
        )
        .join("");
    }

    function addToCart(productId) {
      const product = products.find((p) => p.id === productId);
      if (!product) return;

      const existing = cart.find((item) => item.id === productId);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
      }
      saveCart();
      renderCart();
    }

    function updateCartItem(productId, action) {
      const index = cart.findIndex((item) => item.id === productId);
      if (index === -1) return;

      if (action === "inc") {
        cart[index].qty += 1;
      } else if (action === "dec") {
        cart[index].qty -= 1;
        if (cart[index].qty <= 0) cart.splice(index, 1);
      } else if (action === "remove") {
        cart.splice(index, 1);
      }
      saveCart();
      renderCart();
    }

    productGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".add-btn");
      if (btn) {
        addToCart(Number(btn.dataset.id));
      }
    });

    cartItemsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      const id = Number(btn.dataset.id);
      const action = btn.dataset.action;
      if (action) updateCartItem(id, action);
    });

    filterGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCategory = btn.dataset.category;
      renderProducts();
    });

    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });

    clearCartBtn.addEventListener("click", () => {
      cart = [];
      saveCart();
      renderCart();
    });

    scrollCartBtn.addEventListener("click", () => {
      cartPanel.scrollIntoView({ behavior: "smooth" });
    });

    renderProducts();
    renderCart();
