(() => {
  const FREE_SHIPPING_THRESHOLD = 75000;
  const PROMO_CODE = "RUWAQ10";
  const PROMO_DISCOUNT_RATE = 0.1;
  // استبدل الرقم برقم واتساب متجرك بصيغة دولية بدون +
  const STORE_WHATSAPP = "9647700000000";

  const CATEGORY_LABELS = {
    all: "جميع القطع",
    men: "رجالي",
    women: "نسائي",
    unisex: "للجنسين",
    accessories: "إكسسوارات",
    wishlist: "المفضلة",
  };

  const PRODUCTS = [
    {
      id: "trench-camel",
      title: "معطف ترنش كلاسيكي",
      category: "women",
      price: 95000,
      tag: "جديد",
      image: "images/trench_coat.jpg",
      featured: 1,
      newest: 1,
      description: "معطف ترنش مصمم بقصة مريحة وحزام خصر أنيق، مثالي للإطلالات اليومية والرسمية في الأجواء المعتدلة والباردة.",
      fabric: "الخامة: 65% قطن ممشط، 35% بوليستر مقاوم للماء",
      care: "العناية: تنظيف جاف أو غسيل لطيف بدرجة حرارة باردة",
      colors: [
        { name: "بيج رملي", hex: "#C2A88A" },
        { name: "كريمي فاتح", hex: "#E7DFD2" },
        { name: "فحمي داكن", hex: "#383532" },
      ],
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: "linen-shirt-ivory",
      title: "قميص كتان طبيعي مريح",
      category: "men",
      price: 45000,
      tag: "الأكثر مبيعاً",
      image: "images/linen_shirt.jpg",
      featured: 2,
      newest: 3,
      description: "قميص كتان مغسول مسبقاً يمنحك برودة وتهوية ممتازة مع قصة عصرية أنيقة تناسب العمل والمناسبات اليومية.",
      fabric: "الخامة: 100% كتان طبيعي ناعم الملمس",
      care: "العناية: غسيل آلي لطيف بماء بارد وكي بالبخار",
      colors: [
        { name: "عاجي طبيعي", hex: "#EFEAE0" },
        { name: "رملي دافئ", hex: "#C7B7A3" },
        { name: "زيتوني هادئ", hex: "#5B6053" },
      ],
      sizes: ["S", "M", "L", "XL", "XXL"],
    },
    {
      id: "overshirt-olive",
      title: "جاكيت أوفرشيرت قطني",
      category: "men",
      price: 68000,
      tag: "جديد",
      image: "images/overshirt.jpg",
      featured: 3,
      newest: 2,
      description: "جاكيت أوفرشيرت من نسيج تويل القطن المتين مع جيبين أماميين، مثالي للتنسيق فوق التيشيرت لإطلالة شبابية مرتبة.",
      fabric: "الخامة: 100% قطن تويل ثقيل (340 غ/م²)",
      care: "العناية: غسيل بدرجة 30° مئوية مع ألوان مشابهة",
      colors: [
        { name: "زيتوني داكن", hex: "#45463B" },
        { name: "أسود فحمي", hex: "#262523" },
        { name: "كاكي رملي", hex: "#A89780" },
      ],
      sizes: ["M", "L", "XL", "XXL"],
    },
    {
      id: "knit-dress-oat",
      title: "فستان محبوك ميدي",
      category: "women",
      price: 72000,
      tag: "",
      image: "images/knit_dress.jpg",
      featured: 4,
      newest: 4,
      description: "فستان محتشم بأكمام طويلة من الحياكة المضلعة الناعمة، ينساب بخفة ويمنح إطلالة هادئة وسهلة التنسيق.",
      fabric: "الخامة: مزيج فسكوز وقطن محبوك ناعم",
      care: "العناية: غسيل يدوي بارد وتجفيف أفقي للحفاظ على القصة",
      colors: [
        { name: "كريمي شوفان", hex: "#DDD5C7" },
        { name: "بني موكا", hex: "#766152" },
        { name: "أسود كلاسيكي", hex: "#211F1D" },
      ],
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: "hoodie-espresso",
      title: "هودي قطن ثقيل",
      category: "unisex",
      price: 52000,
      tag: "الأكثر مبيعاً",
      image: "images/hoodie.jpg",
      featured: 5,
      newest: 5,
      description: "هودي بقصة أوفرسايز مريحة وأكتاف منسدلة، محبوك من قطن ثقيل ناعم من الداخل للدفء والاستخدام اليومي الطويل.",
      fabric: "الخامة: 100% قطن فليس ثقيل (420 غ/م²)",
      care: "العناية: يُغسل مقلوباً بماء بارد لتثبيت اللون",
      colors: [
        { name: "بني إسبريسو", hex: "#5A4C43" },
        { name: "رمادي حجري", hex: "#8B8780" },
        { name: "أوف وايت", hex: "#EDE8DF" },
      ],
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: "leather-tote-cognac",
      title: "حقيبة توت جلد طبيعي ووشاح حرير",
      category: "accessories",
      price: 88000,
      tag: "إصدار محدود",
      image: "images/tote.jpg",
      featured: 6,
      newest: 6,
      description: "طقم أنيق يجمع حقيبة يد واسعة من الجلد الطبيعي المدبوغ بعناية مع وشاح ناعم من الحرير العاجي لإكمال الإطلالة.",
      fabric: "الخامة: جلد بقري طبيعي + وشاح حرير ناعم",
      care: "العناية: يُمسح بقطعة قماش جافة ويُحفظ داخل كيس القماش",
      colors: [
        { name: "كونياك دافئ", hex: "#9E643B" },
        { name: "أسود مطفي", hex: "#23211F" },
      ],
      sizes: ["مقاس واحد"],
    },
  ];

  // State
  let activeCategory = "all";
  let searchQuery = "";
  let sortBy = "featured";
  let promoApplied = false;
  let toastTimer = null;

  let cart = loadStorage("ruwaq_cart", []);
  let wishlist = loadStorage("ruwaq_wishlist", []);

  let modalState = {
    product: null,
    colorIndex: 0,
    size: "",
    qty: 1,
  };

  // Helpers
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage errors
    }
  }

  function formatIQD(amount) {
    return `${Math.round(amount).toLocaleString("en-US")} د.ع`;
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  // Filtering & Rendering Products
  function getFilteredProducts() {
    let list = [...PRODUCTS];

    if (activeCategory === "wishlist") {
      list = list.filter((p) => wishlist.includes(p.id));
    } else if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter((p) =>
        [p.title, p.description, CATEGORY_LABELS[p.category], p.fabric]
          .join(" ")
          .toLowerCase()
          .includes(q)
      );
    }

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "newest") list.sort((a, b) => a.newest - b.newest);
    else list.sort((a, b) => a.featured - b.featured);

    return list;
  }

  function renderProducts() {
    const grid = document.getElementById("product-grid");
    const emptyState = document.getElementById("empty-state");
    const emptyMsg = document.getElementById("empty-message");
    const heading = document.getElementById("catalog-heading");
    const countEl = document.getElementById("result-count");

    const list = getFilteredProducts();
    heading.textContent = CATEGORY_LABELS[activeCategory] || "المنتجات";
    countEl.textContent =
      list.length === 1 ? "منتج واحد" : `عرض ${list.length} منتجات`;

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.cat === activeCategory;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll("[data-nav-cat]").forEach((link) => {
      link.classList.toggle("active", link.dataset.navCat === activeCategory);
    });

    if (list.length === 0) {
      grid.innerHTML = "";
      emptyState.hidden = false;
      emptyMsg.textContent =
        activeCategory === "wishlist"
          ? "قائمة المفضلة فارغة حالياً. اضغط على أيقونة القلب لحفظ القطع التي تعجبك."
          : "لا توجد منتجات تطابق بحثك حالياً.";
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = list
      .map((p) => {
        const saved = wishlist.includes(p.id);
        const swatchesHtml = p.colors
          .map(
            (c) =>
              `<span class="swatch-dot" style="background:${c.hex}" title="${c.name}"></span>`
          )
          .join("");
        return `
          <article class="product-card" data-product-id="${p.id}">
            <div class="product-media">
              <img src="${p.image}" alt="${p.title}" class="product-img" loading="lazy" data-open-modal="${p.id}" />
              ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
              <button type="button" class="wish-toggle ${saved ? "saved" : ""}" data-wish="${p.id}" aria-label="${saved ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20.5s-7-4.5-9-9a5 5 0 019-5 5 5 0 019 5c-2 4.5-9 9-9 9z"/></svg>
              </button>
              <div class="quick-add-bar">
                <button type="button" class="quick-add-btn" data-quick-add="${p.id}">إضافة سريعة +</button>
              </div>
            </div>
            <div class="product-info">
              <div class="product-meta-row">
                <span class="product-cat">${CATEGORY_LABELS[p.category]}</span>
                <div class="card-swatches">${swatchesHtml}</div>
              </div>
              <h3 class="product-title" data-open-modal="${p.id}">${p.title}</h3>
              <span class="product-price">${formatIQD(p.price)}</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Wishlist
  function toggleWishlist(productId) {
    if (wishlist.includes(productId)) {
      wishlist = wishlist.filter((id) => id !== productId);
      showToast("تمت الإزالة من المفضلة");
    } else {
      wishlist.push(productId);
      showToast("تم الحفظ في المفضلة");
    }
    saveStorage("ruwaq_wishlist", wishlist);
    updateBadges();
    renderProducts();
  }

  // Cart Logic
  function addToCart(product, colorName, size, qty = 1) {
    const key = `${product.id}__${colorName}__${size}`;
    const existing = cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key,
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        color: colorName,
        size,
        qty,
      });
    }
    saveStorage("ruwaq_cart", cart);
    updateBadges();
    renderCart();
    showToast(`تمت إضافة "${product.title}" إلى السلة`);
  }

  function updateCartQty(key, delta) {
    const item = cart.find((i) => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((i) => i.key !== key);
    }
    saveStorage("ruwaq_cart", cart);
    updateBadges();
    renderCart();
  }

  function removeCartItem(key) {
    cart = cart.filter((i) => i.key !== key);
    saveStorage("ruwaq_cart", cart);
    updateBadges();
    renderCart();
  }

  function calcTotals() {
    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const discount = promoApplied ? Math.round(subtotal * PROMO_DISCOUNT_RATE) : 0;
    const afterDiscount = subtotal - discount;
    const citySelect = document.getElementById("cust-city");
    const baseShipping = citySelect && citySelect.value !== "بغداد" ? 6000 : 5000;
    const shipping = subtotal === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : baseShipping;
    return {
      subtotal,
      discount,
      shipping,
      total: afterDiscount + shipping,
    };
  }

  function updateBadges() {
    const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
    const cartBadge = document.getElementById("cart-count");
    cartBadge.textContent = String(cartCount);
    cartBadge.hidden = cartCount === 0;

    const wishBadge = document.getElementById("wishlist-count");
    wishBadge.textContent = String(wishlist.length);
    wishBadge.hidden = wishlist.length === 0;
  }

  function renderCart() {
    const listEl = document.getElementById("cart-list");
    const emptyEl = document.getElementById("cart-empty");
    const footerEl = document.getElementById("cart-footer");
    const progressEl = document.getElementById("shipping-progress");
    const subcount = document.getElementById("drawer-subcount");

    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    subcount.textContent = count > 0 ? `(${count})` : "";

    if (cart.length === 0) {
      listEl.innerHTML = "";
      emptyEl.hidden = false;
      footerEl.hidden = true;
      progressEl.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    footerEl.hidden = false;
    progressEl.hidden = false;

    const totals = calcTotals();
    const afterDiscount = totals.subtotal - totals.discount;
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
    const pct = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);

    document.getElementById("progress-fill").style.width = `${pct}%`;
    document.getElementById("shipping-msg").textContent =
      remaining === 0
        ? "تهانينا! طلبك مؤهل للتوصيل المجاني."
        : `أضف بقيمة ${formatIQD(remaining)} للحصول على توصيل مجاني.`;

    listEl.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title}" class="cart-item-img" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <p class="cart-item-title">${item.title}</p>
              <button type="button" class="remove-btn" data-remove-key="${item.key}">حذف</button>
            </div>
            <span class="cart-item-meta">${item.color} • ${item.size}</span>
            <div class="cart-item-bottom">
              <div class="mini-qty">
                <button type="button" data-qty-key="${item.key}" data-delta="-1" aria-label="تقليل">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-key="${item.key}" data-delta="1" aria-label="زيادة">+</button>
              </div>
              <span class="cart-item-price">${formatIQD(item.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    document.getElementById("subtotal-val").textContent = formatIQD(totals.subtotal);
    const discountRow = document.getElementById("discount-row");
    discountRow.hidden = totals.discount === 0;
    document.getElementById("discount-val").textContent = `-${formatIQD(totals.discount)}`;
    document.getElementById("shipping-val").textContent =
      totals.shipping === 0 ? "مجاني" : formatIQD(totals.shipping);
    document.getElementById("total-val").textContent = formatIQD(totals.total);
    document.getElementById("checkout-total-val").textContent = formatIQD(totals.total);
  }

  // Modal & Drawer Helpers
  const backdrop = document.getElementById("backdrop");
  const productModal = document.getElementById("product-modal");
  const cartDrawer = document.getElementById("cart-drawer");

  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    modalState = {
      product,
      colorIndex: 0,
      size: product.sizes[0],
      qty: 1,
    };
    renderModalContent();
    backdrop.hidden = false;
    productModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function renderModalContent() {
    const { product, colorIndex, size, qty } = modalState;
    if (!product) return;
    const activeColor = product.colors[colorIndex];

    document.getElementById("modal-img").src = product.image;
    document.getElementById("modal-img").alt = product.title;
    document.getElementById("modal-cat").textContent = CATEGORY_LABELS[product.category];
    document.getElementById("modal-title").textContent = product.title;
    document.getElementById("modal-price").textContent = formatIQD(product.price);
    document.getElementById("modal-desc").textContent = product.description;
    document.getElementById("modal-color-name").textContent = activeColor.name;
    document.getElementById("modal-size-name").textContent = size;
    document.getElementById("modal-fabric").textContent = product.fabric;
    document.getElementById("modal-care").textContent = product.care;
    document.getElementById("modal-qty-val").textContent = String(qty);

    document.getElementById("modal-swatches").innerHTML = product.colors
      .map(
        (c, idx) =>
          `<button type="button" class="swatch-btn ${idx === colorIndex ? "active" : ""}" style="background:${c.hex}" data-color-idx="${idx}" aria-label="${c.name}" title="${c.name}"></button>`
      )
      .join("");

    document.getElementById("modal-sizes").innerHTML = product.sizes
      .map(
        (s) =>
          `<button type="button" class="size-btn ${s === size ? "active" : ""}" data-size-val="${s}">${s}</button>`
      )
      .join("");
  }

  function openCartDrawer() {
    showDrawerView("cart-items-view");
    renderCart();
    backdrop.hidden = false;
    cartDrawer.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function showDrawerView(viewId) {
    ["cart-items-view", "checkout-view", "order-success-view"].forEach((id) => {
      document.getElementById(id).hidden = id !== viewId;
    });
  }

  const sizeGuideModal = document.getElementById("size-guide-modal");

  function openSizeGuide() {
    sizeGuideModal.hidden = false;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeSizeGuide() {
    sizeGuideModal.hidden = true;
    if (productModal.hidden && cartDrawer.hidden) {
      backdrop.hidden = true;
      document.body.style.overflow = "";
    }
  }

  function closeOverlays() {
    backdrop.hidden = true;
    productModal.hidden = true;
    cartDrawer.hidden = true;
    if (sizeGuideModal) sizeGuideModal.hidden = true;
    document.body.style.overflow = "";
  }

  // Event Listeners
  document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    updateBadges();

    // Mobile menu
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mainNav = document.getElementById("main-nav");
    mobileBtn.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });

    // Category tabs
    document.querySelector(".category-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      renderProducts();
    });

    // Nav links with category
    document.querySelectorAll("[data-nav-cat]").forEach((link) => {
      link.addEventListener("click", () => {
        activeCategory = link.dataset.navCat;
        mainNav.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
        renderProducts();
      });
    });

    // Editorial CTA
    document.getElementById("editorial-cta-btn").addEventListener("click", () => {
      activeCategory = "unisex";
      renderProducts();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });

    // Sort
    document.getElementById("sort-select").addEventListener("change", (e) => {
      sortBy = e.target.value;
      renderProducts();
    });

    // Search toggle & input
    const searchPanel = document.getElementById("search-panel");
    const searchInput = document.getElementById("search-input");
    const searchToggle = document.getElementById("search-toggle-btn");

    searchToggle.addEventListener("click", () => {
      const isHidden = searchPanel.hidden;
      searchPanel.hidden = !isHidden;
      searchToggle.setAttribute("aria-expanded", String(isHidden));
      if (isHidden) searchInput.focus();
    });

    document.getElementById("search-close-btn").addEventListener("click", () => {
      searchPanel.hidden = true;
      searchToggle.setAttribute("aria-expanded", "false");
      searchQuery = "";
      searchInput.value = "";
      renderProducts();
    });

    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      if (searchQuery.trim() && activeCategory === "wishlist") {
        activeCategory = "all";
      }
      renderProducts();
    });

    // Reset filters
    document.getElementById("reset-filters-btn").addEventListener("click", () => {
      activeCategory = "all";
      searchQuery = "";
      searchInput.value = "";
      sortBy = "featured";
      document.getElementById("sort-select").value = "featured";
      renderProducts();
    });

    // Wishlist header button
    document.getElementById("wishlist-btn").addEventListener("click", () => {
      activeCategory = "wishlist";
      renderProducts();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });

    // Product Grid Delegation
    document.getElementById("product-grid").addEventListener("click", (e) => {
      const wishBtn = e.target.closest("[data-wish]");
      if (wishBtn) {
        toggleWishlist(wishBtn.dataset.wish);
        return;
      }
      const quickBtn = e.target.closest("[data-quick-add]");
      if (quickBtn) {
        const p = PRODUCTS.find((item) => item.id === quickBtn.dataset.quickAdd);
        if (p) addToCart(p, p.colors[0].name, p.sizes[0], 1);
        return;
      }
      const modalTrigger = e.target.closest("[data-open-modal]");
      if (modalTrigger) {
        openProductModal(modalTrigger.dataset.openModal);
      }
    });

    // Modal controls
    document.getElementById("modal-close-btn").addEventListener("click", closeOverlays);
    document.getElementById("modal-swatches").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-color-idx]");
      if (!btn) return;
      modalState.colorIndex = Number(btn.dataset.colorIdx);
      renderModalContent();
    });
    document.getElementById("modal-sizes").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-size-val]");
      if (!btn) return;
      modalState.size = btn.dataset.sizeVal;
      renderModalContent();
    });
    document.getElementById("modal-qty-dec").addEventListener("click", () => {
      modalState.qty = Math.max(1, modalState.qty - 1);
      renderModalContent();
    });
    document.getElementById("modal-qty-inc").addEventListener("click", () => {
      modalState.qty = Math.min(10, modalState.qty + 1);
      renderModalContent();
    });
    document.getElementById("modal-add-btn").addEventListener("click", () => {
      const { product, colorIndex, size, qty } = modalState;
      if (!product) return;
      addToCart(product, product.colors[colorIndex].name, size, qty);
      closeOverlays();
      openCartDrawer();
    });

    // Cart Drawer controls
    document.getElementById("cart-btn").addEventListener("click", openCartDrawer);
    document.getElementById("cart-close-btn").addEventListener("click", closeOverlays);
    document.getElementById("continue-shopping-btn").addEventListener("click", closeOverlays);
    backdrop.addEventListener("click", closeOverlays);

    document.getElementById("cart-list").addEventListener("click", (e) => {
      const removeBtn = e.target.closest("[data-remove-key]");
      if (removeBtn) {
        removeCartItem(removeBtn.dataset.removeKey);
        return;
      }
      const qtyBtn = e.target.closest("[data-qty-key]");
      if (qtyBtn) {
        updateCartQty(qtyBtn.dataset.qtyKey, Number(qtyBtn.dataset.delta));
      }
    });

    // Promo code
    document.getElementById("promo-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("promo-input");
      const msg = document.getElementById("promo-msg");
      const code = input.value.trim().toUpperCase();
      msg.hidden = false;
      if (code === PROMO_CODE) {
        promoApplied = true;
        msg.textContent = "تم تطبيق خصم 10% بنجاح.";
        msg.className = "promo-msg ok";
      } else {
        promoApplied = false;
        msg.textContent = "كود الخصم غير صحيح. جرّب: RUWAQ10";
        msg.className = "promo-msg err";
      }
      renderCart();
    });

    // Checkout flow
    document.getElementById("go-checkout-btn").addEventListener("click", () => {
      renderCart();
      showDrawerView("checkout-view");
    });
    document.getElementById("back-to-cart-btn").addEventListener("click", () => {
      showDrawerView("cart-items-view");
    });
    document.getElementById("cust-city").addEventListener("change", renderCart);

    document.getElementById("checkout-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cust-name").value.trim();
      const phone = document.getElementById("cust-phone").value.trim();
      const city = document.getElementById("cust-city").value;
      const address = document.getElementById("cust-address").value.trim();
      const totals = calcTotals();
      const ref = `RWQ-${Math.floor(1000 + Math.random() * 9000)}`;

      const itemsLines = cart
        .map(
          (i, idx) =>
            `${idx + 1}. ${i.title} (${i.color} - ${i.size}) × ${i.qty} = ${formatIQD(i.price * i.qty)}`
        )
        .join("\n");

      const waText = [
        `مرحباً متجر رُواق، أرغب بتأكيد الطلب رقم ${ref}:`,
        "",
        itemsLines,
        "",
        `المجموع الفرعي: ${formatIQD(totals.subtotal)}`,
        totals.discount ? `الخصم: -${formatIQD(totals.discount)}` : null,
        `التوصيل: ${totals.shipping === 0 ? "مجاني" : formatIQD(totals.shipping)}`,
        `الإجمالي عند الاستلام: ${formatIQD(totals.total)}`,
        "",
        `الاسم: ${name}`,
        `الهاتف: ${phone}`,
        `العنوان: ${city} - ${address}`,
      ]
        .filter(Boolean)
        .join("\n");

      document.getElementById("whatsapp-order-btn").href =
        `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(waText)}`;
      document.getElementById("order-ref-num").textContent = ref;
      document.getElementById("order-success-copy").textContent =
        `شكراً لك ${name}. سيتم التواصل معك قريباً لتأكيد التوصيل إلى ${city}. المبلغ عند الاستلام: ${formatIQD(totals.total)}.`;

      cart = [];
      promoApplied = false;
      saveStorage("ruwaq_cart", cart);
      updateBadges();
      e.target.reset();
      showDrawerView("order-success-view");
    });

    // Size guide modal
    document.getElementById("open-size-guide-btn").addEventListener("click", openSizeGuide);
    document.getElementById("size-guide-close-btn").addEventListener("click", closeSizeGuide);

    document.getElementById("done-order-btn").addEventListener("click", () => {
      closeOverlays();
      renderCart();
    });

    // Newsletter
    document.getElementById("newsletter-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("newsletter-email");
      const status = document.getElementById("newsletter-status");
      const val = emailInput.value.trim();
      status.hidden = false;
      if (!val || !val.includes("@")) {
        status.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
        status.style.color = "var(--error)";
        return;
      }
      status.textContent = "شكراً لاشتراكك! ستصلك أخبار أحدث تشكيلات رُواق.";
      status.style.color = "var(--success)";
      emailInput.value = "";
    });

    // Escape key closes overlays
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (sizeGuideModal && !sizeGuideModal.hidden) closeSizeGuide();
        else closeOverlays();
      }
    });
  });
})();
