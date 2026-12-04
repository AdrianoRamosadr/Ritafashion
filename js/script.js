/* ==========================================================================
   RITA FASHION — Lógica da Loja Virtual (Vanilla JavaScript Puro)
   Funcionalidades: Catálogo, Pesquisa, Filtros, Ordenação, Modal de Detalhes,
   Carrinho com localStorage, Validação de Encomenda e Envio por WhatsApp.
   ========================================================================== */

(function () {
  "use strict";

  // Número de WhatsApp da loja RITA FASHION
  const WHATSAPP_STORE_NUMBER = "244944867838";
  const CART_STORAGE_KEY = "rita_fashion_cart_v1";
  const THEME_STORAGE_KEY = "rita_fashion_theme_v1";
  const FALLBACK_SANDAL_IMAGE = "./images/salto-dourado.jpg";

  // Catálogo com 9 modelos distintos de sandálias femininas (preços em Kwanzas)
  const PRODUCTS = [
    {
      id: "bella-01",
      name: "Sandália Aurélia Dourada",
      category: "Salto Alto",
      tags: ["Salto Alto", "Com Tiras", "Festas"],
      price: 34500,
      image: "./images/salto-dourado.jpg",
      featured: true,
      shortDesc: "Salto fino metalizado em dourado champanhe com fivelas duplas no tornozelo.",
      fullDesc:
        "Ideal para casamentos, formaturas e jantares especiais. Possui tiras cruzadas delicadas que oferecem firmeza ao caminhar e palmilha acolchoada.",
      heel: "9 cm (Salto fino)",
      material: "Couro sintético metalizado",
      color: "Dourado Champanhe"
    },
    {
      id: "bella-02",
      name: "Rasteirinha Rosé Delicata",
      category: "Rasteirinhas",
      tags: ["Rasteirinhas", "Casuais", "Com Tiras"],
      price: 18900,
      image: "./images/rasteira-rosa.jpg",
      featured: true,
      shortDesc: "Modelo rasteiro em tom rosa-claro com tiras finas cruzadas e fivela dourada.",
      fullDesc:
        "Leve e fresca para o dia a dia. A palmilha anatómica em toque suave garante conforto prolongado no trabalho ou em passeios de fim de semana.",
      heel: "1,5 cm (Rasteira)",
      material: "Couro macio ecológico",
      color: "Rosa Claro"
    },
    {
      id: "bella-03",
      name: "Plataforma Brisa Bege",
      category: "Plataforma",
      tags: ["Plataforma", "Casuais"],
      price: 29500,
      image: "./images/plataforma-bege.jpg",
      featured: true,
      shortDesc: "Sandália anabela em camurça bege com acabamento trançado natural.",
      fullDesc:
        "Combina altura elegante com estabilidade total graças à sola plataforma uniforme e tira larga acolchoada no peito do pé.",
      heel: "8 cm (Plataforma)",
      material: "Camurça suave e juta natural",
      color: "Bege Areia"
    },
    {
      id: "bella-04",
      name: "Sandália Gala Cristais",
      category: "Festas",
      tags: ["Festas", "Salto Alto", "Com Tiras"],
      price: 42000,
      image: "./images/festa-preta.jpg",
      featured: false,
      shortDesc: "Cetim preto com tiras delicadas cravejadas de brilho para noites de gala.",
      fullDesc:
        "Desenhada para brilhar em eventos noturnos. O acabamento em cetim preto contrasta com microcristais luminosos e salto taça equilibrado.",
      heel: "9,5 cm (Salto taça)",
      material: "Cetim acetinado e strass",
      color: "Preto Noite"
    },
    {
      id: "bella-05",
      name: "Slide Trançada Caramelo",
      category: "Casuais",
      tags: ["Casuais", "Rasteirinhas"],
      price: 21000,
      image: "./images/casual-caramelo.jpg",
      featured: false,
      shortDesc: "Tiras largas trançadas à mão em tom caramelo com palmilha anatómica.",
      fullDesc:
        "Prática de calçar e extremamente confortável. Perfeita para combinar com vestidos leves, calças de linho ou visuais casuais modernos.",
      heel: "2 cm (Sola anatómica)",
      material: "Couro trançado macio",
      color: "Caramelo"
    },
    {
      id: "bella-06",
      name: "Sandália Noite Cetim Bloco",
      category: "Salto Alto",
      tags: ["Salto Alto", "Festas"],
      price: 36800,
      image: "./images/bloco-preta.jpg",
      featured: false,
      shortDesc: "Salto bloco preto confortável com contorno sutil brilhante e tira no tornozelo.",
      fullDesc:
        "Para quem procura elegância sem abrir mão da estabilidade. O salto bloco distribui melhor o peso, permitindo horas de uso confortável.",
      heel: "7 cm (Salto bloco)",
      material: "Cetim fosco e forro acolchoado",
      color: "Preto Clássico"
    },
    {
      id: "bella-07",
      name: "Rasteira Tiras Nude Rosé",
      category: "Com Tiras",
      tags: ["Com Tiras", "Rasteirinhas", "Casuais"],
      price: 19500,
      image: "./images/rasteira-tiras-rosa.jpg",
      featured: false,
      shortDesc: "Design minimalista com tira central em T e detalhe metálico dourado.",
      fullDesc:
        "Sofisticada na medida certa. O tom nude rosé alonga a silhueta e adapta-se facilmente a produções diurnas ou eventos ao ar livre.",
      heel: "1,5 cm (Rasteira)",
      material: "Napa macia e metal dourado",
      color: "Nude Rosé"
    },
    {
      id: "bella-08",
      name: "Plataforma Fivela Dourada",
      category: "Plataforma",
      tags: ["Plataforma", "Casuais"],
      price: 31900,
      image: "./images/plataforma-fivela.jpg",
      featured: false,
      shortDesc: "Plataforma moderna em pele bege com duas fivelas douradas ajustáveis.",
      fullDesc:
        "Visual contemporâneo e urbano com ajuste personalizado no peito do pé e tornozelo. Excelente aderência e conforto para todo o dia.",
      heel: "6,5 cm (Plataforma reta)",
      material: "Couro liso e corda trançada",
      color: "Bege Dourado"
    },
    {
      id: "bella-09",
      name: "Sandália Champanhe Tiras Finas",
      category: "Com Tiras",
      tags: ["Com Tiras", "Festas", "Salto Alto"],
      price: 38000,
      image: "./images/salto-tiras-champanhe.jpg",
      featured: false,
      shortDesc: "Tiras finas assimétricas em dourado suave que valorizam o formato do pé.",
      fullDesc:
        "Um clássico feminino para festas e cerimónias. O brilho discreto do dourado suave harmoniza com vestidos em tons pastel, branco ou preto.",
      heel: "8,5 cm (Salto fino)",
      material: "Acabamento metalizado acetinado",
      color: "Champanhe"
    }
  ];

  // Estado da aplicação
  const state = {
    searchQuery: "",
    selectedCategory: "todas",
    sortBy: "featured",
    cart: loadCartFromStorage(),
    activeModalProductId: null,
    activeModalSize: "37"
  };

  // Referências de elementos do DOM
  const elements = {
    featuredGrid: document.getElementById("featured-grid"),
    productGrid: document.getElementById("product-grid"),
    catalogCounter: document.getElementById("catalog-counter"),
    emptyCatalog: document.getElementById("empty-catalog"),
    searchInput: document.getElementById("search-input"),
    sortSelect: document.getElementById("sort-select"),
    categoryFilters: document.getElementById("category-filters"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),

    headerCartCount: document.getElementById("header-cart-count"),
    openCartBtn: document.getElementById("open-cart-btn"),
    closeCartBtn: document.getElementById("close-cart-btn"),
    cartBackdrop: document.getElementById("cart-backdrop"),
    cartDrawer: document.getElementById("cart-drawer"),
    cartDrawerBody: document.getElementById("cart-drawer-body"),
    cartDrawerFooter: document.getElementById("cart-drawer-footer"),
    cartSubtotal: document.getElementById("cart-subtotal"),
    cartTotal: document.getElementById("cart-total"),
    goToCheckoutBtn: document.getElementById("go-to-checkout-btn"),
    clearCartBtn: document.getElementById("clear-cart-btn"),

    modalBackdrop: document.getElementById("product-modal-backdrop"),
    closeModalBtn: document.getElementById("close-modal-btn"),
    modalImage: document.getElementById("modal-product-image"),
    modalCategory: document.getElementById("modal-product-category"),
    modalTitle: document.getElementById("modal-product-title"),
    modalPrice: document.getElementById("modal-product-price"),
    modalDescription: document.getElementById("modal-product-description"),
    modalSpecs: document.getElementById("modal-product-specs"),
    modalSizeOptions: document.getElementById("modal-size-options"),
    modalAddCartBtn: document.getElementById("modal-add-cart-btn"),

    checkoutForm: document.getElementById("checkout-form"),
    customerName: document.getElementById("customer-name"),
    customerPhone: document.getElementById("customer-phone"),
    customerAddress: document.getElementById("customer-address"),
    errorName: document.getElementById("error-name"),
    errorPhone: document.getElementById("error-phone"),
    errorAddress: document.getElementById("error-address"),
    formFeedback: document.getElementById("form-feedback"),
    checkoutSummaryItems: document.getElementById("checkout-summary-items"),
    checkoutSubtotal: document.getElementById("checkout-subtotal"),
    checkoutTotal: document.getElementById("checkout-total"),
    orderSuccessBox: document.getElementById("order-success-box"),
    successOrderTitle: document.getElementById("success-order-title"),
    successOrderDetails: document.getElementById("success-order-details"),
    whatsappOrderLink: document.getElementById("whatsapp-order-link"),
    newOrderBtn: document.getElementById("new-order-btn"),

    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileDrawer: document.getElementById("mobile-drawer"),
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    themeLabel: document.getElementById("theme-label"),
    editCartFromCheckout: document.getElementById("edit-cart-from-checkout"),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    copyEmailNote: document.getElementById("copy-email-note"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  // ========================================================================
  // Utilitários
  // ========================================================================

  function formatKwanza(value) {
    return new Intl.NumberFormat("pt-PT", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value) + " Kz";
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function showToast(message) {
    if (!elements.toast) return;
    elements.toast.textContent = message;
    elements.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      elements.toast.hidden = true;
    }, 3000);
  }

  // Garante que nenhuma imagem fique vazia caso falhe ao carregar
  function attachImageFallback(imgElement, fallbackSrc) {
    if (!imgElement) return;
    function applyFallback() {
      const targetFallback = fallbackSrc || imgElement.dataset.fallback || FALLBACK_SANDAL_IMAGE;
      if (imgElement.getAttribute("src") !== targetFallback) {
        imgElement.setAttribute("src", targetFallback);
      } else if (imgElement.getAttribute("src") !== "./images/hero-colecao.jpg") {
        imgElement.setAttribute("src", "./images/hero-colecao.jpg");
      }
    }
    imgElement.addEventListener("error", applyFallback);
    if (imgElement.complete && imgElement.naturalWidth === 0) {
      applyFallback();
    }
  }

  function initStaticImageFallbacks() {
    document.querySelectorAll("img").forEach(function (img) {
      attachImageFallback(img, img.dataset.fallback || FALLBACK_SANDAL_IMAGE);
    });
  }

  // ========================================================================
  // Modo Claro / Modo Escuro (Dark Mode)
  // ========================================================================

  function isDarkThemeActive() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function updateThemeButtonUI() {
    if (!elements.themeToggleBtn) return;
    const dark = isDarkThemeActive();
    elements.themeToggleBtn.setAttribute("aria-pressed", String(dark));
    elements.themeToggleBtn.setAttribute(
      "aria-label",
      dark ? "Alternar para modo claro" : "Alternar para modo escuro"
    );
    if (elements.themeLabel) {
      elements.themeLabel.textContent = dark ? "Claro" : "Escuro";
    }
  }

  function toggleTheme() {
    const nextDark = !isDarkThemeActive();
    if (nextDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
    } catch (_error) {
      // Ignora erro caso localStorage esteja indisponível
    }
    updateThemeButtonUI();
    showToast(nextDark ? "Modo escuro ativado." : "Modo claro ativado.");
  }

  // ========================================================================
  // Persistência do Carrinho (localStorage)
  // ========================================================================

  function loadCartFromStorage() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_error) {
      return [];
    }
  }

  function saveCartToStorage() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
    } catch (_error) {
      // Ignora erro caso o navegador restrinja localStorage
    }
  }

  // ========================================================================
  // Renderização de Produtos (Destaques e Catálogo)
  // ========================================================================

  function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-media" data-action="details" data-id="${escapeHtml(product.id)}" role="button" tabindex="0" aria-label="Ver detalhes de ${escapeHtml(product.name)}">
        <img
          src="${escapeHtml(product.image)}"
          alt="${escapeHtml(product.name)} — ${escapeHtml(product.category)}"
          class="product-image"
          loading="lazy"
          data-fallback="${FALLBACK_SANDAL_IMAGE}"
        />
      </div>
      <div class="product-body">
        <p class="product-meta">${escapeHtml(product.category)} · ${escapeHtml(product.color)} · Tam. 35–40</p>
        <div class="product-header">
          <h3 class="product-title">${escapeHtml(product.name)}</h3>
          <span class="product-price">${formatKwanza(product.price)}</span>
        </div>
        <p class="product-description">${escapeHtml(product.shortDesc)}</p>
        <div class="product-actions">
          <button type="button" class="btn btn-primary" data-action="add" data-id="${escapeHtml(product.id)}">
            Adicionar ao carrinho
          </button>
          <button type="button" class="btn btn-secondary" data-action="details" data-id="${escapeHtml(product.id)}">
            Detalhes
          </button>
        </div>
      </div>
    `;

    const img = card.querySelector("img");
    attachImageFallback(img, FALLBACK_SANDAL_IMAGE);

    // Eventos dos botões e da imagem do cartão
    const addBtn = card.querySelector('[data-action="add"]');
    addBtn.addEventListener("click", function () {
      addToCart(product.id, "37");
      const originalText = "Adicionar ao carrinho";
      addBtn.textContent = "Adicionado ✓";
      setTimeout(function () {
        addBtn.textContent = originalText;
      }, 900);
    });

    card.querySelectorAll('[data-action="details"]').forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        openProductModal(product.id);
      });
      if (trigger.getAttribute("role") === "button") {
        trigger.addEventListener("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openProductModal(product.id);
          }
        });
      }
    });

    return card;
  }

  function renderFeaturedProducts() {
    if (!elements.featuredGrid) return;
    elements.featuredGrid.innerHTML = "";
    const featuredItems = PRODUCTS.filter(function (item) {
      return item.featured;
    });
    featuredItems.forEach(function (product) {
      elements.featuredGrid.appendChild(createProductCard(product));
    });
  }

  function getFilteredAndSortedProducts() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter(function (product) {
      const matchesCategory =
        state.selectedCategory === "todas" ||
        product.category === state.selectedCategory ||
        product.tags.includes(state.selectedCategory);

      const matchesSearch =
        query === "" ||
        product.name.toLowerCase().includes(query) ||
        product.shortDesc.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    if (state.sortBy === "price-asc") {
      filtered.sort(function (a, b) {
        return a.price - b.price;
      });
    } else if (state.sortBy === "price-desc") {
      filtered.sort(function (a, b) {
        return b.price - a.price;
      });
    }

    return filtered;
  }

  function renderCatalog() {
    if (!elements.productGrid) return;
    const list = getFilteredAndSortedProducts();

    elements.productGrid.innerHTML = "";

    if (list.length === 0) {
      elements.emptyCatalog.hidden = false;
      elements.catalogCounter.textContent = "0 modelos encontrados";
      return;
    }

    elements.emptyCatalog.hidden = true;
    const label = list.length === 1 ? "1 modelo encontrado" : "A mostrar " + list.length + " modelos";
    elements.catalogCounter.textContent = label;

    list.forEach(function (product) {
      elements.productGrid.appendChild(createProductCard(product));
    });
  }

  // ========================================================================
  // Modal de Detalhes do Produto
  // ========================================================================

  function openProductModal(productId) {
    const product = PRODUCTS.find(function (item) {
      return item.id === productId;
    });
    if (!product) return;

    state.activeModalProductId = product.id;
    state.activeModalSize = "37";

    elements.modalImage.src = product.image;
    elements.modalImage.alt = product.name;
    elements.modalCategory.textContent = product.category + " · " + product.color;
    elements.modalTitle.textContent = product.name;
    elements.modalPrice.textContent = formatKwanza(product.price);
    elements.modalDescription.textContent = product.fullDesc;

    elements.modalSpecs.innerHTML = `
      <div class="spec-item">
        <dt>Altura do salto</dt>
        <dd>${escapeHtml(product.heel)}</dd>
      </div>
      <div class="spec-item">
        <dt>Material</dt>
        <dd>${escapeHtml(product.material)}</dd>
      </div>
    `;

    updateModalSizeButtons();
    elements.modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    elements.closeModalBtn.focus();
  }

  function closeProductModal() {
    elements.modalBackdrop.hidden = true;
    state.activeModalProductId = null;
    if (elements.cartDrawer.hidden) {
      document.body.style.overflow = "";
    }
  }

  function updateModalSizeButtons() {
    elements.modalSizeOptions.querySelectorAll(".size-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.size === state.activeModalSize);
    });
  }

  // ========================================================================
  // Gestão do Carrinho de Compras
  // ========================================================================

  function addToCart(productId, size) {
    const product = PRODUCTS.find(function (item) {
      return item.id === productId;
    });
    if (!product) return;

    const chosenSize = size || "37";
    const existingItem = state.cart.find(function (entry) {
      return entry.id === productId && entry.size === chosenSize;
    });

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      state.cart.push({
        id: product.id,
        size: chosenSize,
        quantity: 1
      });
    }

    saveCartToStorage();
    renderCartAndCheckout();
    showToast(product.name + " (Tam. " + chosenSize + ") adicionada ao carrinho.");
  }

  function updateCartQuantity(productId, size, delta) {
    const itemIndex = state.cart.findIndex(function (entry) {
      return entry.id === productId && entry.size === size;
    });
    if (itemIndex === -1) return;

    state.cart[itemIndex].quantity += delta;
    if (state.cart[itemIndex].quantity <= 0) {
      state.cart.splice(itemIndex, 1);
    }

    saveCartToStorage();
    renderCartAndCheckout();
  }

  function removeFromCart(productId, size) {
    state.cart = state.cart.filter(function (entry) {
      return !(entry.id === productId && entry.size === size);
    });
    saveCartToStorage();
    renderCartAndCheckout();
  }

  function clearCart() {
    state.cart = [];
    saveCartToStorage();
    renderCartAndCheckout();
  }

  function getDetailedCartItems() {
    return state.cart
      .map(function (entry) {
        const product = PRODUCTS.find(function (p) {
          return p.id === entry.id;
        });
        if (!product) return null;
        return {
          product: product,
          size: entry.size,
          quantity: entry.quantity,
          subtotal: product.price * entry.quantity
        };
      })
      .filter(Boolean);
  }

  function calculateCartTotals(detailedItems) {
    const totalCount = detailedItems.reduce(function (sum, item) {
      return sum + item.quantity;
    }, 0);
    const totalAmount = detailedItems.reduce(function (sum, item) {
      return sum + item.subtotal;
    }, 0);
    return { totalCount: totalCount, totalAmount: totalAmount };
  }

  function renderCartAndCheckout() {
    const detailedItems = getDetailedCartItems();
    const totals = calculateCartTotals(detailedItems);

    // Atualiza contador do cabeçalho
    elements.headerCartCount.textContent = String(totals.totalCount);

    // Renderiza conteúdo da gaveta do carrinho
    elements.cartDrawerBody.innerHTML = "";
    if (detailedItems.length === 0) {
      elements.cartDrawerBody.innerHTML = `
        <div class="cart-empty-state">
          <p>O seu carrinho está vazio no momento.</p>
          <a href="#catalogo" class="btn btn-secondary" id="empty-cart-browse">Explorar sandálias</a>
        </div>
      `;
      const browseBtn = document.getElementById("empty-cart-browse");
      if (browseBtn) {
        browseBtn.addEventListener("click", function () {
          closeCartDrawer();
        });
      }
      elements.cartDrawerFooter.hidden = true;
    } else {
      elements.cartDrawerFooter.hidden = false;
      detailedItems.forEach(function (item) {
        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
          <img
            src="${escapeHtml(item.product.image)}"
            alt="${escapeHtml(item.product.name)}"
            class="cart-item-img"
            data-fallback="${FALLBACK_SANDAL_IMAGE}"
          />
          <div class="cart-item-details">
            <div class="cart-item-top">
              <span class="cart-item-name">${escapeHtml(item.product.name)}</span>
              <button type="button" class="cart-remove-btn" aria-label="Remover ${escapeHtml(item.product.name)}">Remover</button>
            </div>
            <span class="cart-item-meta">Tamanho ${escapeHtml(item.size)} · ${formatKwanza(item.product.price)}</span>
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button type="button" class="qty-btn" data-qty="-1" aria-label="Diminuir quantidade">-</button>
                <span class="qty-value">${item.quantity}</span>
                <button type="button" class="qty-btn" data-qty="1" aria-label="Aumentar quantidade">+</button>
              </div>
              <span class="cart-item-subtotal">${formatKwanza(item.subtotal)}</span>
            </div>
          </div>
        `;

        attachImageFallback(row.querySelector("img"), FALLBACK_SANDAL_IMAGE);

        row.querySelector('[data-qty="-1"]').addEventListener("click", function () {
          updateCartQuantity(item.product.id, item.size, -1);
        });
        row.querySelector('[data-qty="1"]').addEventListener("click", function () {
          updateCartQuantity(item.product.id, item.size, 1);
        });
        row.querySelector(".cart-remove-btn").addEventListener("click", function () {
          removeFromCart(item.product.id, item.size);
        });

        elements.cartDrawerBody.appendChild(row);
      });
    }

    elements.cartSubtotal.textContent = formatKwanza(totals.totalAmount);
    elements.cartTotal.textContent = formatKwanza(totals.totalAmount);

    // Renderiza resumo na secção de finalização da compra
    renderCheckoutSummary(detailedItems, totals);
  }

  function renderCheckoutSummary(detailedItems, totals) {
    elements.checkoutSummaryItems.innerHTML = "";
    if (detailedItems.length === 0) {
      elements.checkoutSummaryItems.innerHTML =
        '<p class="summary-empty">Ainda não adicionou sandálias ao carrinho. Escolha os seus modelos no catálogo acima.</p>';
    } else {
      detailedItems.forEach(function (item) {
        const line = document.createElement("div");
        line.className = "summary-item";
        line.innerHTML = `
          <div class="summary-item-info">
            <span class="summary-item-name">${escapeHtml(item.product.name)}</span>
            <span class="summary-item-meta">Tam. ${escapeHtml(item.size)} · Qtd: ${item.quantity}</span>
          </div>
          <span class="tabular">${formatKwanza(item.subtotal)}</span>
        `;
        elements.checkoutSummaryItems.appendChild(line);
      });
    }

    elements.checkoutSubtotal.textContent = formatKwanza(totals.totalAmount);
    elements.checkoutTotal.textContent = formatKwanza(totals.totalAmount);
  }

  function openCartDrawer() {
    elements.cartBackdrop.hidden = false;
    elements.cartDrawer.hidden = false;
    document.body.style.overflow = "hidden";
    elements.closeCartBtn.focus();
  }

  function closeCartDrawer() {
    elements.cartBackdrop.hidden = true;
    elements.cartDrawer.hidden = true;
    if (elements.modalBackdrop.hidden) {
      document.body.style.overflow = "";
    }
  }

  // ========================================================================
  // Validação de Formulário e WhatsApp
  // ========================================================================

  function clearFormErrors() {
    elements.errorName.textContent = "";
    elements.errorPhone.textContent = "";
    elements.errorAddress.textContent = "";
    elements.customerName.classList.remove("is-invalid");
    elements.customerPhone.classList.remove("is-invalid");
    elements.customerAddress.classList.remove("is-invalid");
    elements.formFeedback.hidden = true;
    elements.formFeedback.textContent = "";
  }

  function buildWhatsAppMessage(orderCode, customer, detailedItems, totalAmount) {
    const lines = [
      "Olá RITA FASHION! Gostaria de confirmar a minha encomenda:",
      "",
      "Pedido: " + orderCode,
      "Cliente: " + customer.name,
      "Telefone: " + customer.phone,
      "Endereço: " + customer.address,
      "",
      "Itens da encomenda:"
    ];

    detailedItems.forEach(function (item) {
      lines.push(
        "- " +
          item.quantity +
          "x " +
          item.product.name +
          " (Tam. " +
          item.size +
          ") — " +
          formatKwanza(item.subtotal)
      );
    });

    lines.push("");
    lines.push("Total a pagar: " + formatKwanza(totalAmount));

    return "https://wa.me/" + WHATSAPP_STORE_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    clearFormErrors();

    const detailedItems = getDetailedCartItems();
    if (detailedItems.length === 0) {
      elements.formFeedback.textContent =
        "O seu carrinho está vazio. Adicione pelo menos uma sandália antes de finalizar a encomenda.";
      elements.formFeedback.hidden = false;
      return;
    }

    const name = elements.customerName.value.trim();
    const phone = elements.customerPhone.value.trim();
    const address = elements.customerAddress.value.trim();
    const phoneDigits = phone.replace(/\D/g, "");

    let isValid = true;

    if (name.length < 3) {
      elements.errorName.textContent = "Por favor, introduza o seu nome completo (mínimo 3 caracteres).";
      elements.customerName.classList.add("is-invalid");
      isValid = false;
    }

    if (phoneDigits.length < 9) {
      elements.errorPhone.textContent = "Introduza um número de telefone válido (mínimo 9 dígitos).";
      elements.customerPhone.classList.add("is-invalid");
      isValid = false;
    }

    if (address.length < 8) {
      elements.errorAddress.textContent = "Indique o endereço completo para entrega (bairro, rua e referência).";
      elements.customerAddress.classList.add("is-invalid");
      isValid = false;
    }

    if (!isValid) {
      elements.formFeedback.textContent = "Verifique os campos assinalados antes de confirmar a encomenda.";
      elements.formFeedback.hidden = false;
      return;
    }

    const totals = calculateCartTotals(detailedItems);
    const orderCode = "#RF-" + Math.floor(1000 + Math.random() * 9000);
    const whatsappUrl = buildWhatsAppMessage(
      orderCode,
      { name: name, phone: phone, address: address },
      detailedItems,
      totals.totalAmount
    );

    elements.successOrderTitle.textContent = "Encomenda " + orderCode + " confirmada";
    elements.successOrderDetails.textContent =
      "Obrigada, " +
      name +
      "! A sua encomenda de " +
      totals.totalCount +
      (totals.totalCount === 1 ? " sandália" : " sandálias") +
      " no total de " +
      formatKwanza(totals.totalAmount) +
      " foi preparada. Clique abaixo para enviar o resumo pelo WhatsApp.";
    elements.whatsappOrderLink.href = whatsappUrl;

    elements.checkoutForm.hidden = true;
    elements.orderSuccessBox.hidden = false;

    // Limpa o carrinho após registar a encomenda
    clearCart();
    showToast("Encomenda " + orderCode + " confirmada com sucesso!");
  }

  // ========================================================================
  // Navegação e Eventos da Interface
  // ========================================================================

  function bindEvents() {
    // Pesquisa em tempo real
    elements.searchInput.addEventListener("input", function (event) {
      state.searchQuery = event.target.value;
      renderCatalog();
    });

    // Ordenação de preço
    elements.sortSelect.addEventListener("change", function (event) {
      state.sortBy = event.target.value;
      renderCatalog();
    });

    // Filtros por categoria
    elements.categoryFilters.addEventListener("click", function (event) {
      const button = event.target.closest(".filter-btn");
      if (!button) return;

      state.selectedCategory = button.dataset.category;
      elements.categoryFilters.querySelectorAll(".filter-btn").forEach(function (btn) {
        btn.classList.toggle("active", btn === button);
      });
      renderCatalog();
    });

    // Limpar filtros no estado vazio
    elements.resetFiltersBtn.addEventListener("click", function () {
      state.searchQuery = "";
      state.selectedCategory = "todas";
      state.sortBy = "featured";
      elements.searchInput.value = "";
      elements.sortSelect.value = "featured";
      elements.categoryFilters.querySelectorAll(".filter-btn").forEach(function (btn) {
        btn.classList.toggle("active", btn.dataset.category === "todas");
      });
      renderCatalog();
    });

    // Gaveta do carrinho
    elements.openCartBtn.addEventListener("click", openCartDrawer);
    elements.closeCartBtn.addEventListener("click", closeCartDrawer);
    elements.cartBackdrop.addEventListener("click", closeCartDrawer);

    elements.clearCartBtn.addEventListener("click", function () {
      clearCart();
      showToast("O carrinho foi esvaziado.");
    });

    elements.goToCheckoutBtn.addEventListener("click", function () {
      closeCartDrawer();
      const checkoutSection = document.getElementById("encomenda");
      if (checkoutSection) {
        checkoutSection.scrollIntoView({ behavior: "smooth" });
      }
      setTimeout(function () {
        elements.customerName.focus();
      }, 350);
    });

    // Modal de detalhes
    elements.closeModalBtn.addEventListener("click", closeProductModal);
    elements.modalBackdrop.addEventListener("click", function (event) {
      if (event.target === elements.modalBackdrop) {
        closeProductModal();
      }
    });

    elements.modalSizeOptions.addEventListener("click", function (event) {
      const btn = event.target.closest(".size-btn");
      if (!btn) return;
      state.activeModalSize = btn.dataset.size;
      updateModalSizeButtons();
    });

    elements.modalAddCartBtn.addEventListener("click", function () {
      if (!state.activeModalProductId) return;
      addToCart(state.activeModalProductId, state.activeModalSize);
      closeProductModal();
    });

    // Fechar modais e menu móvel com tecla Escape
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (!elements.modalBackdrop.hidden) closeProductModal();
        if (!elements.cartDrawer.hidden) closeCartDrawer();
        if (!elements.mobileDrawer.hidden) {
          elements.mobileDrawer.hidden = true;
          elements.mobileMenuBtn.setAttribute("aria-expanded", "false");
        }
      }
    });

    // Alternador de Modo Escuro / Claro
    if (elements.themeToggleBtn) {
      elements.themeToggleBtn.addEventListener("click", toggleTheme);
    }

    // Botão Editar Carrinho na secção de encomenda
    if (elements.editCartFromCheckout) {
      elements.editCartFromCheckout.addEventListener("click", openCartDrawer);
    }

    // Formulário de encomenda
    elements.checkoutForm.addEventListener("submit", handleCheckoutSubmit);

    elements.newOrderBtn.addEventListener("click", function () {
      elements.checkoutForm.reset();
      clearFormErrors();
      elements.orderSuccessBox.hidden = true;
      elements.checkoutForm.hidden = false;
    });

    // Menu móvel
    elements.mobileMenuBtn.addEventListener("click", function () {
      const isHidden = elements.mobileDrawer.hidden;
      elements.mobileDrawer.hidden = !isHidden;
      elements.mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
    });

    elements.mobileDrawer.querySelectorAll(".mobile-nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        elements.mobileDrawer.hidden = true;
        elements.mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Botão copiar email nos contactos
    if (elements.copyEmailBtn) {
      elements.copyEmailBtn.addEventListener("click", function () {
        const email = elements.copyEmailBtn.dataset.email;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(function () {
            elements.copyEmailNote.textContent = "Email copiado para a área de transferência.";
            showToast("Email copiado: " + email);
          });
        } else {
          showToast("Email: " + email);
        }
      });
    }

    // Destaque da navegação ativa conforme a secção visível
    const navLinks = document.querySelectorAll(".main-nav .nav-link");
    const sections = ["inicio", "destaques", "catalogo", "sobre", "contactos"]
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach(function (link) {
                link.classList.toggle("active", link.getAttribute("href") === "#" + id);
              });
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach(function (section) {
        observer.observe(section);
      });
    }
  }

  // Inicialização da aplicação
  function init() {
    updateThemeButtonUI();
    initStaticImageFallbacks();
    renderFeaturedProducts();
    renderCatalog();
    renderCartAndCheckout();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
